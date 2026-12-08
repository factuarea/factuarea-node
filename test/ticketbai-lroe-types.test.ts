// Compile-time contract of the TicketBAI and LROE surface (DEV-84). The types of the
// two families are exported from the package entry point, so a listing, which yields
// `Page<unknown>`, can be typed by its caller, and the wrappers take those types. The
// negatives are `@ts-expect-error` lines: if the types stop rejecting them, `tsc`
// reports the unused directive and `npm run typecheck` fails. The wrappers are never
// called: the functions below are only type-checked.
import { describe, expect, it } from "vitest";
import { Factuarea } from "../src/index.js";
import type {
  AcceptCashReceiptsProposalV1Request,
  AuthorizationKind,
  CreateTicketBaiCorrectionV1Request,
  ExcludeLroeEntryV1Request,
  FindLroeEntryBySourceV1Request,
  IaeEpigraph,
  InvoiceTicketBai,
  LroeAcceptedOperation,
  LroeCashReceiptsProposal,
  LroeChapter,
  LroeDescriptor,
  LroeEntry,
  LroeEntryCreate,
  LroeEntryUpdate,
  LroeProfile,
  LroeSubmission,
  LroeSubmissionCountsByStatus,
  LroeSummary,
  ReconcileLroeChapterV1Request,
  RegisterSubmissionAuthorizationV1Request,
  SendLroeSubmissionsV1Request,
  TicketBaiAuthorization,
  TicketBaiChainValidation,
  TicketBaiConfig,
  TicketBaiCorrection,
  TicketBaiRecord,
  TicketBaiRecordCorrectableData,
  TicketBaiRetryBlocked,
  TicketBaiSoftware,
  TicketBaiStats,
  UpdateLroeProfileV1Request,
  UpdateTicketBaiSettingsV1Request,
} from "../src/index.js";

declare const sdk: Factuarea;
/** Company axis: every call of both families takes the company id first. */
const company = "0198a0a0-0000-7000-8000-0000000000c1";

async function ticketbaiRequests(): Promise<void> {
  const settings: UpdateTicketBaiSettingsV1Request = {
    enabled: true,
    signing_mode: "own_certificate",
    notification_emails: ["facturacion@example.com"],
  };
  await sdk.ticketbai.settings.update(company, settings);
  // @ts-expect-error the signing mode is `own_certificate` or `third_party`
  await sdk.ticketbai.settings.update(company, { signing_mode: "shared" });

  // `changes` is an object keyed by the fields `correctableData` returns, never a list.
  const correction: CreateTicketBaiCorrectionV1Request = { kind: "subsanacion", changes: { invoice_kind: "complete" } };
  await sdk.ticketbai.records.corrections.create(company, "rec", correction, { idempotencyKey: "tbai-correction-1" });
  await sdk.ticketbai.records.corrections.create(company, "rec", {
    kind: "subsanacion",
    // @ts-expect-error a list of names is not the object the API takes
    changes: ["description"],
  });

  const kind: AuthorizationKind = "bizkaia_lroe_representation";
  const form: RegisterSubmissionAuthorizationV1Request = {
    kind,
    signer_name: "Ana Pérez",
    signer_tax_id: "12345678Z",
    granted_on: "2026-12-01",
    document: new Blob(["%PDF-"], { type: "application/pdf" }),
  };
  expect(form.kind).toBe(kind);
  // @ts-expect-error only the two authorizations the territories ask for
  const unknown: AuthorizationKind = "araba_authorization";
  expect(unknown).toBeDefined();
}

async function ticketbaiResults(): Promise<void> {
  const config = await sdk.ticketbai.config(company);
  const configData: TicketBaiConfig = config.data;
  const software: TicketBaiSoftware = (await sdk.ticketbai.software(company)).data;
  const stats: TicketBaiStats = (await sdk.ticketbai.stats(company)).data;
  const chain: TicketBaiChainValidation = (await sdk.ticketbai.chain.validate(company)).data;
  const authorization: TicketBaiAuthorization | undefined = (await sdk.ticketbai.authorization.show(company)).data ?? undefined;
  const retried: TicketBaiRetryBlocked = (await sdk.ticketbai.records.retryBlocked(company)).data;
  const correctable: TicketBaiRecordCorrectableData = (await sdk.ticketbai.records.correctableData(company, "rec")).data;
  const corrections: TicketBaiCorrection[] = (await sdk.ticketbai.records.corrections.list(company, "rec")).data;
  const invoiceFile: InvoiceTicketBai = await sdk.invoices.ticketbaiGet(company, "inv");
  void [configData, software, stats, chain, authorization, retried, correctable, corrections, invoiceFile];

  // A listing yields `Page<unknown>`: the caller types its items with the exported type.
  const page = await sdk.ticketbai.records.list(company, { status: "rejected,error,blocked" });
  const first = page.data[0] as TicketBaiRecord | undefined;
  first?.id.toUpperCase();
  first?.tbai_identifier;
  for await (const item of page) {
    (item as TicketBaiRecord).status;
  }
}

async function lroeRequests(): Promise<void> {
  const send: SendLroeSubmissionsV1Request = { model: "140", chapter: "1.1", fiscal_year: 2026 };
  const queued = await sdk.lroe.submissions.send(company, send);
  const accepted: LroeAcceptedOperation = queued.data;
  accepted.status satisfies "accepted";
  // @ts-expect-error the model is 140 or 240
  const wrongModel: SendLroeSubmissionsV1Request = { model: "999" };

  const reconcile: ReconcileLroeChapterV1Request = { model: "240", chapter: "2", fiscal_year: 2026 };
  await sdk.lroe.reconciliations.create(company, reconcile);
  // @ts-expect-error model, chapter and fiscal_year are all required
  const incomplete: ReconcileLroeChapterV1Request = { model: "240" };

  const exclude: ExcludeLroeEntryV1Request = { reason: "not_deductible" };
  // The key is not an argument: it is automatic, and a pinned one goes in the request options.
  await sdk.lroe.entries.exclude(company, "entry", exclude, { idempotencyKey: "lroe-exclude-1" });
  const bySource: FindLroeEntryBySourceV1Request = { source_type: "invoice", source_id: "inv" };
  await sdk.lroe.entries.findBySource(company, bySource);

  const proposal: AcceptCashReceiptsProposalV1Request = {
    fiscal_year: 2026,
    lines: [{ counterparty_key: "B12345674", action: "register", total: "6500.00" }],
  };
  await sdk.lroe.cashReceiptsProposals.accept(company, proposal, { idempotencyKey: "lroe-cash-2026" });

  const profile: UpdateLroeProfileV1Request = {};
  await sdk.lroe.profile.update(company, profile);
  const update: LroeEntryUpdate = {} as LroeEntryUpdate;
  await sdk.lroe.entries.update(company, "entry", update);
  // The body of a manual entry is a union by chapter: narrow it by `chapter`.
  const manual = {} as LroeEntryCreate;
  await sdk.lroe.entries.create(company, manual);
  void [wrongModel, incomplete];
}

async function lroeResults(): Promise<void> {
  const profile: LroeProfile = (await sdk.lroe.profile.show(company)).data;
  const summary: LroeSummary = (await sdk.lroe.summary(company, { fiscal_year: 2026 })).data;
  const proposal: LroeCashReceiptsProposal = (await sdk.lroe.cashReceiptsProposals.preview(company, { fiscal_year: 2026 })).data;
  const chapters: LroeChapter[] = (await sdk.lroe.chapters.list(company, { model: "140" })).data;
  const epigraphs: IaeEpigraph[] = (await sdk.lroe.epigraphs.list(company, { q: "informatica" })).data;
  const entry: LroeEntry = (await sdk.lroe.entries.show(company, "entry")).data;
  const submission: LroeSubmission = (await sdk.lroe.submissions.show(company, "sub")).data;
  const descriptor = {} as LroeDescriptor;
  void [profile, summary, proposal, chapters, epigraphs, entry, submission, descriptor];

  // The listings yield `Page<unknown>`: the caller types their items with the exported types.
  const entries = await sdk.lroe.entries.list(company, { model: "140", fiscal_year: 2026, status: "needs_review" });
  (entries.data[0] as LroeEntry | undefined)?.status;
  const submissions = await sdk.lroe.submissions.list(company, { model: "140", fiscal_year: 2026 });
  const detail = submissions.data[0] as LroeSubmission | undefined;
  detail?.attention_entries[0]?.counterparty;
  const counts = {} as LroeSubmissionCountsByStatus;
  counts.transport_error.toFixed();
}

describe("ticketbai and lroe types", () => {
  it("are exported from the entry point and typed by the wrappers (checked by tsc)", () => {
    // Nothing to run: this file compiles, or `npm run typecheck` fails. The functions
    // above are declarations of the contract and are never called.
    expect([ticketbaiRequests, ticketbaiResults, lroeRequests, lroeResults].every((fn) => typeof fn === "function")).toBe(true);
  });
});
