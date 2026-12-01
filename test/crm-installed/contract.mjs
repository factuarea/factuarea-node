// Copy this fixture into a clean consumer of the private tarball, then run
// node --test contract.mjs. Only loopback HTTP and synthetic credentials are used.
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { test } from "node:test";
import * as esm from "@factuarea/sdk";

const require = createRequire(import.meta.url);
const cjs = require("@factuarea/sdk");
const packageRoot = new URL("./", `file://${require.resolve("@factuarea/sdk/package.json")}`);
const read = (path) => readFileSync(new URL(path, packageRoot));
const spec = JSON.parse(read("spec/crm-native77.json"));
const previous = JSON.parse(read("spec/crm-native.json"));
const id = "019a0000-0000-7000-8000-000000000001";
const otherId = "019a0000-0000-7000-8000-000000000002";
const key = "persisted original intent";
const receipt = { data: { operation: "knowledge_articles.archive", effect_id: otherId, expected_version: 7, article: { id, version: 8 }, confirmed: true } };

async function withServer(handler, run) {
  const server = createServer((request, response) => {
    Promise.resolve(handler(request, response)).catch((error) => {
      response.statusCode = 500;
      response.end(JSON.stringify({ message: error.message }));
    });
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  try {
    await run(`http://127.0.0.1:${address.port}/v1`);
  } finally {
    server.closeAllConnections();
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

function json(response, body, status = 200, headers = {}) {
  response.writeHead(status, { "Content-Type": "application/json", ...headers });
  response.end(JSON.stringify(body));
}

function client(baseUrl, module = esm, apiKey = "fact_test_synthetic_A") {
  return new module.Factuarea({ apiKey, baseUrl, maxRetries: 5, timeout: 2000 });
}

test("installed ESM/CJS contain every frozen77 method and exact metadata; Source49 remains intact", () => {
  assert.equal(createHash("sha256").update(read("spec/crm-native77.json")).digest("hex"), "4a2cb151faef526aa8c8fd26c29a1d3f6acd019335e13b058b86671f40eb609f");
  assert.deepEqual(cjs.CRM_OPERATIONS, esm.CRM_OPERATIONS);
  const native = Object.entries(spec.paths).flatMap(([path, methods]) => Object.entries(methods).map(([method, operation]) => ({ path, method: method.toUpperCase(), operation })));
  assert.equal(native.length, 77);
  assert.equal(new Set(esm.CRM_OPERATIONS.map((item) => item.operationId)).size, native.length);
  assert.equal(esm.CRM_OPERATIONS.length, native.length);
  for (const module of [esm, cjs]) {
    const sdk = client("http://127.0.0.1:1/v1", module);
    for (const { path, method, operation } of native) {
      const matches = module.CRM_OPERATIONS.filter((entry) => entry.operationId === operation.operationId);
      assert.equal(matches.length, 1, operation.operationId);
      const entry = matches[0];
      assert.equal(entry.path, path);
      assert.equal(entry.method, method);
      assert.equal(entry.operation, operation["x-crm-operation"]);
      assert.equal(entry.scope, operation["x-required-scope"]);
      assert.equal(entry.oauthScope, operation["x-required-oauth-scope"]);
      assert.deepEqual(entry.scopes, operation["x-required-scopes"]);
      assert.equal(entry.requiresConfirmation, operation["x-crm-requires-confirmation"]);
      const [, group, name] = entry.sdk.split(".");
      assert.equal(typeof sdk.crm[group][name], "function", entry.sdk);
    }
  }
  for (const [path, methods] of Object.entries(previous.paths)) {
    for (const [method, operation] of Object.entries(methods)) assert.deepEqual(spec.paths[path][method], operation);
  }
  for (const [name, schema] of Object.entries(previous.components.schemas)) assert.deepEqual(spec.components.schemas[name], schema);
});

test("installed Lead cursor iteration sends preserved filters, headers and current client credential", async () => {
  const calls = [];
  await withServer((request, response) => {
    const url = new URL(request.url, "http://localhost");
    calls.push({ path: url.pathname, filters: url.searchParams.get("filters"), cursor: url.searchParams.get("cursor"), auth: request.headers.authorization, context: request.headers["x-active-profile"], version: request.headers["factuarea-version"] });
    const second = url.searchParams.has("cursor");
    json(response, { data: { data: [{ id: second ? otherId : id, version: second ? 8 : 7 }], has_more: !second, next_cursor: second ? null : "opaque second+cursor" } });
  }, async (baseUrl) => {
    const filters = JSON.stringify({ status: "open" });
    const page = await client(baseUrl).crm.leads.list({ filters, limit: 1 }, { headers: { "X-Active-Profile": "synthetic-context" } });
    assert.deepEqual((await page.toArray()).map((lead) => lead.id), [id, otherId]);
    assert.equal(calls.length, 2);
    for (const call of calls) assert.deepEqual({ ...call, cursor: undefined }, { path: "/v1/crm/leads", filters, cursor: undefined, auth: "Bearer fact_test_synthetic_A", context: "synthetic-context", version: "2026-06-01" });
    assert.equal(calls[1].cursor, "opaque second+cursor");
  });
});

test("installed CJS Pipeline iterator follows the owner's nested items envelope", async () => {
  let calls = 0;
  await withServer((request, response) => {
    calls++;
    const second = new URL(request.url, "http://localhost").searchParams.has("cursor");
    json(response, { data: { items: [{ id: second ? otherId : id, version: 1 }], has_more: !second, next_cursor: second ? null : "second" } });
  }, async (baseUrl) => {
    const page = await client(baseUrl, cjs).crm.pipelines.list({ limit: 1 });
    assert.deepEqual((await page.toArray()).map((pipeline) => pipeline.id), [id, otherId]);
    assert.equal(calls, 2);
  });
});

test("socket loss retains the exact original key and recovery performs GET only", async () => {
  const calls = [];
  await withServer((request, response) => {
    calls.push({ method: request.method, path: request.url, key: request.headers["idempotency-key"] });
    if (request.method === "POST") request.socket.destroy();
    else json(response, receipt, 200, { "X-Request-Id": "original-local-request", "Idempotent-Replayed": "true" });
  }, async (baseUrl) => {
    const sdk = client(baseUrl);
    let original;
    await assert.rejects(sdk.crm.knowledgeArticles.archive(id, { expected_version: 7 }, { idempotencyKey: key, humanConfirmed: true, maxRetries: 9 }), (error) => {
      assert.ok(error instanceof esm.CrmUnconfirmedWriteError);
      assert.equal(error.idempotencyKey, key);
      original = error.idempotencyKey;
      return true;
    });
    let context;
    assert.deepEqual(await sdk.crm.knowledgeArticles.receiptArchive({ idempotencyKey: original, onResponse: (response) => { context = response; } }), receipt);
    assert.equal(context.requestId, "original-local-request");
    assert.equal(context.headers.get("Idempotent-Replayed"), "true");
    assert.deepEqual(calls, [
      { method: "POST", path: `/v1/crm/knowledge/articles/${id}/archive`, key },
      { method: "GET", path: "/v1/crm/knowledge/receipts/knowledge_articles.archive", key },
    ]);
  });
});

for (const [status, ErrorType] of [[403, esm.AuthenticationError], [404, esm.NotFoundError], [409, esm.ConflictError], [422, esm.ValidationError], [429, esm.RateLimitError]]) {
  test(`installed ${status} preserves native error data and does not repeat a CRM write`, async () => {
    let calls = 0;
    const wire = { error: { type: "invalid_request_error", code: "synthetic_refusal", message: "Current request refused", request_id: "local-refusal", errors: [{ param: "expected_version", message: "Original version required", code: "invalid" }] } };
    await withServer((_request, response) => { calls++; json(response, wire, status, { "Retry-After": "17" }); }, async (baseUrl) => {
      await assert.rejects(client(baseUrl).crm.leads.update(id, { expected_version: 7 }, { idempotencyKey: key, maxRetries: 9 }), (error) => {
        assert.ok(error instanceof ErrorType);
        assert.equal(error.requestId, "local-refusal");
        assert.deepEqual(error.rawResponse, wire);
        if (status === 422) assert.deepEqual(error.fields, { expected_version: ["Original version required"] });
        if (status === 429) assert.equal(error.retryAfter, 17);
        return true;
      });
      assert.equal(calls, 1);
    });
  });
}

test("second-page revocation stops iteration and credentials stay isolated between installed clients", async () => {
  const calls = [];
  await withServer((request, response) => {
    const url = new URL(request.url, "http://localhost");
    calls.push(request.headers.authorization);
    if (request.headers.authorization.endsWith("_B")) json(response, { error: { type: "not_found_error", code: "resource_not_found", message: "Absent" } }, 404);
    else if (url.searchParams.has("cursor")) json(response, { error: { type: "permission_error", code: "permission_denied", message: "Revoked" } }, 403);
    else json(response, { data: { data: [{ id, version: 7 }], has_more: true, next_cursor: "next" } });
  }, async (baseUrl) => {
    const a = client(baseUrl);
    const b = client(baseUrl, esm, "fact_test_synthetic_B");
    await assert.rejects((await a.crm.leads.list()).toArray(), esm.AuthenticationError);
    await assert.rejects(b.crm.leads.show(id), esm.NotFoundError);
    assert.deepEqual(calls, ["Bearer fact_test_synthetic_A", "Bearer fact_test_synthetic_A", "Bearer fact_test_synthetic_B"]);
  });
});

test("pre-dispatch abort and normalization-prone original keys cause zero HTTP calls", async () => {
  let calls = 0;
  await withServer((_request, response) => { calls++; json(response, receipt); }, async (baseUrl) => {
    const sdk = client(baseUrl);
    for (const invalid of [" key", "key ", " "]) {
      await assert.rejects(sdk.crm.knowledgeArticles.archive(id, { expected_version: 7 }, { idempotencyKey: invalid, humanConfirmed: true }), /boundary whitespace/);
      await assert.rejects(sdk.crm.knowledgeArticles.receiptArchive({ idempotencyKey: invalid }), /boundary whitespace/);
    }
    const abort = new AbortController();
    abort.abort();
    await assert.rejects(sdk.crm.knowledgeArticles.archive(id, { expected_version: 7 }, { idempotencyKey: key, humanConfirmed: true, signal: abort.signal }), (error) => error instanceof esm.ConnectionError && !(error instanceof esm.CrmUnconfirmedWriteError));
    assert.equal(calls, 0);
  });
});
