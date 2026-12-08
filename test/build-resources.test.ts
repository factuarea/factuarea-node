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
import { createResources } from "../src/resources/index.js";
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

// TicketBAI and the LROE (DEV-84). The contract declares 42 operations on the two
// families: 19 of `ticketbai`, 22 of `lroe` and `invoices.ticketbaiGet`. The
// generator has no special case for them (the binary downloads, the multipart upload,
// the DELETE with a query and the 202 answers are shapes it already knew), so this
// checks that each one reaches the SDK as a wrapper that sends the verb and the path
// of the contract. The names are the ones of backend/docs/api/sdk-method-naming.md
// 1.6.0, written out here and not derived from the operationId.
describe("ticketbai and lroe resources", () => {
  const PUBLISHED: Record<string, string> = {
    "public-api.v1.invoices.ticketbai_get": "invoices.ticketbaiGet",
    "public-api.v1.ticketbai.config": "ticketbai.config",
    "public-api.v1.ticketbai.software": "ticketbai.software",
    "public-api.v1.ticketbai.stats": "ticketbai.stats",
    "public-api.v1.ticketbai.settings.update": "ticketbai.settings.update",
    "public-api.v1.ticketbai.chain.validate": "ticketbai.chain.validate",
    "public-api.v1.ticketbai.records.list": "ticketbai.records.list",
    "public-api.v1.ticketbai.records.show": "ticketbai.records.show",
    "public-api.v1.ticketbai.records.xml": "ticketbai.records.xml",
    "public-api.v1.ticketbai.records.xml_archive": "ticketbai.records.xmlArchive",
    "public-api.v1.ticketbai.records.retry": "ticketbai.records.retry",
    "public-api.v1.ticketbai.records.retry_blocked": "ticketbai.records.retryBlocked",
    "public-api.v1.ticketbai.records.correctable_data": "ticketbai.records.correctableData",
    "public-api.v1.ticketbai.records.corrections.list": "ticketbai.records.corrections.list",
    "public-api.v1.ticketbai.records.corrections.create": "ticketbai.records.corrections.create",
    "public-api.v1.ticketbai.authorization.show": "ticketbai.authorization.show",
    "public-api.v1.ticketbai.authorization.register": "ticketbai.authorization.register",
    "public-api.v1.ticketbai.authorization.revoke": "ticketbai.authorization.revoke",
    "public-api.v1.ticketbai.authorization.document": "ticketbai.authorization.document",
    "public-api.v1.ticketbai.authorization.file": "ticketbai.authorization.file",
    "public-api.v1.lroe.profile.show": "lroe.profile.show",
    "public-api.v1.lroe.profile.update": "lroe.profile.update",
    "public-api.v1.lroe.chapters.list": "lroe.chapters.list",
    "public-api.v1.lroe.epigraphs.list": "lroe.epigraphs.list",
    "public-api.v1.lroe.summary": "lroe.summary",
    "public-api.v1.lroe.cash_receipts_proposals.preview": "lroe.cashReceiptsProposals.preview",
    "public-api.v1.lroe.cash_receipts_proposals.accept": "lroe.cashReceiptsProposals.accept",
    "public-api.v1.lroe.entries.list": "lroe.entries.list",
    "public-api.v1.lroe.entries.find_by_source": "lroe.entries.findBySource",
    "public-api.v1.lroe.entries.create": "lroe.entries.create",
    "public-api.v1.lroe.entries.show": "lroe.entries.show",
    "public-api.v1.lroe.entries.update": "lroe.entries.update",
    "public-api.v1.lroe.entries.exclude": "lroe.entries.exclude",
    "public-api.v1.lroe.entries.include": "lroe.entries.include",
    "public-api.v1.lroe.entries.annul": "lroe.entries.annul",
    "public-api.v1.lroe.entries.delete": "lroe.entries.delete",
    "public-api.v1.lroe.submissions.list": "lroe.submissions.list",
    "public-api.v1.lroe.submissions.send": "lroe.submissions.send",
    "public-api.v1.lroe.submissions.show": "lroe.submissions.show",
    "public-api.v1.lroe.submissions.file": "lroe.submissions.file",
    "public-api.v1.lroe.submissions.retry": "lroe.submissions.retry",
    "public-api.v1.lroe.reconciliations.create": "lroe.reconciliations.create",
  };

  interface FamilyOperation {
    operationId: string;
    verb: string;
    path: string;
    multipart: boolean;
    bytes: boolean;
  }

  /** The operations of the two families, read from the pinned contract. */
  function familyOperations(): FamilyOperation[] {
    type Op = {
      operationId: string;
      "x-speakeasy-group"?: string;
      requestBody?: { content?: Record<string, unknown> };
      responses?: Record<string, { content?: Record<string, unknown> }>;
    };
    const spec = JSON.parse(readFileSync(join(repoDir, "spec", "openapi.json"), "utf8")) as {
      paths: Record<string, Record<string, Op>>;
    };
    const found: FamilyOperation[] = [];
    for (const [path, item] of Object.entries(spec.paths)) {
      for (const [verb, op] of Object.entries(item)) {
        if (!["get", "post", "put", "patch", "delete"].includes(verb)) continue;
        const top = op["x-speakeasy-group"]?.split(".")[0];
        if (top !== "ticketbai" && top !== "lroe" && op.operationId !== "public-api.v1.invoices.ticketbai_get") continue;
        const contentTypes = Object.entries(op.responses ?? {})
          .filter(([status]) => status.startsWith("2"))
          .flatMap(([, response]) => Object.keys(response.content ?? {}));
        found.push({
          operationId: op.operationId,
          verb: verb.toUpperCase(),
          path,
          multipart: Object.keys(op.requestBody?.content ?? {}).some((type) => type.includes("multipart")),
          bytes: contentTypes.some((type) => type.includes("pdf") || type.includes("xml") || type.includes("zip")),
        });
      }
    }
    return found;
  }

  interface Recorded {
    kind: "json" | "bytes";
    method: string;
    path: string;
    [option: string]: unknown;
  }

  /** A client that records what each wrapper sends and answers with an empty page or empty bytes. */
  function recordingClient(): { client: HttpClient; calls: Recorded[] } {
    const calls: Recorded[] = [];
    const client = {
      request: async (options: Record<string, unknown>) => {
        calls.push({ ...options, kind: "json", method: String(options.method), path: String(options.path) });
        return { data: { data: [], has_more: false, next_cursor: null }, requestId: null };
      },
      requestBinary: async (options: Record<string, unknown>) => {
        calls.push({ ...options, kind: "bytes", method: String(options.method), path: String(options.path) });
        return {};
      },
    } as unknown as HttpClient;
    return { client, calls };
  }

  it("the contract declares the 42 operations the SDK names, and no other of the two families", () => {
    const operations = familyOperations();
    expect(operations.map((op) => op.operationId).sort()).toEqual(Object.keys(PUBLISHED).sort());
    expect(operations.filter((op) => PUBLISHED[op.operationId]?.startsWith("ticketbai."))).toHaveLength(19);
    expect(operations.filter((op) => PUBLISHED[op.operationId]?.startsWith("lroe."))).toHaveLength(22);
  });

  it("every operationId has one method, and calling it sends the verb and the path of the contract", async () => {
    const { client, calls } = recordingClient();
    const resources = createResources(client) as unknown as Record<string, unknown>;
    const wrong: string[] = [];

    for (const op of familyOperations()) {
      const segments = (PUBLISHED[op.operationId] ?? "").split(".");
      const action = segments.pop() ?? "";
      let owner: unknown = resources;
      for (const segment of segments) {
        owner = (owner as Record<string, unknown> | undefined)?.[segment];
      }
      const method = (owner as Record<string, unknown> | undefined)?.[action];
      if (typeof method !== "function") {
        wrong.push(`${op.operationId}: no method ${PUBLISHED[op.operationId]}`);
        continue;
      }

      // One placeholder per path parameter, in the order of the template; a multipart
      // operation takes the whole FormData right after them.
      let index = 0;
      const args: unknown[] = (op.path.match(/\{[^}]+\}/g) ?? []).map(() => `p${++index}`);
      if (op.multipart) args.push(new FormData());
      const before = calls.length;
      await (method as (...callArgs: unknown[]) => Promise<unknown>).apply(owner, args);

      let position = 0;
      const expectedPath = op.path.replace(/\{[^}]+\}/g, () => `p${++position}`);
      const sent = calls.slice(before);
      if (sent.length !== 1) {
        wrong.push(`${op.operationId}: ${sent.length} requests`);
        continue;
      }
      const request = sent[0]!;
      if (request.method !== op.verb || request.path !== expectedPath) {
        wrong.push(`${op.operationId}: sent ${request.method} ${request.path}, the contract says ${op.verb} ${expectedPath}`);
      }
      if (request.kind !== (op.bytes ? "bytes" : "json")) {
        wrong.push(`${op.operationId}: answered through the ${request.kind} channel, the contract says ${op.bytes ? "bytes" : "json"}`);
      }
    }

    expect(wrong).toEqual([]);
  });

  it("the writes the contract requires Idempotency-Key on outside POST opt in, and the DELETE keeps its query", async () => {
    const { client, calls } = recordingClient();
    const { ticketbai, lroe } = createResources(client);
    const company = "01931b3e-7c4a-7f2e-9a8b-3c5d6e7f8a01";

    await ticketbai.authorization.revoke(company, { reason: "The company changed its adviser" });
    await ticketbai.settings.update(company, { enabled: false, reason: "Back to VeriFactu" });
    await lroe.entries.delete(company, "entry-1");

    expect(calls.map((call) => [call.method, call.path, call.query, call.idempotent, call.body])).toEqual([
      ["DELETE", `/companies/${company}/ticketbai/authorization`, { reason: "The company changed its adviser" }, true, undefined],
      ["PATCH", `/companies/${company}/ticketbai/settings`, undefined, true, { enabled: false, reason: "Back to VeriFactu" }],
      ["DELETE", `/companies/${company}/lroe/entries/entry-1`, undefined, true, undefined],
    ]);
  });
});
