---
"@factuarea/sdk": minor
---

Add the banking and treasury resources. The pinned contract declares 1168 operations over 924 paths, 146 more than the 1022 of the previous release. All of them are banking, SEPA, treasury and payment operations, and none is removed or renamed. While the SDK is in `0.x`, a contract that grows is a `minor`.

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
