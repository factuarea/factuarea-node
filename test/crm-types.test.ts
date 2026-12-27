// Compile-time contract of the CRM surface. The types are exported from the package
// entry point, so a listing, which yields `Page<unknown>`, can be typed by its
// caller, and the wrappers take those types. The negatives are `@ts-expect-error`
// lines: if the types stop rejecting them, `tsc` reports the unused directive and
// `npm run typecheck` fails. The functions below are only type-checked, never called.
import { describe, expect, it } from "vitest";
import { Factuarea, type Page } from "../src/index.js";
// Every exported name is imported: a missing export fails the type check.
import type {
  ArchiveContactPersonV1Request,
  ArchiveSalesTeamV1Request,
  AssignContactRoleV1Request,
  AttachMakeWebhookRequest,
  AutomationStats,
  ContactLead,
  ContactLeadSummary,
  CreateContactPersonV1Request,
  CreateSalesTeamV1Request,
  CrmAccessContext,
  CrmAccessPolicy,
  CrmAccessPolicyPage,
  CrmAccessSalesTeam,
  CrmAccessSalesTeamPage,
  CrmActivity,
  CrmActivityAttachment,
  CrmActivityComment,
  CrmActivityDetail,
  CrmActivityFilters,
  CrmActivityListItem,
  CrmActivityPage,
  CrmActivityStats,
  CrmActivityStatsFilters,
  CrmAddOpportunityLineRequest,
  CrmArchiveSalesGoalRequest,
  CrmAssignLeadRequest,
  CrmBulkUpdateLeadsRequest,
  CrmBulkUpdateOpportunitiesRequest,
  CrmChangeLeadStageRequest,
  CrmCloseOpportunityRequest,
  CrmCommentCrmActivityRequest,
  CrmConfigurationArchiveFieldDefinitionRequest,
  CrmConfigurationConfigurationOptions,
  CrmConfigurationConfigurationRows,
  CrmConfigurationEnableContactLifecycleRequest,
  CrmConfigurationExport,
  CrmConfigurationFieldDefinitionRow,
  CrmConfigurationFieldOptionRow,
  CrmConfigurationFieldValues,
  CrmConfigurationPreview,
  CrmConfigurationPreviewFieldValuesRequest,
  CrmConfigurationReplaceFieldValuesRequest,
  CrmConfigurationSaveFieldDefinitionRequest,
  CrmConfigurationSaveFieldOptionRequest,
  CrmContactNormalizationPreview,
  CrmContactPeopleMergePreview,
  CrmContactPerson,
  CrmContactPersonDuplicate,
  CrmContactPersonInteractions,
  CrmContactPersonListItem,
  CrmContactRelationship,
  CrmConvertOpportunityQuoteToInvoiceRequest,
  CrmCreateCrmActivityRequest,
  CrmCreateLinkedCrmTaskRequest,
  CrmCreateOpportunityQuoteRequest,
  CrmCreateOpportunityRequest,
  CrmCreateSalesGoalRequest,
  CrmDeleteCrmActivityAttachmentRequest,
  CrmDisqualifyLeadRequest,
  CrmInsightsExportStatus,
  CrmInvoiceConversionOriginal,
  CrmLinkOpportunityDocumentRequest,
  CrmLinkedTask,
  CrmLinkedTaskPage,
  CrmLogCrmEmailRequest,
  CrmMoveOpportunityStageRequest,
  CrmPreviewLeadErasureRequest,
  CrmPrivateDocument,
  CrmPrivateDocumentList,
  CrmPublishCaptureFormRequest,
  CrmQualifyLeadRequest,
  CrmReauthorizeCaptureFormRequest,
  CrmRecordLeadConsentRequest,
  CrmRemoveOpportunityLineRequest,
  CrmReopenLeadRequest,
  CrmReopenOpportunityRequest,
  CrmReplaceOpportunityLinesRequest,
  CrmReplayCaptureSubmissionRequest,
  CrmRotateCaptureAccessRequest,
  CrmSaveCaptureFormRequest,
  CrmSavedViewCreate,
  CrmSavedViewDelete,
  CrmSavedViewExport,
  CrmSavedViewExportRequest,
  CrmSavedViewPage,
  CrmSavedViewSegment,
  CrmSavedViewUpdate,
  CrmSavedViewView,
  CrmSetOpportunityParticipantsRequest,
  CrmSubmitAuthenticatedCaptureRequest,
  CrmTaskActionAvailability,
  CrmTransitionCrmActivityRequest,
  CrmUnlinkCrmTaskRequest,
  CrmUnlinkOpportunityDocumentRequest,
  CrmUpdateCrmActivityRequest,
  CrmUpdateLeadRequest,
  CrmUpdateLinkedCrmTaskRequest,
  CrmUpdateOpportunityLineRequest,
  CrmUpdateOpportunityRequest,
  CrmUpdateSalesGoalRequest,
  CrmUploadCrmActivityAttachmentRequest,
  ExportCrmInsightsRequest,
  ExportCrmInsightsV1Resource,
  GetCrmForecastSeriesResource,
  GetCrmForecastV1Resource,
  GetCrmSalesInsightsV1Resource,
  GetCrmStageFlowResource,
  LeadBulkResult,
  LeadErasurePreview,
  LeadExport,
  LeadHistoryItem,
  LeadHistoryPage,
  LeadStats,
  LeadStatsFilters,
  ListStalledOpportunitiesV1Resource,
  MergeContactPeopleV1Request,
  Opportunity,
  OpportunityBulkResult,
  OpportunityDetail,
  OpportunityDocumentsList,
  OpportunityFilters,
  OpportunityFinancialSummary,
  OpportunityHealth,
  OpportunityLineQuotePreview,
  OpportunityLineTotals,
  OpportunityLineWriteResult,
  OpportunityListItem,
  OpportunityPage,
  OpportunityTimeline,
  OpportunityTrend,
  Pipeline,
  PipelineArchivePipelineRequest,
  PipelineArchivePipelineStageRequest,
  PipelineCreateCrmStagePlaybookRequest,
  PipelineCreatePipelineRequest,
  PipelinePage,
  PipelinePreviewStageRemapRequest,
  PipelinePublishCrmStagePlaybookRequest,
  PipelineReorderPipelineStagesRequest,
  PipelineSaveCrmStagePlaybookRequest,
  PipelineSaveLossReasonRequest,
  PipelineSavePipelineStageRequest,
  PipelineStagePlaybook,
  PipelineStageUsagePreview,
  PipelineUpdatePipelineRequest,
  PrepareMakeWebhookRequest,
  PreviewContactNormalizationV1Request,
  PreviewContactPeopleMergeV1Request,
  ReplaceContactRelationshipsV1Request,
  SalesGoal,
  SalesGoalBreakdown,
  SalesGoalDrillThrough,
  SalesGoalList,
  SalesGoalProgress,
  SalesGoalSeries,
  SetCrmAccessPolicyV1Request,
  SetSalesTeamMemberV1Request,
  UpdateContactPersonV1Request,
  UpdateSalesTeamV1Request,
} from "../src/index.js";

const sdk = new Factuarea({ apiKey: "fact_test_types" });
const company = "01928e10-0000-7000-8000-000000000001";
const id = "01928e10-0000-7000-8000-000000000002";

/** A listing yields `unknown` items: the exported types are what a caller casts them to. */
async function reads(): Promise<void> {
  const opportunities = (await sdk.crm.opportunities.list(company)) as Page<OpportunityListItem>;
  const activities = (await sdk.crm.activities.list(company)) as Page<CrmActivityListItem>;
  const history = (await sdk.contacts.lead.history(company, id)) as Page<LeadHistoryItem>;
  const lead: ContactLead = (await sdk.contacts.lead.show(company, id)).data;
  const opportunity: OpportunityDetail = (await sdk.crm.opportunities.show(company, id)).data;
  const activity: CrmActivityDetail = (await sdk.crm.activities.show(company, id)).data;
  const pipeline: Pipeline = (await sdk.crm.pipelines.show(company, id)).data;
  const access: CrmAccessContext = (await sdk.crm.accessContext.show(company)).data;
  const stats: AutomationStats = (await sdk.automations.stats.show(company)).data;
  void [opportunities.data[0]?.title, activities.data[0]?.id, history.data[0], lead, opportunity, activity, pipeline, access, stats];
}

/** Most `filters` travel as a JSON string; the exported types describe what goes inside. */
async function queryFilters(): Promise<void> {
  await sdk.crm.opportunities.list(company, {
    filters: JSON.stringify({ status: "open", sort: "expected_close", direction: "asc" } satisfies OpportunityFilters),
  });
  await sdk.crm.activities.list(company, {
    filters: JSON.stringify({ status: "pending", overdue: true } satisfies CrmActivityFilters),
  });
  await sdk.contacts.lead.stats(company, {
    filters: JSON.stringify({ score_min: 50 } satisfies LeadStatsFilters),
  });
  // @ts-expect-error an opportunity is open, won or lost
  const status: OpportunityFilters = { status: "pending" };
  void status;
}

async function writes(): Promise<void> {
  const create: CrmCreateOpportunityRequest = {
    title: "Annual licence",
    contact_id: id,
    pipeline_id: id,
    stage_id: id,
    amount: "1250.00",
    currency: "EUR",
  };
  await sdk.crm.opportunities.create(company, create);
  await sdk.crm.opportunities.move(company, id, {
    expected_version: 1,
    target_pipeline_id: id,
    target_stage_id: id,
    expected_definition_version: 1,
  });
  await sdk.crm.opportunities.close(company, id, { expected_version: 2, outcome: "won" });
  await sdk.contacts.lead.qualify(company, id, { expected_version: 1 });
  await sdk.crm.salesTeams.members.set(company, id, id, { role: "seller", present: true, expected_version: 1 });
  // A Lead needs no name when there is an email: the API takes it from there.
  await sdk.contacts.create(company, { kind: "person", email: "ana@acme.example", roles: ["lead"] });
  // A task is an activity with a project.
  const target = { type: "opportunity", id } as const;
  await sdk.crm.activities.create(company, { type: "task", title: "Send the offer", target, project_id: id, timezone: "Europe/Madrid" });

  // @ts-expect-error the amount is a decimal string
  await sdk.crm.opportunities.create(company, { ...create, amount: 1250 });
  // @ts-expect-error moving needs the version you last read
  await sdk.crm.opportunities.move(company, id, { target_pipeline_id: id, target_stage_id: id, expected_definition_version: 1 });
  // @ts-expect-error an opportunity is closed as won or lost
  await sdk.crm.opportunities.close(company, id, { expected_version: 2, outcome: "open" });
}

/** The three calls the contract marks as irreversible take their own idempotency key. */
async function irreversibleCalls(): Promise<void> {
  const conversion: CrmConvertOpportunityQuoteToInvoiceRequest = {
    quote_id: id,
    expected_quote_revision: 1,
    fiscal_contact_id: id,
  };
  await sdk.crm.opportunities.quotes.convertToInvoice(company, id, id, conversion, { idempotencyKey: "k" });
  await sdk.crm.captureForms.rotateAccess(company, id, undefined, { idempotencyKey: "k" });
  await sdk.crm.savedViews.delete(company, id, undefined, { idempotencyKey: "k" });
}

async function uploadsAndDownloads(): Promise<void> {
  const form = new FormData();
  form.append("file", new Blob(["hola"], { type: "text/plain" }), "notes.txt");
  await sdk.crm.documents.upload(company, form);
  const bytes: ArrayBuffer = (await sdk.crm.documents.download(company, id)).body;
  const report = await sdk.crm.imports.show(company, id);
  if (report.kind === "json") {
    const state: string = report.data.data.state;
    void state;
  }
  // @ts-expect-error only the JSON side carries the state of the import
  void report.data;
  void bytes;
}

/** Listings that nest the page inside `data` keep everything else in `page.body`, typed. */
async function listingBodies(): Promise<void> {
  const opportunities = await sdk.crm.opportunities.list(company, { group_by: "stage" });
  const open: number = opportunities.body.data.open_count;
  const totals: OpportunityPage["totals_by_currency"] = opportunities.body.data.totals_by_currency;
  const activities = await sdk.crm.activities.list(company);
  const overdue: number = activities.body.data.overdue_count;
  const records = await sdk.crm.savedViews.records(company, id);
  const version: CrmSavedViewSegment["view_version"] = records.body.data.view_version;
  // @ts-expect-error not a field of the page of activities
  void activities.body.data.open_count;
  void [open, totals, overdue, version];
}

/** The rest of the exported names, so a missing one fails the type check. */
type OtherExports = [
  ArchiveContactPersonV1Request,
  ArchiveSalesTeamV1Request,
  AssignContactRoleV1Request,
  AttachMakeWebhookRequest,
  ContactLeadSummary,
  CreateContactPersonV1Request,
  CreateSalesTeamV1Request,
  CrmAccessPolicy,
  CrmAccessPolicyPage,
  CrmAccessSalesTeam,
  CrmAccessSalesTeamPage,
  CrmActivity,
  CrmActivityAttachment,
  CrmActivityComment,
  CrmActivityPage,
  CrmActivityStats,
  CrmActivityStatsFilters,
  CrmAddOpportunityLineRequest,
  CrmArchiveSalesGoalRequest,
  CrmAssignLeadRequest,
  CrmBulkUpdateLeadsRequest,
  CrmBulkUpdateOpportunitiesRequest,
  CrmChangeLeadStageRequest,
  CrmCloseOpportunityRequest,
  CrmCommentCrmActivityRequest,
  CrmConfigurationArchiveFieldDefinitionRequest,
  CrmConfigurationConfigurationOptions,
  CrmConfigurationConfigurationRows,
  CrmConfigurationEnableContactLifecycleRequest,
  CrmConfigurationExport,
  CrmConfigurationFieldDefinitionRow,
  CrmConfigurationFieldOptionRow,
  CrmConfigurationFieldValues,
  CrmConfigurationPreview,
  CrmConfigurationPreviewFieldValuesRequest,
  CrmConfigurationReplaceFieldValuesRequest,
  CrmConfigurationSaveFieldDefinitionRequest,
  CrmConfigurationSaveFieldOptionRequest,
  CrmContactNormalizationPreview,
  CrmContactPeopleMergePreview,
  CrmContactPerson,
  CrmContactPersonDuplicate,
  CrmContactPersonInteractions,
  CrmContactPersonListItem,
  CrmContactRelationship,
  CrmCreateCrmActivityRequest,
  CrmCreateLinkedCrmTaskRequest,
  CrmCreateOpportunityQuoteRequest,
  CrmCreateSalesGoalRequest,
  CrmDeleteCrmActivityAttachmentRequest,
  CrmDisqualifyLeadRequest,
  CrmInsightsExportStatus,
  CrmInvoiceConversionOriginal,
  CrmLinkOpportunityDocumentRequest,
  CrmLinkedTask,
  CrmLinkedTaskPage,
  CrmLogCrmEmailRequest,
  CrmMoveOpportunityStageRequest,
  CrmPreviewLeadErasureRequest,
  CrmPrivateDocument,
  CrmPrivateDocumentList,
  CrmPublishCaptureFormRequest,
  CrmQualifyLeadRequest,
  CrmReauthorizeCaptureFormRequest,
  CrmRecordLeadConsentRequest,
  CrmRemoveOpportunityLineRequest,
  CrmReopenLeadRequest,
  CrmReopenOpportunityRequest,
  CrmReplaceOpportunityLinesRequest,
  CrmReplayCaptureSubmissionRequest,
  CrmRotateCaptureAccessRequest,
  CrmSaveCaptureFormRequest,
  CrmSavedViewCreate,
  CrmSavedViewDelete,
  CrmSavedViewExport,
  CrmSavedViewExportRequest,
  CrmSavedViewPage,
  CrmSavedViewUpdate,
  CrmSavedViewView,
  CrmSetOpportunityParticipantsRequest,
  CrmSubmitAuthenticatedCaptureRequest,
  CrmTaskActionAvailability,
  CrmTransitionCrmActivityRequest,
  CrmUnlinkCrmTaskRequest,
  CrmUnlinkOpportunityDocumentRequest,
  CrmUpdateCrmActivityRequest,
  CrmUpdateLeadRequest,
  CrmUpdateLinkedCrmTaskRequest,
  CrmUpdateOpportunityLineRequest,
  CrmUpdateOpportunityRequest,
  CrmUpdateSalesGoalRequest,
  CrmUploadCrmActivityAttachmentRequest,
  ExportCrmInsightsRequest,
  ExportCrmInsightsV1Resource,
  GetCrmForecastSeriesResource,
  GetCrmForecastV1Resource,
  GetCrmSalesInsightsV1Resource,
  GetCrmStageFlowResource,
  LeadBulkResult,
  LeadErasurePreview,
  LeadExport,
  LeadHistoryPage,
  LeadStats,
  ListStalledOpportunitiesV1Resource,
  MergeContactPeopleV1Request,
  Opportunity,
  OpportunityBulkResult,
  OpportunityDocumentsList,
  OpportunityFinancialSummary,
  OpportunityHealth,
  OpportunityLineQuotePreview,
  OpportunityLineTotals,
  OpportunityLineWriteResult,
  OpportunityTimeline,
  OpportunityTrend,
  PipelineArchivePipelineRequest,
  PipelineArchivePipelineStageRequest,
  PipelineCreateCrmStagePlaybookRequest,
  PipelineCreatePipelineRequest,
  PipelinePage,
  PipelinePreviewStageRemapRequest,
  PipelinePublishCrmStagePlaybookRequest,
  PipelineReorderPipelineStagesRequest,
  PipelineSaveCrmStagePlaybookRequest,
  PipelineSaveLossReasonRequest,
  PipelineSavePipelineStageRequest,
  PipelineStagePlaybook,
  PipelineStageUsagePreview,
  PipelineUpdatePipelineRequest,
  PrepareMakeWebhookRequest,
  PreviewContactNormalizationV1Request,
  PreviewContactPeopleMergeV1Request,
  ReplaceContactRelationshipsV1Request,
  SalesGoal,
  SalesGoalBreakdown,
  SalesGoalDrillThrough,
  SalesGoalList,
  SalesGoalProgress,
  SalesGoalSeries,
  SetCrmAccessPolicyV1Request,
  SetSalesTeamMemberV1Request,
  UpdateContactPersonV1Request,
  UpdateSalesTeamV1Request,
];

describe("CRM types", () => {
  it("are exported from the entry point and typed by the wrappers (checked by tsc)", () => {
    // Nothing to run: this file compiles, or `npm run typecheck` fails.
    const declarations = [reads, queryFilters, writes, irreversibleCalls, uploadsAndDownloads, listingBodies];
    const others: OtherExports | [] = [];
    expect(others).toEqual([]);
    expect(declarations.every((declaration) => typeof declaration === "function")).toBe(true);
  });
});
