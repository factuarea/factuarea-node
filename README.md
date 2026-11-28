# Factuarea Node.js / TypeScript SDK

[![npm](https://img.shields.io/npm/v/@factuarea/sdk.svg)](https://www.npmjs.com/package/@factuarea/sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Spec Sync](https://github.com/factuarea/factuarea-node/actions/workflows/spec-sync.yml/badge.svg)](https://github.com/factuarea/factuarea-node/actions/workflows/spec-sync.yml)

The official TypeScript SDK for the [Factuarea API](https://docs.factuarea.com) — Spanish e‑invoicing, VeriFactu, quotes, delivery notes and more.

It wraps the v1 REST API, including canonical contacts, with automatic retries, automatic idempotency keys, transparent cursor auto‑pagination, a typed error hierarchy, typed webhook verification and binary (PDF) downloads. Ships as dual ESM + CommonJS with full type declarations.

> **Status:** `0.x` (pre‑GA). The public surface is stable and SemVer‑protected, but minor breaking changes may occur before `1.0.0` (which tracks the API's GA event).

## Installation

```bash
npm install @factuarea/sdk
```

Requires **Node 20 or newer**. The SDK is runtime‑agnostic (built on the Web `fetch` standard) and also runs on Deno, Bun and Cloudflare Workers.

## Quickstart

```ts
import { Factuarea, type BusinessContact } from "@factuarea/sdk";

const factuarea = new Factuarea({ apiKey: process.env.FACTUAREA_API_KEY! });

// Company axis: every company resource hangs off `/v1/companies/{company}/…`,
// so the company id is the FIRST argument of the call. It is the `id` that
// `factuarea.account.show()` returns in `data.scope[].id` — never the tax ID.
const company = process.env.FACTUAREA_COMPANY_ID!;

const { data: contact } = (await factuarea.contacts.create(company, {
  name: "Cliente Demo SL",
  kind: "company",
  tax_id: "B12345674",
  roles: ["customer"],
})) as { data: BusinessContact };

// Create an invoice. Single-resource calls (create/show/update) return the API
// envelope `{ data, ... }`, typed from the contract; read `.data` to get the resource.
const created = (await factuarea.invoices.create(company, {
  // client_id is the invoice field; its value is the canonical contact UUID.
  client_id: contact.id,
  series_id: "01931b3e-7c4a-7f2e-9a8b-000000000001",
  issued_on: "2026-06-05",
  due_on: "2026-07-05",
  lines: [
    // Pass `tax_rate` (a percentage) or `tax_rate_id` (a tax UUID).
    { description: "Consulting", quantity: 1, unit_price: 1000, tax_rate: 21 },
  ],
})) as { data: { id: string } };
const invoice = created.data;

// List with transparent auto-pagination (list yields the resources directly).
for await (const inv of await factuarea.invoices.list(company, { status: "paid" })) {
  console.log((inv as { id: string }).id);
}

// Download a PDF: bytes when it is ready, a JSON status (`202`) while it renders.
const pdf = await factuarea.invoices.pdf(company, invoice.id);
if (pdf.kind === "binary") {
  await require("node:fs/promises").writeFile("invoice.pdf", pdf.toBuffer());
}
```

> **Server‑side only.** Your API key is a secret. Never ship it to a browser or a public client — use this SDK from your backend.

## Authentication & environments

Pass your API key to the constructor. **The key prefix selects the environment** — there is no separate flag:

| Prefix        | Environment | Effects                                              |
| ------------- | ----------- | ---------------------------------------------------- |
| `fact_test_…` | Sandbox     | Isolated test company; no real VeriFactu/email/webhooks |
| `fact_live_…` | Production  | Real data and side effects                           |

```ts
const sandbox = new Factuarea({ apiKey: "fact_test_…" });
sandbox.environment; // "test"

const prod = new Factuarea({ apiKey: "fact_live_…" });
prod.environment;    // "live"
```

### Configuration

```ts
new Factuarea({
  apiKey: "fact_live_…",        // required
  baseUrl: "https://api.factuarea.com/v1", // override for self-hosted/staging
  timeout: 60_000,              // per-request timeout in ms (default 60s)
  maxRetries: 2,                // retry attempts after the first try (default 2)
  factuareaVersion: "2026-06-04", // pinned API version header (default: this release's)
  defaultHeaders: {},           // extra headers on every request
});
```

The SDK pins the [`Factuarea-Version`](https://docs.factuarea.com/guides/versioning) header to the API version this release was built against, so the API's behaviour stays stable until you upgrade the SDK.

## Resources

Use `factuarea.contacts` for customer, supplier and lead identities. A contact can hold multiple roles, so creating a supplier relationship does not require duplicating an existing customer's identity. Sales documents still name their reference `client_id`, and purchases use `supplier_id`; both accept the canonical contact UUID with the corresponding active role.

Operations follow the [SDK method-naming contract](https://docs.factuarea.com). Other resources include `account`, `companies`, `managedAccounts`, `products`, `packs`, `promotions`, `invoices`, `quotes`, `proformas`, `deliveryNotes`, `purchaseInvoices`, `purchaseScans`, `purchaseScanEmails`, `fixedAssets`, `recurringInvoices`, `series`, `taxes`, `taxReports`, `vatRegisters`, `verifactu`, `events`, `eventCatalog`, `webhookEndpoints`, `projects`, `tasks`, `taskLabels`, `taskTimers`, `users`, `notifications`, `agenda`, `pdfTemplates`, `pdfCommercialIdentities`, `pdfTemplatePreviews`, `pdfArtifacts`, `faceSubmissions` and `transportDocuments`. Nested groups are available too, such as `factuarea.products.gallery.upload(...)`.

### Contacts

| Task | Method |
| --- | --- |
| Create, list, search, retrieve, update | `create`, `list`, `search`, `show`, `update` |
| Discover filter options | `options` |
| Assign/remove a role, change its status | `assignContactRole`, `removeContactRole`, `changeContactRoleStatus` |
| Customer/supplier preferences | `updateCustomerProfile`, `updateSupplierProfile` |
| Bank accounts | `updateBankAccounts` |
| Archive/restore the identity | `delete`, `restore` |
| Bulk archive/role status | `bulkArchive`, `bulkChangeContactRoleStatus` |
| Preview/import a CSV | `previewImport`, `import` |

```ts
// Reuse the same contact when it also becomes a supplier.
await factuarea.contacts.assignContactRole(company, contact.id, "supplier");
await factuarea.contacts.updateSupplierProfile(company, contact.id, { payment_terms_days: 30 });

// This only deactivates its customer role; its supplier role remains unchanged.
await factuarea.contacts.changeContactRoleStatus(company, contact.id, "customer", { status: "inactive" });

// delete archives the whole identity and preserves history. The API rejects
// archiving when blocking documents/contracts exist. Restore is reversible.
await factuarea.contacts.delete(company, contact.id);
await factuarea.contacts.restore(company, contact.id);
```

Filter `list` and `search` with `roles`, `tags`, `search` or `is_archived`. Arrays are serialized as `roles[]` / `tags[]` and kept across cursor pages. Use `roles: ["customer"]`, `roles: ["supplier"]`, `roles: ["lead"]` or `roles: ["none"]` for unassigned contacts. The public [Contact migration guide](https://docs.factuarea.com/guides/contact-migration) covers request fields, scopes and historical IDs.

`BusinessContact`, the contact list/import response types and contact request types are exported from `@factuarea/sdk`. Request bodies and single-resource results are typed from the contract; list items arrive as `unknown`, so cast them with the exported types.

### Account model

Every credential belongs to one **account**, and the account owns its tax IDs (NIF). The account axis hangs off `/v1/accounts/{account}/…`, so the account `id` is the FIRST argument of the call, exactly like the company on the company axis. It is the `id` that `factuarea.account.show()` returns in `data.account.id`. The NIF portfolio, the managed accounts, the NIF transfer and the account webhooks all live on this axis.

```ts
const account = process.env.FACTUAREA_ACCOUNT_ID!;

// The account's NIF portfolio: list, add and read invoicing statistics per NIF.
const nifs = await factuarea.companies.list(account, { limit: 50 });
await factuarea.companies.create(account, { name: "Mi Empresa SL", tax_id: "B12345674" });
await factuarea.companies.stats(account);

// Managed accounts: provision one for a client, then read it back.
await factuarea.managedAccounts.create({
  external_ref: "client-0042",
  plan: "emprendedor",
  tax_id: "B12345674",
  legal_name: "Cliente Demo SL",
});
for await (const managed of await factuarea.managedAccounts.list()) {
  console.log((managed as { id: string }).id);
}
await factuarea.managedAccounts.show(managedAccountId);
```

**Bulk import.** Importing accounts takes `multipart/form-data`, so the methods receive a standard `FormData` and the SDK sends it as is (it never adds a JSON content type). `accounts_file` is required, `customers_file` is optional, and the options travel as `options[...]` form fields. Preview first, then apply:

```ts
import { readFile } from "node:fs/promises";

const form = new FormData();
form.append("accounts_file", new Blob([await readFile("accounts.csv")], { type: "text/csv" }), "accounts.csv");
form.append("customers_file", new Blob([await readFile("customers.csv")], { type: "text/csv" }), "customers.csv");
form.append("options[send_email]", "false");

await factuarea.managedAccounts.imports.template(); // the CSV template
await factuarea.managedAccounts.imports.preview(form); // writes nothing
await factuarea.managedAccounts.imports.create(form);  // applies it
```

**NIF transfer.** The issuing account creates the transfer for one NIF, the receiving account accepts it with the secret it was given, and the issuer can revoke it while it is pending:

```ts
await factuarea.account.nifTransfers.create(account, { company_id: companyId, recipient_account_id: recipientAccountId });
await factuarea.account.nifTransfers.list(account);
await factuarea.account.nifTransfers.accept(recipientAccount, { secret: transferSecret });
await factuarea.account.nifTransfers.revoke(account, transferId);
```

**Account webhooks and request logs.** An account endpoint receives events of your own NIFs (`own`), of the accounts you manage (`managed`) or both (`all`). It needs a live key (`fact_live_…`):

```ts
await factuarea.account.webhooks.create(account, {
  url: "https://example.com/webhooks/factuarea",
  enabled_events: ["account.nif_added", "invoice.paid"],
  account_relationship: "all",
});
const endpoints = await factuarea.account.webhooks.list(account);
await factuarea.account.webhooks.rotateSecret(account, webhookId);
await factuarea.account.webhooks.deliveries.list(account, webhookId);
await factuarea.account.requestLogs.list(account);
```

The envelope of an account event carries `account`, `account_relationship` (`own` or `managed`) and `company_id` (`null` for an event of the account itself). Verify it with the same `verify` call as any other webhook, with the endpoint's own secret; the signature scheme is identical (see [Webhooks](#webhooks)).

### Migrating from `clients` and `suppliers`

The legacy `/v1/clients` and `/v1/suppliers` routes were retired from the public API on 2026-09-16, so the `clients` and `suppliers` resources were removed from the SDK in 0.6.0. Every operation has a `contacts` equivalent: filter by `roles: ["customer"]` or `roles: ["supplier"]` where the legacy resource implied the role, and use `contacts.stats`, `contacts.activities`, `contacts.bulkCreate`, `contacts.bulkDelete`, `contacts.import`, `contacts.verifyCensus`, `contacts.findByTaxId` and `contacts.findByExternalId` for the role-specific helpers. Legacy client/supplier IDs are not contact UUIDs; resolve them through the [Contact migration guide](https://docs.factuarea.com/guides/contact-migration) instead of assuming equality.

## Purchase scans

`purchaseScans` supports `create` (multipart batch), `list`, `show`, `stats`, `review`, `convert`, `duplicateResolution`, `retry`, `archive`, `restore` and `source` (binary). `purchaseScanEmails.list` returns inbound messages and attachment outcomes. Read operations require `purchase_invoices:read`, mutations `purchase_invoices:write`, and archive `purchase_invoices:delete`; the company's scanner/OCR entitlement must also be active.

Uploads take one multipart part per file, every part named `files[]` (the API accepts PDF, JPEG or PNG originals), with limits of 20 files per batch, 20.0 MiB per file and 100.0 MiB per batch. `create`, `retry`, `duplicateResolution`, `convert`, `archive` and `restore` require `Idempotency-Key`; the SDK generates one automatically when you do not pass `idempotencyKey` yourself. `review` does not require it.

```ts
import { readFile, writeFile } from "node:fs/promises";
import type { PurchaseScanUploadBatch, PurchaseScan } from "@factuarea/sdk";

const form = new FormData();
form.append("files[]", new Blob([await readFile("invoice.pdf")], {
  type: "application/pdf",
}), "invoice.pdf");
const { data: batch } = await factuarea.purchaseScans.create(company, form, {
  idempotencyKey: "purchase-upload-batch-001",
}) as { data: PurchaseScanUploadBatch };
console.log(batch.accepted, batch.rejected);

// Processing is asynchronous. Read the current state before editing.
const id = batch.accepted[0].id;
const { data: scan } = await factuarea.purchaseScans.show(company, id) as { data: PurchaseScan };
console.log(scan.status, scan.available_actions, scan.extraction, scan.issues);
const original = await factuarea.purchaseScans.source(company, id);
await writeFile("original.pdf", original.toBuffer());
```

An upload accepts up to 20 PDF/JPEG/PNG originals (20 MiB each, 100 MiB total). A partial rejection still returns `202`; if all files are rejected, `ValidationError.data` retains the batch result. Preserve the same idempotency key and file order when retrying that batch.

Use `purchaseInvoices.expenseCategories(company)` to discover company category IDs for the review field `expense_category`; category names are not accepted as identifiers. The list shows the active categories by default; pass `{ status: "archived" }` or `{ status: "all" }` to see the archived ones. Categories are created, renamed, archived and restored with `purchaseInvoices.expenseCategories.create`, `update`, `archive` and `restore` (scope `purchase_invoices:write`). A name cannot repeat another category of the company, ignoring case and counting the archived ones, and an archived category cannot be assigned to an expense.

Only edit when `can_save_review` is true. `review(company, id, { expected_version, fields, lines })` accepts partial field patches (`{ value: "..." }`), explicit `null` to clear, and line operations `update`, `add` (without `line_id`) or `remove`. Omitted values remain unchanged. Use the new returned version for the next mutation; a stale version returns `409`. On conversion failure, `ValidationError.fields` exposes the review fields that need correction.

`convert(company, id, { expected_version }, { idempotencyKey })` creates a **draft expense**, including its original attachment; it does not issue an invoice or mark the expense paid. Follow `purchase_invoice_id` to the created expense. EUR and resolved fiscal data are required. `retry` also starts a received document when automatic scanning is disabled. Respect `available_actions`; duplicate override and supplier creation are reserved for an interactive administrator. The public duplicate resolutions are `link_existing` (with `purchase_invoice_id`) and `archive`.

## Tasks and projects

`projects` and `tasks` cover the task workspace: projects with their board columns and custom fields, tasks with comments, relations, labels, attachments, time entries and links to documents or contacts, plus bulk changes. `taskLabels` manages the shared label catalog, `taskTimers` reads and stops the running timer, `users` lists the members you can assign, `notifications` reads the API key owner's notifications and `agenda` returns a combined calendar of due tasks, document due dates, tax deadlines and absences. Keys need the `projects:*`, `tasks:*`, `users:read` and `notifications:*` scopes. Writes send an `Idempotency-Key` like the rest of the SDK, and every list is a `Page`.

```ts
import type { Project, Task, TaskTimeEntry } from "@factuarea/sdk";

// Create a project and a task in it. `entity_link` links the task to an invoice,
// quote, contact… in the same call; `custom_fields` maps a field id to its value.
const { data: project } = (await factuarea.projects.create(company, { name: "Website", key: "WEB" })) as { data: Project };
const { data: task } = (await factuarea.tasks.create(
  company,
  {
    project_id: project.id,
    title: "Chase the unpaid invoice",
    priority: "high",
    due_on: "2026-10-15",
    entity_link: { type: "invoice", id: invoice.id },
  },
  { idempotencyKey: "chase-invoice-4711" },
)) as { data: Task };

// Log time on it: a closed period, or a live timer that you stop later.
await factuarea.tasks.timeEntries.create(company, task.id, {
  started_at: "2026-10-01T09:00:00+02:00",
  ended_at: "2026-10-01T10:30:00+02:00",
  description: "Called the customer",
  billable: true,
});
await factuarea.tasks.timer.start(company, task.id);
const { data: entry } = (await factuarea.taskTimers.stop(company)) as { data: TaskTimeEntry };
console.log(entry.duration_seconds);
```

`tasks.search` filters by `q`, `project_id`, `status`, `column_id`, `priority`, `assignee_id` (a member id or `me`), `label_id`, `due_before`, `due_after`, `completed` and `sort`, and follows the cursor across pages. `taskTimers.current(company)` resolves to `{ data: null }` when no timer is running. Deleting a board column that still holds tasks needs a destination: `projects.columns.delete(company, project.id, column.id, { move_to_column_id })`, otherwise the API answers `409 column_has_tasks`. `agenda.list(company, { from, to, sources: "tasks,invoice_due" })` takes its layers as a comma-separated string.

## Transport control documents (DeCA)

`transportDocuments` covers the electronic control document of Spanish public road freight (DeCA): drafts, optionally pre-filled from delivery notes, issuing, modifying during the service, closing and reopening, cancelling or marking it as superseded by the carrier's own document, and the copy for the driver. It is not a delivery note, an invoice or a VeriFactu record. Like every company resource, each call takes the company id as its first argument. Keys need the `transport_documents:read`, `:write`, `:transition` and `:delete` scopes, and `pdfs:read` for the PDF. Issuing, modifying, cancelling, superseding and sending are irreversible: pin an `idempotencyKey` so a retry never repeats them. See the [guide](https://docs.factuarea.com/guides/transport-documents).

```ts
import type { TransportDocument } from "@factuarea/sdk";

// A draft with one shipment per delivery note, then issue it: the next number of
// the DC series, version 1 of the PDF and a permanent public URL behind the QR.
const { data: draft } = (await factuarea.transportDocuments.create(
  company,
  {
    company_role: "shipper",
    carrier: { contact_id: carrier.id },
    delivery_note_ids: [deliveryNote.id],
    vehicle: { tractor_plate: "1234BCD" },
  },
  { idempotencyKey: "deca-draft-2026-118" },
)) as { data: TransportDocument };
await factuarea.transportDocuments.issue(company, draft.id, { idempotencyKey: "deca-issue-2026-118" });

// The copy for the driver: the PDF of the current version and the QR image.
const pdf = await factuarea.transportDocuments.pdf(company, draft.id);
const qr = await factuarea.transportDocuments.qr(company, draft.id, { format: "png" });
```

`transportDocuments.index` filters by `status`, `transport_date[gte]`, `transport_date[lte]`, `company_role`, `carrier_tax_id`, `delivery_note_id`, `q` and `sort`, and follows the cursor across pages. `pdf(company, id, { version })` returns the stored PDF of any version byte for byte, and `qr` returns SVG unless you ask for `format: "png"`. An issue that lacks data answers `422 transport_document_not_issuable` with the missing items in `error.details.missing`.

## Pagination

List methods return a `Page`, which is itself an async iterable. Iterate everything, or walk page by page:

```ts
const page = await factuarea.contacts.list(company, { roles: ["customer"], limit: 50 });

// (a) iterate all items across all pages
for await (const contact of page) {
  console.log((contact as BusinessContact).id);
}

// (b) page-by-page
page.data;       // items on this page
page.hasMore;    // boolean
page.nextCursor; // opaque cursor or null
const next = await page.getNextPage(); // Page | null

// (c) collect everything into an array
const all = await page.toArray();
```

The SDK manages cursors for you using the API's `next_cursor` / `has_more`.

## Automatic retries

Transient failures — `429` (rate limit), `5xx` and network errors — are retried automatically with exponential backoff and full jitter, honouring the `Retry-After` header. Deterministic client errors (e.g. `422` validation) are **never** retried and surface immediately. Tune with `maxRetries` (globally or per request).

## Idempotency

Every `POST` automatically gets an `Idempotency-Key` (UUID), so a retried request never double‑creates a resource. The same key is reused across the retries of one logical call. Override per request:

```ts
await factuarea.invoices.create(company, body, { idempotencyKey: "order-4711" });
```

## Typed errors

Errors map the API's error envelope to a typed hierarchy. Every error exposes `.code`, `.type`, `.requestId` and `.status`.

```ts
import {
  FactuareaError,
  ValidationError,
  AuthenticationError,
  NotFoundError,
  ConflictError,
  RateLimitError,
  ServerError,
  ConnectionError,
} from "@factuarea/sdk";

try {
  await factuarea.invoices.create(company, body);
} catch (error) {
  if (error instanceof ValidationError) {
    console.error(error.fields);     // { tax_id: ["NIF inválido"], … }
  } else if (error instanceof RateLimitError) {
    console.error(error.retryAfter); // seconds to wait
  } else if (error instanceof FactuareaError) {
    console.error(error.code, error.requestId);
  }
}
```

Your API key is **never** included in any error message, stack or property — only the `request_id` (safe to log and share with support).

## Webhooks

Verify the signature of an incoming webhook and get the typed event back. Pass the **raw request body** (a string), not a re‑serialized object:

```ts
import { Factuarea, WebhookSignatureError, SIGNATURE_HEADER } from "@factuarea/sdk";

const factuarea = new Factuarea({ apiKey: process.env.FACTUAREA_API_KEY! });

// Express, with express.raw({ type: "application/json" }) on the route:
app.post("/webhooks/factuarea", (req, res) => {
  try {
    const event = factuarea.webhooks.verify(
      req.body.toString("utf8"),
      req.headers[SIGNATURE_HEADER.toLowerCase()] as string,
      process.env.FACTUAREA_WEBHOOK_SECRET!,
    );
    // event is typed by its `type`
    if (event.type === "invoice.paid") { /* … */ }
    res.sendStatus(200);
  } catch (e) {
    if (e instanceof WebhookSignatureError) return res.sendStatus(400);
    throw e;
  }
});
```

Verification uses HMAC‑SHA256 with a constant‑time comparison and a configurable timestamp tolerance (default 5 minutes) to reject replays. It also accepts both signatures during a secret‑rotation grace window.

## Binary downloads

Endpoints that only ever answer with bytes (a ZIP, a Facturae XML) return a `BinaryResponse`:

```ts
const xml = await factuarea.invoices.facturae(company, invoiceId);
xml.contentType;     // "application/xml"
xml.toBuffer();      // Node Buffer
xml.toBlob();        // Blob (type preserved)
xml.body;            // raw ArrayBuffer
```

The VAT registers file, `vatRegisters.export(company, book, { year, file_format })`, is one of them: an `xlsx` workbook or a CSV, and `contentType` tells which.

Endpoints that can answer with bytes, a JSON status document or no body (`invoices.pdf`, `quotes.pdf`, `proformas.pdf`, `deliveryNotes.pdf`, `pdfArtifacts.download`, `pdfTemplates.assetGet`) return a `BinaryOrJsonResponse`. Narrow on `kind` before touching the result:

```ts
const pdf = await factuarea.invoices.pdf(company, invoiceId, undefined, { ifNoneMatch: cachedEtag });
switch (pdf.kind) {
  case "binary":       // 200: pdf.toBuffer(), pdf.contentType, pdf.etag
  case "json":         // 202: pdf.data, pdf.retryAfter (seconds), pdf.status
  case "not_modified": // 304: no bytes, keep your copy
}
```

`pdfTemplates.assetGet` answers with JSON metadata by default; ask for the stored bytes with `{ headers: { Accept: "image/png" } }`.

## Document templates

`pdfTemplates` (library, revisions, defaults, per-contact preferences, private images), `pdfCommercialIdentities` (shared brand), `pdfTemplatePreviews` and `pdfArtifacts` (prepare, read and download an exact PDF) are the library. Each sales document (`invoices`, `quotes`, `proformas`, `deliveryNotes`) adds `getPresentation`, `listPresentations`, `assignPresentation` and `revisePresentation`; `series` adds `getPdfTemplate` and `assignPdfTemplate`; `invoices.administrativeRevisions` revises the administrative centres. They live on the company axis like every company resource (`/v1/companies/{company}/pdf-templates`, `/v1/companies/{company}/invoices/{invoice}/presentation`…), so each method takes the company id first. See [`examples/document-templates.ts`](./examples/document-templates.ts).

```ts
const template = await factuarea.pdfTemplates.create(company, { name: "Clásica", description: null });
const impact = await factuarea.pdfTemplates.impact(company, template.id, { action: "publish" });
await factuarea.pdfTemplates.publishRevision(company, template.id, {
  expected_version: template.version,
  expected_impact_fingerprint: impact.impact_fingerprint,
});

// Pin it on one invoice: read the presentation, then write it back with its ETag.
let etag: string | null = null;
const state = await factuarea.invoices.getPresentation(company, invoiceId, { onResponse: (meta) => (etag = meta.etag) });
await factuarea.invoices.assignPresentation(
  company,
  invoiceId,
  { template_id: template.id, expected_version: state.data.selection_version },
  { ifMatch: etag ?? undefined },
);
```

`invoices.duplicate`, `quotes.duplicate`, `proformas.duplicate`, `deliveryNotes.duplicate`, `invoices.issue` and `invoices.faceSubmissions.submit` take an optional body before the request options (the template of the copy, or the version checks of the issue), and `invoices.facturae` takes an optional query (`submission_id`) in the same place.

- **Conditional requests.** Read the `ETag` with `onResponse: (meta) => meta.etag` and send it back verbatim as `ifMatch` on the write (`412` if stale, `428` if missing; the `expected_version` in the body is a separate check that answers `409`). `ifNoneMatch` asks for a `304` on the reads that support it.
- **Presence of fields.** What you write is what is sent: `null`, `""`, `[]`, `false` and `0` reach the wire as given; only `undefined` is omitted. Required-nullable fields (for example `template_id` in `assignPresentation`) must be present, `null` meaning "inherit" or "clear".
- **Accepting quotes and proformas.** With revisioned presentation enabled, the first acceptance sends the reviewed preview in `presentation_precondition`; once the document has a retained capture, the acceptance follows it, and `expected_presentation_uuid` (optional) cites the capture you reviewed: if it is no longer the current one the call throws `ConflictError` (`pdf_presentation_conflict` or `pdf_presentation_context_changed`) and nothing is written.
  ```ts
  await factuarea.quotes.accept(company, quoteId, { notes: "Accepted by phone", expected_presentation_uuid: reviewedPresentationId });
  ```
- **PDF failures.** A render that failed and can be retried is claimed again and comes back as another `202` (`kind: "json"`), so keep waiting `retryAfter`. A terminal failure throws `ServerError` with its `code`, such as `pdf_original_unavailable`, `pdf_original_corrupt`, `pdf_original_layout_unavailable` or `pdf_engine_profile_unavailable`.
- **Amounts** are strings (`"100.00"`); a number is a compile error.
- **Pagination.** The document-template lists use `page` / `per_page` and return the response as is; cursor pagination (`Page`) applies to the lists that declare a cursor.
- **No retries where a third party is reached.** `invoices.faceSubmissions.submit` and `faceSubmissions.cancel` are never retried, whatever `maxRetries` says; after a connection failure read the attempts instead of repeating.
- **Errors** keep `error.errors[]` (every failed field) in `.errors` and `error.details` in `.details`, besides `.code`, `.status`, `.requestId`, `.headers` and `.retryAfter`.
- **Cancelling.** Pass `signal` (an `AbortSignal`) in the request options: no further attempt is made and a `ConnectionError` is thrown. An abort after the server accepted a write does not undo it.

## Examples

Runnable examples live in [`examples/`](./examples):

- [`create-contact.ts`](./examples/create-contact.ts) — one identity with customer and supplier roles
- [`create-invoice.ts`](./examples/create-invoice.ts) — create a contact and use its UUID in a sales document
- [`create-task.ts`](./examples/create-task.ts) — create a project if it is missing and add a task to it
- [`list-invoices.ts`](./examples/list-invoices.ts)
- [`download-pdf.ts`](./examples/download-pdf.ts)
- [`document-templates.ts`](./examples/document-templates.ts) — template library, presentation with `ifMatch`, PDF `202`/`304`, FACe without retries
- [`verify-webhook.ts`](./examples/verify-webhook.ts)

## Supported runtimes & deprecation policy

| Runtime              | Status                         |
| -------------------- | ------------------------------ |
| Node 20              | ✅ supported (CI)              |
| Node 22 (LTS)        | ✅ supported (CI, recommended) |
| Node 24              | ✅ supported (CI)              |
| Deno / Bun / Workers | ✅ works (Web `fetch` based)   |

Minimum **Node 20**. The full support matrix, the Node-version policy and the
deprecation / breaking-change policy live in [`SUPPORT.md`](./SUPPORT.md).

## Versioning

This SDK follows SemVer and is aligned with the API's date-based
`Factuarea-Version`. Each release pins one `Factuarea-Version` and sends it on
every request, so the API's behaviour is stable until you upgrade the SDK —
upgrading is how you adopt a newer API version. The pinned value per release is
recorded in the [CHANGELOG](./CHANGELOG.md), and the full policy + version
mapping is in [`docs/VERSIONING.md`](./docs/VERSIONING.md). While in `0.x`, minor
versions may include breaking changes.

## Releases & spec sync

Releases are automated with [Changesets](https://github.com/changesets/changesets)
and published to npm via [Trusted Publishing (OIDC)](https://docs.npmjs.com/trusted-publishers)
with build provenance — see [`docs/RELEASING.md`](./docs/RELEASING.md). The
generated layer is kept in sync with the public OpenAPI spec automatically — see
[`docs/SPEC_SYNC.md`](./docs/SPEC_SYNC.md).

The **Spec Sync** badge above is when that check last ran, not when the repo was
last committed to: a check that finds nothing to sync leaves no commit. Click it
for the date of the latest run.

## Contributing & spec

The typed surface in [`src/generated/`](./src/generated) is generated from the OpenAPI spec; the hand‑written runtime lives in [`src/core/`](./src/core). The pinned spec is committed at [`spec/openapi.json`](./spec/openapi.json), copied byte for byte from the private export (provenance and SHA256 in [`docs/SPEC_SYNC.md`](./docs/SPEC_SYNC.md#pinned-spec)). Do not edit `src/generated/` or `src/resources/` by hand: copy the spec and run `npm run generate` (types with `openapi-ts`, then the wrappers with `scripts/build-resources.mjs`); fix the generator when a wrapper comes out wrong.

## License

[MIT](./LICENSE) © Factuarea
