// Compile-time contract of the banking and treasury surface. The types are
// exported from the package entry point, so a listing, which yields
// `Page<unknown>`, can be typed by its caller, and the wrappers take those types.
// The negatives are `@ts-expect-error` lines: if the types stop rejecting them,
// `tsc` reports the unused directive and `npm run typecheck` fails. The functions
// below are only type-checked, never called.
import { describe, expect, it } from "vitest";
import { Factuarea, type Page } from "../src/index.js";
// Every exported name is imported: a missing export fails the type check.
import type {
  AddSepaBatchItemsRequest,
  ApplyBankLoanEarlyRepaymentRequest,
  AssignCollectionAccountRequest,
  BankAccount,
  BankAiSuggestionBatch,
  BankAllocation,
  BankAllocationList,
  BankConnection,
  BankConnectionAccount,
  BankConnectionAccountList,
  BankConnectionAuthorization,
  BankConnectionAuthorizationStarted,
  BankConnectionList,
  BankDetectionFinding,
  BankDetectionFindingList,
  BankInstitution,
  BankInstitutionList,
  BankInternalTransfer,
  BankLoan,
  BankLoanInstallment,
  BankLoanInstallmentList,
  BankLoanList,
  BankLoanSchedulePreview,
  BankPayeeVerification,
  BankPayeeVerificationList,
  BankPayment,
  BankPaymentLine,
  BankPosition,
  BankReconciliationBatch,
  BankReconciliationPreview,
  BankReconciliationSuggestion,
  BankReconciliationSuggestionDismissal,
  BankReconciliationSuggestionList,
  BankReconciliationUndo,
  BankRule,
  BankRuleCondition,
  BankRuleList,
  BankRuleProposal,
  BankSettlementGroup,
  BankSettlementGroupMember,
  BankStatement,
  BankStatementImportPreview,
  BankStatementImportResult,
  BankTransaction,
  BankTransactionAttachment,
  BankTransactionExpense,
  BankTransactionSplit,
  BankTransactionSuggestion,
  BankTransactionSuggestionList,
  CancelBankPaymentRequest,
  CancelSepaBatchRequest,
  CategorizeBankTransactionRequest,
  CollectionAccountAssignment,
  ConfirmBankDetectionFindingRequest,
  ConfirmBankStatementImportRequest,
  ConfirmSepaMandateB2bRequest,
  CreateBankAccountRequest,
  CreateBankLoanRequest,
  CreateBankPaymentRequest,
  CreateBankReconciliationBatchRequest,
  CreateBankRuleRequest,
  CreateExpenseFromBankTransactionRequest,
  CreateManualBankTransactionRequest,
  CreateSepaBatchRequest,
  CreateSepaCreditorIdentifierRequest,
  CreateSepaMandateRequest,
  CreateTreasuryAlertRuleV1Request,
  CreateTreasuryBudgetV1Request,
  CreateTreasuryScenarioV1Request,
  CreateTreasuryScheduledItemV1Request,
  ExportBankTransactionsRequest,
  LinkBankConnectionAccountRequest,
  PreviewBankLoanScheduleRequest,
  PreviewBankReconciliationRequest,
  PreviewBankStatementImportRequest,
  ProcessSepaBatchStatusReportRequest,
  ReauthorizeBankConnectionRequest,
  ReconcileBankTransactionRequest,
  RecordSepaMandateEvidenceRequest,
  ReorderBankRulesRequest,
  RevokeSepaMandateRequest,
  SendSepaMandateSignatureLinkRequest,
  SepaBatch,
  SepaBatchItem,
  SepaCreditorIdentifier,
  SepaMandate,
  SepaMandateEvidence,
  SepaSignatureLink,
  SepaSignatureLinkStatus,
  SplitBankTransactionRequest,
  StartBankConnectionAuthorizationRequest,
  SuggestBankTransactionCategoriesRequest,
  TaxReportPayment,
  TreasuryAlertRule,
  TreasuryAlertRuleList,
  TreasuryBudget,
  TreasuryBudgetVsActualReport,
  TreasuryDetectedRecurrence,
  TreasuryForecast,
  TreasuryOverview,
  TreasuryPositionReport,
  TreasuryRealVsForecastReport,
  TreasuryScenario,
  TreasuryScenarioAdjustment,
  TreasuryScheduledItem,
  TreasuryScheduledItemList,
  TreasuryUnreconciledAgingReport,
  UnreconcileBankTransactionRequest,
  UpdateBankAccountRequest,
  UpdateBankLoanInstallmentRequest,
  UpdateBankLoanRequest,
  UpdateBankRuleRequest,
  UpdateBankTransactionRequest,
  UpdateSepaBatchItemRequest,
  UpdateTreasuryAlertRuleV1Request,
  UpdateTreasuryBudgetV1Request,
  UpdateTreasuryScenarioV1Request,
  UpdateTreasuryScheduledItemV1Request,
  UploadBankTransactionAttachmentRequest,
  VerifyBankPayeesRequest,
} from "../src/index.js";
import type {
  PublicApiV1BankDetectionFindingsListData,
  PublicApiV1BankLoansListData,
  PublicApiV1BankPaymentsListData,
  PublicApiV1BankTransactionsListData,
  PublicApiV1TreasuryForecastShowData,
} from "../src/generated/types.gen.js";

declare const sdk: Factuarea;
const company = "0198a0a0-0000-7000-8000-0000000000c1";
const id = "0198a0a0-0000-7000-8000-0000000000d1";

async function reads(): Promise<void> {
  // The listings yield `Page<unknown>`: the caller types their items with the exported types.
  const page = await sdk.bankTransactions.list(company, { proposal: "suggestion" });
  const listed = page.data[0] as BankTransaction | undefined;
  const listedAmount: string | undefined = listed?.amount;

  const movement: BankTransaction = (await sdk.bankTransactions.show(company, id)).data;
  const position: BankPosition = (await sdk.bankPosition.show(company)).data;
  const balances: string[] = [
    ...position.accounts.map((account) => account.balance),
    ...position.consolidated.map((total) => total.balance),
  ];
  // @ts-expect-error amounts are decimal strings, never numbers
  const numericAmount: number = movement.amount;
  // @ts-expect-error balances are decimal strings too
  const numericBalance: number = position.consolidated[0]!.balance;
  void [listedAmount, balances, numericAmount, numericBalance];
}

/** The methods take `Record<string, unknown>` as query, so the filters are checked on the generated types. */
function queryFilters(): void {
  const movements: NonNullable<PublicApiV1BankTransactionsListData["query"]> = {
    proposal: "finding",
    status: ["pending", "ignored"],
    booking_status: "booked",
    direction: "credit",
    amount_min: "-10.00",
    amount_max: "10.00",
  };
  const payments: NonNullable<PublicApiV1BankPaymentsListData["query"]> = { remittance_id: id, expense_id: id };
  const forecast: NonNullable<PublicApiV1TreasuryForecastShowData["query"]> = {
    horizon: 90,
    all_items: true,
    compare_scenarios: true,
  };
  const findings: NonNullable<PublicApiV1BankDetectionFindingsListData["query"]> = {
    include_summary: true,
    transaction_ids: [id],
  };
  const loans: NonNullable<PublicApiV1BankLoansListData["query"]> = { page: 2, per_page: 50, include_summary: true };
  // @ts-expect-error the listing of detection findings only paginates by cursor
  const unpublished: NonNullable<PublicApiV1BankDetectionFindingsListData["query"]> = { page: 2 };
  void [movements, payments, forecast, findings, loans, unpublished];
}

async function writes(): Promise<void> {
  const account: CreateBankAccountRequest = { type: "bank", name: "Main account", opening_balance: "1500.00" };
  await sdk.bankAccounts.create(company, account);
  // @ts-expect-error an account is `bank`, `cash` or `credit_card`
  await sdk.bankAccounts.create(company, { type: "savings", name: "Main account" });

  const rule: CreateBankRuleRequest = {
    name: "Bank fees",
    conditions: [{ type: "description_contains", value: "FEE" }],
    action: "categorize",
    expense_category_id: id,
  };
  await sdk.bankRules.create(company, rule);
  // @ts-expect-error not an action of a rule
  await sdk.bankRules.create(company, { name: "Bank fees", conditions: [], action: "delete" });

  const scheduled: CreateTreasuryScheduledItemV1Request = {
    label: "Rent",
    amount: "-900.00",
    scheduled_for: "2030-01-05",
    repeat: "monthly",
  };
  await sdk.treasuryScheduledItems.create(company, scheduled);
  // @ts-expect-error amounts are decimal strings
  await sdk.treasuryScheduledItems.create(company, { label: "Rent", amount: -900, scheduled_for: "2030-01-05" });

  const mandate: CreateSepaMandateRequest = {
    reference: "MANDATE-0001",
    debtor_contact_id: id,
    debtor_iban: "ES0000000000000000000000",
    creditor_identifier_id: id,
    scheme: "core",
    type: "recurrent",
  };
  await sdk.sepaMandates.create(company, mandate);
  // @ts-expect-error the scheme is `core` or `b2b`
  const unknownScheme: CreateSepaMandateRequest = { ...mandate, scheme: "instant" };

  const batch: CreateSepaBatchRequest = {
    kind: "direct_debit",
    company_bank_account_id: id,
    requested_date: "2030-01-05",
    scheme: "core",
  };
  await sdk.sepaBatches.create(company, batch);
  // @ts-expect-error a batch is a direct debit or a credit transfer
  await sdk.sepaBatches.create(company, { kind: "cheque", company_bank_account_id: id, requested_date: "2030-01-05" });

  const payment: CreateBankPaymentRequest = { debtor_account_id: id, expense_id: id, amount: "121.00" };
  await sdk.bankPayments.create(company, payment);
  // @ts-expect-error amounts are decimal strings
  await sdk.bankPayments.create(company, { debtor_account_id: id, amount: 121 });
  void unknownScheme;
}

/** Every irreversible operation takes a key of the caller's in the request options. */
async function irreversibleCalls(form: FormData): Promise<void> {
  await sdk.bankAccounts.archive(company, id, { idempotencyKey: "k" });
  await sdk.bankConnections.revoke(company, id, { idempotencyKey: "k" });
  await sdk.bankDetectionFindings.confirm(company, id, undefined, { idempotencyKey: "k" });
  await sdk.bankLoans.archive(company, id, { idempotencyKey: "k" });
  await sdk.bankLoans.earlyRepayment(company, id, undefined, { idempotencyKey: "k" });
  await sdk.bankPayments.approve(company, id, { idempotencyKey: "k" });
  await sdk.bankPayments.create(company, undefined, { idempotencyKey: "k" });
  await sdk.bankReconciliationBatches.create(company, undefined, { idempotencyKey: "k" });
  await sdk.bankRules.delete(company, id, { idempotencyKey: "k" });
  await sdk.bankStatements.delete(company, id, { idempotencyKey: "k" });
  await sdk.bankTransactionAttachments.delete(company, id, id, { idempotencyKey: "k" });
  await sdk.bankTransactions.createExpense(company, id, undefined, { idempotencyKey: "k" });
  await sdk.bankTransactions.deleteManual(company, id, { idempotencyKey: "k" });
  await sdk.bankTransactions.reconcile(company, id, undefined, { idempotencyKey: "k" });
  await sdk.bankTransactions.unreconcile(company, id, undefined, { idempotencyKey: "k" });
  await sdk.sepaBatches.cancel(company, id, undefined, { idempotencyKey: "k" });
  await sdk.sepaBatches.close(company, id, { idempotencyKey: "k" });
  await sdk.sepaBatches.issue(company, id, { idempotencyKey: "k" });
  await sdk.sepaBatches.markSent(company, id, { idempotencyKey: "k" });
  await sdk.sepaBatches.statusReport(company, id, form, { idempotencyKey: "k" });
  await sdk.sepaMandates.revoke(company, id, undefined, { idempotencyKey: "k" });
  await sdk.sepaMandates.signatureLinkRegenerate(company, id, { idempotencyKey: "k" });
  await sdk.sepaMandates.signatureLinkRevoke(company, id, { idempotencyKey: "k" });
  await sdk.treasuryAlertRules.delete(company, id, { idempotencyKey: "k" });
  await sdk.treasuryBudgets.delete(company, id, { idempotencyKey: "k" });
  await sdk.treasuryScenarios.delete(company, id, { idempotencyKey: "k" });
  await sdk.treasuryScheduledItems.delete(company, id, { idempotencyKey: "k" });
}

async function statementUpload(): Promise<void> {
  const mapping: PreviewBankStatementImportRequest["column_mapping"] = { Date: "operation_date" };
  const form = new FormData();
  form.append("file", new Blob(["Date;Amount\n"], { type: "text/csv" }), "statement.csv");
  // In a multipart body an object travels as JSON.
  form.append("column_mapping", JSON.stringify(mapping));
  const preview: BankStatementImportPreview = (await sdk.bankStatements.importPreview(company, form)).data;
  const result: BankStatementImportResult = (
    await sdk.bankStatements.importConfirm(company, form, { idempotencyKey: "statement-1" })
  ).data;
  void [preview, result];
}

/** The bank address comes only with the authorization that was just started, and may be null. */
async function connectionAuthorization(): Promise<void> {
  const started: BankConnectionAuthorizationStarted = (await sdk.bankConnectionAuthorizations.create(company)).data;
  const renewed: BankConnectionAuthorizationStarted = (await sdk.bankConnections.reauthorize(company, id)).data;
  const address: string | null = started.url;
  // @ts-expect-error it is null when the request is repeated with the same Idempotency-Key
  const certain: string = renewed.url;
  void [address, certain];
}

/** What a listing publishes next to its items is in `page.body`, typed by operation. */
async function listingBodies(): Promise<void> {
  const loans = await sdk.bankLoans.list(company, { include_summary: true });
  // `null` in a read without `bank_balances:read`.
  const outstanding: string | null | undefined = loans.body.summary?.outstanding_principal;
  const loanCount: number | undefined = loans.body.meta?.total;
  const installments = await sdk.bankLoans.installments.list(company, id);
  const scheduled: number = installments.body.counts.scheduled;
  const connections = await sdk.bankConnections.list(company);
  const linked: number | undefined = connections.body.meta.link_quota?.used;
  const findings = await sdk.bankDetectionFindings.list(company, { include_summary: true });
  const open: number | undefined = findings.body.summary?.open_total;
  const rules = await sdk.treasuryAlertRules.list(company);
  const highlighted: string[] = rules.body.highlights.map((highlight) => highlight.text);
  const scheduledItems = await sdk.treasuryScheduledItems.list(company);
  const horizon: string | undefined = scheduledItems.body.meta?.summary.horizon_end;
  // A listing published before this: its page still fits a plain `Page<unknown>`.
  const domains: Page<unknown> = await sdk.account.connectReturnDomains.list(id);
  const typedDomains = await sdk.account.connectReturnDomains.list(id);
  void typedDomains.body.meta;
  // A listing that publishes nothing else: readable without `any`, as `unknown`.
  const plain = await sdk.bankAccounts.list(company);
  const next: unknown = plain.body["meta"];
  // @ts-expect-error not a field of the listing of loans
  void loans.body.highlights;
  // @ts-expect-error unknown until the caller narrows it
  const forced: number = plain.body["meta"];
  void [outstanding, loanCount, scheduled, linked, open, highlighted, horizon, domains, next, forced];
}

describe("banking and treasury types", () => {
  it("are exported from the entry point and typed by the wrappers (checked by tsc)", () => {
    // Nothing to run: this file compiles, or `npm run typecheck` fails.
    const declarations = [reads, queryFilters, writes, irreversibleCalls, statementUpload, connectionAuthorization, listingBodies];
    expect(declarations.every((declaration) => typeof declaration === "function")).toBe(true);
  });
});
