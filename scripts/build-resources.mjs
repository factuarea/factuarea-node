#!/usr/bin/env node
/**
 * Resource-layer generator.
 *
 * Reads the pinned OpenAPI spec (`spec/openapi.json`) and emits the ergonomic
 * resource wrappers in `src/resources/`. Each emitted class extends
 * `BaseResource` (the hand-written core) — the wrappers NEVER call the
 * generated HTTP client; they compose `src/core` only (design D5).
 *
 * Method names follow the SDK naming contract
 * (`backend/docs/api/sdk-method-naming.md @ 1.1.0`): the last dotted segment of
 * the operationId is the action, the preceding segments are the namespace, all
 * camelCased. The CRM operationIds do not have that shape, so their public names
 * are written one by one in `public-names.json` (operationId → dotted path).
 *
 * Run via `npm run generate:resources` (and as part of `npm run generate`).
 * Output is committed; it is regenerated only when the spec changes.
 *
 * Accepts `--spec <path>` and `--out <dir>` to override the default input/output
 * locations (used by `test/build-resources.test.ts` against fixture specs in a
 * scratch directory). Without them, the real `spec/openapi.json` and
 * `src/resources/` are used, unchanged from before.
 */
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  rmSync,
  existsSync,
} from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--spec") args.spec = argv[++i];
    else if (argv[i] === "--out") args.out = argv[++i];
    else if (argv[i] === "--types") args.types = argv[++i];
  }
  return args;
}
const cliArgs = parseArgs(process.argv.slice(2));

const specPath = cliArgs.spec ? resolve(cliArgs.spec) : join(root, "spec", "openapi.json");
const outDir = cliArgs.out ? resolve(cliArgs.out) : join(root, "src", "resources");

// Generated openapi-ts types, used to type request bodies and JSON responses.
// Default run (real spec): `src/generated/types.gen.ts`. With `--spec` (fixtures)
// nothing is typed unless `--types` names a file, so output never depends on
// the repo's real types.
const typesPath = cliArgs.types
  ? resolve(cliArgs.types)
  : cliArgs.spec
    ? null
    : join(root, "src", "generated", "types.gen.ts");
const typesSource = typesPath && existsSync(typesPath) ? readFileSync(typesPath, "utf8") : "";

const HTTP_METHODS = new Set(["get", "post", "put", "patch", "delete"]);

/**
 * Public method path of the operations whose name does not come from the naming
 * rule. Every operation of a `crm…` group must be listed, so a new one cannot
 * publish a name by accident: a public name cannot be changed later.
 */
const PUBLIC_NAMES = JSON.parse(readFileSync(join(__dirname, "public-names.json"), "utf8"));

/**
 * Operations that shipped as `(…, config?)` and later gained their first query
 * parameter or their first request body. The generator would emit
 * `(…, params?, config?)` or `(…, body?, config?)`, which moves `config` one
 * position under callers already on the previous release. These operations keep
 * both call shapes through an overload: a trailing argument whose keys are all
 * `RequestConfig` keys is the request config (`splitQueryAndConfig` in
 * `src/core/resource.ts`).
 *
 * Add an operation here when a spec sync gives an existing parameterless
 * operation a query parameter or a body, and remove it at the next major
 * version. Only a plain GET with a query and a plain write with a JSON body are
 * supported; the generator fails on any other shape.
 */
/**
 * Operations whose `text/csv` response is returned as a `BinaryResponse`. Other
 * operations that list `text/csv` keep their existing return type, so adding one
 * here is an explicit decision per operation. An operation that answers with a
 * workbook (`xlsx`) or a CSV, like the VAT register export, goes here too: the
 * CSV entry is what makes the whole response a file. The ERP imports
 * (warehouses, warehouse stock, sales orders and purchase orders) enter because
 * their error report and template downloads are files, and they are new
 * operations, so no published type changes. The bank movement export enters
 * because it answers with a workbook or a CSV; it is a new operation too. So do
 * the CRM export downloads and the CRM import, which answers with its state
 * (JSON) or with its error report (CSV).
 */
const BINARY_CSV_OPERATIONS = new Set([
  "public-api.v1.bank_transactions.export",
  "public-api.v1.contacts.imports.errors",
  "public-api.v1.crm-entity-exports.download",
  "public-api.v1.crm-insights.export-download",
  "public-api.v1.crm-spreadsheet-imports.show",
  "public-api.v1.vat_registers.export",
  ...["warehouses", "warehouse_stock", "sales_orders", "purchase_orders"].flatMap((family) => [
    `public-api.v1.${family}.imports.errors`,
    `public-api.v1.${family}.import_template`,
  ]),
]);

/**
 * Operations that must never be retried automatically, with the reason. The
 * spec extension `x-no-retry: true` on an operation does the same; this list
 * covers what the published spec does not mark yet (it declares the same
 * `x-speakeasy-retries` backoff on every operation).
 */
const NO_RETRY_OPERATIONS = new Map([
  [
    "public-api.v1.invoices.face_submissions.submit",
    "sends the invoice to FACe (a third party): a repeated call can submit it twice",
  ],
  [
    "public-api.v1.face_submissions.cancel",
    "asks FACe (a third party) to cancel the submission: a repeated call can cancel twice",
  ],
]);

/**
 * Multipart list fields that shipped under their bare name (`target_roles`) and
 * that the contract now publishes as `name[]`. A repeated bare field keeps only
 * its last value on the server, so these operations send the form with every
 * value under `name[]`, whichever name the caller used (see
 * BRACKETED_LIST_SOURCE). The type alias for the old name is added in
 * `openapi-ts.config.ts`.
 */
const BRACKETED_LIST_FIELDS = new Map([
  ["public-api.v1.contacts.import", ["target_roles"]],
  ["public-api.v1.contacts.preview_import", ["target_roles"]],
]);

/** Header parameters the client already manages (version, idempotency, profile). */
const MANAGED_HEADERS = new Set(["idempotency-key", "factuarea-version", "x-active-profile"]);

const LEGACY_CONFIG_SECOND = new Set([
  // Gained a body with the tax identity a role may need.
  "public-api.v1.contacts.assign_contact_role",
  // Gained its first query parameters, the lead filters.
  "public-api.v1.contacts.stats",
  "public-api.v1.invoices.pdf_link",
  "public-api.v1.series.active",
  // The listing of expense categories gained its first query parameter, `status`.
  "public-api.v1.purchase_invoices.expense_categories",
]);

function camel(segment) {
  const parts = segment.replace(/-/g, "_").split("_");
  return (
    parts[0] +
    parts
      .slice(1)
      .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
      .join("")
  );
}

function pascal(name) {
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/**
 * Identifiers that cannot be used as a BINDING name in an ES module (reserved
 * words, plus the strict-mode and module-context reservations). Method names
 * and class fields are property names and may be reserved words — `async
 * delete(...)` is legal — but a parameter name cannot, and esbuild/tsc reject
 * the file outright, so the whole SDK stops transforming.
 *
 * Measured 2026-09-18 against the frozen contract of the ERP wave: two path
 * params hit this list — `{return}` (8 operations of the returns family) and
 * `{package}` (2 of the delivery-note packages). The previous pinned spec had
 * none, which is why the generator got this far without the guard.
 */
const RESERVED_IDENTIFIERS = new Set([
  "await", "break", "case", "catch", "class", "const", "continue", "debugger",
  "default", "delete", "do", "else", "enum", "export", "extends", "false",
  "finally", "for", "function", "if", "implements", "import", "in",
  "instanceof", "interface", "let", "new", "null", "package", "private",
  "protected", "public", "return", "static", "super", "switch", "this",
  "throw", "true", "try", "typeof", "var", "void", "while", "with", "yield",
  "arguments", "eval",
]);

/**
 * The binding name a path parameter gets in the generated signature. Reserved
 * words are escaped with a `Param` suffix (`{return}` → `returnParam`); the
 * SPEC name is still what goes into the path template, so the escape is purely
 * lexical. Collisions with another parameter of the same operation are broken
 * with underscores, so the escape can never shadow a sibling.
 */
function paramIdentifier(name, siblings = []) {
  let identifier = camel(name);
  if (!RESERVED_IDENTIFIERS.has(identifier) && !/^[0-9]/.test(identifier)) {
    return identifier;
  }
  identifier = /^[0-9]/.test(identifier) ? `p${identifier}` : `${identifier}Param`;
  const taken = new Set(siblings.filter((s) => s !== name).map((s) => camel(s)));
  while (taken.has(identifier)) {
    identifier = `${identifier}_`;
  }
  return identifier;
}

function isBinary(op) {
  for (const resp of Object.values(op.responses ?? {})) {
    for (const ct of Object.keys(resp.content ?? {})) {
      if (
        ct.includes("pdf") ||
        ct.startsWith("image/") ||
        ct.includes("octet-stream") ||
        ct.includes("zip") ||
        ct.startsWith("image/") ||
        ct === "application/xml" || ct === "text/xml" ||
        // A stored file of any type (the CRM document download).
        ct === "*/*" ||
        (ct.includes("csv") && BINARY_CSV_OPERATIONS.has(op.operationId))
      ) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Binary success plus a JSON success (`200`/`202`) or a `304`: the call answers
 * with bytes, a JSON status document or nothing, so it returns a discriminated
 * union instead of `BinaryResponse`.
 */
function isBinaryOrJson(op) {
  if (!isBinary(op)) return false;
  const responses = op.responses ?? {};
  if ("304" in responses) return true;
  return ["200", "202"].some((code) =>
    Object.keys(responses[code]?.content ?? {}).some((ct) => ct.includes("json"))
  );
}

function isMultipart(op) {
  for (const ct of Object.keys(op.requestBody?.content ?? {})) {
    if (ct.includes("multipart")) {
      return true;
    }
  }
  return false;
}

function cursorParam(op) {
  const names = new Set(
    (op.parameters ?? []).filter((p) => p.in === "query").map((p) => p.name)
  );
  if (names.has("starting_after")) return "starting_after";
  if (names.has("cursor")) return "cursor";
  return null;
}

function hasQuery(op) {
  return (op.parameters ?? []).some((p) => p.in === "query");
}

/**
 * Where the items of an operation with a cursor are. `{}` for the usual envelope
 * (`{ data: [...] }`), `{ itemsKey }` for the listings that nest the page inside
 * `data` (`{ data: { items, next_cursor } }`), and `null` when the response is not
 * a page of items, so the method returns the body as it is.
 */
function listingShape(spec, op) {
  const schema = resolveParam(spec, resolveParam(spec, op.responses?.["200"])?.content?.["application/json"]?.schema);
  const fields = resolveParam(spec, schema?.properties?.data)?.properties;
  if (!fields) return {};
  if (!fields.next_cursor) return null;
  const arrays = Object.keys(fields).filter((name) => resolveParam(spec, fields[name])?.type === "array");
  const itemsKey = ["items", "data"].find((name) => arrays.includes(name)) ?? (arrays.length === 1 ? arrays[0] : null);
  return itemsKey ? { itemsKey } : null;
}

/** Root fields of the listing envelope; anything else is published next to the items. */
const ENVELOPE_FIELDS = new Set(["object", "data", "has_more", "next_cursor"]);

/** True when the success body of an operation declares something next to the items. */
function publishesBesideItems(spec, op) {
  const names = new Set();
  const visit = (schema) => {
    const node = resolveParam(spec, schema);
    for (const name of Object.keys(node?.properties ?? {})) names.add(name);
    for (const part of [...(node?.allOf ?? []), ...(node?.oneOf ?? []), ...(node?.anyOf ?? [])]) visit(part);
  };
  visit(resolveParam(spec, op.responses?.["200"])?.content?.["application/json"]?.schema);
  return [...names].some((name) => !ENVELOPE_FIELDS.has(name));
}

/** In the order they appear in the URL, which is the order of the method arguments. */
function pathParams(op, path) {
  return (op.parameters ?? [])
    .filter((p) => p.in === "path")
    .map((p) => p.name)
    .sort((a, b) => path.indexOf(`{${a}}`) - path.indexOf(`{${b}}`));
}

/** Names of the header parameters the operation declares, `$ref`s resolved. */
function headerParams(spec, op) {
  return (op.parameters ?? [])
    .map((p) => resolveParam(spec, p))
    .filter((p) => p.in === "header")
    .map((p) => p.name);
}

function noRetryReason(op) {
  const reason = NO_RETRY_OPERATIONS.get(op.operationId);
  if (reason) return reason;
  return op["x-no-retry"] === true ? "marked x-no-retry in the spec" : null;
}

/**
 * File downloads that offer `image/*` and no JSON success: they always answer
 * with the stored file, so the note "Answers with JSON metadata by default" does
 * not describe them. Only operations listed here lose the note; the downloads
 * released before this set keep their generated documentation unchanged.
 */
const NO_JSON_NOTE_OPERATIONS = new Set(["public-api.v1.bank_transaction_attachments.download"]);

/** True when a success response of the operation offers an `image/*` representation. */
function hasImageResponse(op) {
  return Object.values(op.responses ?? {}).some((resp) =>
    Object.keys(resp.content ?? {}).some((ct) => ct.startsWith("image/"))
  );
}

/** `public-api.v1.series.assign_pdf_template` -> `PublicApiV1SeriesAssignPdfTemplate` (openapi-ts naming). */
function typeBase(operationId) {
  return operationId
    .split(/[^A-Za-z0-9]+/)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
}

/** Type of the request body of an operation, or `null` when openapi-ts did not emit one. */
function bodyTypeName(operationId) {
  const name = `${typeBase(operationId)}Data`;
  const block = typesSource.match(new RegExp(`export type ${name} = \\{([\\s\\S]*?)\\n\\};`));
  if (!block || !/^ {4}body\??: /m.test(block[1])) return null;
  return name;
}

/**
 * Type of the JSON side of a bytes-or-JSON operation: `Responses[202]` when
 * openapi-ts emitted a `202` entry, else `Responses[200]` when the `200` also
 * offers `application/json` (openapi-ts types that entry from the JSON schema),
 * else `null`.
 */
function jsonResponseType(op) {
  const name = `${typeBase(op.operationId)}Responses`;
  const block = typesSource.match(new RegExp(`export type ${name} = \\{([\\s\\S]*?)\\n\\};`));
  if (!block) return null;
  if (/^ {4}202: /m.test(block[1])) return `${name}[202]`;
  const json200 = Object.keys(op.responses?.["200"]?.content ?? {}).some((ct) => ct.includes("json"));
  return json200 && /^ {4}200: /m.test(block[1]) ? `${name}[200]` : null;
}

/**
 * Type of the body a JSON operation answers with: `Responses[200 | 201 | …]` for
 * the `2xx` entries openapi-ts emitted (`204` has no body), else `null` and the
 * wrapper keeps `unknown`.
 */
function successType(operationId) {
  const name = `${typeBase(operationId)}Responses`;
  const block = typesSource.match(new RegExp(`export type ${name} = \\{([\\s\\S]*?)\\n\\};`));
  if (!block) return null;
  const codes = [...block[1].matchAll(/^ {4}(2\d\d): /gm)].map((m) => m[1]).filter((code) => code !== "204");
  return codes.length > 0 ? `${name}[${codes.join(" | ")}]` : null;
}

function hasBody(op) {
  return Boolean(op.requestBody);
}

/** Resolves a parameter object that may be a `$ref` to `components.parameters`. */
function resolveParam(spec, param) {
  if (param && typeof param === "object" && typeof param.$ref === "string") {
    const segments = param.$ref.replace(/^#\//, "").split("/");
    let node = spec;
    for (const segment of segments) {
      node = node?.[segment];
    }
    return node ?? {};
  }
  return param;
}

/**
 * True when the spec requires the `Idempotency-Key` header on an operation
 * that is not `POST` (design D6). `POST` already gets an auto-generated key
 * unconditionally (`http-client.ts` `METHODS_WITH_IDEMPOTENCY`), so it is
 * excluded here — the flag only carries new information for PUT/PATCH/DELETE.
 * Parameters declared via `$ref` to `components.parameters` are resolved.
 */
function idempotencyRequiredOffPost(method, op, spec) {
  if (method === "post") return false;
  return (op.parameters ?? []).some((p) => {
    const resolved = resolveParam(spec, p);
    return resolved.in === "header" && resolved.name === "Idempotency-Key" && resolved.required === true;
  });
}

// ---- Parse spec into a namespace tree ----------------------------------------

const spec = JSON.parse(readFileSync(specPath, "utf8"));

/**
 * Map: topResource -> Node, where Node = { ops: [], children: Map<name, Node> }.
 * Groups nest to any depth (`automations.rules.versions` → three levels): each
 * segment after the top resource becomes a child namespace with its own class,
 * so `rules.list` and `rules.versions.list` never collide on the same class.
 */
const tree = new Map();

function childNode(node, name) {
  if (!node.children.has(name)) {
    node.children.set(name, { ops: [], children: new Map() });
  }
  return node.children.get(name);
}

// Operations without `x-speakeasy-group` used to be dropped silently (`continue`).
// Endurecido (D4): they are collected here and fail the run below, before any
// output is written, instead of vanishing from the generated SDK unnoticed.
const ungrouped = [];
// CRM operations without an entry in `public-names.json` fail the run too.
const unnamed = [];

for (const [path, methods] of Object.entries(spec.paths)) {
  for (const [method, op] of Object.entries(methods)) {
    if (!HTTP_METHODS.has(method)) continue;
    const group = op["x-speakeasy-group"];
    if (!group) {
      ungrouped.push({ method: method.toUpperCase(), path, operationId: op.operationId ?? "(no operationId)" });
      continue;
    }
    const publicName = PUBLIC_NAMES[op.operationId];
    if (!publicName && group.startsWith("crm")) {
      unnamed.push({ method: method.toUpperCase(), path, operationId: op.operationId });
      continue;
    }
    const segments = publicName
      ? publicName.split(".")
      : [...group.split("."), camel(op.operationId.replace("public-api.v1.", "").split(".").pop())];
    const action = segments.pop();
    const [top, ...rest] = segments;
    if (!tree.has(top)) {
      tree.set(top, { ops: [], children: new Map() });
    }
    let node = tree.get(top);
    for (const segment of rest) {
      node = childNode(node, segment);
    }
    const entry = {
      action,
      method: method.toUpperCase(),
      path,
      pathParams: pathParams(op, path),
      cursor: cursorParam(op),
      listing: cursorParam(op) ? listingShape(spec, op) : null,
      hasQuery: hasQuery(op),
      hasBody: hasBody(op),
      isBinary: isBinary(op),
      isBinaryOrJson: isBinaryOrJson(op),
      headerParams: headerParams(spec, op),
      noRetry: noRetryReason(op),
      bodyType: op.requestBody && !isMultipart(op) ? bodyTypeName(op.operationId) : null,
      acceptedType: jsonResponseType(op),
      successType: successType(op.operationId),
      hasImage: hasImageResponse(op) && !NO_JSON_NOTE_OPERATIONS.has(op.operationId),
      isMultipart: isMultipart(op),
      idempotent: idempotencyRequiredOffPost(method, op, spec),
      operationId: op.operationId,
      legacyConfigSecond: LEGACY_CONFIG_SECOND.has(op.operationId),
      listFields: BRACKETED_LIST_FIELDS.get(op.operationId) ?? [],
      besideItems: publishesBesideItems(spec, op),
      summary: op.summary ?? "",
    };
    node.ops.push(entry);
  }
}

if (ungrouped.length > 0) {
  console.error(
    `build-resources: ${ungrouped.length} operation(s) have no x-speakeasy-group and would be silently dropped:`
  );
  for (const entry of ungrouped) {
    console.error(`  ${entry.method} ${entry.path} ${entry.operationId}`);
  }
  process.exit(1);
}

if (unnamed.length > 0) {
  console.error(
    `build-resources: ${unnamed.length} CRM operation(s) have no public name in scripts/public-names.json:`
  );
  for (const entry of unnamed) {
    console.error(`  ${entry.method} ${entry.path} ${entry.operationId}`);
  }
  process.exit(1);
}

// ---- Emit per-method TS source ----------------------------------------------

function pathParamSignature(params) {
  return params.map((p) => `${paramIdentifier(p, params)}: string`);
}

function pathParamObject(params) {
  return params.map((p) => `"${p}": ${paramIdentifier(p, params)}`).join(", ");
}

function methodSource(entry) {
  const {
    action,
    method,
    path,
    pathParams: pp,
    cursor,
    listing,
    hasQuery: hq,
    hasBody: hb,
    isBinary: bin,
    isBinaryOrJson: binJson,
    headerParams: headers,
    noRetry,
    bodyType,
    acceptedType,
    successType: okType,
    hasImage,
    isMultipart: mp,
    idempotent,
    operationId,
    legacyConfigSecond,
    listFields,
    besideItems,
    summary,
  } = entry;
  const lines = [];
  const doc = summary ? summary.replace(/\n/g, " ") : `${method} ${path}`;
  const notes = [];
  if (headers.some((h) => h.toLowerCase() === "if-match")) {
    notes.push("Conditional: pass the `ETag` of the last read as `config.ifMatch`.");
  }
  // Only a bytes-or-JSON method has a `not_modified` result; a plain JSON method
  // would raise the `304`, so it does not advertise `config.ifNoneMatch`.
  if (binJson && headers.some((h) => h.toLowerCase() === "if-none-match")) {
    notes.push("Pass the `ETag` you hold as `config.ifNoneMatch` to get a `not_modified` result when it is current.");
  }
  const otherHeaders = headers.filter(
    (h) => !MANAGED_HEADERS.has(h.toLowerCase()) && !["if-match", "if-none-match"].includes(h.toLowerCase())
  );
  if (otherHeaders.length > 0) {
    notes.push(`Declared headers (${otherHeaders.join(", ")}) go in \`config.headers\`.`);
  }
  if (hasImage) {
    notes.push("Answers with JSON metadata by default; send `config.headers: { Accept: \"image/png\" }` (or another image type) to get the stored bytes.");
  }
  if (method === "GET" && headers.some((h) => h.toLowerCase() === "idempotency-key")) {
    notes.push("Looks up an earlier write: pass its `Idempotency-Key` as `config.idempotencyKey`.");
  }
  if (noRetry) {
    notes.push(`Never retried automatically: ${noRetry}.`);
  }
  if (notes.length === 0) {
    lines.push(`  /** ${doc} */`);
  } else {
    lines.push("  /**", `   * ${doc}`, ...notes.map((note) => `   * ${note}`), "   */");
  }

  if (legacyConfigSecond && (cursor || bin || mp || (method === "GET" ? !hq : !hb || hq))) {
    throw new Error(
      `build-resources: ${operationId} is in LEGACY_CONFIG_SECOND but is not a plain GET with a query ` +
        "or a plain write with a body; the overload is only implemented for those shapes."
    );
  }

  const ret = okType ?? "unknown";
  const sig = [];
  const callPathParams = pp.length > 0;
  sig.push(...pathParamSignature(pp));

  const pathExpr = callPathParams
    ? `this.buildPath("${path}", { ${pathParamObject(pp)} })`
    : `"${path}"`;

  // ---- Listing with cursor pagination -> Page<unknown>
  if (cursor && listing) {
    sig.push("params?: Record<string, unknown>", "config?: RequestConfig");
    // A listing that publishes something next to its items types `page.body`.
    const typeArgs = (besideItems || listing.itemsKey) && okType ? `unknown, ${okType}` : "unknown";
    const itemsKey = listing.itemsKey ? `, "${listing.itemsKey}"` : "";
    lines.push(
      `  async ${action}(${sig.join(", ")}): Promise<Page<${typeArgs}>> {`
    );
    if (callPathParams) {
      lines.push(`    const path = ${pathExpr};`);
      lines.push(
        `    return this._paginate<${typeArgs}>(path, params, "${cursor}", config${itemsKey});`
      );
    } else {
      lines.push(
        `    return this._paginate<${typeArgs}>(${pathExpr}, params, "${cursor}", config${itemsKey});`
      );
    }
    lines.push(`  }`);
    return lines.join("\n");
  }

  // ---- Bytes, JSON status document or 304: discriminated union
  if (binJson) {
    if (hq) sig.push("params?: Record<string, unknown>");
    if (hb) sig.push(`body?: ${bodyType ? `${bodyType}["body"]` : "unknown"}`);
    sig.push("config?: RequestConfig");
    lines.push(
      `  async ${action}(${sig.join(", ")}): Promise<BinaryOrJsonResponse<${acceptedType ?? "unknown"}>> {`
    );
    lines.push(`    const path = ${pathExpr};`);
    const q = hq ? "params" : "undefined";
    const b = hb ? "body" : "undefined";
    lines.push(
      `    return this._binaryOrJson<${acceptedType ?? "unknown"}>(path, "${method}", ${q}, ${b}, config);`
    );
    lines.push(`  }`);
    return lines.join("\n");
  }

  // ---- Binary download
  if (bin) {
    if (hq) sig.push("params?: Record<string, unknown>");
    if (hb) sig.push(`body?: ${bodyType ? `${bodyType}["body"]` : "unknown"}`);
    sig.push("config?: RequestConfig");
    lines.push(
      `  async ${action}(${sig.join(", ")}): Promise<BinaryResponse> {`
    );
    lines.push(`    const path = ${pathExpr};`);
    const q = hq ? "params" : "undefined";
    const b = hb ? "body" : "undefined";
    lines.push(
      `    return this._binary(path, "${method}", ${q}, ${b}, config);`
    );
    lines.push(`  }`);
    return lines.join("\n");
  }

  // ---- Multipart upload
  if (listFields.length > 0 && !mp) {
    throw new Error(
      `build-resources: ${operationId} is in BRACKETED_LIST_FIELDS but is not a multipart upload.`
    );
  }
  if (mp) {
    sig.push("formData: FormData", "config?: RequestConfig");
    lines.push(`  async ${action}(${sig.join(", ")}): Promise<${ret}> {`);
    lines.push(`    const path = ${pathExpr};`);
    for (const field of listFields) {
      lines.push(`    formData = bracketListField(formData, "${field}");`);
    }
    lines.push(`    return this._sendForm<${ret}>(path, formData, config);`);
    lines.push(`  }`);
    return lines.join("\n");
  }

  // Spec-guided idempotency (D6): the spec requires `Idempotency-Key` on this
  // non-POST mutation, so the call opts in explicitly via the resource layer.
  const flags = [idempotent ? "idempotent: true" : null, noRetry ? "noRetry: true" : null].filter(Boolean);
  const opts = flags.length > 0 ? `, { ${flags.join(", ")} }` : "";

  // ---- Gained its first query (GET) or body (write) after shipping as `(…, config?)`
  if (legacyConfigSecond) {
    const head = sig.join(", ");
    const lead = head ? `${head}, ` : "";
    const read = method === "GET";
    const name = read ? "params" : "body";
    const type = read ? "Record<string, unknown>" : bodyType ? `${bodyType}["body"]` : "Record<string, unknown>";
    lines.push(`  ${action}(${lead}config?: RequestConfig): Promise<${ret}>;`);
    lines.push(`  ${action}(${lead}${name}?: ${type}, config?: RequestConfig): Promise<${ret}>;`);
    lines.push(
      `  async ${action}(${lead}${name}OrConfig?: ${type} | RequestConfig, config?: RequestConfig): Promise<${ret}> {`
    );
    lines.push(`    const path = ${pathExpr};`);
    lines.push(`    const args = splitQueryAndConfig(${name}OrConfig, config);`);
    lines.push(
      read
        ? `    return this._get<${ret}>(path, args.params, args.config);`
        : `    return this._send<${ret}>("${method}", path, args.params, args.config${opts});`
    );
    lines.push(`  }`);
    return lines.join("\n");
  }

  // ---- GET (non-list)
  if (method === "GET") {
    if (hq) sig.push("params?: Record<string, unknown>");
    sig.push("config?: RequestConfig");
    lines.push(`  async ${action}(${sig.join(", ")}): Promise<${ret}> {`);
    lines.push(`    const path = ${pathExpr};`);
    const q = hq ? "params" : "undefined";
    lines.push(`    return this._get<${ret}>(path, ${q}, config);`);
    lines.push(`  }`);
    return lines.join("\n");
  }

  // ---- POST / PUT / PATCH / DELETE
  if (hb) sig.push(`body?: ${bodyType ? `${bodyType}["body"]` : "unknown"}`);
  if (hq && !hb) sig.push("params?: Record<string, unknown>");
  sig.push("config?: RequestConfig");
  lines.push(`  async ${action}(${sig.join(", ")}): Promise<${ret}> {`);
  lines.push(`    const path = ${pathExpr};`);
  if (method === "DELETE" && hq && !hb) {
    // DELETE with query (legacy bulk): pass query, no body.
    lines.push(`    return this._delete<${ret}>(path, params, config${opts});`);
  } else {
    const b = hb ? "body" : "undefined";
    lines.push(
      `    return this._send<${ret}>("${method}", path, ${b}, config${opts});`
    );
  }
  lines.push(`  }`);
  return lines.join("\n");
}

/** Runtime half of BRACKETED_LIST_FIELDS, copied into the files that use it. */
const BRACKETED_LIST_SOURCE = `/**
 * The server reads a list from repeated \`name[]\` fields; a repeated bare \`name\`
 * keeps only its last value. When the form uses the bare name (one value, or
 * several separated by commas or semicolons), returns a copy with every value
 * under \`name[]\`. Otherwise returns the form as it is.
 */
function bracketListField(form: FormData, name: string): FormData {
  if (!form.has(name)) return form;
  const listName = \`\${name}[]\`;
  const items = new Set<string>();
  const copy = new FormData();
  form.forEach((value, field) => {
    if ((field === name || field === listName) && typeof value === "string") {
      for (const item of value.split(/[,;]+/)) {
        if (item.trim() !== "") items.add(item.trim());
      }
      return;
    }
    copy.append(field, value);
  });
  for (const item of items) copy.append(listName, item);
  return copy;
}`;

/**
 * A listing and a group of operations can share a name: `purchase_invoices.expense_categories`
 * lists, and `purchase_invoices.expense_categories.create` belongs to the group of the same
 * name. A class cannot declare a field and a method called the same (TS2300), and the listing
 * was there first, so it keeps its name: the member is ONE callable. Calling it runs the
 * listing (`purchaseInvoices.expenseCategories(company)`, as before) and the group's methods
 * and namespaces hang from it (`purchaseInvoices.expenseCategories.create(company, body)`).
 *
 * The generated file declares it with three pieces, all emitted by `classSource` below:
 * the group class (`…Resource`), a helper class (`…Call`) whose only method, `invoke`, is the
 * listing, and the type of the member (`…Resource & …Call["invoke"]`, which keeps every
 * overload of the listing). `callableGroup`, the runtime half, is copied into each file that
 * needs it, so unrelated generated files stay byte-identical.
 */
const CALLABLE_GROUP_SOURCE = `/**
 * A group of operations that is also callable: the listing and the group share
 * their name, so \`parent.name(...)\` runs the listing and \`parent.name.method(...)\`
 * the group's methods. Methods and namespaces of the group are bound to it.
 */
function callableGroup<G extends BaseResource, C extends { invoke(...args: never[]): unknown }>(
  group: G,
  caller: C,
): G & C["invoke"] {
  const callable = ((...args: unknown[]): unknown =>
    (caller.invoke as (...args: unknown[]) => unknown).apply(caller, args)) as unknown as G & C["invoke"];
  const names = new Set<string>(Object.keys(group));
  for (
    let proto = Object.getPrototypeOf(group) as object | null;
    proto && proto !== BaseResource.prototype;
    proto = Object.getPrototypeOf(proto) as object | null
  ) {
    for (const name of Object.getOwnPropertyNames(proto)) names.add(name);
  }
  names.delete("constructor");
  const members = group as unknown as Record<string, unknown>;
  for (const name of names) {
    const member = members[name];
    if (typeof member === "function") {
      Object.defineProperty(callable, name, { value: member.bind(group), enumerable: true, configurable: true });
    } else if (member instanceof BaseResource) {
      Object.defineProperty(callable, name, { value: member, enumerable: true, configurable: true });
    }
  }
  return callable;
}`;

/**
 * Emits the class of a namespace node and, recursively, of every descendant.
 * `nested` holds the descendant sources, which the file writes BEFORE this
 * class because the class references them. Class names concatenate the
 * PascalCased path (`AutomationsRulesVersionsResource`), so two-level names
 * are unchanged from the previous generator.
 */
function classSource(prefix, node) {
  const className = `${prefix}Resource`;
  const nested = [];
  const childFields = [];

  // Operations whose name is also the name of a child group become that group's
  // callable member (see CALLABLE_GROUP_SOURCE); the rest are plain methods.
  const groupNames = new Set([...node.children.keys()].map(camel));
  const listings = new Map(node.ops.filter((op) => groupNames.has(op.action)).map((op) => [op.action, op]));
  const plainOps = node.ops.filter((op) => !groupNames.has(op.action));

  for (const [childName, child] of node.children) {
    const emitted = classSource(`${prefix}${pascal(childName)}`, child);
    nested.push(...emitted.nested, emitted.source);
    const listing = listings.get(camel(childName));
    if (!listing) {
      childFields.push({
        name: camel(childName),
        className: emitted.className,
        init: `new ${emitted.className}(client)`,
      });
      continue;
    }
    const memberType = `${prefix}${pascal(childName)}`;
    const callClass = `${memberType}Call`;
    nested.push(
      [
        `export class ${callClass} extends BaseResource {`,
        methodSource({ ...listing, action: "invoke" }),
        "}",
      ].join("\n"),
      [
        "/**",
        ` * \`${camel(childName)}(...)\` runs the operation ${listing.operationId}, and the methods of the group of the same name hang from the same member.`,
        " */",
        `export type ${memberType} = ${emitted.className} & ${callClass}["invoke"];`,
      ].join("\n")
    );
    childFields.push({
      name: camel(childName),
      className: memberType,
      init: `callableGroup(new ${emitted.className}(client), new ${callClass}(client))`,
    });
  }

  const methods = plainOps.map(methodSource).join("\n\n");

  const lines = [];
  lines.push(`export class ${className} extends BaseResource {`);
  for (const f of childFields) {
    lines.push(`  readonly ${f.name}: ${f.className};`);
  }
  if (childFields.length > 0) {
    lines.push("");
    lines.push("  constructor(client: HttpClient) {");
    lines.push("    super(client);");
    for (const f of childFields) {
      lines.push(`    this.${f.name} = ${f.init};`);
    }
    lines.push("  }");
    if (methods) lines.push("");
  }
  if (methods) lines.push(methods);
  lines.push("}");
  return { className, source: lines.join("\n"), nested };
}

// ---- Write files -------------------------------------------------------------

if (existsSync(outDir)) {
  rmSync(outDir, { recursive: true, force: true });
}
mkdirSync(outDir, { recursive: true });

const header = `// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with \`npm run generate:resources\`. These wrappers compose the
// hand-written core (\`../core\`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
`;

const indexExports = [];
const sortedTops = [...tree.keys()].sort();

for (const top of sortedTops) {
  const node = tree.get(top);
  // descendant classes first (referenced by their parents)
  const topClass = classSource(pascal(top), node);
  const body = [...topClass.nested, topClass.source];
  // Only the files that emit a legacy overload import the splitter.
  const usesSplitter = body.some((source) => source.includes("splitQueryAndConfig("));
  // Imports that only some files need are added on demand, so unrelated
  // generated files stay byte-identical when a feature lands.
  const usesUnion = body.some((source) => source.includes("BinaryOrJsonResponse<"));
  // The type name comes from the operationId, with or without the `public-api.v1.` prefix.
  const generatedTypes = [
    ...new Set(body.join("\n").match(/\b[A-Z]\w*(?:Data|Responses)(?=\[)/g) ?? []),
  ].sort();
  let fileHeader = header;
  if (usesSplitter) {
    fileHeader = fileHeader.replace(
      "import { BaseResource, type RequestConfig }",
      "import { BaseResource, splitQueryAndConfig, type RequestConfig }"
    );
  }
  if (usesUnion) {
    fileHeader = fileHeader.replace(
      "import type { HttpClient, BinaryResponse }",
      "import type { HttpClient, BinaryOrJsonResponse, BinaryResponse }"
    );
  }
  if (generatedTypes.length > 0) {
    fileHeader += `import type { ${generatedTypes.join(", ")} } from "../generated/types.gen.js";\n`;
  }
  // The runtime half of a listing that is also a group, only where one exists.
  const usesCallableGroup = body.some((source) => source.includes("callableGroup("));
  const usesBracketedList = body.some((source) => source.includes("bracketListField("));
  const parts = [
    fileHeader,
    ...(usesCallableGroup ? [CALLABLE_GROUP_SOURCE] : []),
    ...(usesBracketedList ? [BRACKETED_LIST_SOURCE] : []),
    ...body,
  ];

  const fileName = `${top}.ts`;
  writeFileSync(join(outDir, fileName), parts.join("\n\n") + "\n", "utf8");
  indexExports.push({
    file: top,
    className: topClass.className,
    field: camel(top),
  });
}

// Resource index: re-exports + a registry the client uses to wire namespaces.
const indexLines = [
  "// AUTO-GENERATED. Do not edit by hand. Regenerate with `npm run generate:resources`.",
  "",
  'import type { HttpClient } from "../core/http-client.js";',
];
for (const e of indexExports) {
  indexLines.push(`import { ${e.className} } from "./${e.file}.js";`);
}
indexLines.push("");
for (const e of indexExports) {
  indexLines.push(`export { ${e.className} } from "./${e.file}.js";`);
}
indexLines.push("");
indexLines.push("export interface ResourceNamespaces {");
for (const e of indexExports) {
  indexLines.push(`  ${e.field}: ${e.className};`);
}
indexLines.push("}");
indexLines.push("");
indexLines.push(
  "export function createResources(client: HttpClient): ResourceNamespaces {"
);
indexLines.push("  return {");
for (const e of indexExports) {
  indexLines.push(`    ${e.field}: new ${e.className}(client),`);
}
indexLines.push("  };");
indexLines.push("}");

writeFileSync(join(outDir, "index.ts"), indexLines.join("\n") + "\n", "utf8");

function countOps(node) {
  return (
    node.ops.length +
    [...node.children.values()].reduce((acc, child) => acc + countOps(child), 0)
  );
}
const totalOps = [...tree.values()].reduce(
  (acc, node) => acc + countOps(node),
  0
);
console.log(
  `Generated ${sortedTops.length} resource files (${totalOps} operations) into src/resources/.`
);
