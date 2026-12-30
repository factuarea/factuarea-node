# Changelog

## 0.23.0

### Minor Changes

- [#64](https://github.com/factuarea/factuarea-node/pull/64) [`fba9e3d`](https://github.com/factuarea/factuarea-node/commit/fba9e3d70f0aa4fc17023c0a868d39d30335d881) Thanks [@Chelu97](https://github.com/Chelu97)! - Read the documents above the plan limit and the price by tier of additional tax IDs and managed accounts. The pinned contract declares 1348 operations over 1079 paths, one more than the 1347 of the previous release. None is removed or renamed. While the SDK is in `0.x`, a contract that grows is a `minor`.

  **New method**

  - `account.documentOverage(account)` returns, for every tax ID in the scope of the credential, the documents counted in its annual window, the limit of its plan, the ones charged above it, the price of each one and the amount still to be settled, with the totals of those tax IDs. `mode` is `billable`, `blocked` (with its `reason`) or `off`. It needs the scope `account:read`.

  **Prices**

  Every amount in cents is without VAT.

  - `additionalNifSeats.status` and `additionalNifSeats.update` return `pricing`: the model (`flat` or `graduated`), the price tiers, the price of the next seat and the contracted seats by tier. `account.billing` returns the same object in `gestoria_seats.pricing`.
  - `additionalNifSeats.preview` returns `marginal_unit_amount_cents`, `tier_breakdown`, `released_tier_breakdown`, `monthly_saving_cents` and `estimated` when the change buys or reduces seats of a billed account. `companies.seatChargePreview` returns the first two and `estimated`.
  - `account.billing` returns `document_overage`: the units, the amount still to be settled, the day of the next settlement and the price of each plan in use. It is `null` when another account pays.
  - `managedAccounts` returns `welcome_offer`, the welcome discount in force or `null`, in `list`, `show`, `create`, `plan.update`, `accessLevel.update` and `management.end`.
  - `managedAccounts.provisioningPreview` accepts `tax_id`, to know whether that tax ID already had the welcome discount, and returns `pricing_model`, `welcome_offer`, `account_monthly_amount_cents` and `additional_nif_next_cents`.
  - `managedAccounts.plan.preview` returns `pricing_model` and `welcome_offer`. `managedAccounts.imports.preview` returns `cost.pricing_model`, and its rows, like those of `managedAccounts.imports.create`, `welcome_offer`.
  - `managedAccounts.plan.preview`, `managedAccounts.imports.preview` and `managedAccounts.imports.create` can answer `503` with the code `gestoria_seat_preview_unavailable` when the price cannot be calculated. In that case the import creates no account and charges nothing.
  - Account webhooks accept the event `account.document_quota_threshold_crossed`.

  **Changed value**

  `prorated_amount_cents` of `managedAccounts.plan.preview` can be negative, a credit, when `pricing_model` is `graduated`. Its type does not change.

  **Types**

  No published method, type or field is removed or changes its type. `AccountDocumentOverage`, `AdditionalNifPricing` and `AdditionalNifTierBreakdownRow` are exported from the package entry point. Two additions can stop TypeScript code from compiling:

  - The new response fields are always present, except those of `additionalNifSeats.preview`, so objects built by hand with the response types, such as test fixtures, need them.
  - `AccountEventType` gains a value, so an exhaustive check over it may need a new branch.

## 0.22.0

### Minor Changes

- [#62](https://github.com/factuarea/factuarea-node/pull/62) [`77545bc`](https://github.com/factuarea/factuarea-node/commit/77545bc5217bf8df326481d781a5f6c6a46ac1ca) Thanks [@Chelu97](https://github.com/Chelu97)! - Read the economic activities of a company and set which share of the VAT of an expense is deducted. The pinned contract declares 1347 operations over 1078 paths, one more than the 1346 of the previous release. None is removed or renamed. While the SDK is in `0.x`, a contract that grows is a `minor`.

  **New method**

  - `companyActivities.list(company)` returns the economic activities of the company, the archived ones included, in `data` and without pagination. It needs the scope `purchase_invoices:read`. Activities are managed in the app, and the list is empty until the company says there whether it deducts the VAT of its expenses or registers a second one.

  **Expenses**

  - `purchaseInvoices.create` and `purchaseInvoices.update` accept `activity_id`, `is_common_expense` (an expense shared by several activities) and, on each line, `vat_deductible_percentage`: the share of its VAT that is deducted in the VAT return (Modelo 303). All three are optional.
  - Every expense returns them, plus `common_vat_percentage`: the read-only percentage of a shared expense. On a line, `vat_deductible_percentage: null` means that nobody stated a share, and then `vat_deductible` decides.
  - `purchaseInvoices.list` filters by `activity_id` (an id, or `none`) and `is_common_expense`.
  - `create` and `update` can answer `422` with the codes `common_vat_percentage_required` and `vat_deductibility_conflict`, and with `business_rule_violation` and the subcode `invalid_expense_activity`. The SDK throws them as `ValidationError`.
  - Sending back the `documented_without_invoice` or `source_document` you read is now accepted. Changing them is still rejected with `400` `parameter_unknown`.

  **Corrected documentation**

  `deductible_percentage` of an expense is the share that is deductible in personal income tax (IRPF, Modelo 130). Its description said that it was the share of the input VAT, which it never affected. `line_vat_deductible` in the origin of a fixed asset is `true` when any part of the VAT is deductible, and the rest is included in the amortizable value.

  **Types**

  `CompanyActivity` is exported from the package entry point. The new response fields are always present, so TypeScript objects built by hand with the response types, such as test fixtures, need them.

## 0.21.0

### Minor Changes

- [#60](https://github.com/factuarea/factuarea-node/pull/60) [`eeb05e4`](https://github.com/factuarea/factuarea-node/commit/eeb05e4bea0424ed9ebc6a28359086abdf5e7570) Thanks [@fernandoc00](https://github.com/fernandoc00)! - Add the CRM resources. The pinned contract declares 1346 operations over 1077 paths, 178 more than the 1168 of the previous release. They are the CRM operations, including those of a contact with the Lead role, and the statistics of automations. None is removed or renamed. While the SDK is in `0.x`, a contract that grows is a `minor`.

  Access depends on the company's plan. Leads, activities and capture forms start at Esencial. Opportunities, pipelines, forecast, insights, sales goals, sales teams, saved views and stage guides start at Profesional.

  **New namespaces and methods**

  - Leads: `contacts.lead` (`show`, `update`, `qualify`, `disqualify`, `reopen`, `changeStage`, `assign`, `bulkUpdate`, `history`, `stats`, `export`, `recordConsent`, `previewErasure`).
  - People: `crm.contactPeople` (`list`, `show`, `create`, `update`, `archive`, `merge`, `previewMerge`, `previewNormalization`, `duplicates`, `interactions`, `options`, `setRelationships`).
  - Opportunities: `crm.opportunities` (`list`, `show`, `create`, `createResult`, `update`, `move`, `moveResult`, `close`, `reopen`, `setParticipants`, `bulkUpdate`, `export`, `timeline`, `trend`, `health`, `financialSummary`), `crm.opportunities.lines` (`create`, `createResult`, `update`, `updateResult`, `replace`, `replaceResult`, `delete`, `deleteResult`, `totals`), `crm.opportunities.quotes` (`preview`, `create`, `convertToInvoice`) and `crm.opportunities.documents` (`list`, `candidates`, `link`, `unlink`).
  - Pipelines: `crm.pipelines` (`list`, `show`, `create`, `update`, `archive`, `previewArchive`), `crm.pipelines.stages` (`save`, `reorder`, `archive`, `saveHealthConfiguration`), `crm.pipelines.lossReasons` (`save`) and `crm.stagePlaybooks` (`show`, `create`, `update`, `publish`).
  - Follow-up: `crm.activities` (`list`, `show`, `create`, `createResult`, `update`, `transition`, `logEmail`, `stats`, `responseSla`), `crm.activities.comments` (`create`), `crm.activities.attachments` (`show`, `upload`, `delete`) and `crm.taskLinks` (`list`, `create`, `update`, `unlink`, `availability`).
  - Capture: `crm.captureForms` (`list`, `show`, `save`, `prepareSave`, `saveResult`, `publish`, `reauthorize`, `rotateAccess`, `metrics`, `metricsSummary`) and `crm.captureSubmissions` (`list`, `show`, `submit`, `replay`).
  - Reporting: `crm.forecast` (`show`, `series`), `crm.insights` (`funnel`, `stageFlow`, `stalledOpportunities`), `crm.insights.exports` (`create`, `show`, `download`) and `crm.salesGoals` (`list`, `create`, `update`, `archive`, `progress`, `breakdown`, `series`, `drillThrough`).
  - Access: `crm.accessContext` (`show`), `crm.credentialContext` (`show`), `crm.accessPolicies` (`list`, `set`), `crm.salesTeams` (`list`, `show`, `create`, `update`, `archive`) and `crm.salesTeams.members` (`set`).
  - Custom fields: `crm.configuration` (`list`, `options`, `enableContactLifecycle`), `crm.configuration.fieldDefinitions` (`save`, `archive`), `crm.configuration.fieldOptions` (`save`) and `crm.configuration.values` (`show`, `preview`, `update`, `export`).
  - Data in and out: `crm.documents` (`list`, `show`, `upload`, `uploadVersion`, `download`, `rename`, `link`, `share`, `revokeShare`, `archive`, `restore`, `restoreResult`, `invoiceConversion`), `crm.imports` (`preview`, `apply`, `applyResult`, `show`, `recoveryPreview`), `crm.exports` (`request`, `show`, `download`), `crm.savedViews` (`list`, `show`, `create`, `createResult`, `update`, `updateResult`, `delete`, `deleteResult`, `records`), `crm.savedViews.exports` (`create`, `createResult`, `show`), `crm.makeWebhooks` (`prepare`, `attach`, `detach`) and `crm.makeWebhooks.deliveries` (`show`).
  - Automations: `automations.stats` (`show`).

  **Files**

  - Returned as `BinaryResponse`: `crm.documents.download`, `crm.exports.download` and `crm.insights.exports.download`.
  - Returned as `BinaryOrJsonResponse`: `crm.imports.show`, JSON by default and CSV with `report_format: "csv"` and `expected_version`.
  - Sent as `FormData`: `crm.activities.attachments.upload`, `crm.documents.upload` and `crm.documents.uploadVersion`.

  **Idempotency keys**

  The SDK sends an `Idempotency-Key` on every write, and `idempotencyKey` replaces it. Pass your own when you may need to look up a write whose response you lost: the `*Result` methods read it without repeating it. A spreadsheet import is applied with the key of its preview.

  **Types**

  The resource and request-body types of these operations are exported from the package entry point. Paginated listings yield `unknown` items, which those types describe.

  **Activity duration**

  `crm.activities.create` and `crm.activities.update` accept `duration_minutes` for calls, meetings and notes, and every activity returns it. It is `null` on tasks and emails.

  **Listings**

  Some CRM listings nest the page inside `data`. `page.data`, `hasMore`, `nextCursor` and iteration work as on any other listing, and `page.body` is the whole response, typed. `crm.salesGoals.list` and `crm.salesGoals.drillThrough` take `filters` as an object, sent as bracketed keys such as `filters[status]`.

  **Existing operations**

  No published method loses or newly requires a parameter. `contacts.assignContactRole` now accepts an optional body and `contacts.stats` optional query parameters, and both keep their previous call shape. Some types change with the contract:

  - Unions gain values: webhook and event types, automation actions, agenda item types, task link types and contact filters. Exhaustive checks over them may need a new branch.
  - `outstanding_principal` and `over_limit` of a bank loan, and `url` of a task upload link, can now be `null`.
  - `name` of `CreateBusinessContactV1Request` is optional. A contact that only has the Lead role can be created from an email or a phone number, and takes its name from it.
  - The body of `taxReports.generate130` accepts `cifra_negocios_referencia_centimos`, the net turnover that sets the rate of the instalment from 2027 on.
  - The `type` of `SendTestEventRequest` no longer lists `mandate.activated`, `mandate.cancelled` nor `mandate.expired`.

## 0.20.0

### Minor Changes

- [#58](https://github.com/factuarea/factuarea-node/pull/58) [`1106d9e`](https://github.com/factuarea/factuarea-node/commit/1106d9e44fbac157d5701a85503b8358fb7076e5) Thanks [@Chelu97](https://github.com/Chelu97)! - Add the banking and treasury resources. The pinned contract declares 1168 operations over 924 paths, 146 more than the 1022 of the previous release. All of them are banking, SEPA, treasury and payment operations, and none is removed or renamed. While the SDK is in `0.x`, a contract that grows is a `minor`.

  With a `fact_test_` key, banking and SEPA operations answer `403` `module_not_available_in_sandbox`. Access otherwise depends on the company's plan and active modules.

  Connecting a bank and ordering payments from it are not available yet: listing banks and starting a connection answer `422` with the subcode `provider_not_released`, and verifying payees and creating an order answer `422` `bank_payment_not_released`. Import the statement file instead, and pay suppliers with a SEPA remittance.

  **New namespaces and methods**

  - Accounts: `bankAccounts` (`list`, `show`, `create`, `update`, `setDefault`, `archive`), `collectionAccountAssignments` (`list`, `seriesAssign`, `seriesRemove`, `invoiceAssign`, `invoiceRemove`) and `bankPosition` (`show`).
  - Statements and movements: `bankStatements` (`list`, `show`, `importPreview`, `importConfirm`, `delete`), `bankTransactions` (`list`, `show`, `update`, `createManual`, `deleteManual`, `split`, `ignore`, `restore`, `export`, `allocations`, `reconciliationSuggestions`, `reconciliationSuggestionsDismiss`, `reconcile`, `unreconcile`, `categorize`, `suggestCategories`, `suggestions`, `createExpense`) and `bankTransactionAttachments` (`list`, `upload`, `download`, `delete`).
  - Connections: `bankInstitutions` (`list`), `bankConnections` (`list`, `show`, `sync`, `reauthorize`, `revoke`), `bankConnectionAuthorizations` (`create`, `show`) and `bankConnectionAccounts` (`list`, `link`, `unlink`).
  - Reconciliation and rules: `bankReconciliations` (`preview`), `bankReconciliationBatches` (`create`, `show`), `bankRules` (`list`, `show`, `create`, `update`, `reorder`, `delete`) and `bankRuleProposals` (`list`, `accept`, `dismiss`).
  - Detection and loans: `bankDetectionFindings` (`list`, `show`, `confirm`, `dismiss`), `bankInternalTransfers` (`list`, `show`), `bankSettlementGroups` (`list`, `show`), `taxReportPayments` (`list`, `show`) and `bankLoans` (`list`, `show`, `create`, `update`, `archive`, `earlyRepayment`, `schedulePreview`, `installments.list`, `installments.update`).
  - Treasury: `treasuryForecast` (`show`), `treasuryOverview` (`show`), `treasuryReports` (`position`, `realVsForecast`, `budgetVsActual`, `unreconciledAging`), `treasuryScenarios` (`list`, `show`, `create`, `update`, `delete`), `treasuryBudgets` (`list`, `show`, `create`, `update`, `delete`), `treasuryAlertRules` (`list`, `show`, `create`, `update`, `delete`), `treasuryScheduledItems` (`list`, `show`, `create`, `update`, `delete`) and `treasuryDetectedRecurrences` (`list`, `dismiss`, `restore`).
  - SEPA: `sepaCreditorIdentifiers` (`list`, `create`, `archive`), `sepaMandates` (`list`, `show`, `create`, `delete`, `evidence`, `pdf`, `recordEvidence`, `confirmB2b`, `revoke`, `signatureLink`, `signatureLinkGenerate`, `signatureLinkRegenerate`, `signatureLinkRevoke`, `signatureLinkSend`) and `sepaBatches` (`list`, `show`, `create`, `addItems`, `updateItem`, `removeItem`, `delete`, `issue`, `downloadFile`, `markSent`, `statusReport`, `close`, `cancel`).
  - Payments: `bankPayments` (`list`, `show`, `verifyPayees`, `create`, `approve`, `cancel`).

  **Files**

  - Returned as `BinaryResponse`: `bankTransactionAttachments.download`, `bankTransactions.export`, `sepaBatches.downloadFile` and `sepaMandates.pdf`.
  - Sent as `FormData`: `bankStatements.importPreview`, `bankStatements.importConfirm`, `bankTransactionAttachments.upload`, `bankLoans.create`, `bankLoans.schedulePreview` and `sepaBatches.statusReport`.

  **Idempotency keys**

  The contract requires `Idempotency-Key` on 34 of these operations. The SDK sends one automatically, as on every write, and `idempotencyKey` replaces it: `bankAccounts.archive`, `bankConnections.revoke`, `bankDetectionFindings.confirm`, `bankLoans.archive`, `bankLoans.earlyRepayment`, `bankLoans.schedulePreview`, `bankPayments.approve`, `bankPayments.create`, `bankReconciliationBatches.create`, `bankRules.delete`, `bankStatements.delete`, `bankStatements.importConfirm`, `bankStatements.importPreview`, `bankTransactionAttachments.delete`, `bankTransactionAttachments.upload`, `bankTransactions.createExpense`, `bankTransactions.deleteManual`, `bankTransactions.export`, `bankTransactions.reconcile`, `bankTransactions.suggestCategories`, `bankTransactions.unreconcile`, `sepaBatches.cancel`, `sepaBatches.close`, `sepaBatches.issue`, `sepaBatches.markSent`, `sepaBatches.statusReport`, `sepaMandates.revoke`, `sepaMandates.signatureLinkRegenerate`, `sepaMandates.signatureLinkRevoke`, `sepaMandates.signatureLinkSend`, `treasuryAlertRules.delete`, `treasuryBudgets.delete`, `treasuryScenarios.delete` and `treasuryScheduledItems.delete`.

  **Scopes**

  - Accounts and collection accounts: `bank_accounts:read` and `bank_accounts:write`.
  - Statements, movements, reconciliation, rules, detection and loans: `bank_transactions:read`, `bank_transactions:write` and `bank_transactions:export`.
  - Balances (`bankPosition.show` and `treasuryReports.position`): `bank_balances:read`.
  - Connections: `bank_connections:read`, `bank_connections:write` and `bank_connections:connect`.
  - Treasury: `treasury:read` and `treasury:write`.
  - SEPA: `sepa_mandates:read`, `sepa_mandates:write`, `sepa_batches:read` and `sepa_batches:write`.
  - Payments: `bank_payments:read` and `bank_payments:write`.

  Reading accounts, movements and connections, and writing connections, is for API keys only. Balances and the other scopes can also be granted by a user through a sensitive OAuth consent, except `bank_connections:connect`, `bank_payments:read` and `bank_payments:write`: those are privileged, neither `*` nor OAuth grants them, and only an API key that names them has them.

  **Types**

  The resource and request-body types of these operations are exported from the package entry point. Paginated listings yield `unknown` items, which those types describe.

  **Listings**

  Every `Page` now has `body`, the whole response of that page, for what a listing publishes next to its items: `(await factuarea.bankLoans.list(company, { include_summary: true })).body.summary`.

  **Existing operations**

  No published method changes its parameters, and `page.body` is typed on `account.connectReturnDomains.list`, whose result still fits a `Page<unknown>`. Responses gain values in their unions (webhook and event types, API key scopes, automation actions, integration providers and task link types), so exhaustive checks over them may need a new branch. In automation runs, `event_aggregate_id` and `event_payload` can now be `null`. Expenses gain `supporting_document_pending` and the `pending_supporting_document` filter, purchase scans gain `pending_expense_matching`, and converting a scan accepts `attach_to_purchase_invoice_id`.

## 0.19.1

### Patch Changes

- [#54](https://github.com/factuarea/factuarea-node/pull/54) [`e96b693`](https://github.com/factuarea/factuarea-node/commit/e96b6938bb3462bec32ab8f18d46b4686c65d869) Thanks [@Chelu97](https://github.com/Chelu97)! - Follow the published contract for contacts.

  - The role list of `contacts.import` and `contacts.previewImport` is now named `target_roles[]`. The earlier `target_roles` name stays in the types, marked as deprecated, so existing code keeps compiling.
  - Both methods send a `target_roles` form field as `target_roles[]`. Until now, repeating `target_roles` kept only its last role.
  - `contacts.create` and `contacts.update` accept `allow_duplicate_tax_id`, to confirm that another contact may keep the same tax ID. The type of `contacts.bulkCreate` includes it too, but the API ignores it there.

## 0.19.0

### Minor Changes

- [#52](https://github.com/factuarea/factuarea-node/pull/52) [`e3eecca`](https://github.com/factuarea/factuarea-node/commit/e3eeccacfb4ec6948cc72291de8a30b362205aee) Thanks [@Chelu97](https://github.com/Chelu97)! - Self-billing, purchase receipts and the VeriFactu XML. The pinned contract grows from 969 to 1022 operations over 815 paths (+53, none removed); in `0.x` a contract that grows is a `minor`.

  **New resources.** Five namespaces join the client, all on the company axis, so the company is the first argument of every call:

  - `selfBilledInvoices` (12 operations): invoices your company issues in the name of a supplier. `create`, `update`, `issue`, `send`, `annul`, `delete`, `acceptance` (the supplier's decision), `findByExternalId`, `list`, `show`, `pdf` and `verifactuGet`.
  - `selfBillingAgreements` (8): the agreement with each supplier, with `create`, `update`, `revoke`, `list`, `show`, `pdf` and `document.upload` / `document.download` for the signed copy. `selfBillingSettings` (`show`, `update`) and `selfBilling.policeRegister` complete the flow.
  - `purchaseReceipts` (11): purchases from private individuals documented without an invoice. `create`, `update`, `sign`, `issue`, `void`, `delete`, `findByExternalId`, `list`, `show`, `pdf` and `itpSummary` (the monthly ITP summary).

  **Operations on existing resources.**

  - `verifactu.records.xml`, `verifactu.events.xml` and `verifactu.records.xmlArchive` download the XML of a record, of an event and the signed archive of a period. `verifactu.requirementRemissions` (`create`, `preview`, `list`, `show`, `lines`) sends the signed NO VERI\*FACTU records to the AEAT in response to a requirement.
  - `contacts.logo` (`upload`, `search`, `accept`, `remove`) manages the logo of a contact.
  - `publicLinkRegenerate` on `invoices`, `quotes`, `proformas`, `deliveryNotes` and `salesOrders` replaces the secret of an active public link: the previous URL stops opening the document at once.
  - `invoices.refundsCreate` registers the refund of what was collected in excess on an invoice, and `purchaseInvoices.registerRefund` a refund from the supplier against an expense.

  **Fields added to existing objects.**

  - Invoices: advance invoices (`is_advance`, `advance`, and `ANTICIPO` lines with `advance_invoice_id` and `advance_invoice_number`), and `operation_regime` on create and update. `update` also accepts the correction fields of a corrective invoice.
  - Payments of invoices and expenses carry `kind` (`collection` or `refund`).
  - Public links carry `state` (`never_activated`, `active` or `revoked`), and quotes and pro formas `link_state`.
  - Expenses carry `documented_without_invoice` and `source_document`, the self-billing document that generated them.
  - VeriFactu records carry `chain_scope`, `generation_mode` and `self_billed_invoice_id`; the chain validation reports `all_chains_valid` and one entry per chain in `chains`; the configuration reports `certificate_source` and each certificate its `source`.
  - Contacts carry `logo`, products accept and return `barcode`, request logs carry `source` (`api` or `mcp`) and `tool`, and NIF transfers accept `accept_offer_package_loss` and `reduce_seats_on_accept`.
  - `deliveryNotes.send` no longer requires `email`.

## 0.18.0

### Minor Changes

- [#15](https://github.com/factuarea/factuarea-node/pull/15) [`ad7d27c`](https://github.com/factuarea/factuarea-node/commit/ad7d27c5d44cb2ecdb05cd37cf46950a640b3132) Thanks [@Chelu97](https://github.com/Chelu97)! - The omnichannel ERP and a browser entry point for the shopper lane. The pinned contract grows from 751 to 969 operations over 774 paths (+218, none removed); in `0.x` a contract that grows is a `minor`. The ERP is part of the Avanzado and Enterprise plans, and online stores (`stores`, Shopify and WooCommerce) of Profesional.

  **New resources.** Fourteen namespaces join the client, all on the company axis, so the company is the first argument of every call, for example `factuarea.salesOrders.list(company, ...)`:

  - `salesOrders` (39 operations): create, update, confirm, send, close, cancel and delete; `lines`; `bulkCreate`, `bulkStatus` and `bulkDelete`; `convertToInvoice`, `convertToDeliveryNote` and `convertToDeliveryNotes`; `servingPlan`; `buyer`, `shippingAddress` and `linkContact`; `publicLink`; `getPresentation`, `listPresentations`, `assignPresentation` and `revisePresentation`; `findByExternalId`, `stats`, `statuses`, `activities` and `pdf`. `quotes.convertToSalesOrder` and `proformas.convertToSalesOrder` start an order from those documents.
  - `purchaseOrders` (35): the same lifecycle on the buying side, with `receipts`, `receivingPlan`, `match`, `findBySupplierReference` and `markAsSent`. `purchaseReorderSuggestions` (`list`, `preview`, `accept`) proposes orders from the stock levels.
  - `goodsReceipts` (11): create, update, `post` and `cancel` a receipt, its `lines`, `bulkStatus`, `stats`, `statuses` and the printable `sheet`.
  - `warehouses` (19) with their `locations`, `default` and `markAsDefault`, and `warehouseStock` (5) for the opening stock of each warehouse. `stockAvailability` (4: `list`, `show`, `batch` and the `commitments` of an article), `stockReservations` (7, including `findByHolder` and `releaseByHolder`), `stockTransfers` (15: `dispatch`, `receive`, `preparation`, `lines`, `pdf`) and `stockMovements.list`, which follows the cursor and filters by `occurred_at[gte]` and `occurred_at[lte]`.
  - `returns` (16): `create`, `send`, `approve`, `reject`, `receive` and `refund` a return, with `origins`, `returnableLines`, `refundPreview`, `correctiveCandidates` and `pdf`. `carriers` (6) keeps the carriers of the shipments.
  - `storefront` (23) and `storefrontKeys` (7): the shopper lane (catalogue, prices, availability, sessions and orders) and the publishable credentials of a shop, with `create`, `rotateSecret` and `revoke`.

  **Operations on existing resources.** `deliveryNotes` gains the fulfilment flow (15 operations): `pickingQueue`, `pickingList` (`open`, `show`, `pdf`), `pickingLines.pick`, `packages`, `shipment`, `fulfilmentStatus.transition`, `packingList` and `shippingLabel`. `purchaseInvoices.match` adds `show`, `candidates`, `link`, `unlink`, `accept` and `reject`, and `purchaseInvoices.updatePayment` edits a registered payment. `stores.productLinks` lists and reads the links of a store's products, `products.bulkChannels` publishes or withdraws up to 50 products on the web channel in one call and `recurringInvoices.unskip` undoes the last skip of a recurring invoice.

  **Imports and downloads.** `warehouses`, `warehouseStock`, `salesOrders` and `purchaseOrders` share the same import flow: `importTemplate(company)`, `previewImport(company, formData)`, `import(company, formData)` and `imports.show` and `imports.errors` for the outcome. The templates, the per-row outcome files and the PDFs of the ERP (`salesOrders.pdf`, `purchaseOrders.pdf`, `stockTransfers.pdf`, `returns.pdf`, `goodsReceipts.sheet`, `pickingList.pdf`, `packingList` and `shippingLabel`) come back as a `BinaryResponse`. A path parameter that is a reserved word, such as `{return}` or `{package}`, becomes `returnParam` or `packageParam` in the signature; the URL keeps the name of the contract.

  **Idempotency and events.** The irreversible writes of the ERP declare `Idempotency-Key` and receive it automatically; pin an `idempotencyKey` so a retry never repeats them. The webhook and event catalog adds the families `sales_order.*`, `purchase_order.*`, `goods_receipt.*`, `fulfilment.*`, `return.*`, `stock_transfer.*`, `stock_reservation.*`, `warehouse.*` and `order.received`.

  **Tasks, transport documents, scanner and fields.** `tasks.linked` accepts 14 `entity_type` values, so a task can be linked to `sales_order`, `purchase_order`, `return_order`, `goods_receipt` and `stock_transfer`, next to the existing document and contact types. A transport control document (DeCA) names the origin warehouse of each shipment (`shipments[].origin_warehouse_id`) and `transportDocuments.create` can propose a draft from shipments and from stock transfers (`stock_transfer_ids`). The purchase scanner works with purchase orders (`fields.order_reference`, `fields.purchase_order_id`, `order_matching` and `purchase_order_id` on the conversion). Products expose `default_warehouse_id`, stock availability reports `in_transit_quantity` per warehouse, sales orders return `editable_sections` and `related_documents`, and a goods receipt records the rejected quantity of a line.

  **Every namespace is reachable from the client.** `Factuarea` extends the registry's own namespace interface, so a regenerated resource appears on the client in types and at runtime; the client exposes 85 namespaces.

  **`@factuarea/sdk/storefront`, a browser entry point of its own.** A second export with its own `fetch`-based transport, with no Node built-ins and nothing from `src/core/`, for the buyer lane: `FactuareaStorefront({ publishableKey, company, baseUrl?, timeout?, maxRetries?, defaultHeaders?, fetch? })`, with methods over `products` (images, options, presentations and variants), `categories`, `catalogSelections`, `prices`, `availability`, `sessions` and `orders` (buyer identity, checkout, payment confirmation and tracking). It takes a publishable `sf_pk_` credential and refuses an integrator credential at construction time, throwing `StorefrontCredentialError` with code `integrator_credential_in_browser` before it can emit a request. The tracking of an order lists every shipment with its stage and instants, and what is still pending.

  The pinned request version `2026-11-01` adds the value `paused` to the status of a store. `DEFAULT_FACTUAREA_VERSION` stays at `2026-06-01`; set `factuareaVersion: "2026-11-01"` to read it.

## 0.17.0

### Minor Changes

- [#47](https://github.com/factuarea/factuarea-node/pull/47) [`cf5160f`](https://github.com/factuarea/factuarea-node/commit/cf5160ff92824dbb0d17e22dd0c5112e3ffd761d) Thanks [@Chelu97](https://github.com/Chelu97)! - Expense categories you can manage, investment goods, the Modelo 130 filing mark and the VAT registers. The pinned contract grows from 736 to 751 operations (+15, none removed) and 16 existing operations change their documentation or their responses; in `0.x` a contract that grows is a `minor`.

  - New resource `fixedAssets` for the investment goods (bienes de inversión) that an expense line creates: `list` (a `Page`, filtered by `status`, `asset_type`, `purchase_invoice_id` and `search`), `show`, `create`, `update`, `dispose` and `delete`. Reads need `purchase_invoices:read`, `create`, `update` and `dispose` need `purchase_invoices:write`, and `delete` needs `purchase_invoices:delete`. `dispose` and `delete` are irreversible: pin an `idempotencyKey` so a retry never repeats them. The rates and amounts of the request bodies are typed `number | string`: `depreciation_rate`, `business_use_percent`, `amortizable_value` and `already_amortized_amount` in `create` and `update`, `sale_amount` in `dispose`, and `depreciation_rate` and `business_use_percent` in the `lines[].fixed_asset` block of `purchaseInvoices.create` and `update`. Send a number or a decimal string such as `"25.00"`.
  - Expense categories. `purchaseInvoices.expenseCategories(company)` keeps listing, with the same call shapes as before (`expenseCategories(company, config?)` and `expenseCategories(company, params?, config?)`), and now carries `create`, `update` (rename), `archive` and `restore`, all with the scope `purchase_invoices:write`. The member is one callable that also carries the methods of the group.

    ```ts
    await factuarea.purchaseInvoices.expenseCategories.create(company, {
      name: "Software",
    });
    await factuarea.purchaseInvoices.expenseCategories.archive(
      company,
      categoryId
    );
    ```

    - `ExpenseCategory` gains `archived_at` (`string | null`), always present. The list takes `status` in its params (`active` by default, `archived` or `all`), and `purchaseInvoices.list` takes `expense_category_id` (the category UUID, or `none` for the expenses without one; an unknown category, or one of another company, returns an empty page).
    - A name that another category of the company already has, ignoring case and counting the archived ones, answers `422` `expense_category_name_taken`. Assigning an archived category to an expense answers `422` `expense_category_archived`. Both are thrown as `ValidationError`.

  - Modelo 130 filing mark: `taxReports.markFiled`, `taxReports.reopenFiled` and `taxReports.filings` mark a quarter as filed, reopen it and list the marks (`year`, `quarter`). Marking and reopening need `tax_reports:write`, listing needs `tax_reports:read`. Marking declares the depreciation quotas of the quarter and freezes them; reopening makes them recalculable again. `422` answers carry `tax_report_already_filed`, `tax_report_filing_date_invalid`, `tax_report_not_fileable` or `tax_report_reopen_blocked` (`ValidationError`), and `tax_report_filing_not_found` is a `404` (`NotFoundError`).
  - Modelo 303 and Modelo 130 figures. The `totals` of the Modelo 303 in `taxReports.preview` gain `baseInversion` and `cuotaInversion` (boxes [30] and [31], in cents). The Modelo 130 generated through the API keeps its fields, and its `[02]` now also adds the depreciation quotas of the assets used in the activity; the breakdown of that sum is shown in the Factuarea app, not in the API.
  - New resource `vatRegisters` for the VAT registers. `book` is `issued`, `received` or `investment_goods`. `summary(company, book, params)` takes `year`, `quarter` and `accumulated`; `export(company, book, body)` takes `year`, `quarter` and `file_format`, and returns the file as a `BinaryResponse` (`contentType`, `toBuffer()`, `toBlob()`). Both need `tax_reports:read`. With `xlsx` (the default) the file is one workbook with the sheets `EXPEDIDAS`, `RECIBIDAS` and `BIENES-INVERSIÓN` (the last one only when it has rows) and `book` is only validated; with `csv` it holds the book named in the path.
  - Expenses carry the classification and the assets of their lines. `PurchaseInvoice` gains `operation_class_source` (`'explicit' | 'supplier_country' | 'default' | null`; `null` on the expenses that already existed) and `PurchaseInvoiceLine` gains `fixed_asset` (`PurchaseInvoiceLineFixedAsset | null`). Both are always present, also in the `data.object` of the expense events and webhook deliveries.
    - `purchaseInvoices.create` and `update` accept `lines[].fixed_asset`: the block creates, updates or deletes the asset of that line. Send the asset `id` back to keep updating the same asset; resending a line without the block removes its asset, and an update that sends no `lines` keeps them.
    - When `operation_class` is omitted on creation, the class is no longer always `corriente`: it is proposed from the supplier's country and tax identification, and `operation_class_source` says where it came from. On update, omitting it keeps the stored class, and an explicit `null` stores `corriente` with the source `default`.
    - A `422` about the `lines[].fixed_asset` block names the line in `error.line_index`, which every `FactuareaError` already exposes as `lineIndex` (zero-based); `error.param` names the field as before.
    - Deleting, annulling, returning to draft or removing the line of an expense whose asset has quotas declared in a Modelo 130 answers `422` `purchase_invoice_has_declared_fixed_asset_quotas`. In the bulk delete it is one of the failed items.- `purchaseInvoices.update` and `taxReports.markFiled` document a `409` `resource_conflict` (thrown as `ConflictError`): another request was reserving identifiers for the same kind of record at that moment, nothing was written, and the request can be sent again after a few seconds.
  - `invoices.exportExcel` adds four columns after the existing ones (per invoice, columns 14 to 17; per line, 18 to 21): «País», «Tipo de identificación», «NIF / identificador» and «Calificación del IVA». The amounts of the `xlsx` are numbers now; in `csv` they stay text with the Spanish format.
  - Type level: `PurchaseInvoice` now requires `operation_class_source`, `PurchaseInvoiceLine` requires `fixed_asset` and `ExpenseCategory` requires `archived_at`. Code that builds those objects by hand (test fixtures, mocks) has to add them; code that only reads API responses is unaffected.

## 0.16.0

### Minor Changes

- [#44](https://github.com/factuarea/factuarea-node/pull/44) [`0fcd5e3`](https://github.com/factuarea/factuarea-node/commit/0fcd5e30d7a6549c51837923e453e9b0f17c5485) Thanks [@github-actions](https://github.com/apps/github-actions)! - Stripe charge rules carry the cause of exemption, and an invoice reports its rectification chain. The pinned contract keeps its 736 operations (none added, none removed); in `0.x` a contract that grows is a `minor`.

  - Stripe charge rules: a rule that invoices at a 0 % VAT rate can carry the cause of exemption (`E1` to `E6`) or non-subjection (`N1`, `N2`) that the invoice lines it produces will show.
    - `ChargeRule` exposes `exemption_reason` (`'E1' | 'E2' | 'E3' | 'E4' | 'E5' | 'E6' | 'N1' | 'N2' | null`), always present in the responses of `stripeAutoinvoicing.accounts.chargeRules.list`, `create` and `update`.
    - `ChargeRuleRequest`, the body of `chargeRules.create` and `update`, accepts `exemption_reason` (`string | null`), optional: only with `outcome` `invoice` and `vat_rate` 0. With any other VAT rate, without `vat_rate`, with `do_not_invoice` or with a value outside the list, the API answers `422` `charge_rule_invalid` with `error.param` = `exemption_reason`, thrown as `ValidationError`. Omitted or `null` means no cause. Replacing a rule sends every field again, so omitting `exemption_reason` clears the stored cause.
  - Invoices follow their rectification chain. `Invoice` gains three fields, always present:
    - `superseded_by` (`{ id: string; number: string } | null`, a new generated type `InvoiceSupersededBy`, reachable as `NonNullable<Invoice["superseded_by"]>`): the corrective invoice (corrective by substitution) that replaced this one for collection purposes. The original is not voided, but it no longer demands payment.
    - `credited_amount` (`string`, two decimals, `"0.00"` when none applies): what the credit notes of the chain deduct from what the invoice demands.
    - `inherited_paid_amount` (`string`, two decimals, `"0.00"` when none applies): payments registered on the original invoice that count towards a corrective invoice by substitution. It is included in `paid_amount`; the payments stay listed on the original.
  - The meaning of `paid_amount` and `pending_amount` changes, not their type: they are now the amounts along the rectification chain. On a live invoice `pending_amount = total_to_pay - credited_amount - paid_amount`; an original replaced by a corrective invoice reports `0.00` for both. The old invariant `paid_amount + pending_amount === total` no longer holds when there are credit notes or a replacement. `payments.total` and `payments.pending` mirror them.
  - New `422` answers, with no change to the signatures:
    - `invoices.paymentsCreate` answers `business_rule_violation` with subcode `invoice_not_payable` (a status that takes no payments, such as a draft) or `invoice_superseded_by_corrective` (register the payment on the corrective invoice). Both are thrown as `ValidationError`; the `subcode` property of the error tells them apart.
    - `invoices.reminderPreview` and `invoices.sendReminder` answer `reminder_not_applicable` when no reminder can be sent: the invoice was replaced by a corrective invoice (remind from the corrective) or nothing is outstanding after its corrective invoices.
  - Type level: `Invoice` and `InvoiceWritable` now require `superseded_by`, `credited_amount` and `inherited_paid_amount`, and `ChargeRule` requires `exemption_reason`. Code that builds those objects by hand (test fixtures, mocks) has to add them; code that only reads API responses is unaffected.

## 0.15.0

### Minor Changes

- [#42](https://github.com/factuarea/factuarea-node/pull/42) [`bb6773c`](https://github.com/factuarea/factuarea-node/commit/bb6773c8ad9d09f3ccc8d6f90dd6fab08eff5215) Thanks [@Chelu97](https://github.com/Chelu97)! - The legacy client events are retired and the contact types follow the contract. The pinned contract keeps its 736 operations (none added, none removed). In `0.x` a breaking change travels in a `minor`.

  - Breaking: the four `client.*` events are gone. `client.created`, `client.updated`, `client.deleted` and `client.metadata_changed` leave `EventData`, `WebhookEventPayload` and every list of event names: the `enabled_events` of `webhookEndpoints.create`, `update`, `list`, `show` and `rotateSecret` and of `account.webhooks.create` and `update`, and the `type` of `webhookEndpoints.testEvent` and `account.webhooks.test`. Use `contact.created`, `contact.updated` and `contact.deleted`, with their `EventDataContact*` and `WebhookEventPayloadContact*` types. There is no `contact.metadata_changed`: a change of the metadata or notes of a contact arrives as `contact.updated`. The rest of the `contact.*` family (`archived`, `restored`, `role.*`, `customer_profile.updated`, `supplier_profile.updated`) does not change.
  - Breaking: removed types. `Client`, which the package root exported, is replaced by `BusinessContact`. The generated `Address`, `BankAccount`, `BicString`, `IbanString`, `PaymentPreferences`, `EventDataClient{Created,Updated,Deleted,MetadataChanged}` and `WebhookEventPayloadClient{Created,Updated,Deleted,MetadataChanged}` go with it; none of them was exported from the package root.

    ```ts
    import type { BusinessContact } from "@factuarea/sdk";
    ```

  - Breaking, type level: `AlternativeId`, the `alternative_id` of a `BusinessContact`, no longer declares `object` and its `type` is one of `nif_iva`, `passport`, `country_id`, `residence_certificate`, `other_document` and `not_registered`. `tax_id_foreign` and `national_id` leave the union: they are accepted on input only. The API never returned `object` or those two values, so only code that read `alternative_id.object` or compared `type` with them stops compiling.
  - `contacts.create`, `contacts.update` and `contacts.bulkCreate` accept `alternative_id` (`{ type, value, country_code }`), the shape `contacts.show` returns, so a foreign contact can be read and sent back unchanged. The flat `alternative_id_type`, `alternative_id_value` and `alternative_id_country_code` keep working.
  - Published limits of a contact: `address.line_2` 100 (was 255), `address.postal_code` 10 (was 20), `alternative_id_value` 50 (was 100) and `bank_accounts[].bic` 11 (was 20; 8 or 11 characters). The server already enforced them and the SDK does not check lengths. A longer value answers `422` `invalid_param_value` with the field in `error.param`, thrown as `ValidationError`: `address.line_2` and `address.postal_code` used to answer `500` (`ServerError`), and `alternative_id_value` and the BIC used to answer `422` with another `code` and `subcode` (`alternative_id_value_invalid`, `bank_account_bic_invalid`), so a branch on that `subcode` must read `error.param` instead.
  - `contacts.findByTaxId` accepts the tax ID with spaces, hyphens or dots. `contacts.import` and `contacts.previewImport` normalise the tax ID before looking for duplicates and report `value_too_long` with the new limits. The documentation of `quotes.accept` now says what the API already did: a quote whose `valid_until` has passed can still be accepted.
  - Nine error codes leave the catalog: `client_has_documents`, `client_import_too_large`, `client_requires_tax_identity` and `supplier_has_documents` (they belonged to the `/v1/clients` and `/v1/suppliers` routes, retired on 2026-09-16) and `forge_webhook_signature_invalid`, `invalid_pdf_artifact_fingerprint`, `invalid_task_reference`, `quote_expired` and `webhook_endpoint_degraded`, which the API never returned. `FactuareaError.code` is a `string`: nothing changes at compile time.
  - Also in this sync, from contract changes published since `0.14.0`:
    - A promotion item carries `variant_id` (`string | null`): always present in `PromotionItem`, optional on the items of `promotions.create` and `promotions.update`.
    - `NifTransfer` and `NifTransferWithSecret` gain `recipient_member` (`{ id } | null`).
    - `environment` is typed `'production' | 'sandbox'` (was `string`) in `VeriFactuConfig` and `VeriFactuRecord`, and the `environment` and `auto_transmit` of `verifactu.settings.update` are marked deprecated.
    - `warning_codes` in the response of `quotes.convert`, `proformas.convert` and `deliveryNotes.convert` is typed `Array<'zero_rate_line_without_exemption'>` (was `Array<string>`).
    - Optional objects of request bodies also accept `null`: `customer_profile` and `supplier_profile` (`contacts.create`), `options` and `payment` (`invoices.create`), `channels` and `seo` (`products.create`, `products.update`), `auto_delivery` (`recurringInvoices.create` and `update`, `invoices.createRecurring`) and `carrier`, `shipper` and `vehicle` (`transportDocuments.create`, `update` and `modify`).
    - The responses of `employees.stats`, `series.stats` and `workSchedules.stats` are the named generated types `EmployeeStats`, `SeriesStats` and `WorkScheduleStats`, with the same fields. `products.gallery.upload` documents `402` and `503`.
    - Filters that take several values (`roles[]`, `direction[]`, `method[]`, `status_range[]`, `statuses[]`) are arrays in the generated query types. Resource methods take `params` untyped, so calls do not change.

## 0.14.0

### Minor Changes

- [#38](https://github.com/factuarea/factuarea-node/pull/38) [`0cdbd8b`](https://github.com/factuarea/factuarea-node/commit/0cdbd8b2670df882c5f5b2363f40dec01f06f569) Thanks [@Chelu97](https://github.com/Chelu97)! - Every generated resource is a property of the client. The client listed its resources by hand, so 36 of the 69 resources the SDK generates were unreachable, among them the `packs`, `promotions` and `additionalNifSeats` announced in `0.13.0`. They are all reachable now, and a resource that a later spec sync adds is exposed as soon as it is generated:

  `absenceBalances`, `absenceCalendar`, `absencePolicies`, `absenceRequests`, `absenceTypes`, `additionalNifSeats`, `automations`, `developers`, `emails`, `employeeBatches`, `employeeInvitations`, `employeeSeatOfferRedemptions`, `employeeSeats`, `employees`, `gestoria`, `gestoriaSeatOfferRedemptions`, `holidays`, `integrations`, `monthlyTimeRecordCloses`, `packs`, `paymentMethods`, `payouts`, `payrollExportFormats`, `presence`, `priceLists`, `promotions`, `shopify`, `stores`, `stripeAutoinvoicing`, `taxCatalog`, `timeBalances`, `timeCorrections`, `timeEntries`, `timeTrackingSettings`, `woocommerce` and `workSchedules`.

  ```ts
  await factuarea.packs.list(company);
  await factuarea.employees.list(company);
  ```

## 0.13.0

> The new resources of this release (`packs`, `promotions`, `additionalNifSeats`) are not properties of the client until `0.14.0`.

### Minor Changes

- [#35](https://github.com/factuarea/factuarea-node/pull/35) [`3c9c6bd`](https://github.com/factuarea/factuarea-node/commit/3c9c6bd1e59c43ce24a5f9f42631b4f15ab1ff9d) Thanks [@Chelu97](https://github.com/Chelu97)! - Packs, promotions, products on the web and account seats. The pinned contract grows from 714 to 736 operations (+22, none removed); it is the same document the PHP SDK pins since `0.9.0`.

  - New resources on the client: `packs` (`list`, `show`, `create`, `update`, `archive`, `restore`, `delete` and `priceBreakdown`, plus `packs.images` with `upload`, `update` and `delete`) and `promotions` (`list`, `show`, `create`, `update`, `cancel` and `delete`). `products.bulkChannels` publishes or withdraws products on the web in bulk, `additionalNifSeats` (`status`, `preview`, `update`) manages the additional tax ID seats of an account, and `employeeSeats.update` sets the contracted employee seats.

    ```ts
    await factuarea.packs.list(company);
    await factuarea.promotions.create(company, body);
    ```

  - Products on the web: `Product` gains `slug`, `summary`, `seo`, `channels`, `availability`, `previous_slugs`, `promotion`, `sale_price` and `sale_price_from`; variants, presentations and configurations gain the active `promotion` and `sale_price`, and resolved prices the `promotion` and the `regular_unit_price` it discounts. `products.list` and `products.show` accept `date` (the day the promotion is resolved for) and `view` (`storefront` returns only what a web shop may show) in their params; `products.list` also filters by `channel`, `slug` and `updated[gte]`/`updated[lte]`, and `date` reaches search, variants, presentations, configurations and the price resolution. The contract also documents a conditional `304` on both, which these JSON methods do not handle yet: do not pass `ifNoneMatch` to them.
  - Document lines of invoices, quotes, proformas and delivery notes carry `pack_group` (the pack a line belongs to, or `null`); recurring invoice lines accept it. Price lists filter by `updated[gte]`/`updated[lte]` and document a `409` on update, delete and item writes. The seat charge previews and the employee batch quote gain the seats to buy, the free seats used and the pending reduction they cancel; offer quotes gain `minimum_quantity` and `target_quantity`. `ConnectedAccount` gains `email_invoice_to_payer`. `companies.deactivate` and `companies.delete` no longer document a `409`. New event types: `pack.*`, `promotion.*`, `price_list.*` and `product.deleted`.
  - Breaking: `employeeSeats.cancel` gains an optional `body` before the request options, so a call that passed the options second must pass `undefined` first.
  - Type-level changes, so code that compiled against `0.12.0` may need a fix:
    - Request bodies: `quantity` is required on the lines of `invoices.update`, `quotes.update`, `proformas.update`, `deliveryNotes.update` and `recurringInvoices.update`; `quantity` and `tax_rate` on the lines of `purchaseInvoices.update`; `description`, `quantity` and `unit_price` on the lines of `invoices.corrective`; and `type` on the `declared_measure` of the shipments of `transportDocuments.create`, `update` and `modify`.
    - `Product` fields that the `storefront` view omits are optional: `price`, `stock`, `is_active`, `is_in_stock`, `is_low_stock`, `low_stock_threshold`, `manage_stock`, `supplier_offer_count`, `supplier_offers`, `preferred_supplier_offer_id`, `catalog_availability_mode`, `presentations`, `variants`, `option_groups`, `configurations`, `metadata` and `created_at`.
    - Some request fields stop being required (the `business_references` and `delivery_notes_references[].date` of invoice lines, the `publication_context` of the public link updates, the price resolution targets and the `package_quantity` of purchase measurements): code that sends them keeps compiling.

## 0.12.0

### Minor Changes

- [#33](https://github.com/factuarea/factuarea-node/pull/33) [`4181200`](https://github.com/factuarea/factuarea-node/commit/418120062188849e49626334cd16c9192eab966c) Thanks [@Chelu97](https://github.com/Chelu97)! - Runtime support for conditional requests, asynchronous PDF output and non-retried operations.

  - Request options `ifMatch` and `ifNoneMatch` (in `RequestConfig`) send `If-Match` / `If-None-Match` verbatim.
  - New per-request `onResponse(meta)` callback exposes `status`, `headers`, `requestId`, `etag`, `retryAfter` and `idempotentReplayed` of the final response, successful or not. Errors now carry `headers` and `retryAfter` (also on 503).
  - New `noRetry` request option, and operations that reach a third party (FACe submission and cancellation, or any operation the spec marks `x-no-retry`) are never retried automatically.
  - Operations that answer with bytes, a JSON status document (`200`/`202`) or `304` (`invoices.pdf`, `quotes.pdf`, `proformas.pdf` and `deliveryNotes.pdf`) now return `BinaryOrJsonResponse`, a union to narrow on `kind` (`"binary"`, `"json"` or `"not_modified"`). Previously a `202` was returned as a `BinaryResponse` holding the JSON bytes.
  - Request bodies are typed with the generated types instead of `unknown` (for example `series.update`). This is a type-level change: calls that passed a body the spec does not describe now need a cast.

- [#33](https://github.com/factuarea/factuarea-node/pull/33) [`4181200`](https://github.com/factuarea/factuarea-node/commit/418120062188849e49626334cd16c9192eab966c) Thanks [@Chelu97](https://github.com/Chelu97)! - Document templates, per-document presentation and exact PDFs, on the company axis. The pinned contract grows from 664 to 714 operations (+50, none removed), and every new method takes the company `id` first, like the rest of the company resources since `0.11.0`.

  - New resources on the client: `pdfTemplates` (library, revisions, impact, defaults, per-contact preferences and private images, with a bytes-or-JSON `assetGet`), `pdfCommercialIdentities` (shared brand), `pdfTemplatePreviews` and `pdfArtifacts` (`prepare`, `render`, `show` and a `download` that returns `BinaryOrJsonResponse`). `faceSubmissions` (`show`, `cancel`) is now a property of the client too.
  - Shared brand for dark backgrounds and brand size: a `PdfCommercialIdentityRevision` carries `logo_dark_asset_id`, `brand_image_dark_asset_id` (`string | null`), `dark_background_fallback` (`"silhouette" | "plate"`) and `brand_size` (`"small" | "medium" | "large"`). The four fields are always present in responses and optional in `pdfCommercialIdentities.create`, `pdfCommercialIdentities.publishRevision` and the unsaved identity of `pdfTemplatePreviews.create`. In a template configuration, `branding.size` also accepts `"inherit"` (the default for new templates), which takes the `brand_size` of the commercial identity, or `medium` without one.
  - `invoices`, `quotes`, `proformas` and `deliveryNotes` gain `getPresentation`, `listPresentations`, `assignPresentation` (conditional: pass the `ETag` as `ifMatch`) and `revisePresentation`. `series` gains `getPdfTemplate` and `assignPdfTemplate`, and `invoices.administrativeRevisions` gains `index` and `store` for the administrative centres.

    ```ts
    await factuarea.pdfTemplates.list(company);
    await factuarea.invoices.getPresentation(company, invoiceId);
    ```

  - Layout options in the template `configuration` (schema_version 2): `typography.zone_scale` (`body`, `lines`, `legal`: `"s" | "m" | "l"`), `typography.highlight` (`"brand" | "ink"`), `surface`, `page.density` (`"standard" | "compact"`), `branding.size` also accepts `"xl"`, the `total_with_tax` column, `sections.privacy_text` and `sections.general_terms` per language, and the legal-notice placement: `legal_footer.notices_placement` (`"after_content" | "page_bottom"`, default `after_content`) and `sections.show_generic_privacy_notice` (`boolean`, `false` for a new template and `true` for an imported one; it is not printed when the template has its own `privacy_text`).
  - Preview form: `PdfPreviewForm` accepts the invoice header `exemption_reason`, and its line `unit_price` also accepts a decimal string with up to 4 decimals. The writes that set the legacy `pdf_template` or `accent_color` on a company that already works with the template library document a `409` `pdf_main_template_required` (choose a main template in the library and repeat).
  - Resource methods return the generated success type (`Promise<…Responses[200 | 201]>`) instead of `unknown`, and binary and multipart operations type their request body. This is a type-level change: code that cast the result keeps compiling, code that assigned it to an incompatible type needs a fix.
  - Breaking: seven existing methods gain an optional argument before the request options, so a call that passed the options in third place must pass `undefined` first.

    | Method                                                                                     | New argument                                                                                      |
    | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
    | `invoices.duplicate`, `quotes.duplicate`, `proformas.duplicate`, `deliveryNotes.duplicate` | `body` (`pdf_template_id` of the copy; invoices also take the version checks of the presentation) |
    | `invoices.issue`                                                                           | `body` (version checks of the presentation that is issued)                                        |
    | `invoices.faceSubmissions.submit`                                                          | `body` (`submission_id`)                                                                          |
    | `invoices.facturae`                                                                        | `params` (`submission_id`)                                                                        |

  - `invoices.facturae` returns a `BinaryResponse` with the XML bytes and its mime type; it used to try to parse the XML as JSON.
  - The create, update and duplicate bodies of invoices, quotes, proformas and delivery notes, the corrective invoice, the simplified-invoice substitution and series accept `pdf_template_id`. `SeriesPdfTemplate.document_type` includes `transport_document`.
  - `quotes.accept` and `proformas.accept` take the reviewed presentation in their body: `presentation_precondition` for the first acceptance of a document that was never captured, and the optional `expected_presentation_uuid` to cite the retained capture you reviewed (a `409` if it is no longer the current one, with nothing written). Once a document has a retained capture, accepting it without either follows that capture.
  - New error statuses on existing operations, mapped like any other: `428` when a write precondition is missing (for example `expected_payment_terms_version` on `invoices.update`, or the reviewed presentation on the first acceptance of a quote or proforma), `409` (`ConflictError`) on the writes and PDF reads whose presentation, legal source or version changed since it was checked, and `410` when a retained PDF was erased for privacy.
  - An invoice with a payment schedule falls due on its last instalment. Issuing it (`invoices.issue`, or `invoices.create` when it issues) or scheduling it (`invoices.schedule`, `invoices.reschedule`) with a `due_on` that is missing or is not the date of the last entry of `payment_terms` answers `422` `invoice_due_date_not_last_instalment` (`ValidationError`), and nothing changes. A draft can still store a different `due_on`. `invoices.update` that replaces `payment_terms` without `due_on` moves `due_on` to the last instalment, and `invoices.duplicate` issues the copy today, moves every instalment by the days between both issue dates (amounts unchanged) and sets `due_on` to the last one.
  - PDF downloads (`invoices.pdf`, `quotes.pdf`, `proformas.pdf`, `deliveryNotes.pdf`): a render that failed and can be retried is claimed again and answers another `202`. A terminal failure of a PDF download, render or preview is a `500` (`ServerError`) with its `code`, including the new `pdf_original_layout_unavailable` (the original is intact but its layout is no longer served).
  - Request option `signal` (`AbortSignal`): no further attempt is made and a `ConnectionError` is thrown.
  - Errors keep `error.errors[]` and `error.details` (`.errors`, `.details`, and every failed field in `ValidationError.fields`).
  - Public types for the presentation, artifact, preview and library contracts are exported (`DocumentPresentationState`, `PdfTemplateRevision`, `PdfTemplateDefaults`, `PdfCommercialIdentity`, `PdfArtifact`, `PdfPreviewForm`, `InvoiceAdministrativeRevision` and their request types, among others).
  - Already in `0.11.0`, missing from its notes: `invoices.paymentReceipt` and `purchaseInvoices.paymentReceipt` accept the optional `payment_id` query (`paymentReceipt(company, id, { payment_id }, config?)`) to download the receipt of one payment, and both document a `422` when there is no active payment or the requested one was reversed.

  While the SDK is in `0.x` a breaking change stays a `minor`; `1.0.0` remains reserved for the API's GA (docs/VERSIONING.md).

- [#33](https://github.com/factuarea/factuarea-node/pull/33) [`4181200`](https://github.com/factuarea/factuarea-node/commit/418120062188849e49626334cd16c9192eab966c) Thanks [@Chelu97](https://github.com/Chelu97)! - Re-pin the generated types to API contract changes that are already live in production, unrelated to document templates. They had not reached the SDK because `0.11.0` was generated before them.

  - `ConnectedAccount` (connected Stripe accounts) gains `fee_expenses_enabled` (`boolean`), `fee_expenses_tax_treatment` (`"reverse_charge_eu" | "exempt" | null`) and `fee_expenses_since` (`YYYY-MM` or `null`), which record the Stripe fees of the account as a monthly purchase expense. The three fields are always present in the response, so they are required in the type. `connection_method` gains `"platform"`.
  - `UpdateConnectedAccountRequest` accepts the same three fields. Turning `subscription_autoinvoicing_enabled` on for the `platform` account answers `422` `parameter_invalid_value` with subcode `platform_account_subscriptions_owned_by_billing`.
  - `StripePayout.composition` gains `refunds_total`, `standalone_fee_total` and `other_total` (optional decimal strings), also in the `payout.reconciled` event payload. The `PurchaseInvoice` descriptions of `total` and `taxes_total` now cover self-assessed VAT.
  - Type impact: the connected-account and payout resources are not properties of the client, so only code that types against their generated response types notices. Such code must add the three `fee_expenses_*` fields when it builds a `ConnectedAccount` by hand (a test fixture, for example), and an exhaustive `switch` over `connection_method` needs a `"platform"` case. Reading the fields, or ignoring them, needs no change.

- [#33](https://github.com/factuarea/factuarea-node/pull/33) [`4181200`](https://github.com/factuarea/factuarea-node/commit/418120062188849e49626334cd16c9192eab966c) Thanks [@Chelu97](https://github.com/Chelu97)! - Template kind (`document_kind`) in the pinned contract. The same 714 operations and 572 paths, none added or removed, and no method signature changes.

  - `TenantPdfTemplate` and `PdfTemplateRevision` carry `document_kind` (`"commercial" | "transport-document"`), always present in responses and in the 2xx examples. `pdfTemplates.create` accepts it in its body (`commercial` by default) and `pdfTemplates.list` accepts the `document_kind` filter in `params`. A template never changes kind. An unknown value is a `422` `invalid_pdf_template_configuration` (`ValidationError`) with `param` `document_kind`, in create, list and publish too, and a transport control template without the transport documents module in the plan is a `403` `feature_not_available_in_plan`.
  - `pdfTemplates.duplicate` takes an optional `document_kind`. Omitted, the copy keeps the kind of its source. With `transport-document` on a commercial template it creates a new control template that copies only the design, the font (8 to 11 pt), the colors and the brand. Control to commercial, or an unknown value, is a `422` `invalid_pdf_template_configuration` with `param` `document_kind`, and without the module it is a `403` `feature_not_available_in_plan`.
  - `pdfTemplates.defaultsSet` only accepts a template whose kind is `transport-document` for the `transport-document` entry of `type_defaults`. A template of another kind is a `422` `invalid_pdf_template_configuration` with `param` `type_defaults.N.template_id`.
  - 13 operations declare a retryable `503` (a `ServerError` with `retryAfter`) when the PDF engine does not answer (`pdf_engine_unreachable`, nothing written): `invoices.issue`, `invoices.send`, `quotes.send`, `proformas.send`, `deliveryNotes.send`, `quotes.accept`, `proformas.accept`, `invoices.substituteSimplified`, `revisePresentation` of invoices, quotes, proformas and delivery notes, and the draft preview of an invoice. The first twelve need the engine only to check the reviewed presentation or to build the revision. Its terminal failures stay the `500` `pdf_engine_profile_unavailable`.
  - Descriptions of `tax_rate` and `retention_rate` in document lines: the tax can be chosen with `tax_rate_id` or `retention_rate_id`, and a rate that differs from the chosen tax is a `422` `parameter_invalid_value` with subcode `tax_rate_mismatch`.

## 0.11.0

### Minor Changes

- [#19](https://github.com/factuarea/factuarea-node/pull/19) [`141b8c6`](https://github.com/factuarea/factuarea-node/commit/141b8c648df822c24e0bdc6e57f67bae04453e50) Thanks [@Chelu97](https://github.com/Chelu97)! - Regenerate the SDK from the **account model** contract and expose it from the
  client. This adds to the pending `company-axis` changeset: both ship together in
  the next `minor`. Nothing here is published by this change.

  **Breaking, in the same single window** ([axis-and-payload-breaking-window](https://docs.factuarea.com/docs/changelog/axis-and-payload-breaking-window)).
  The account-model announcement will be at [account-model](https://docs.factuarea.com/docs/changelog/account-model).

  **The claim voucher becomes the NIF transfer.** Each of the three retired voucher
  methods is listed next to the transfer method that replaces it:

  | Retired                      | Replaced by                   |
  | ---------------------------- | ----------------------------- |
  | `account.claimTokens.create` | `account.nifTransfers.create` |
  | `account.claimTokens.list`   | `account.nifTransfers.list`   |
  | `account.claimTokens.accept` | `account.nifTransfers.accept` |

  `account.nifTransfers.revoke` is NEW: the voucher had no revoke method to replace.

  The only voucher left is `managedAccounts.claimTokens.create`, which reissues the
  voucher of a managed account (an addition of the contract, not a leftover).

  **New client resources.** `factuarea.companies` (the account's NIF portfolio, with
  `stats`) and `factuarea.managedAccounts` (`list`, `create`, `show`, `imports`,
  `accessLevel`, `plan`, `management` and `claimTokens`) are now properties of the
  client, next to `account`. `account` gains `nifTransfers`, `webhooks` (with
  `deliveries`), `requestLogs` and `provisioningUsage()`. The bulk import
  (`managedAccounts.imports.create` and `.preview`) takes a `FormData` and is sent as
  `multipart/form-data`; the SDK adds no JSON content type.

  **The account argument is positional.** Account-scoped methods take the account
  `id` as their first argument, before any other id and before the body. TypeScript
  callers get a compile error, but plain JavaScript callers would shift every
  argument by one place WITHOUT an error: review each call to `account.*`,
  `companies.*` and `managedAccounts.*` when upgrading.

  Webhook verification is unchanged: `factuarea.webhooks.verify` accepts an account
  envelope and returns it with `account`, `account_relationship` and `company_id`
  intact.

  **Six `taxes` methods are removed, with no replacement** (breaking): the contract
  no longer declares them. `TaxesResource` keeps only `list` and `show`; calling any
  of `taxes.create`, `taxes.update`, `taxes.delete`, `taxes.setDefault`,
  `taxes.setDefaultForDocument` or `taxes.toggle` is now a compile error in
  TypeScript and a `TypeError` in plain JavaScript.

  **Two verbs change with the document** (breaking, same signatures):
  `contacts.restore` goes from `PATCH` to `POST` (no other `contacts` method
  changes), and `recurringInvoices.update` goes from `PUT` to `PATCH`.

  **Also new on the account axis**, besides what is listed above:
  `account.members.show`; `account.members.grants.{list,show,update,delete}`;
  `account.invitations.show`; `account.apiKeys.updateNifScope` (the API-key method
  for the NIF scope); and `companies.stats`.

  **Final axis contract, with the surfaces that landed on flat URLs in `0.8.0` and
  `0.9.0`.** The 613-operation contract is regenerated: `tasks`, `projects`,
  `taskLabels`, `taskTimers`, `purchaseScans`, `purchaseScanEmails`, `notifications`,
  `agenda`, `users`, `verifactu.representation`, `contacts.imports` and
  `series.update` now take the company `id` as their first argument and hang off
  `/v1/companies/{company}/…`. The scanner paths are `purchase-scans` (hyphen).

  **Every partial update is a `PATCH`** (breaking, same signatures): besides
  `recurringInvoices.update`, the `update` methods of `contacts`, `products`,
  `invoices`, `quotes`, `proformas`, `deliveryNotes`, `purchaseInvoices`, `series`,
  `tasks`, `projects`, `webhookEndpoints`, `employees`, `workSchedules`, absence
  types and policies, and `purchaseScans.review`, among others, stop using `PUT`.
  Money amounts in responses are decimal strings (`"4.13"`), not numbers.

  While the SDK is in `0.x` a breaking change stays a `minor`; `1.0.0` remains
  reserved for the API's GA (docs/VERSIONING.md).

- [#19](https://github.com/factuarea/factuarea-node/pull/19) [`03f0e9b`](https://github.com/factuarea/factuarea-node/commit/03f0e9b6f8a3a0859c417474f81fa30fed0f3caa) Thanks [@Chelu97](https://github.com/Chelu97)! - Regenerate the SDK from the **company-axis** contract: every company resource now
  hangs off `/v1/companies/{company}/…` and the account surface off
  `/v1/accounts/{account}/…`. 481 operations in 396 paths, up from 469 in 387
  (+17 / −5).

  **Breaking — every company-scoped method takes the company first.** The company
  stops being inferred in silence from the credential and travels in the URL, where
  it is visible, logged and auditable:

  ```ts
  // Before
  await factuarea.invoices.list({ status: "paid" });

  // Now
  await factuarea.invoices.list(company, { status: "paid" });
  ```

  `company` is the company **`id`** — the one `factuarea.account.show()` returns in
  `data.scope[].id` — never its tax ID or its name.

  Also breaking, in the same single window:

  - `factuarea.account.show()` keeps its name and now answers on `/v1/me`,
    returning the credential's scope (`data.scope[]`) alongside its API key.
  - The `X-Active-Profile` header is retired: the contract no longer declares it,
    and the axis segment replaces it.
  - Updates use `PATCH` (`contacts.restore`, `contacts.updateCustomerProfile`,
    `contacts.updateSupplierProfile`, `contacts.updateBankAccounts`…), and amounts
    travel as decimal strings.
  - The five API-key operations move from the company to the account axis:
    `companies.apiKeys.*` → `account.apiKeys.*` on `/v1/accounts/{account}/api-keys`.

  Added: the account axis (members and their module access, invitations, claim
  tokens, owner transfer, usage), `companies.issuingReadiness` and
  `recurringInvoices.bulkStatus`.

  Removed: the `ContactRoleV1Request` type export. The role of `contacts.assignContactRole` travels in the path (`/contacts/{contact}/roles/{role}`), so the operation no longer has a body.

  While the SDK is in `0.x` a breaking change stays a `minor`; `1.0.0` remains
  reserved for the API's GA (docs/VERSIONING.md).

## 0.10.0

### Minor Changes

- [#29](https://github.com/factuarea/factuarea-node/pull/29) [`b88375b`](https://github.com/factuarea/factuarea-node/commit/b88375bb653fe5290d2ce584df3d36c5a9afe786) Thanks [@Chelu97](https://github.com/Chelu97)! - Regenerate the SDK from an updated public OpenAPI spec
  (+41 operations, -0 operations).

  > Auto-generated by the Spec Sync workflow. While the SDK is in
  > `0.x`, a removed or renamed operation stays a `minor` and
  > `1.0.0` remains reserved for the API's GA (docs/VERSIONING.md).
  > Name the replacement of every removed operation here before merging.

- [#29](https://github.com/factuarea/factuarea-node/pull/29) [`b88375b`](https://github.com/factuarea/factuarea-node/commit/b88375bb653fe5290d2ce584df3d36c5a9afe786) Thanks [@Chelu97](https://github.com/Chelu97)! - Add `transportDocuments` for the transport control document (DeCA): list,
  statuses, retrieve, create, update and delete drafts, issue, modify, close,
  reopen, cancel, supersede, send, the evidence, and the PDF, QR and proof of
  issuance downloads. Export `TransportDocument`, its parts and the request type
  of each step, and add the `issue-transport-document` example.

  `qr` now returns a `BinaryResponse`: the resource generator treats every
  `image/*` response as binary, so a PNG QR code keeps its bytes.

## 0.9.0

### Minor Changes

- [#25](https://github.com/factuarea/factuarea-node/pull/25) [`8fab024`](https://github.com/factuarea/factuarea-node/commit/8fab0242d1628843a3de0ac1ccf04dc51a333475) Thanks [@Chelu97](https://github.com/Chelu97)! - Add `series.update(series, body?, config?)` (`PUT /v1/series/{series}`, scope `series:write`) and re-pin `spec/openapi.json` from the current public contract (571 operations: 1 added, none removed). `src/generated/` and `src/resources/` are regenerated.

  New in the client:

  - `series.update` edits a series with a partial body: `name`, `code`, `counter_reset` (`never`, `annual` or `monthly`), `number_format`, `initial_number`, `invoice_kind` and the deprecated `year_reset`. `document_type` is not editable. It answers the updated `Series`. The new type `UpdateSeriesRequest` is exported from `@factuarea/sdk`.
  - Each fiscal guard of the numbering arrives as `ValidationError` with `code` `business_rule_violation` and a `subcode`: `series_code_immutable_with_documents`, `series_format_immutable_with_documents`, `series_locked_by_verifactu`, `series_initial_number_creates_gap`, `series_invoice_kind_locked` and `series_default_kind_change`. Invalid values answer `parameter_invalid_value`.
  - Changing only `counter_reset` also emits the webhook `series.updated`. `PATCH` and `DELETE` on a series keep answering `405` `series_immutable`, now with `Allow: GET, PUT`; archive a series instead of deleting it.
  - `invoices.activities` publishes more `event_type` values with an exact `metadata` contract: the result of each AEAT submission (`verifactu.record_accepted`, `verifactu.record_rejected`, `verifactu.transmission_failed`, `verifactu.transmission_blocked`), `invoice.email_failed`, `invoice.public_link_viewed` and the payment events `payment.payment_created`, `payment.payment_reversed` and `payment.payment_updated`, whose `provider` is the gateway (`stripe`, `gocardless`, `monei`, `woocommerce` or `shopify`) or `null` for a manual payment.
  - `VeriFactuRecord` gains the required `aeat_warning_requires_subsanation` (`boolean | null`). Code that builds `VeriFactuRecord` objects by hand, such as test fixtures typed as `VeriFactuRecord`, must add it.

- [#25](https://github.com/factuarea/factuarea-node/pull/25) [`dab5844`](https://github.com/factuarea/factuarea-node/commit/dab5844f477fcaa82e0c5973140f67367a12a53f) Thanks [@Chelu97](https://github.com/Chelu97)! - Add unattended checkout (self-service kiosks and vending machines) and the VERI\*FACTU remission controls, and re-pin `spec/openapi.json` from the current public contract (570 operations: 6 added, none removed). `src/generated/` and `src/resources/` are regenerated.

  New in the client:

  - `invoices.create` issues a paid simplified invoice in one idempotent call. The request accepts `type` (`F1` or `F2`), `prices_include_tax`, `payment` (`method`, `paid_at`, `reference`), `operation_on` and the options `register_verifactu` and `wait_for_pdf`; `client_id` is optional, so an `F2` without it is an anonymous ticket. The response is the new `InvoiceWithCheckoutBlocks` type: the invoice plus `verifactu` (`status` `registered` or `failed`, `error_code`, `aeat_status`, `huella`, `qr_url`, `qr_png_base64`, `legend`, `csv`), `pdf` (`status`, signed `url`, `expires_at`) and `public_url`.
  - A late retry with the same `external_id` answers `200` with `Idempotent-Replayed: true` and the invoice already issued. `invoices.create` returns the same body for `201` and `200`; call `factuarea.http.request` when you need the status or the header. A different type or total answers `409` `idempotency_key_reused` with subcode `unattended_replay_mismatch`, and a request still in flight answers `409` `resource_locked`; both arrive as `ConflictError` with `code`, `subcode` and `param`.
  - `invoices.pdf` and `invoices.pdfLink` accept `format`: `a4` (default), `ticket_80` or `ticket_58`. `invoices.pdfLink(invoice, params?, config?)` keeps the previous `invoices.pdfLink(invoice, config?)` call working: a second argument made only of request-option keys (`headers`, `timeout`, `maxRetries`, `idempotencyKey`) is still read as the options, and any other object is the query.
  - `invoices.annul` accepts `revert_collections`, which reverts every live payment (reason `issued_in_error`) and annuls the invoice atomically. `invoices.canAnnul` also returns `requires_collection_reversal` and `active_collections_amount`.
  - `invoices.corrective` lines accept `unit`, `regime_key`, `exemption_reason` and `exemption_reason_text`; an omitted value is inherited from the original line. The conversion of a quote, a proforma or a delivery note can return `warnings` and `warning_codes` (`zero_rate_line_without_exemption`).
  - `Invoice` gains `operation_on`.
  - Series carry a purpose: `Series.invoice_kind` is `complete`, `simplified`, `corrective` or `simplified_corrective`, and `null` for a series that is not of invoices. `series.create` accepts `invoice_kind`. `series.list`, `series.default` and `series.active` accept an `invoice_kind` filter, and `series.active` also takes `document_type`; `series.active(params?, config?)` keeps the `series.active(config?)` call working with the same rule as `invoices.pdfLink`.
  - `series_id` is optional and nullable in `invoices.create`. `invoices.update` accepts `type` (`F1` or `F2`). `invoices.corrective` accepts `correction_nature` (`I` or `S`) and `series_id`. `invoices.duplicate` and `series.active` document a `422` response.
  - `contacts.imports.show` retrieves a contact import (`BusinessContactImport`), and `contacts.imports.errors` downloads its errors as CSV and returns a `BinaryResponse`. `BusinessContactImportPreview` gains `import_uuid`, `added_count`, `skipped_count`, `failed_count`, `unprocessed_count`, `status` and `failure_reason`, so code that builds that type by hand must add them; its rows gain an optional `result`.
  - The types `BusinessContactImport`, `CreateCorrectiveInvoiceRequest`, `CreateSeriesRequest` and `UpdateInvoiceRequest` are exported from `@factuarea/sdk`.
  - `verifactu.records.retryBlocked` reactivates every blocked record at once. `VeriFactuRecord` gains `aeat_error_code`, `is_blocked`, `block_reason` and `can_subsanar`, and `verifactu.records.subsanar` now returns the id of the new record. `VeriFactuStats` gains `pending_incident_count`, `blocked_incident_count` and `oldest_pending_at`.
  - `verifactu.representation` (`show`, `register`, `revoke`) manages the representation that enables remission by a third party. `VeriFactuConfig` gains `remission_mode` and the `active_representation_*` fields, and `verifactu.settings` accepts `remission_mode`.
  - `FactuareaError.lineIndex` carries `error.line_index`, the zero-based position of the document line a domain rule rejected, the `N` of `lines.N.tax_rate`. It is `null` for any other error.
  - The types `CreateInvoiceRequest`, `InvoiceWithCheckoutBlocks`, `AnnulInvoiceV1Request`, `CanAnnulInvoice`, `CompanyRepresentation`, `RegisterCompanyRepresentationV1Request`, `RemissionMode`, `RepresentationKind`, `VeriFactuConfig`, `VeriFactuRecord` and `VeriFactuStats` are exported from `@factuarea/sdk`.

  Breaking changes (the SDK is in `0.x`, so they land in a minor):

  - A sale line with no `tax_rate`, no referenced tax and no product with a tax no longer receives an implicit 21 %. It takes the company's default VAT for the document, or the request is rejected with 422 `missing_required_param`, `param` `lines.N.tax_rate` and `line_index` N.
  - Operations that issue an invoice (`invoices.create` when it issues, `issue`, `corrective`, `substituteSimplified`, and `send` and `markSent` when they issue) can answer 422 `verifactu_not_eligible` when a field does not fit the AEAT billing record: a customer name over 120 characters, a Spanish tax ID that is not 9 characters, an invoice number with characters the AEAT does not accept, or more than 12 tax breakdowns. `error.param` says which (`client_id`, `series_id`, `original_invoice_id`, `simplified_invoice_uuids`, `company_name`, `lines`, `total` or `type`). No number is consumed and the invoice stays as it was, so correct the data and repeat. In `bulkCreate` and `bulkStatus` the rejection appears per element in `failures`.
  - Issuing and annulling (`annul`, `void`) answer 422 `verifactu_not_eligible` with subcode `signing_certificate_unavailable` for a company that has enabled VeriFactu in NO VERI*FACTU mode and has no usable certificate, until one is uploaded. `error.param` is `certificate`, `representation` or `system_certificate`. Companies with VeriFactu disabled and companies in VERI*FACTU mode are not affected.
  - `verifactu.records.retry` no longer answers `max_retries_exceeded`: a record is retried without a cap while the incident lasts.
  - `Invoice` gains the required `operation_on` (`string | null`). Code that builds `Invoice` objects by hand, such as test fixtures typed as `Invoice`, must add it.
  - The payment reversal reason gains `issued_in_error` in `InvoicePaymentDetail.reversal_reason` and in the `payment.reversed` event, so an exhaustive `switch` over it needs a new case. It cannot be requested for a single payment with `paymentsRevert`.

## 0.8.0

### Minor Changes

- [#22](https://github.com/factuarea/factuarea-node/pull/22) [`cd19edd`](https://github.com/factuarea/factuarea-node/commit/cd19edd8bdca44394e9c39609a3efbed748f62c9) Thanks [@Chelu97](https://github.com/Chelu97)! - Add the tasks and projects resources and re-pin `spec/openapi.json` from the current public contract (457 paths / 564 operations: 81 added, none removed). `src/generated/` and `src/resources/` are regenerated.

  New resources on the client (80 operations). Every write sends an `Idempotency-Key`, lists return a `Page` with cursor auto-pagination, and errors use the typed hierarchy.

  - `factuarea.projects` (22): `list`, `create`, `show`, `update`, `delete`, `archive`, `unarchive`, `findByKey`; `columns` (`list`, `create`, `update`, `delete`, `reorder`); `customFields` (`list`, `create`, `update`, `delete`); `tasks` (`export`, `import`); `timeSummary.show`; `timeInvoices` (`preview`, `create`). `columns.delete` takes `move_to_column_id` in its query to relocate the column's tasks.
  - `factuarea.tasks` (45): `search`, `create`, `show`, `update`, `delete`, `duplicate`, `findByKey`, `linked`, `status`, `move`, `reposition`, `assign`, `unassign`, `bulkStatus`, `bulkUpdate`, `bulkDelete`; `comments` (`list`, `create`, `update`, `delete`); `relations` (`list`, `create`, `delete`); `labels` (`assign`, `unassign`); `customFields.set`; `externalLinks` (`list`, `create`, `delete`); `entityLinks` (`list`, `create`, `delete`); `attachments` (`list`, `show`, `create`, `download`, `delete`); `uploadLinks.create`; `timeEntries` (`list`, `show`, `create`, `update`, `delete`); `timer.start`; `activities.list`. `create` accepts `entity_link` to link the task to a document or contact in the same call, and `custom_fields` is a map from field id to a string, number, boolean, string array or `null`.
  - `factuarea.taskLabels` (5): `list`, `create`, `show`, `update`, `delete`.
  - `factuarea.taskTimers` (2): `current` (`{ data: null }` when nothing is running) and `stop`.
  - `factuarea.users` (2): `me`, `list`.
  - `factuarea.notifications` (3): `list`, `read`, `markAllRead`.
  - `factuarea.agenda` (1): `list`, a combined agenda of due tasks, document due dates, tax deadlines, absences and holidays.

  The request and response types of these resources (`Project`, `ProjectColumn`, `Task`, `TaskComment`, `TaskLabel`, `TaskTimeEntry`, `TaskAttachment`, `AgendaItem`, `CreateTaskV1Request`, `UpdateTaskV1Request`, `LogTaskTimeV1Request` and the rest) are exported from `@factuarea/sdk`.

  Also carried by the re-pin, measured against the previous pinned spec:

  - New `invoices.issue` (`POST /invoices/{invoice}/issue`).
  - `Invoice` gains `issued_at`, `sent_via` and `is_sent`, its `status` is now a typed union, and `invoices.list` accepts an `is_sent` filter.
  - Recurring invoices gain `generation_mode` (`draft`, `issue` or `issue_and_send`) on create, update and read.
  - 24 new webhook event types, accepted by `webhookEndpoints` subscriptions and test events: `invoice.issued`, `invoice.marked_sent`, `invoice.unsent` and 21 for tasks, comments, time entries and projects.
  - New enum values: `issued` in the bulk invoice status change, `issued` in place of `sent` in the invoice Excel export status filter, `issue` in place of `draft` as a scheduled invoice action, and the automation action types `create_task`, `change_task_status`, `assign_task` and `add_task_comment`.
  - API key scopes: `projects:read|write|delete`, `tasks:read|write|delete`, `users:read` and `notifications:read|write` are added; the retired `clients:*` and `suppliers:*` scopes leave the enum.

## 0.7.0

### Minor Changes

- [#12](https://github.com/factuarea/factuarea-node/pull/12) [`4c2ee4d`](https://github.com/factuarea/factuarea-node/commit/4c2ee4d1d70f971e41c822c66d57980deaf4f3d0) Thanks [@fernandoc00](https://github.com/fernandoc00)! - Add purchase scanner resources and extraction/review types from the backend contract. Support batch uploads, source downloads, versioned review and draft conversion, duplicate resolution, archive/restore, and inbound email history. Preserve structured batch failures and request options across pagination.

  Fix the default request-version header to the supported stable version `2026-06-01`; the previous export-date pin was rejected by the backend.

- [#12](https://github.com/factuarea/factuarea-node/pull/12) [`396bf15`](https://github.com/factuarea/factuarea-node/commit/396bf153ead834cffe3f9007caa28483c8224f61) Thanks [@fernandoc00](https://github.com/fernandoc00)! - Re-pin `spec/openapi.json` from the current backend contract (399 paths / 483 operations) and regenerate `src/generated/` and `src/resources/`.

  **BREAKING**: the backend retired the legacy `clients`/`suppliers` routes (replaced by `contacts`, which already covers the same identities and roles). `ClientsResource`, `SuppliersResource`, the `factuarea.clients`/`factuarea.suppliers` client properties and the `Supplier` type export are removed; the SDK stays in `0.x` (breaking changes may land in a minor while pre-GA, `docs/VERSIONING.md`), so this is a `minor`, not a `major`, release. Use `contacts` for every identity, role and profile operation.

  Harden `scripts/build-resources.mjs` (design D4): operations without `x-speakeasy-group` now fail the generator with a listing of `method path operationId` before any output is written, instead of being silently dropped. The script also accepts `--spec <path>`/`--out <dir>` for testing against fixture specs.

  Add spec-guided `Idempotency-Key` support (design D6): `_send`/`_delete` in `src/core/resource.ts` accept an optional fifth `{ idempotent?: boolean }` argument, and the generator sets it for non-`POST` mutations the spec marks as requiring the header. `src/core/http-client.ts`'s `METHODS_WITH_IDEMPOTENCY` already generates the header unconditionally for every `POST`/`PUT`/`PATCH`/`DELETE` (a broader policy than D6, already shipped on this branch before this change) — that blanket behavior is kept as-is per the repo owner's instruction, so this is additive, not a narrowing.

  Method names follow `backend/docs/api/sdk-method-naming.md @ 1.1.0` (up from the `1.0.0` cited by the generator before this change; the naming rule itself did not change).

## 0.6.0

### Minor Changes

- [#16](https://github.com/factuarea/factuarea-node/pull/16) [`90f936c`](https://github.com/factuarea/factuarea-node/commit/90f936cf1c244e99d665245ece222801d39e4c5f) Thanks [@Chelu97](https://github.com/Chelu97)! - Regenerate the SDK from the public OpenAPI spec that publishes contacts as the
  sole identity resource (+9 operations, -28 operations; 469 in total).

  Removed: the `clients` and `suppliers` resources, retired from the public API on
  2026-09-16 (`/v1/clients/*` and `/v1/suppliers/*`), plus the `Supplier` type.
  Replacements, all on `factuarea.contacts` (filter by `roles: ["customer"]` or
  `roles: ["supplier"]` where the legacy resource implied the role):

  - `clients.list|search|show|create|update|delete` and `suppliers.*` → `contacts.list|search|show|create|update|delete`
  - `clients.stats` / `suppliers.stats` → `contacts.stats`
  - `clients.activities` / `suppliers.activities` → `contacts.activities`
  - `clients.bulkCreate` → `contacts.bulkCreate`; `clients.bulkDelete` / `suppliers.bulkDelete` → `contacts.bulkDelete`
  - `clients.import` / `clients.importTemplate` → `contacts.import` / `contacts.importTemplate`
  - `clients.censusVerification` → `contacts.verifyCensus`
  - `clients.findByTaxId` / `suppliers.findByTaxId` → `contacts.findByTaxId`
  - `clients.findByExternalId` / `suppliers.findByExternalId` → `contacts.findByExternalId`
  - `suppliers.bulkStatus` → `contacts.bulkChangeContactRoleStatus`
  - `suppliers.toggleActive` → `contacts.changeContactRoleStatus`

  Added on `contacts`: `stats`, `activities`, `bulkCreate`, `bulkDelete`,
  `importTemplate`, `verifyCensus`, `findByTaxId`, `findByExternalId` and
  `archive`.

  While the SDK is in `0.x` a removed operation is a `minor`; `1.0.0` stays
  reserved for the API's GA (docs/VERSIONING.md).

## 0.5.0

### Minor Changes

- [#13](https://github.com/factuarea/factuarea-node/pull/13) [`ecf8c54`](https://github.com/factuarea/factuarea-node/commit/ecf8c544697dc9a34a38a2a0232e1bf792f98d7d) Thanks [@fernandoc00](https://github.com/fernandoc00)! - Export the canonical contact and request types, make contacts the default in examples and documentation, and mark legacy client/supplier projections as compatibility resources. Cover contact role, profile, import and archive/restore operations against the public contract.

  Preserve per-request headers (including the active company profile), timeouts and abort signals across paginated requests. Encode boolean query filters as 0/1 for Laravel validation and expose import mappings as named-column objects instead of arrays.

## 0.4.0

### Minor Changes

- [#10](https://github.com/factuarea/factuarea-node/pull/10) [`271b9f7`](https://github.com/factuarea/factuarea-node/commit/271b9f7ea45fa1147b831829aca3f9b808f17765) Thanks [@fernandoc00](https://github.com/fernandoc00)! - Add canonical contacts, contact roles and preferences, and preserve array filters in Laravel-compatible query parameters.

## 0.3.1

### Patch Changes

- [#7](https://github.com/factuarea/factuarea-node/pull/7) [`25619ea`](https://github.com/factuarea/factuarea-node/commit/25619ea6d931457711b701ef639e30161dac6878) Thanks [@Chelu97](https://github.com/Chelu97)! - `products.variants.update`: `stock` no longer declares `minimum: 0`. Send the current balance to leave it untouched (it may be negative when delivered documents ran ahead of the incoming stock); any other value is a manual set and must still be `>= 0` (422 otherwise). `products.variants.create` keeps `minimum: 0`.

## 0.3.0

### Minor Changes

- [#5](https://github.com/factuarea/factuarea-node/pull/5) [`53510b2`](https://github.com/factuarea/factuarea-node/commit/53510b2d32c56a76f7d2cae98bd81e3f5f9df488) Thanks [@Chelu97](https://github.com/Chelu97)! - Regenerate the SDK from the public OpenAPI spec published with Factuarea v1.15.26
  (+57 operations, -0 operations): the automation engine (`client.automations.*`,
  18 operations), ecommerce stores, product options and configurations, price-list
  resolution and stock-ledger audit.

  The resource generator now nests namespaces to any depth
  (`client.automations.rules.versions.list()`), which the three-level
  `automations.rules.versions` and `automations.runs.steps` groups require: with
  two levels their methods collided with `rules.list` / `runs.list`.

## 0.2.0

### Minor Changes

- [#2](https://github.com/factuarea/factuarea-node/pull/2) [`1dfbdd0`](https://github.com/factuarea/factuarea-node/commit/1dfbdd03224523b24ae84a174e7f775312a746b5) Thanks [@github-actions](https://github.com/apps/github-actions)! - Regenerate the SDK from the published OpenAPI spec: **+183 operations, −4 operations** (413 operations over 345 paths, up from 234 over 192).

  ### Removed — breaking

  Four operations were renamed on the API and are gone from the SDK. Each has a direct replacement:

  - `clients.bulkDeleteLegacy()` (`DELETE /clients/bulk`) → `clients.bulkDelete()` (`POST /clients/bulk-delete`). Bulk creation is now its own operation, `clients.bulkCreate()` (`POST /clients/bulk-create`).
  - `suppliers.bulkDeleteLegacy()` (`DELETE /suppliers/bulk`) → `suppliers.bulkDelete()` (`POST /suppliers/bulk-delete`). Bulk activation/deactivation is now `suppliers.bulkStatus()` (`POST /suppliers/bulk-status`).
  - `deliveryNotes.changeStatus()` (`POST /delivery_notes/{delivery_note}/change_status`) → the REST sub-resources `deliveryNotes.markDelivered()`, `deliveryNotes.cancel()` and `deliveryNotes.sign()`.
  - `purchaseInvoices.bySupplier(supplier)` (`GET /purchase_invoices/by-supplier/{supplier}`) → `purchaseInvoices.list({ supplier_id: supplier })`, which also accepts `supplier_id[in]` for several suppliers at once.

  While the SDK is in `0.x`, a breaking change ships as a `minor`; `1.0.0` is reserved for the API GA.

  ### Added

  27 new resources: `absenceBalances`, `absenceCalendar`, `absencePolicies`, `absenceRequests`, `absenceTypes`, `companies`, `developers`, `emails`, `employeeInvitations`, `employeeSeats`, `employees`, `faceSubmissions`, `gestoria`, `holidays`, `integrations`, `monthlyTimeRecordCloses`, `paymentMethods`, `payouts`, `payrollExportFormats`, `presence`, `stripeAutoinvoicing`, `taxCatalog`, `timeBalances`, `timeCorrections`, `timeEntries`, `timeTrackingSettings`, `workSchedules`.

  New operations on 14 existing resources: `invoices`, `account`, `clients`, `deliveryNotes`, `proformas`, `quotes`, `purchaseInvoices`, `products`, `suppliers`, `recurringInvoices`, `series`, `taxReports`, `webhookEndpoints`, `verifactu`.

All notable changes to `@factuarea/sdk` are documented here. This project
adheres to [Semantic Versioning](https://semver.org/) (with `0.x` allowing
breaking changes in minor releases until the API GA). From the next release on,
entries are managed by [Changesets](https://github.com/changesets/changesets).

## 0.1.0

Initial release.

### Added

- TypeScript SDK covering all **234** v1 operations across **17** resources
  (`account`, `clients`, `suppliers`, `products`, `invoices`, `quotes`,
  `proformas`, `deliveryNotes`, `purchaseInvoices`, `recurringInvoices`,
  `series`, `taxes`, `taxReports`, `verifactu`, `events`, `eventCatalog`,
  `webhookEndpoints`).
- Hand-written runtime core: `fetch`-based `HttpClient`, automatic retries
  (429/5xx, `Retry-After`, exponential backoff with full jitter), automatic
  `Idempotency-Key` on POST (reused across retries), cursor auto-pagination
  (`Page` async iterator), a typed error hierarchy mapped from the API error
  envelope, HMAC-SHA256 webhook verification with timestamp tolerance and
  rotation grace window, and binary/PDF downloads.
- Auth by API-key prefix (`fact_test_` / `fact_live_` → sandbox / production),
  with a pluggable internal auth strategy for future OAuth without a breaking
  change.
- Dual ESM + CommonJS build with full type declarations; zero runtime
  dependencies; runs on Node 20+, Deno, Bun and Cloudflare Workers.
- Pinned **`Factuarea-Version: 2026-06-04`** sent on every request (spec frozen
  in P0 at private commit `e822661bc`). See
  [`docs/VERSIONING.md`](./docs/VERSIONING.md).
- Informative `User-Agent` (`factuarea-node/<ver> node/<ver>`) with no telemetry
  and no API key.
