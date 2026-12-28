// Exercises `scripts/build-resources.mjs` end-to-end against fixture specs
// written to a scratch directory, via its `--spec <path>` / `--out <dir>`
// flags (design D4). Covers: the happy path, the hardened guard against
// operations missing `x-speakeasy-group` (which used to be dropped silently),
// the spec-guided `Idempotency-Key` opt-in for non-POST mutations (D6), and the
// `(…, config?)` overload of operations that later gained their first query.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { afterEach, describe, expect, it } from "vitest";
import type { HttpClient } from "../src/core/http-client.js";
import { PurchaseInvoicesResource } from "../src/resources/purchaseInvoices.js";

const scriptPath = fileURLToPath(new URL("../scripts/build-resources.mjs", import.meta.url));
const repoDir = fileURLToPath(new URL("..", import.meta.url));
const scratchDirs: string[] = [];

/**
 * Type-checks `files` the way the project does (strict, ES2022) and returns one
 * line per diagnostic. Generated wrappers import `../core/…`, so a scratch run
 * links the repo's `src/core` next to its `resources` directory first.
 */
function typeErrors(files: string[]): string[] {
  const { options } = ts.convertCompilerOptionsFromJson(
    {
      target: "ES2022",
      module: "ESNext",
      moduleResolution: "Bundler",
      lib: ["ES2022", "DOM"],
      types: ["node"],
      typeRoots: [join(repoDir, "node_modules", "@types")],
      strict: true,
      noUncheckedIndexedAccess: true,
      noImplicitOverride: true,
      skipLibCheck: true,
      noEmit: true,
    },
    repoDir
  );
  const program = ts.createProgram(files, options);
  return ts
    .getPreEmitDiagnostics(program)
    .map((d) => `${d.file ? d.file.fileName : "(global)"} TS${d.code}: ${ts.flattenDiagnosticMessageText(d.messageText, "\n")}`);
}

function scratchDir(): string {
  const dir = mkdtempSync(join(tmpdir(), "build-resources-test-"));
  scratchDirs.push(dir);
  return dir;
}

function writeSpec(dir: string, spec: unknown): string {
  const specPath = join(dir, "openapi.json");
  writeFileSync(specPath, JSON.stringify(spec), "utf8");
  return specPath;
}

interface RunResult {
  status: number;
  stdout: string;
  stderr: string;
}

function run(specPath: string, outDir: string, typesPath?: string): RunResult {
  const args = [scriptPath, "--spec", specPath, "--out", outDir, ...(typesPath ? ["--types", typesPath] : [])];
  try {
    const stdout = execFileSync(process.execPath, args, {
      encoding: "utf8",
    });
    return { status: 0, stdout, stderr: "" };
  } catch (error) {
    const e = error as { status?: number; stdout?: Buffer | string; stderr?: Buffer | string };
    return {
      status: e.status ?? 1,
      stdout: e.stdout?.toString() ?? "",
      stderr: e.stderr?.toString() ?? "",
    };
  }
}

afterEach(() => {
  // Scratch dirs live under the OS tmpdir; nothing under the repo to clean.
  scratchDirs.length = 0;
});

describe("build-resources.mjs --spec/--out", () => {
  it("generates resource wrappers from a fixture spec into the given --out directory", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets": {
          get: {
            operationId: "public-api.v1.widgets.list",
            "x-speakeasy-group": "widgets",
            parameters: [{ name: "starting_after", in: "query", schema: { type: "string" } }],
            responses: { "200": { content: { "application/json": {} } } },
          },
        },
      },
    });

    const result = run(specPath, outDir);

    expect(result.status).toBe(0);
    expect(existsSync(join(outDir, "widgets.ts"))).toBe(true);
    expect(existsSync(join(outDir, "index.ts"))).toBe(true);
    const source = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(source).toContain("export class WidgetsResource extends BaseResource");
    expect(source).toContain("async list(");
  });

  it("fails before writing when an operation has no x-speakeasy-group, listing method, path and operationId", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "sentinel.ts"), "// pre-existing, must survive a failed run\n", "utf8");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets": {
          get: {
            operationId: "public-api.v1.widgets.list",
            // No `x-speakeasy-group`: this used to be dropped silently.
            responses: { "200": { content: { "application/json": {} } } },
          },
        },
      },
    });

    const result = run(specPath, outDir);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain("GET /widgets public-api.v1.widgets.list");
    // The guard runs before the output directory is wiped (D4): a late
    // failure must not leave `--out` empty.
    expect(existsSync(join(outDir, "sentinel.ts"))).toBe(true);
  });

  it("opts non-POST mutations that require Idempotency-Key into the spec-guided { idempotent: true }", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets/{widget}": {
          delete: {
            operationId: "public-api.v1.widgets.archive",
            "x-speakeasy-group": "widgets",
            parameters: [
              { name: "widget", in: "path", required: true, schema: { type: "string" } },
              { name: "Idempotency-Key", in: "header", required: true, schema: { type: "string" } },
            ],
            requestBody: { content: { "application/json": {} } },
            responses: { "200": { content: { "application/json": {} } } },
          },
        },
      },
    });

    const result = run(specPath, outDir);

    expect(result.status).toBe(0);
    const source = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(source).toContain(
      'return this._send<unknown>("DELETE", path, body, config, { idempotent: true });'
    );
  });

  it("resolves a $ref to components.parameters when checking for a required Idempotency-Key", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets/{widget}": {
          delete: {
            operationId: "public-api.v1.widgets.archive",
            "x-speakeasy-group": "widgets",
            parameters: [
              { name: "widget", in: "path", required: true, schema: { type: "string" } },
              { $ref: "#/components/parameters/IdempotencyKey" },
            ],
            requestBody: { content: { "application/json": {} } },
            responses: { "200": { content: { "application/json": {} } } },
          },
        },
      },
      components: {
        parameters: {
          IdempotencyKey: { name: "Idempotency-Key", in: "header", required: true, schema: { type: "string" } },
        },
      },
    });

    const result = run(specPath, outDir);

    expect(result.status).toBe(0);
    const source = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(source).toContain(
      'return this._send<unknown>("DELETE", path, body, config, { idempotent: true });'
    );
  });

  it("does not opt a mutation into { idempotent: true } when Idempotency-Key is not required", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets/{widget}": {
          put: {
            operationId: "public-api.v1.widgets.update",
            "x-speakeasy-group": "widgets",
            parameters: [{ name: "widget", in: "path", required: true, schema: { type: "string" } }],
            requestBody: { content: { "application/json": {} } },
            responses: { "200": { content: { "application/json": {} } } },
          },
        },
      },
    });

    const result = run(specPath, outDir);

    expect(result.status).toBe(0);
    const source = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(source).toContain('return this._send<unknown>("PUT", path, body, config);');
    expect(source).not.toContain("{ idempotent: true }");
  });

  it("emits _sendForm for multipart requests and _binary for binary responses", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets": {
          post: {
            operationId: "public-api.v1.widgets.create",
            "x-speakeasy-group": "widgets",
            requestBody: { content: { "multipart/form-data": {} } },
            responses: { "202": { content: { "application/json": {} } } },
          },
        },
        "/widgets/{widget}/source": {
          get: {
            operationId: "public-api.v1.widgets.source",
            "x-speakeasy-group": "widgets",
            parameters: [{ name: "widget", in: "path", required: true, schema: { type: "string" } }],
            responses: {
              "200": { content: { "application/pdf": {}, "image/png": {} } },
            },
          },
        },
      },
    });

    const result = run(specPath, outDir);

    expect(result.status).toBe(0);
    const source = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(source).toContain("async create(formData: FormData, config?: RequestConfig): Promise<unknown> {");
    expect(source).toContain('return this._sendForm<unknown>(path, formData, config);');
    expect(source).toContain("Promise<BinaryResponse> {");
    expect(source).toContain('return this._binary(path, "GET", undefined, undefined, config);');
  });

  it("emits _binary for an operation that only answers with images", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets/{widget}/qr": {
          get: {
            operationId: "public-api.v1.widgets.qr",
            "x-speakeasy-group": "widgets",
            parameters: [{ name: "widget", in: "path", required: true, schema: { type: "string" } }],
            responses: {
              "200": { content: { "image/svg+xml": {}, "image/png": {} } },
              "422": { content: { "application/json": {} } },
            },
          },
        },
      },
    });

    const result = run(specPath, outDir);

    expect(result.status).toBe(0);
    const source = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(source).toContain("Promise<BinaryResponse> {");
    expect(source).toContain('return this._binary(path, "GET", undefined, undefined, config);');
  });

  it("does not opt POST into { idempotent: true } (already unconditional in http-client.ts)", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets": {
          post: {
            operationId: "public-api.v1.widgets.create",
            "x-speakeasy-group": "widgets",
            parameters: [{ name: "Idempotency-Key", in: "header", required: true, schema: { type: "string" } }],
            requestBody: { content: { "application/json": {} } },
            responses: { "200": { content: { "application/json": {} } } },
          },
        },
      },
    });

    const result = run(specPath, outDir);

    expect(result.status).toBe(0);
    const source = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(source).toContain('return this._send<unknown>("POST", path, body, config);');
    expect(source).not.toContain("{ idempotent: true }");
  });

  it("keeps the (…, config?) call shape of a listed legacy GET that gained a query parameter", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/invoices/{invoice}/pdf-link": {
          get: {
            operationId: "public-api.v1.invoices.pdf_link",
            "x-speakeasy-group": "invoices",
            parameters: [
              { name: "invoice", in: "path", required: true, schema: { type: "string" } },
              { name: "format", in: "query", schema: { type: "string" } },
            ],
            responses: { "200": { content: { "application/json": {} } } },
          },
        },
        "/widgets/{widget}": {
          get: {
            operationId: "public-api.v1.widgets.show",
            "x-speakeasy-group": "widgets",
            parameters: [
              { name: "widget", in: "path", required: true, schema: { type: "string" } },
              { name: "include", in: "query", schema: { type: "string" } },
            ],
            responses: { "200": { content: { "application/json": {} } } },
          },
        },
      },
    });

    const result = run(specPath, outDir);

    expect(result.status).toBe(0);
    const legacy = readFileSync(join(outDir, "invoices.ts"), "utf8");
    expect(legacy).toContain("pdfLink(invoice: string, config?: RequestConfig): Promise<unknown>;");
    expect(legacy).toContain("pdfLink(invoice: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<unknown>;");
    expect(legacy).toContain("const args = splitQueryAndConfig(paramsOrConfig, config);");
    expect(legacy).toContain("return this._get<unknown>(path, args.params, args.config);");
    expect(legacy).toContain("import { BaseResource, splitQueryAndConfig, type RequestConfig }");
    // An unlisted GET with a query keeps the plain (params?, config?) shape and no splitter import.
    const plain = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(plain).toContain("async show(widget: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<unknown> {");
    expect(plain).not.toContain("splitQueryAndConfig");
  });

  it("fails when a legacy-listed operation is not a plain GET with a query", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/invoices/{invoice}/pdf-link": {
          post: {
            operationId: "public-api.v1.invoices.pdf_link",
            "x-speakeasy-group": "invoices",
            parameters: [{ name: "invoice", in: "path", required: true, schema: { type: "string" } }],
            responses: { "200": { content: { "application/json": {} } } },
          },
        },
      },
    });

    const result = run(specPath, outDir);

    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain("LEGACY_CONFIG_SECOND");
  });

  it("returns a listed text/csv operation as a BinaryResponse and leaves other CSV operations alone", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const csv = { "200": { content: { "text/csv": {} } } };
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/contacts/imports/{id}/errors.csv": {
          get: {
            operationId: "public-api.v1.contacts.imports.errors",
            "x-speakeasy-group": "contacts.imports",
            parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
            responses: csv,
          },
        },
        "/widgets/template": {
          get: { operationId: "public-api.v1.widgets.template", "x-speakeasy-group": "widgets", responses: csv },
        },
      },
    });

    const result = run(specPath, outDir);

    expect(result.status).toBe(0);
    expect(readFileSync(join(outDir, "contacts.ts"), "utf8")).toContain("async errors(id: string, config?: RequestConfig): Promise<BinaryResponse> {");
    expect(readFileSync(join(outDir, "widgets.ts"), "utf8")).toContain("async template(config?: RequestConfig): Promise<unknown> {");
  });

  it("documents conditional headers and routes ifMatch/ifNoneMatch through config", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets/{widget}/layout": {
          patch: {
            operationId: "public-api.v1.widgets.assign_layout",
            "x-speakeasy-group": "widgets",
            summary: "Assign a layout",
            parameters: [
              { name: "widget", in: "path", required: true, schema: { type: "string" } },
              { name: "If-Match", in: "header", schema: { type: "string" } },
              { name: "X-Trace", in: "header", schema: { type: "string" } },
            ],
            requestBody: { content: { "application/json": {} } },
            responses: { "200": { content: { "application/json": {} } } },
          },
        },
      },
    });

    expect(run(specPath, outDir).status).toBe(0);
    const source = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(source).toContain("Conditional: pass the `ETag` of the last read as `config.ifMatch`.");
    expect(source).toContain("Declared headers (X-Trace) go in `config.headers`.");
    expect(source).toContain('return this._send<unknown>("PATCH", path, body, config);');
  });

  it("promises a not_modified result for If-None-Match only where the method returns BinaryOrJsonResponse", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const ifNoneMatch = { name: "If-None-Match", in: "header", schema: { type: "string" } };
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets/{widget}/pdf": {
          get: {
            operationId: "public-api.v1.widgets.pdf",
            "x-speakeasy-group": "widgets",
            summary: "Download a widget PDF",
            parameters: [{ name: "widget", in: "path", required: true, schema: { type: "string" } }, ifNoneMatch],
            responses: { "200": { content: { "application/pdf": {} } }, "304": { description: "Not modified" } },
          },
        },
        "/widgets/catalog": {
          get: {
            operationId: "public-api.v1.widgets.catalog",
            "x-speakeasy-group": "widgets",
            summary: "Retrieve the widget catalog",
            parameters: [ifNoneMatch],
            responses: { "200": { content: { "application/json": {} } }, "304": { description: "Not modified" } },
          },
        },
      },
    });

    expect(run(specPath, outDir).status).toBe(0);
    const source = readFileSync(join(outDir, "widgets.ts"), "utf8");
    const note = "Pass the `ETag` you hold as `config.ifNoneMatch` to get a `not_modified` result when it is current.";
    expect(source).toContain(`   * Download a widget PDF\n   * ${note}\n   */\n  async pdf(widget: string, config?: RequestConfig): Promise<BinaryOrJsonResponse<unknown>> {`);
    expect(source).toContain("  /** Retrieve the widget catalog */\n  async catalog(config?: RequestConfig): Promise<unknown> {");
    expect(source.split(note)).toHaveLength(2);
  });

  it("returns the bytes/JSON/304 union for a binary operation that also declares 202 or 304", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets/{widget}/pdf": {
          get: {
            operationId: "public-api.v1.widgets.pdf",
            "x-speakeasy-group": "widgets",
            parameters: [{ name: "widget", in: "path", required: true, schema: { type: "string" } }],
            responses: {
              "200": { content: { "application/pdf": {} } },
              "202": { content: { "application/json": {} } },
              "304": { description: "Not modified" },
            },
          },
        },
        "/widgets/{widget}/plain.pdf": {
          get: {
            operationId: "public-api.v1.widgets.plain",
            "x-speakeasy-group": "widgets",
            parameters: [{ name: "widget", in: "path", required: true, schema: { type: "string" } }],
            responses: { "200": { content: { "application/pdf": {} } }, "404": { content: { "application/json": {} } } },
          },
        },
      },
    });

    expect(run(specPath, outDir).status).toBe(0);
    const source = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(source).toContain("Promise<BinaryOrJsonResponse<unknown>>");
    expect(source).toContain('return this._binaryOrJson<unknown>(path, "GET", undefined, undefined, config);');
    expect(source).toContain("import type { HttpClient, BinaryOrJsonResponse, BinaryResponse }");
    // Error responses in JSON do not turn a plain download into the union.
    expect(source).toContain("async plain(widget: string, config?: RequestConfig): Promise<BinaryResponse> {");
  });

  it("marks operations as never retried: the explicit FACe list and x-no-retry in the spec", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const json = { "200": { content: { "application/json": {} } } };
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/invoices/{invoice}/face-submissions": {
          post: {
            operationId: "public-api.v1.invoices.face_submissions.submit",
            "x-speakeasy-group": "invoices.face_submissions",
            parameters: [{ name: "invoice", in: "path", required: true, schema: { type: "string" } }],
            responses: json,
          },
        },
        "/widgets/ship": {
          post: { operationId: "public-api.v1.widgets.ship", "x-speakeasy-group": "widgets", "x-no-retry": true, responses: json },
        },
        "/widgets/list-all": {
          post: { operationId: "public-api.v1.widgets.find", "x-speakeasy-group": "widgets", responses: json },
        },
      },
    });

    expect(run(specPath, outDir).status).toBe(0);
    expect(readFileSync(join(outDir, "invoices.ts"), "utf8")).toContain(
      '"POST", path, undefined, config, { noRetry: true }'
    );
    const widgets = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(widgets).toContain('this._send<unknown>("POST", path, undefined, config, { noRetry: true });');
    expect(widgets).toContain('async find(config?: RequestConfig): Promise<unknown> {\n    const path = "/widgets/list-all";\n    return this._send<unknown>("POST", path, undefined, config);');
  });

  it("types request bodies with the generated types when they exist and falls back to unknown otherwise", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const typesPath = join(dir, "types.gen.ts");
    writeFileSync(
      typesPath,
      [
        "export type PublicApiV1WidgetsUpdateData = {",
        "    body?: UpdateWidgetRequest;",
        "    path: {",
        "        widget: string;",
        "    };",
        "    query?: never;",
        "    url: '/widgets/{widget}';",
        "};",
        "",
      ].join("\n"),
      "utf8"
    );
    const body = { content: { "application/json": {} } };
    const responses = { "200": { content: { "application/json": {} } } };
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets/{widget}": {
          put: {
            operationId: "public-api.v1.widgets.update",
            "x-speakeasy-group": "widgets",
            parameters: [{ name: "widget", in: "path", required: true, schema: { type: "string" } }],
            requestBody: body,
            responses,
          },
        },
        "/widgets": {
          post: { operationId: "public-api.v1.widgets.create", "x-speakeasy-group": "widgets", requestBody: body, responses },
        },
      },
    });

    expect(run(specPath, outDir, typesPath).status).toBe(0);
    const typed = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(typed).toContain('body?: PublicApiV1WidgetsUpdateData["body"]');
    expect(typed).toContain('import type { PublicApiV1WidgetsUpdateData } from "../generated/types.gen.js";');
    expect(typed).toContain("async create(body?: unknown, config?: RequestConfig)");

    // Without --types a fixture run never reads the repo's real generated types.
    expect(run(specPath, outDir).status).toBe(0);
    expect(readFileSync(join(outDir, "widgets.ts"), "utf8")).not.toContain("types.gen");
  });

  it("emits a multipart wrapper that takes the whole FormData (file + kind)", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/pdf-templates/assets": {
          post: {
            operationId: "public-api.v1.pdf_templates.asset_upload",
            "x-speakeasy-group": "pdf_templates",
            requestBody: {
              content: {
                "multipart/form-data": {
                  schema: {
                    type: "object",
                    properties: { kind: { type: "string" }, file: { type: "string", format: "binary" } },
                    required: ["kind", "file"],
                  },
                },
              },
            },
            responses: { "201": { content: { "application/json": {} } } },
          },
        },
      },
    });

    expect(run(specPath, outDir).status).toBe(0);
    const source = readFileSync(join(outDir, "pdf_templates.ts"), "utf8");
    expect(source).toContain("async assetUpload(formData: FormData, config?: RequestConfig): Promise<unknown> {");
    expect(source).toContain("return this._sendForm<unknown>(path, formData, config);");
  });
  it("treats image/* as bytes next to a JSON 200 and types the JSON side from the 200", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const typesPath = join(dir, "types.gen.ts");
    writeFileSync(typesPath, "export type PublicApiV1WidgetsAssetResponses = {\n    200: { id: string };\n};\n", "utf8");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets/assets/{asset}": {
          get: {
            operationId: "public-api.v1.widgets.asset",
            "x-speakeasy-group": "widgets",
            parameters: [{ name: "asset", in: "path", required: true, schema: { type: "string" } }],
            responses: { "200": { content: { "application/json": {}, "image/png": {} } } },
          },
        },
        "/widgets/logos/{logo}": {
          get: {
            operationId: "public-api.v1.widgets.logo",
            "x-speakeasy-group": "widgets",
            parameters: [{ name: "logo", in: "path", required: true, schema: { type: "string" } }],
            responses: { "200": { content: { "image/png": {} } } },
          },
        },
      },
    });

    expect(run(specPath, outDir, typesPath).status).toBe(0);
    const source = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(source).toContain("async asset(asset: string, config?: RequestConfig): Promise<BinaryOrJsonResponse<PublicApiV1WidgetsAssetResponses[200]>> {");
    expect(source).toContain("send `config.headers: { Accept: \"image/png\" }`");
    expect(source).toContain("async logo(logo: string, config?: RequestConfig): Promise<BinaryResponse> {");
  });

  it("returns the success body type of the generated types, and unknown when there is none", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const typesPath = join(dir, "types.gen.ts");
    writeFileSync(
      typesPath,
      [
        "export type PublicApiV1WidgetsCreateResponses = {\n    200: { data: string };\n    201: { data: number };\n    204: void;\n    422: { error: string };\n};",
        "export type PublicApiV1WidgetsRemoveResponses = {\n    204: void;\n};",
      ].join("\n\n"),
      "utf8"
    );
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets": {
          post: { operationId: "public-api.v1.widgets.create", "x-speakeasy-group": "widgets", requestBody: { content: { "application/json": {} } }, responses: { "201": { content: { "application/json": {} } } } },
          delete: { operationId: "public-api.v1.widgets.remove", "x-speakeasy-group": "widgets", responses: { "204": {} } },
        },
      },
    });

    expect(run(specPath, outDir, typesPath).status).toBe(0);
    const source = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(source).toContain("Promise<PublicApiV1WidgetsCreateResponses[200 | 201]> {");
    expect(source).toContain('return this._send<PublicApiV1WidgetsCreateResponses[200 | 201]>("POST", path, body, config);');
    expect(source).toContain("async remove(config?: RequestConfig): Promise<unknown> {");
  });

  it("treats application/xml as bytes", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets/{widget}/xml": {
          get: {
            operationId: "public-api.v1.widgets.xml",
            "x-speakeasy-group": "widgets",
            parameters: [{ name: "widget", in: "path", required: true, schema: { type: "string" } }],
            responses: { "200": { content: { "application/xml": {} } } },
          },
        },
      },
    });

    expect(run(specPath, outDir).status).toBe(0);
    expect(readFileSync(join(outDir, "widgets.ts"), "utf8")).toContain("Promise<BinaryResponse>");
  });

  it("types the request body of a binary operation", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const typesPath = join(dir, "types.gen.ts");
    writeFileSync(typesPath, "export type PublicApiV1WidgetsBulkPdfData = {\n    body: { ids: string[] };\n};\n", "utf8");
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/widgets/bulk-pdf": {
          post: {
            operationId: "public-api.v1.widgets.bulk_pdf",
            "x-speakeasy-group": "widgets",
            requestBody: { content: { "application/json": {} } },
            responses: { "200": { content: { "application/zip": {} } } },
          },
        },
      },
    });

    expect(run(specPath, outDir, typesPath).status).toBe(0);
    expect(readFileSync(join(outDir, "widgets.ts"), "utf8")).toContain(
      'async bulkPdf(body?: PublicApiV1WidgetsBulkPdfData["body"], config?: RequestConfig): Promise<BinaryResponse> {'
    );
  });

  // A listing and a group can share a name (`purchase_invoices.expense_categories`
  // lists, `purchase_invoices.expense_categories.create` belongs to the group):
  // the parent class used to declare both a field and a method called the same,
  // which does not compile (TS2300). The member is one callable that also
  // carries the group's methods, so the listing keeps working for whoever
  // already called it.
  it("emits a listing that shares its name with a group as a callable group, with no duplicate member", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const company = { name: "company", in: "path", required: true, schema: { type: "string" } };
    const json = { "200": { content: { "application/json": {} } } };
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/companies/{company}/widgets/categories": {
          get: {
            operationId: "public-api.v1.widgets.categories",
            "x-speakeasy-group": "widgets",
            summary: "List categories",
            parameters: [company, { name: "status", in: "query", schema: { type: "string" } }],
            responses: json,
          },
          post: {
            operationId: "public-api.v1.widgets.categories.create",
            "x-speakeasy-group": "widgets.categories",
            parameters: [company],
            requestBody: { content: { "application/json": {} } },
            responses: { "201": { content: { "application/json": {} } } },
          },
        },
        "/companies/{company}/widgets": {
          get: { operationId: "public-api.v1.widgets.list", "x-speakeasy-group": "widgets", parameters: [company], responses: json },
        },
        "/companies/{company}/gadgets": {
          get: { operationId: "public-api.v1.gadgets.list", "x-speakeasy-group": "gadgets", parameters: [company], responses: json },
        },
      },
    });

    expect(run(specPath, outDir).status).toBe(0);
    const source = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(source).toContain("export class WidgetsCategoriesResource extends BaseResource {");
    expect(source).toContain("export class WidgetsCategoriesCall extends BaseResource {");
    expect(source).toContain(
      "  /** List categories */\n  async invoke(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<unknown> {"
    );
    expect(source).toContain('export type WidgetsCategories = WidgetsCategoriesResource & WidgetsCategoriesCall["invoke"];');
    expect(source).toContain("  readonly categories: WidgetsCategories;");
    expect(source).toContain(
      "this.categories = callableGroup(new WidgetsCategoriesResource(client), new WidgetsCategoriesCall(client));"
    );
    expect(source).toContain("function callableGroup");
    // Neither the field of the plain group nor the listing as a method of the parent.
    expect(source).not.toContain("readonly categories: WidgetsCategoriesResource;");
    expect(source).not.toMatch(/^ {2}async categories\(/m);
    // The helper only lands in the files that need it.
    expect(readFileSync(join(outDir, "gadgets.ts"), "utf8")).not.toContain("callableGroup");

    // The output compiles, and both uses of the member type-check.
    symlinkSync(join(repoDir, "src", "core"), join(dir, "core"), "dir");
    const usePath = join(dir, "use.ts");
    writeFileSync(
      usePath,
      [
        'import type { WidgetsResource } from "./resources/widgets.js";',
        "declare const widgets: WidgetsResource;",
        'export const listing: Promise<unknown> = widgets.categories("company-1", { status: "archived" });',
        'export const created: Promise<unknown> = widgets.categories.create("company-1", { name: "Software" });',
        'export const plain: Promise<unknown> = widgets.list("company-1");',
        "",
      ].join("\n"),
      "utf8"
    );
    expect(typeErrors([join(outDir, "widgets.ts"), usePath])).toEqual([]);
  }, 60_000);

  it("keeps the (…, config?) call shape of a listed legacy GET that is also a group", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const company = { name: "company", in: "path", required: true, schema: { type: "string" } };
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/companies/{company}/purchase-invoices/expense-categories": {
          get: {
            operationId: "public-api.v1.purchase_invoices.expense_categories",
            "x-speakeasy-group": "purchaseInvoices",
            parameters: [company, { name: "status", in: "query", schema: { type: "string" } }],
            responses: { "200": { content: { "application/json": {} } } },
          },
          post: {
            operationId: "public-api.v1.purchase_invoices.expense_categories.create",
            "x-speakeasy-group": "purchaseInvoices.expenseCategories",
            parameters: [company],
            requestBody: { content: { "application/json": {} } },
            responses: { "201": { content: { "application/json": {} } } },
          },
        },
      },
    });

    expect(run(specPath, outDir).status).toBe(0);
    const source = readFileSync(join(outDir, "purchaseInvoices.ts"), "utf8");
    expect(source).toContain("  invoke(company: string, config?: RequestConfig): Promise<unknown>;");
    expect(source).toContain(
      "  invoke(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<unknown>;"
    );
    expect(source).toContain("const args = splitQueryAndConfig(paramsOrConfig, config);");
    expect(source).toContain("import { BaseResource, splitQueryAndConfig, type RequestConfig }");

    symlinkSync(join(repoDir, "src", "core"), join(dir, "core"), "dir");
    const usePath = join(dir, "use.ts");
    writeFileSync(
      usePath,
      [
        'import type { PurchaseInvoicesResource } from "./resources/purchaseInvoices.js";',
        "declare const purchaseInvoices: PurchaseInvoicesResource;",
        'export const bare: Promise<unknown> = purchaseInvoices.expenseCategories("company-1");',
        'export const legacy: Promise<unknown> = purchaseInvoices.expenseCategories("company-1", { timeout: 5 });',
        'export const query: Promise<unknown> = purchaseInvoices.expenseCategories("company-1", { status: "all" }, { timeout: 5 });',
        'export const created: Promise<unknown> = purchaseInvoices.expenseCategories.create("company-1", { name: "Software" });',
        "",
      ].join("\n"),
      "utf8"
    );
    expect(typeErrors([join(outDir, "purchaseInvoices.ts"), usePath])).toEqual([]);
  }, 60_000);

  it("returns the VAT register export (xlsx or csv) as a BinaryResponse and leaves other spreadsheet exports alone", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const company = { name: "company", in: "path", required: true, schema: { type: "string" } };
    const book = { name: "book", in: "path", required: true, schema: { type: "string" } };
    const spreadsheet = {
      "200": {
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": {},
          "text/csv": {},
        },
      },
    };
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      paths: {
        "/companies/{company}/vat-registers/{book}/export": {
          post: {
            operationId: "public-api.v1.vat_registers.export",
            "x-speakeasy-group": "vatRegisters",
            parameters: [company, book],
            requestBody: { content: { "application/json": {} } },
            responses: spreadsheet,
          },
        },
        "/companies/{company}/widgets/export": {
          post: {
            operationId: "public-api.v1.widgets.export",
            "x-speakeasy-group": "widgets",
            parameters: [company],
            requestBody: { content: { "application/json": {} } },
            responses: spreadsheet,
          },
        },
      },
    });

    expect(run(specPath, outDir).status).toBe(0);
    const registers = readFileSync(join(outDir, "vatRegisters.ts"), "utf8");
    expect(registers).toContain(
      "async export(company: string, book: string, body?: unknown, config?: RequestConfig): Promise<BinaryResponse> {"
    );
    expect(registers).toContain('return this._binary(path, "POST", undefined, body, config);');
    expect(readFileSync(join(outDir, "widgets.ts"), "utf8")).toContain(
      "async export(company: string, body?: unknown, config?: RequestConfig): Promise<unknown> {"
    );
  });
});

/** Names declared more than once in a class of a generated file, overload signatures excepted. */
function duplicateMembers(source: string): string[] {
  const found: string[] = [];
  let className = "";
  let members = new Map<string, string[]>();
  for (const line of source.split("\n")) {
    const start = line.match(/^export class (\w+) /);
    if (start) {
      className = start[1] ?? "";
      members = new Map();
      continue;
    }
    if (line === "}" && className) {
      for (const [name, kinds] of members) {
        const fields = kinds.filter((kind) => kind === "field").length;
        const implementations = kinds.filter((kind) => kind === "impl").length;
        if (fields > 1 || implementations > 1 || (fields === 1 && kinds.length > 1)) found.push(`${className}.${name}`);
      }
      className = "";
      continue;
    }
    if (!className) continue;
    const field = line.match(/^ {2}readonly (\w+): /);
    const method = line.match(/^ {2}(async )?(\w+)\(/);
    if (field?.[1]) members.set(field[1], [...(members.get(field[1]) ?? []), "field"]);
    else if (method?.[2] && method[2] !== "constructor") {
      members.set(method[2], [...(members.get(method[2]) ?? []), method[1] ? "impl" : "overload"]);
    }
  }
  return found;
}

describe("cursor listings that publish something next to their items", () => {
  const cursor = [{ name: "starting_after", in: "query", required: false, schema: { type: "string" } }];
  const listing = (resource: string, own: Record<string, unknown>) => ({
    get: {
      operationId: `public-api.v1.${resource}.list`,
      "x-speakeasy-group": resource,
      parameters: cursor,
      responses: {
        "200": {
          content: {
            "application/json": {
              schema: {
                allOf: [{ $ref: "#/components/schemas/PaginatedList" }, { type: "object", properties: own }],
              },
            },
          },
        },
      },
    },
  });
  const array = { type: "array" };

  it("types page.body with the response of that operation, and leaves the other listings as they were", () => {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    const typesPath = join(dir, "types.gen.ts");
    writeFileSync(
      typesPath,
      ["Widgets", "Gadgets"]
        .map((name) => `export type PublicApiV1${name}ListResponses = {\n    200: { data?: unknown[] };\n};\n`)
        .join("\n"),
      "utf8",
    );
    const specPath = writeSpec(dir, {
      openapi: "3.1.0",
      components: {
        schemas: {
          PaginatedList: {
            type: "object",
            properties: { object: { type: "string" }, data: array, has_more: {}, next_cursor: {} },
          },
        },
      },
      paths: {
        "/widgets": listing("widgets", { data: array, summary: { type: "object" } }),
        "/gadgets": listing("gadgets", { data: array }),
      },
    });

    expect(run(specPath, outDir, typesPath).status).toBe(0);
    const widgets = readFileSync(join(outDir, "widgets.ts"), "utf8");
    expect(widgets).toContain("Promise<Page<unknown, PublicApiV1WidgetsListResponses[200]>>");
    expect(widgets).toContain("return this._paginate<unknown, PublicApiV1WidgetsListResponses[200]>(");
    expect(widgets).toContain("import type { PublicApiV1WidgetsListResponses }");
    const gadgets = readFileSync(join(outDir, "gadgets.ts"), "utf8");
    expect(gadgets).toContain("Promise<Page<unknown>>");
    expect(gadgets).toContain("return this._paginate<unknown>(");
  });
});

// The committed resources are the generator's output for the committed spec, and
// the document-template operations are there, on the company axis, under the
// names the contract promises. The
// expected values are written out here, not derived with the generator.
describe("committed resources", () => {
  const repoRoot = fileURLToPath(new URL("..", import.meta.url));
  const read = (file: string) => readFileSync(join(repoRoot, "src", "resources", file), "utf8");

  it("equal what the generator writes for spec/openapi.json (no hand edits)", () => {
    const outDir = join(scratchDir(), "resources");
    const result = run(join(repoRoot, "spec", "openapi.json"), outDir, join(repoRoot, "src", "generated", "types.gen.ts"));
    expect(result.status).toBe(0);
    for (const file of readdirSync(join(repoRoot, "src", "resources"))) {
      expect(readFileSync(join(outDir, file), "utf8"), file).toBe(read(file));
    }
    expect(readdirSync(outDir).sort()).toEqual(readdirSync(join(repoRoot, "src", "resources")).sort());
  });

  it.each([
    ["pdfTemplates.ts", "async publishRevision(company: string, template: string, body?: PublicApiV1PdfTemplatesPublishRevisionData[\"body\"]"],
    ["pdfTemplates.ts", "async assetUpload(company: string, formData: FormData"],
    ["pdfTemplates.ts", "Promise<BinaryOrJsonResponse<PublicApiV1PdfTemplatesAssetGetResponses[200]>>"],
    ["pdfCommercialIdentities.ts", "async publishRevision(company: string, identity: string"],
    ["pdfTemplatePreviews.ts", "async create(company: string, body?: PublicApiV1PdfTemplatePreviewsCreateData[\"body\"]"],
    ["pdfArtifacts.ts", "async download(company: string, artifact: string, config?: RequestConfig): Promise<BinaryOrJsonResponse"],
    ["invoices.ts", "async revisePresentation(company: string, invoice: string"],
    ["invoices.ts", "async listPresentations(company: string, invoice: string, params?: Record<string, unknown>"],
    ["invoices.ts", "async facturae(company: string, invoice: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse>"],
    ["quotes.ts", "async getPresentation(company: string, quote: string"],
    ["proformas.ts", "async assignPresentation(company: string, proforma: string"],
    ["deliveryNotes.ts", "async revisePresentation(company: string, deliveryNote: string"],
    ["series.ts", "async assignPdfTemplate(company: string, series: string"],
    ["series.ts", "async getPdfTemplate(company: string, series: string"],
  ])("%s declares %s", (file, signature) => {
    expect(read(file)).toContain(signature);
  });

  it("Series.update is a PATCH on the company axis and the conditional operations point to config.ifMatch", () => {
    const series = read("series.ts");
    expect(series).toMatch(/async update\(company: string, series: string, body\?: PublicApiV1SeriesUpdateData\["body"\], config\?: RequestConfig\): Promise<[^\n]+> \{\n\s+const path = this\.buildPath\("\/companies\/\{company\}\/series\/\{series\}", \{ "company": company, "series": series \}\);\n\s+return this\._send<[^\n]+>\("PATCH"/);
    expect(read("invoices.ts")).toContain("Conditional: pass the `ETag` of the last read as `config.ifMatch`.");
    expect(read("pdfArtifacts.ts")).toContain("config.ifNoneMatch");
  });

  it("FACe submission and cancellation never retry", () => {
    expect(read("faceSubmissions.ts")).toMatch(/_send<[^\n]+>\("POST", path, body, config, \{ noRetry: true \}\)/);
    expect(read("invoices.ts")).toMatch(/_send<[^\n]+>\("POST", path, body, config, \{ noRetry: true \}\)/);
  });

  it("no generated class declares a member twice", () => {
    const duplicated = readdirSync(join(repoRoot, "src", "resources")).flatMap((file) =>
      duplicateMembers(read(file)).map((member) => `${file}: ${member}`)
    );
    expect(duplicated).toEqual([]);
  });

  it("purchaseInvoices.expenseCategories is the listing and also the group of the category operations", () => {
    const source = read("purchaseInvoices.ts");
    // The listing keeps the shape it had before it gained `status` (`(company, config?)`) next to the new one.
    expect(source).toContain(
      "  invoke(company: string, config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesExpenseCategoriesResponses[200]>;"
    );
    expect(source).toContain(
      "  invoke(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesExpenseCategoriesResponses[200]>;"
    );
    expect(source).toContain(
      'export type PurchaseInvoicesExpenseCategories = PurchaseInvoicesExpenseCategoriesResource & PurchaseInvoicesExpenseCategoriesCall["invoke"];'
    );
    expect(source).toContain("  readonly expenseCategories: PurchaseInvoicesExpenseCategories;");
    expect(source).not.toMatch(/^ {2}async expenseCategories\(/m);
    for (const action of ["create", "update", "archive", "restore"]) {
      expect(source).toMatch(new RegExp(`^ {2}async ${action}\\(company: string`, "m"));
    }
  });

  it("purchaseInvoices.expenseCategories lists as before and carries the methods of the group", async () => {
    const requests: Array<Record<string, unknown>> = [];
    const client = {
      request: async (options: Record<string, unknown>) => {
        requests.push(options);
        return { data: { data: [] } };
      },
    } as unknown as HttpClient;
    const company = "01931b3e-7c4a-7f2e-9a8b-3c5d6e7f8a01";
    const base = `/companies/${company}/purchase-invoices/expense-categories`;
    const { expenseCategories } = new PurchaseInvoicesResource(client);

    expect(typeof expenseCategories).toBe("function");
    await expenseCategories(company);
    await expenseCategories(company, { status: "archived" });
    // A call that already passed its request options second keeps working.
    await expenseCategories(company, { timeout: 5 });
    await expenseCategories(company, { status: "all" }, { timeout: 7 });
    await expenseCategories.create(company, { name: "Software" });
    await expenseCategories.update(company, "cat-1", { name: "Hardware" });
    await expenseCategories.archive(company, "cat-1");
    await expenseCategories.restore(company, "cat-1");

    expect(requests.map((r) => [r.method, r.path, r.query, r.timeout, r.body])).toEqual([
      ["GET", base, undefined, undefined, undefined],
      ["GET", base, { status: "archived" }, undefined, undefined],
      ["GET", base, undefined, 5, undefined],
      ["GET", base, { status: "all" }, 7, undefined],
      ["POST", base, undefined, undefined, { name: "Software" }],
      ["PATCH", `${base}/cat-1`, undefined, undefined, { name: "Hardware" }],
      ["POST", `${base}/cat-1/archive`, undefined, undefined, undefined],
      ["POST", `${base}/cat-1/restore`, undefined, undefined, undefined],
    ]);
  });

  it("vatRegisters.export returns the file as a BinaryResponse", () => {
    const source = read("vatRegisters.ts");
    expect(source).toMatch(
      /async export\(company: string, book: string, body\?: PublicApiV1VatRegistersExportData\["body"\], config\?: RequestConfig\): Promise<BinaryResponse> \{/
    );
    expect(source).toContain('return this._binary(path, "POST", undefined, body, config);');
  });
});

// The CRM operationIds do not follow the naming rule, and most of its listings
// nest the page inside `data`.
describe("public names written by hand and CRM response shapes", () => {
  const json = (schema: unknown) => ({ "200": { content: { "application/json": { schema } } } });
  const path = (name: string) => ({ name, in: "path", required: true, schema: { type: "string" } });
  const cursor = { name: "cursor", in: "query", schema: { type: "string" } };
  const nested = (fields: Record<string, unknown>) => ({
    type: "object",
    properties: { data: { type: "object", properties: fields } },
  });

  function generate(paths: Record<string, unknown>): { result: RunResult; outDir: string } {
    const dir = scratchDir();
    const outDir = join(dir, "resources");
    return { result: run(writeSpec(dir, { openapi: "3.1.0", paths }), outDir), outDir };
  }

  it("publishes a CRM operation under its written name", () => {
    const { result, outDir } = generate({
      "/crm/{opportunity}/stage": {
        post: {
          operationId: "crmMoveOpportunityStage",
          "x-speakeasy-group": "crmOpportunities",
          parameters: [path("opportunity")],
          responses: json({ type: "object" }),
        },
      },
    });

    expect(result.status).toBe(0);
    const source = readFileSync(join(outDir, "crm.ts"), "utf8");
    expect(source).toContain("readonly opportunities: CrmOpportunitiesResource;");
    expect(source).toContain("async move(opportunity: string, config?: RequestConfig)");
  });

  it("fails on a CRM operation without a written name, and names it", () => {
    const { result, outDir } = generate({
      "/crm/things": {
        get: { operationId: "crmListThings", "x-speakeasy-group": "crmThings", responses: json({}) },
      },
    });

    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain("GET /crm/things crmListThings");
    expect(existsSync(outDir)).toBe(false);
  });

  it("names the array of a nested page, and returns the body when the response is not a page", () => {
    const { result, outDir } = generate({
      "/things": {
        get: {
          operationId: "public-api.v1.things.list",
          "x-speakeasy-group": "things",
          parameters: [cursor],
          responses: json(nested({ items: { type: "array" }, totals: { type: "array" }, next_cursor: {} })),
        },
      },
      "/things/ids": {
        get: {
          operationId: "public-api.v1.things.ids",
          "x-speakeasy-group": "things",
          parameters: [cursor],
          responses: json(nested({ subject_ids: { type: "array" }, next_cursor: {} })),
        },
      },
      "/things/one": {
        get: {
          operationId: "public-api.v1.things.show",
          "x-speakeasy-group": "things",
          parameters: [cursor],
          responses: json(nested({ rows: { type: "array" }, errors: { type: "object" } })),
        },
      },
    });

    expect(result.status).toBe(0);
    const source = readFileSync(join(outDir, "things.ts"), "utf8");
    expect(source).toContain('return this._paginate<unknown>("/things", params, "cursor", config, "items");');
    expect(source).toContain('return this._paginate<unknown>("/things/ids", params, "cursor", config, "subject_ids");');
    expect(source).toContain("async show(params?: Record<string, unknown>, config?: RequestConfig): Promise<unknown> {");
  });

  it("returns a file of any type as bytes, orders the path arguments as the URL does and notes a lookup by key", () => {
    const { result, outDir } = generate({
      "/files/{scope}/{id}": {
        get: {
          operationId: "public-api.v1.files.download",
          "x-speakeasy-group": "files",
          parameters: [path("id"), path("scope")],
          responses: { "200": { content: { "*/*": {} } } },
        },
      },
      "/files/result": {
        get: {
          operationId: "public-api.v1.files.result",
          "x-speakeasy-group": "files",
          parameters: [{ name: "Idempotency-Key", in: "header", schema: { type: "string" } }],
          responses: json({}),
        },
      },
    });

    expect(result.status).toBe(0);
    const source = readFileSync(join(outDir, "files.ts"), "utf8");
    expect(source).toContain("async download(scope: string, id: string, config?: RequestConfig): Promise<BinaryResponse>");
    expect(source).toContain("pass its `Idempotency-Key` as `config.idempotencyKey`");
  });

  it("keeps the (…, config?) call shape of a listed write that gained a body", () => {
    const { result, outDir } = generate({
      "/contacts/{contact}/roles/{role}": {
        post: {
          operationId: "public-api.v1.contacts.assign_contact_role",
          "x-speakeasy-group": "contacts",
          parameters: [path("contact"), path("role")],
          requestBody: { content: { "application/json": {} } },
          responses: json({}),
        },
      },
    });

    expect(result.status).toBe(0);
    const source = readFileSync(join(outDir, "contacts.ts"), "utf8");
    expect(source).toContain("assignContactRole(contact: string, role: string, config?: RequestConfig): Promise<unknown>;");
    expect(source).toContain("const args = splitQueryAndConfig(bodyOrConfig, config);");
    expect(source).toContain('return this._send<unknown>("POST", path, args.params, args.config);');
  });
});
