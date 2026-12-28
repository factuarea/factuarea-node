// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryOrJsonResponse, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { ArchivePipelineData, ArchivePipelineResponses, ArchivePipelineStageData, ArchivePipelineStageResponses, AttachCrmMakeWebhookData, AttachCrmMakeWebhookResponses, CreateCrmStagePlaybookData, CreateCrmStagePlaybookResponses, CreatePipelineData, CreatePipelineResponses, CrmAddOpportunityLineData, CrmAddOpportunityLineResponses, CrmArchiveCommercialDocumentData, CrmArchiveCommercialDocumentResponses, CrmArchiveSalesGoalData, CrmArchiveSalesGoalResponses, CrmArchiveSalesTeamData, CrmArchiveSalesTeamResponses, CrmBulkUpdateOpportunitiesData, CrmBulkUpdateOpportunitiesResponses, CrmCloseOpportunityData, CrmCloseOpportunityResponses, CrmCommentCrmActivityData, CrmCommentCrmActivityResponses, CrmConfigurationArchiveFieldDefinitionData, CrmConfigurationArchiveFieldDefinitionResponses, CrmConfigurationEnableContactLifecycleData, CrmConfigurationEnableContactLifecycleResponses, CrmConfigurationExportCrmFieldValuesResponses, CrmConfigurationGetCrmFieldValuesResponses, CrmConfigurationListCrmConfigurationResponses, CrmConfigurationPreviewCrmFieldValuesData, CrmConfigurationPreviewCrmFieldValuesResponses, CrmConfigurationReplaceCrmFieldValuesData, CrmConfigurationReplaceCrmFieldValuesResponses, CrmConfigurationSaveFieldDefinitionData, CrmConfigurationSaveFieldDefinitionResponses, CrmConfigurationSaveFieldOptionData, CrmConfigurationSaveFieldOptionResponses, CrmContactPeopleArchiveData, CrmContactPeopleArchiveResponses, CrmContactPeopleCreateData, CrmContactPeopleCreateResponses, CrmContactPeopleDuplicatesResponses, CrmContactPeopleIndexResponses, CrmContactPeopleInteractionsResponses, CrmContactPeopleMergeData, CrmContactPeopleMergePreviewData, CrmContactPeopleMergePreviewResponses, CrmContactPeopleMergeResponses, CrmContactPeopleNormalizeData, CrmContactPeopleNormalizeResponses, CrmContactPeopleOptionsResponses, CrmContactPeopleRelationshipsData, CrmContactPeopleRelationshipsResponses, CrmContactPeopleShowResponses, CrmContactPeopleUpdateData, CrmContactPeopleUpdateResponses, CrmConvertOpportunityQuoteToInvoiceData, CrmConvertOpportunityQuoteToInvoiceResponses, CrmCreateCrmActivityData, CrmCreateCrmActivityResponses, CrmCreateLinkedCrmTaskData, CrmCreateLinkedCrmTaskResponses, CrmCreateOpportunityData, CrmCreateOpportunityQuoteData, CrmCreateOpportunityQuoteResponses, CrmCreateOpportunityResponses, CrmCreateSalesGoalData, CrmCreateSalesGoalResponses, CrmCreateSalesTeamData, CrmCreateSalesTeamResponses, CrmDeleteCrmActivityAttachmentData, CrmDeleteCrmActivityAttachmentResponses, CrmDownloadCrmActivityAttachmentResponses, CrmExportOpportunitiesResponses, CrmGetActivityResponseSlaResponses, CrmGetAddOpportunityLineOriginalResponses, CrmGetCaptureFormResponses, CrmGetCaptureMetricsResponses, CrmGetCaptureMetricsSummaryResponses, CrmGetCommercialDocumentResponses, CrmGetCommercialDocumentRestoreOriginalResponses, CrmGetCrmAccessContextResponses, CrmGetCrmActivityCreateOriginalResponses, CrmGetCrmActivityResponses, CrmGetCrmTaskActionAvailabilityResponses, CrmGetInvoiceConversionOriginalResponses, CrmGetOAuthCredentialContextResponses, CrmGetOpportunityCreateOriginalResponses, CrmGetOpportunityFinancialSummaryResponses, CrmGetOpportunityHealthResponses, CrmGetOpportunityLineTotalsResponses, CrmGetOpportunityQuotePreviewResponses, CrmGetOpportunityResponses, CrmGetOpportunityStageOriginalResponses, CrmGetOriginalCaptureFormSaveResponses, CrmGetRemoveOpportunityLineOriginalResponses, CrmGetReplaceOpportunityLinesOriginalResponses, CrmGetSalesGoalDrillThroughResponses, CrmGetSalesGoalProgressResponses, CrmGetSalesTeamResponses, CrmGetServiceFormSubmissionResponses, CrmGetUpdateOpportunityLineOriginalResponses, CrmLinkCommercialDocumentData, CrmLinkCommercialDocumentResponses, CrmLinkOpportunityDocumentData, CrmLinkOpportunityDocumentResponses, CrmListCaptureFormsResponses, CrmListCaptureSubmissionsResponses, CrmListCommercialDocumentsResponses, CrmListCrmAccessPoliciesResponses, CrmListCrmActivitiesResponses, CrmListLinkedCrmTasksResponses, CrmListOpportunitiesResponses, CrmListOpportunityDocumentCandidatesResponses, CrmListOpportunityDocumentsResponses, CrmListSalesGoalsResponses, CrmListSalesTeamsResponses, CrmLogCrmEmailData, CrmLogCrmEmailResponses, CrmMoveOpportunityStageData, CrmMoveOpportunityStageResponses, CrmPrepareCaptureFormSaveResponses, CrmPublishCaptureFormData, CrmPublishCaptureFormResponses, CrmReauthorizeCaptureFormData, CrmReauthorizeCaptureFormResponses, CrmRemoveOpportunityLineData, CrmRemoveOpportunityLineResponses, CrmRenameCommercialDocumentData, CrmRenameCommercialDocumentResponses, CrmReopenOpportunityData, CrmReopenOpportunityResponses, CrmReplaceCommercialDocumentVersionResponses, CrmReplaceOpportunityLinesData, CrmReplaceOpportunityLinesResponses, CrmReplayCaptureSubmissionData, CrmReplayCaptureSubmissionResponses, CrmRestoreCommercialDocumentData, CrmRestoreCommercialDocumentResponses, CrmRevokeCommercialDocumentShareData, CrmRevokeCommercialDocumentShareResponses, CrmRotateCaptureAccessData, CrmRotateCaptureAccessResponses, CrmSaveCaptureFormData, CrmSaveCaptureFormResponses, CrmSavedViewsDeleteData, CrmSavedViewsDeleteResponses, CrmSavedViewsEvaluateResponses, CrmSavedViewsExportData, CrmSavedViewsExportResponses, CrmSavedViewsGetCreateReceiptResponses, CrmSavedViewsGetDeleteReceiptResponses, CrmSavedViewsGetExportResponses, CrmSavedViewsGetResponses, CrmSavedViewsGetUpdateReceiptResponses, CrmSavedViewsListResponses, CrmSavedViewsRecoverExportResponses, CrmSavedViewsSaveData, CrmSavedViewsSaveResponses, CrmSavedViewsUpdateData, CrmSavedViewsUpdateResponses, CrmSetCrmAccessPolicyData, CrmSetCrmAccessPolicyResponses, CrmSetOpportunityParticipantsData, CrmSetOpportunityParticipantsResponses, CrmSetSalesTeamMemberData, CrmSetSalesTeamMemberResponses, CrmShareCommercialDocumentData, CrmShareCommercialDocumentResponses, CrmSubmitAuthenticatedCaptureData, CrmSubmitAuthenticatedCaptureResponses, CrmTransitionCrmActivityData, CrmTransitionCrmActivityResponses, CrmUnlinkCrmTaskData, CrmUnlinkCrmTaskResponses, CrmUnlinkOpportunityDocumentData, CrmUnlinkOpportunityDocumentResponses, CrmUpdateCrmActivityData, CrmUpdateCrmActivityResponses, CrmUpdateLinkedCrmTaskData, CrmUpdateLinkedCrmTaskResponses, CrmUpdateOpportunityData, CrmUpdateOpportunityLineData, CrmUpdateOpportunityLineResponses, CrmUpdateOpportunityResponses, CrmUpdateSalesGoalData, CrmUpdateSalesGoalResponses, CrmUpdateSalesTeamData, CrmUpdateSalesTeamResponses, CrmUploadCommercialDocumentResponses, CrmUploadCrmActivityAttachmentResponses, DetachCrmMakeWebhookResponses, ExportCrmInsightsData, ExportCrmInsightsResponses, FindCrmStagePlaybookResponses, GetCrmForecastResponses, GetCrmMakeWebhookOriginalResponses, GetCrmSalesInsightsResponses, GetPipelineResponses, ListPipelinesResponses, ListStalledOpportunitiesResponses, PrepareCrmMakeWebhookVerificationData, PrepareCrmMakeWebhookVerificationResponses, PreviewStageRemapData, PreviewStageRemapResponses, PublicApiV1CrmActivitiesStatsResponses, PublicApiV1CrmEntityExportsRequestData, PublicApiV1CrmEntityExportsRequestResponses, PublicApiV1CrmEntityExportsShowResponses, PublicApiV1CrmInsightsExportStatusResponses, PublicApiV1CrmInsightsForecastSeriesResponses, PublicApiV1CrmInsightsStageFlowResponses, PublicApiV1CrmOpportunitiesTimelineResponses, PublicApiV1CrmOpportunitiesTrendResponses, PublicApiV1CrmSalesGoalsBreakdownResponses, PublicApiV1CrmSalesGoalsSeriesResponses, PublicApiV1CrmSpreadsheetImportsApplyData, PublicApiV1CrmSpreadsheetImportsApplyOriginalResponses, PublicApiV1CrmSpreadsheetImportsApplyResponses, PublicApiV1CrmSpreadsheetImportsPreviewData, PublicApiV1CrmSpreadsheetImportsPreviewResponses, PublicApiV1CrmSpreadsheetImportsRecoveryPreviewData, PublicApiV1CrmSpreadsheetImportsRecoveryPreviewResponses, PublicApiV1CrmSpreadsheetImportsShowResponses, PublishCrmStagePlaybookData, PublishCrmStagePlaybookResponses, ReorderPipelineStagesData, ReorderPipelineStagesResponses, SaveCrmStagePlaybookData, SaveCrmStagePlaybookResponses, SaveLossReasonData, SaveLossReasonResponses, SavePipelineStageData, SavePipelineStageResponses, SaveStageHealthConfigurationData, SaveStageHealthConfigurationResponses, UpdatePipelineData, UpdatePipelineResponses } from "../generated/types.gen.js";


export class CrmOpportunitiesLinesResource extends BaseResource {
  /** Add a line to an opportunity */
  async create(company: string, opportunity: string, body?: CrmAddOpportunityLineData["body"], config?: RequestConfig): Promise<CrmAddOpportunityLineResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines", { "company": company, "opportunity": opportunity });
    return this._send<CrmAddOpportunityLineResponses[201]>("POST", path, body, config);
  }

  /** Replace the lines of an opportunity */
  async replace(company: string, opportunity: string, body?: CrmReplaceOpportunityLinesData["body"], config?: RequestConfig): Promise<CrmReplaceOpportunityLinesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines", { "company": company, "opportunity": opportunity });
    return this._send<CrmReplaceOpportunityLinesResponses[200]>("PATCH", path, body, config);
  }

  /**
   * Check the result of adding a line
   * Looks up an earlier write: pass its `Idempotency-Key` as `config.idempotencyKey`.
   */
  async createResult(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetAddOpportunityLineOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/add/original", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetAddOpportunityLineOriginalResponses[200]>(path, params, config);
  }

  /**
   * Check the result of replacing the lines
   * Looks up an earlier write: pass its `Idempotency-Key` as `config.idempotencyKey`.
   */
  async replaceResult(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetReplaceOpportunityLinesOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/replace/original", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetReplaceOpportunityLinesOriginalResponses[200]>(path, params, config);
  }

  /**
   * Check the result of updating a line
   * Looks up an earlier write: pass its `Idempotency-Key` as `config.idempotencyKey`.
   */
  async updateResult(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetUpdateOpportunityLineOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/update/original", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetUpdateOpportunityLineOriginalResponses[200]>(path, params, config);
  }

  /**
   * Check the result of removing a line
   * Looks up an earlier write: pass its `Idempotency-Key` as `config.idempotencyKey`.
   */
  async deleteResult(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetRemoveOpportunityLineOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/remove/original", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetRemoveOpportunityLineOriginalResponses[200]>(path, params, config);
  }

  /** Retrieve the totals of the lines */
  async totals(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetOpportunityLineTotalsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/totals", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetOpportunityLineTotalsResponses[200]>(path, params, config);
  }

  /** Remove a line from an opportunity */
  async delete(company: string, opportunity: string, line: string, body?: CrmRemoveOpportunityLineData["body"], config?: RequestConfig): Promise<CrmRemoveOpportunityLineResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/{line}", { "company": company, "opportunity": opportunity, "line": line });
    return this._send<CrmRemoveOpportunityLineResponses[200]>("DELETE", path, body, config);
  }

  /** Update a line of an opportunity */
  async update(company: string, opportunity: string, line: string, body?: CrmUpdateOpportunityLineData["body"], config?: RequestConfig): Promise<CrmUpdateOpportunityLineResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/{line}", { "company": company, "opportunity": opportunity, "line": line });
    return this._send<CrmUpdateOpportunityLineResponses[200]>("PATCH", path, body, config);
  }
}

export class CrmOpportunitiesQuotesResource extends BaseResource {
  /** Convert the quote of an opportunity into an invoice */
  async convertToInvoice(company: string, opportunity: string, quote: string, body?: CrmConvertOpportunityQuoteToInvoiceData["body"], config?: RequestConfig): Promise<CrmConvertOpportunityQuoteToInvoiceResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/opportunitydocuments/{opportunity}/quotes/{quote}/convert-to-invoice", { "company": company, "opportunity": opportunity, "quote": quote });
    return this._send<CrmConvertOpportunityQuoteToInvoiceResponses[201]>("POST", path, body, config);
  }

  /** Create a quote from an opportunity */
  async create(company: string, opportunity: string, body?: CrmCreateOpportunityQuoteData["body"], config?: RequestConfig): Promise<CrmCreateOpportunityQuoteResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/opportunitydocuments/{opportunity}/quotes", { "company": company, "opportunity": opportunity });
    return this._send<CrmCreateOpportunityQuoteResponses[201]>("POST", path, body, config);
  }

  /** Preview the quote of an opportunity */
  async preview(company: string, opportunity: string, config?: RequestConfig): Promise<CrmGetOpportunityQuotePreviewResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/quote-preview", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetOpportunityQuotePreviewResponses[200]>(path, undefined, config);
  }
}

export class CrmOpportunitiesDocumentsResource extends BaseResource {
  /** Link a document to an opportunity */
  async link(company: string, opportunity: string, body?: CrmLinkOpportunityDocumentData["body"], config?: RequestConfig): Promise<CrmLinkOpportunityDocumentResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/opportunitydocuments/{opportunity}/documents", { "company": company, "opportunity": opportunity });
    return this._send<CrmLinkOpportunityDocumentResponses[201]>("POST", path, body, config);
  }

  /** List the documents of an opportunity */
  async list(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmListOpportunityDocumentsResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/opportunitydocuments/{opportunity}/documents", { "company": company, "opportunity": opportunity });
    return this._paginate<unknown, CrmListOpportunityDocumentsResponses[200]>(path, params, "cursor", config, "items");
  }

  /** Search documents to link */
  async candidates(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmListOpportunityDocumentCandidatesResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/opportunities/{opportunity}/documents/candidates", { "company": company, "opportunity": opportunity });
    return this._paginate<unknown, CrmListOpportunityDocumentCandidatesResponses[200]>(path, params, "cursor", config, "items");
  }

  /** Unlink a document from an opportunity */
  async unlink(company: string, opportunity: string, link: string, body?: CrmUnlinkOpportunityDocumentData["body"], config?: RequestConfig): Promise<CrmUnlinkOpportunityDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunitydocuments/{opportunity}/documents/{link}", { "company": company, "opportunity": opportunity, "link": link });
    return this._send<CrmUnlinkOpportunityDocumentResponses[200]>("DELETE", path, body, config);
  }
}

export class CrmOpportunitiesResource extends BaseResource {
  readonly lines: CrmOpportunitiesLinesResource;
  readonly quotes: CrmOpportunitiesQuotesResource;
  readonly documents: CrmOpportunitiesDocumentsResource;

  constructor(client: HttpClient) {
    super(client);
    this.lines = new CrmOpportunitiesLinesResource(client);
    this.quotes = new CrmOpportunitiesQuotesResource(client);
    this.documents = new CrmOpportunitiesDocumentsResource(client);
  }

  /** Update opportunities in bulk */
  async bulkUpdate(company: string, body?: CrmBulkUpdateOpportunitiesData["body"], config?: RequestConfig): Promise<CrmBulkUpdateOpportunitiesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/bulk", { "company": company });
    return this._send<CrmBulkUpdateOpportunitiesResponses[200]>("POST", path, body, config);
  }

  /** Close an opportunity */
  async close(company: string, opportunity: string, body?: CrmCloseOpportunityData["body"], config?: RequestConfig): Promise<CrmCloseOpportunityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/close", { "company": company, "opportunity": opportunity });
    return this._send<CrmCloseOpportunityResponses[200]>("POST", path, body, config);
  }

  /** Create an opportunity */
  async create(company: string, body?: CrmCreateOpportunityData["body"], config?: RequestConfig): Promise<CrmCreateOpportunityResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity", { "company": company });
    return this._send<CrmCreateOpportunityResponses[201]>("POST", path, body, config);
  }

  /** List opportunities */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmListOpportunitiesResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/opportunity", { "company": company });
    return this._paginate<unknown, CrmListOpportunitiesResponses[200]>(path, params, "cursor", config, "items");
  }

  /** Export opportunities */
  async export(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmExportOpportunitiesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/export", { "company": company });
    return this._get<CrmExportOpportunitiesResponses[200]>(path, params, config);
  }

  /**
   * Check the result of creating an opportunity
   * Looks up an earlier write: pass its `Idempotency-Key` as `config.idempotencyKey`.
   */
  async createResult(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetOpportunityCreateOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/create/original", { "company": company });
    return this._get<CrmGetOpportunityCreateOriginalResponses[200]>(path, params, config);
  }

  /** Retrieve the financial summary of an opportunity */
  async financialSummary(company: string, opportunity: string, config?: RequestConfig): Promise<CrmGetOpportunityFinancialSummaryResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunitydocuments/{opportunity}/financial-summary", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetOpportunityFinancialSummaryResponses[200]>(path, undefined, config);
  }

  /** Retrieve the health of an opportunity */
  async health(company: string, opportunity: string, config?: RequestConfig): Promise<CrmGetOpportunityHealthResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunities/{opportunity}/health", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetOpportunityHealthResponses[200]>(path, undefined, config);
  }

  /**
   * Check the result of a stage change
   * Looks up an earlier write: pass its `Idempotency-Key` as `config.idempotencyKey`.
   */
  async moveResult(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetOpportunityStageOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/stage/original", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetOpportunityStageOriginalResponses[200]>(path, params, config);
  }

  /** List the timeline of an opportunity */
  async timeline(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, PublicApiV1CrmOpportunitiesTimelineResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/timeline", { "company": company, "opportunity": opportunity });
    return this._paginate<unknown, PublicApiV1CrmOpportunitiesTimelineResponses[200]>(path, params, "cursor", config, "items");
  }

  /** Retrieve the trend of opportunities */
  async trend(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1CrmOpportunitiesTrendResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/trend", { "company": company });
    return this._get<PublicApiV1CrmOpportunitiesTrendResponses[200]>(path, params, config);
  }

  /** Retrieve an opportunity */
  async show(company: string, opportunity: string, config?: RequestConfig): Promise<CrmGetOpportunityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetOpportunityResponses[200]>(path, undefined, config);
  }

  /** Update an opportunity */
  async update(company: string, opportunity: string, body?: CrmUpdateOpportunityData["body"], config?: RequestConfig): Promise<CrmUpdateOpportunityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}", { "company": company, "opportunity": opportunity });
    return this._send<CrmUpdateOpportunityResponses[200]>("PATCH", path, body, config);
  }

  /** Move an opportunity to another stage */
  async move(company: string, opportunity: string, body?: CrmMoveOpportunityStageData["body"], config?: RequestConfig): Promise<CrmMoveOpportunityStageResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/stage", { "company": company, "opportunity": opportunity });
    return this._send<CrmMoveOpportunityStageResponses[200]>("POST", path, body, config);
  }

  /** Reopen an opportunity */
  async reopen(company: string, opportunity: string, body?: CrmReopenOpportunityData["body"], config?: RequestConfig): Promise<CrmReopenOpportunityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/reopen", { "company": company, "opportunity": opportunity });
    return this._send<CrmReopenOpportunityResponses[200]>("POST", path, body, config);
  }

  /** Set the participants of an opportunity */
  async setParticipants(company: string, opportunity: string, body?: CrmSetOpportunityParticipantsData["body"], config?: RequestConfig): Promise<CrmSetOpportunityParticipantsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/participants", { "company": company, "opportunity": opportunity });
    return this._send<CrmSetOpportunityParticipantsResponses[200]>("PATCH", path, body, config);
  }
}

export class CrmImportsResource extends BaseResource {
  /** Apply an import */
  async apply(company: string, run: string, body?: PublicApiV1CrmSpreadsheetImportsApplyData["body"], config?: RequestConfig): Promise<PublicApiV1CrmSpreadsheetImportsApplyResponses[202]> {
    const path = this.buildPath("/companies/{company}/crm/imports/{run}/apply", { "company": company, "run": run });
    return this._send<PublicApiV1CrmSpreadsheetImportsApplyResponses[202]>("POST", path, body, config);
  }

  /** Retrieve an import */
  async show(company: string, run: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryOrJsonResponse<PublicApiV1CrmSpreadsheetImportsShowResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/imports/{run}", { "company": company, "run": run });
    return this._binaryOrJson<PublicApiV1CrmSpreadsheetImportsShowResponses[200]>(path, "GET", params, undefined, config);
  }

  /**
   * Check the result of applying an import
   * Looks up an earlier write: pass its `Idempotency-Key` as `config.idempotencyKey`.
   */
  async applyResult(company: string, run: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1CrmSpreadsheetImportsApplyOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/imports/{run}/apply/original", { "company": company, "run": run });
    return this._get<PublicApiV1CrmSpreadsheetImportsApplyOriginalResponses[200]>(path, params, config);
  }

  /** Preview the recovery of an import */
  async recoveryPreview(company: string, run: string, body?: PublicApiV1CrmSpreadsheetImportsRecoveryPreviewData["body"], config?: RequestConfig): Promise<PublicApiV1CrmSpreadsheetImportsRecoveryPreviewResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/imports/{run}/recovery-preview", { "company": company, "run": run });
    return this._send<PublicApiV1CrmSpreadsheetImportsRecoveryPreviewResponses[200]>("POST", path, body, config);
  }

  /** Preview an import */
  async preview(company: string, body?: PublicApiV1CrmSpreadsheetImportsPreviewData["body"], config?: RequestConfig): Promise<PublicApiV1CrmSpreadsheetImportsPreviewResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/imports/preview", { "company": company });
    return this._send<PublicApiV1CrmSpreadsheetImportsPreviewResponses[201]>("POST", path, body, config);
  }
}

export class CrmDocumentsResource extends BaseResource {
  /** Archive a private document */
  async archive(company: string, document: string, body?: CrmArchiveCommercialDocumentData["body"], config?: RequestConfig): Promise<CrmArchiveCommercialDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/archive", { "company": company, "document": document });
    return this._send<CrmArchiveCommercialDocumentResponses[200]>("POST", path, body, config);
  }

  /** Download a private document */
  async download(company: string, document: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/download", { "company": company, "document": document });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** Retrieve a private document */
  async show(company: string, document: string, config?: RequestConfig): Promise<CrmGetCommercialDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}", { "company": company, "document": document });
    return this._get<CrmGetCommercialDocumentResponses[200]>(path, undefined, config);
  }

  /** Check the invoice created from a document */
  async invoiceConversion(company: string, sourceType: string, source: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetInvoiceConversionOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/invoice-original/{sourceType}/{source}", { "company": company, "sourceType": sourceType, "source": source });
    return this._get<CrmGetInvoiceConversionOriginalResponses[200]>(path, params, config);
  }

  /**
   * Check the result of restoring a document
   * Looks up an earlier write: pass its `Idempotency-Key` as `config.idempotencyKey`.
   */
  async restoreResult(company: string, document: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetCommercialDocumentRestoreOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/restore/original", { "company": company, "document": document });
    return this._get<CrmGetCommercialDocumentRestoreOriginalResponses[200]>(path, params, config);
  }

  /** Link a private document to a record */
  async link(company: string, document: string, body?: CrmLinkCommercialDocumentData["body"], config?: RequestConfig): Promise<CrmLinkCommercialDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/links", { "company": company, "document": document });
    return this._send<CrmLinkCommercialDocumentResponses[200]>("POST", path, body, config);
  }

  /** List private documents */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmListCommercialDocumentsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents", { "company": company });
    return this._get<CrmListCommercialDocumentsResponses[200]>(path, params, config);
  }

  /** Upload a private document */
  async upload(company: string, formData: FormData, config?: RequestConfig): Promise<CrmUploadCommercialDocumentResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/documents", { "company": company });
    return this._sendForm<CrmUploadCommercialDocumentResponses[201]>(path, formData, config);
  }

  /** Rename a private document */
  async rename(company: string, document: string, body?: CrmRenameCommercialDocumentData["body"], config?: RequestConfig): Promise<CrmRenameCommercialDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/title", { "company": company, "document": document });
    return this._send<CrmRenameCommercialDocumentResponses[200]>("POST", path, body, config);
  }

  /** Upload a new version of a document */
  async uploadVersion(company: string, document: string, formData: FormData, config?: RequestConfig): Promise<CrmReplaceCommercialDocumentVersionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/versions", { "company": company, "document": document });
    return this._sendForm<CrmReplaceCommercialDocumentVersionResponses[200]>(path, formData, config);
  }

  /** Restore a private document */
  async restore(company: string, document: string, body?: CrmRestoreCommercialDocumentData["body"], config?: RequestConfig): Promise<CrmRestoreCommercialDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/restore", { "company": company, "document": document });
    return this._send<CrmRestoreCommercialDocumentResponses[200]>("POST", path, body, config);
  }

  /** Stop sharing a private document */
  async revokeShare(company: string, document: string, body?: CrmRevokeCommercialDocumentShareData["body"], config?: RequestConfig): Promise<CrmRevokeCommercialDocumentShareResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/shares/revoke", { "company": company, "document": document });
    return this._send<CrmRevokeCommercialDocumentShareResponses[200]>("POST", path, body, config);
  }

  /** Share a private document */
  async share(company: string, document: string, body?: CrmShareCommercialDocumentData["body"], config?: RequestConfig): Promise<CrmShareCommercialDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/shares", { "company": company, "document": document });
    return this._send<CrmShareCommercialDocumentResponses[200]>("POST", path, body, config);
  }
}

export class CrmContactPeopleResource extends BaseResource {
  /** Archive a contact person */
  async archive(company: string, person: string, body?: CrmContactPeopleArchiveData["body"], config?: RequestConfig): Promise<CrmContactPeopleArchiveResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/{person}/archive", { "company": company, "person": person });
    return this._send<CrmContactPeopleArchiveResponses[200]>("POST", path, body, config);
  }

  /** Create a contact person */
  async create(company: string, body?: CrmContactPeopleCreateData["body"], config?: RequestConfig): Promise<CrmContactPeopleCreateResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people", { "company": company });
    return this._send<CrmContactPeopleCreateResponses[200 | 201]>("POST", path, body, config);
  }

  /** List contact people */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmContactPeopleIndexResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people", { "company": company });
    return this._get<CrmContactPeopleIndexResponses[200]>(path, params, config);
  }

  /** Find possible duplicates of a person */
  async duplicates(company: string, person: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmContactPeopleDuplicatesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/{person}/duplicates", { "company": company, "person": person });
    return this._get<CrmContactPeopleDuplicatesResponses[200]>(path, params, config);
  }

  /** Retrieve a contact person */
  async show(company: string, person: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmContactPeopleShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/{person}", { "company": company, "person": person });
    return this._get<CrmContactPeopleShowResponses[200]>(path, params, config);
  }

  /** Update a contact person */
  async update(company: string, person: string, body?: CrmContactPeopleUpdateData["body"], config?: RequestConfig): Promise<CrmContactPeopleUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/{person}", { "company": company, "person": person });
    return this._send<CrmContactPeopleUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Retrieve the interactions with a person */
  async interactions(company: string, person: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmContactPeopleInteractionsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/{person}/interactions", { "company": company, "person": person });
    return this._get<CrmContactPeopleInteractionsResponses[200]>(path, params, config);
  }

  /** List options for contact people */
  async options(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmContactPeopleOptionsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/options", { "company": company });
    return this._get<CrmContactPeopleOptionsResponses[200]>(path, params, config);
  }

  /** Merge two people */
  async merge(company: string, body?: CrmContactPeopleMergeData["body"], config?: RequestConfig): Promise<CrmContactPeopleMergeResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/merge", { "company": company });
    return this._send<CrmContactPeopleMergeResponses[200]>("POST", path, body, config);
  }

  /** Check the data of a person */
  async previewNormalization(company: string, body?: CrmContactPeopleNormalizeData["body"], config?: RequestConfig): Promise<CrmContactPeopleNormalizeResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/normalization-preview", { "company": company });
    return this._send<CrmContactPeopleNormalizeResponses[200]>("POST", path, body, config);
  }

  /** Preview the merge of two people */
  async previewMerge(company: string, body?: CrmContactPeopleMergePreviewData["body"], config?: RequestConfig): Promise<CrmContactPeopleMergePreviewResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/merge-preview", { "company": company });
    return this._send<CrmContactPeopleMergePreviewResponses[200]>("POST", path, body, config);
  }

  /** Set the relationships of a person */
  async setRelationships(company: string, person: string, body?: CrmContactPeopleRelationshipsData["body"], config?: RequestConfig): Promise<CrmContactPeopleRelationshipsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/{person}/relationships", { "company": company, "person": person });
    return this._send<CrmContactPeopleRelationshipsResponses[200]>("PATCH", path, body, config);
  }
}

export class CrmConfigurationFieldDefinitionsResource extends BaseResource {
  /** Archive a custom field */
  async archive(company: string, id: string, body?: CrmConfigurationArchiveFieldDefinitionData["body"], config?: RequestConfig): Promise<CrmConfigurationArchiveFieldDefinitionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/field-definitions/{id}/archive", { "company": company, "id": id });
    return this._send<CrmConfigurationArchiveFieldDefinitionResponses[200]>("POST", path, body, config);
  }

  /** Create or update a custom field */
  async save(company: string, body?: CrmConfigurationSaveFieldDefinitionData["body"], config?: RequestConfig): Promise<CrmConfigurationSaveFieldDefinitionResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/field-definitions/save", { "company": company });
    return this._send<CrmConfigurationSaveFieldDefinitionResponses[200 | 201]>("POST", path, body, config);
  }
}

export class CrmConfigurationValuesResource extends BaseResource {
  /** Export the custom fields of a record */
  async export(company: string, scope: string, id: string, config?: RequestConfig): Promise<CrmConfigurationExportCrmFieldValuesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/values/{scope}/{id}/export", { "company": company, "scope": scope, "id": id });
    return this._get<CrmConfigurationExportCrmFieldValuesResponses[200]>(path, undefined, config);
  }

  /** Retrieve the custom fields of a record */
  async show(company: string, scope: string, id: string, config?: RequestConfig): Promise<CrmConfigurationGetCrmFieldValuesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/values/{scope}/{id}", { "company": company, "scope": scope, "id": id });
    return this._get<CrmConfigurationGetCrmFieldValuesResponses[200]>(path, undefined, config);
  }

  /** Update the custom fields of a record */
  async update(company: string, scope: string, id: string, body?: CrmConfigurationReplaceCrmFieldValuesData["body"], config?: RequestConfig): Promise<CrmConfigurationReplaceCrmFieldValuesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/values/{scope}/{id}", { "company": company, "scope": scope, "id": id });
    return this._send<CrmConfigurationReplaceCrmFieldValuesResponses[200]>("PATCH", path, body, config);
  }

  /** Check the custom fields of a record */
  async preview(company: string, body?: CrmConfigurationPreviewCrmFieldValuesData["body"], config?: RequestConfig): Promise<CrmConfigurationPreviewCrmFieldValuesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/values/preview", { "company": company });
    return this._send<CrmConfigurationPreviewCrmFieldValuesResponses[200]>("POST", path, body, config);
  }
}

export class CrmConfigurationFieldOptionsResource extends BaseResource {
  /** Create or update an option of a field */
  async save(company: string, body?: CrmConfigurationSaveFieldOptionData["body"], config?: RequestConfig): Promise<CrmConfigurationSaveFieldOptionResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/field-options/save", { "company": company });
    return this._send<CrmConfigurationSaveFieldOptionResponses[200 | 201]>("POST", path, body, config);
  }
}

export class CrmConfigurationResource extends BaseResource {
  readonly fieldDefinitions: CrmConfigurationFieldDefinitionsResource;
  readonly values: CrmConfigurationValuesResource;
  readonly fieldOptions: CrmConfigurationFieldOptionsResource;

  constructor(client: HttpClient) {
    super(client);
    this.fieldDefinitions = new CrmConfigurationFieldDefinitionsResource(client);
    this.values = new CrmConfigurationValuesResource(client);
    this.fieldOptions = new CrmConfigurationFieldOptionsResource(client);
  }

  /** Turn on the stages of contacts */
  async enableContactLifecycle(company: string, body?: CrmConfigurationEnableContactLifecycleData["body"], config?: RequestConfig): Promise<CrmConfigurationEnableContactLifecycleResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/contact-lifecycle", { "company": company });
    return this._send<CrmConfigurationEnableContactLifecycleResponses[200 | 201]>("POST", path, body, config);
  }

  /** List the options of a field */
  async options(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/configuration/options", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** List custom fields */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmConfigurationListCrmConfigurationResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/configuration", { "company": company });
    return this._paginate<unknown, CrmConfigurationListCrmConfigurationResponses[200]>(path, params, "cursor", config);
  }
}

export class CrmPipelinesStagesResource extends BaseResource {
  /** Archive a stage */
  async archive(company: string, pipeline: string, stage: string, body?: ArchivePipelineStageData["body"], config?: RequestConfig): Promise<ArchivePipelineStageResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}/stages/{stage}/archive", { "company": company, "pipeline": pipeline, "stage": stage });
    return this._send<ArchivePipelineStageResponses[200]>("POST", path, body, config);
  }

  /** Reorder the stages of a pipeline */
  async reorder(company: string, pipeline: string, body?: ReorderPipelineStagesData["body"], config?: RequestConfig): Promise<ReorderPipelineStagesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}/stages/order", { "company": company, "pipeline": pipeline });
    return this._send<ReorderPipelineStagesResponses[200]>("PATCH", path, body, config);
  }

  /** Create or update a stage */
  async save(company: string, pipeline: string, body?: SavePipelineStageData["body"], config?: RequestConfig): Promise<SavePipelineStageResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}/stages/save", { "company": company, "pipeline": pipeline });
    return this._send<SavePipelineStageResponses[200]>("POST", path, body, config);
  }

  /** Configure the health of a stage */
  async saveHealthConfiguration(company: string, pipeline: string, stage: string, body?: SaveStageHealthConfigurationData["body"], config?: RequestConfig): Promise<SaveStageHealthConfigurationResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}/stages/{stage}/health-configuration", { "company": company, "pipeline": pipeline, "stage": stage });
    return this._send<SaveStageHealthConfigurationResponses[200]>("PATCH", path, body, config);
  }
}

export class CrmPipelinesLossReasonsResource extends BaseResource {
  /** Create or update a loss reason */
  async save(company: string, pipeline: string, body?: SaveLossReasonData["body"], config?: RequestConfig): Promise<SaveLossReasonResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}/loss-reasons/save", { "company": company, "pipeline": pipeline });
    return this._send<SaveLossReasonResponses[200]>("POST", path, body, config);
  }
}

export class CrmPipelinesResource extends BaseResource {
  readonly stages: CrmPipelinesStagesResource;
  readonly lossReasons: CrmPipelinesLossReasonsResource;

  constructor(client: HttpClient) {
    super(client);
    this.stages = new CrmPipelinesStagesResource(client);
    this.lossReasons = new CrmPipelinesLossReasonsResource(client);
  }

  /** Archive a pipeline */
  async archive(company: string, pipeline: string, body?: ArchivePipelineData["body"], config?: RequestConfig): Promise<ArchivePipelineResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}/archive", { "company": company, "pipeline": pipeline });
    return this._send<ArchivePipelineResponses[200]>("POST", path, body, config);
  }

  /** Create a pipeline */
  async create(company: string, body?: CreatePipelineData["body"], config?: RequestConfig): Promise<CreatePipelineResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines", { "company": company });
    return this._send<CreatePipelineResponses[201]>("POST", path, body, config);
  }

  /** List pipelines */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, ListPipelinesResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/pipelines", { "company": company });
    return this._paginate<unknown, ListPipelinesResponses[200]>(path, params, "cursor", config, "items");
  }

  /** Retrieve a pipeline */
  async show(company: string, pipeline: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetPipelineResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}", { "company": company, "pipeline": pipeline });
    return this._get<GetPipelineResponses[200]>(path, params, config);
  }

  /** Update a pipeline */
  async update(company: string, pipeline: string, body?: UpdatePipelineData["body"], config?: RequestConfig): Promise<UpdatePipelineResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}", { "company": company, "pipeline": pipeline });
    return this._send<UpdatePipelineResponses[200]>("PATCH", path, body, config);
  }

  /** Preview archiving a pipeline or a stage */
  async previewArchive(company: string, pipeline: string, body?: PreviewStageRemapData["body"], config?: RequestConfig): Promise<PreviewStageRemapResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}/archive-preview", { "company": company, "pipeline": pipeline });
    return this._send<PreviewStageRemapResponses[200]>("POST", path, body, config);
  }
}

export class CrmSalesGoalsResource extends BaseResource {
  /** Archive a sales goal */
  async archive(company: string, goal: string, body?: CrmArchiveSalesGoalData["body"], config?: RequestConfig): Promise<CrmArchiveSalesGoalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals/{goal}/archive", { "company": company, "goal": goal });
    return this._send<CrmArchiveSalesGoalResponses[200]>("POST", path, body, config);
  }

  /** Create a sales goal */
  async create(company: string, body?: CrmCreateSalesGoalData["body"], config?: RequestConfig): Promise<CrmCreateSalesGoalResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals", { "company": company });
    return this._send<CrmCreateSalesGoalResponses[201]>("POST", path, body, config);
  }

  /** List sales goals */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmListSalesGoalsResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals", { "company": company });
    return this._paginate<unknown, CrmListSalesGoalsResponses[200]>(path, params, "cursor", config, "items");
  }

  /** Retrieve the breakdown of a goal */
  async breakdown(company: string, goal: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1CrmSalesGoalsBreakdownResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals/{goal}/breakdown", { "company": company, "goal": goal });
    return this._get<PublicApiV1CrmSalesGoalsBreakdownResponses[200]>(path, params, config);
  }

  /** List the sales of a goal */
  async drillThrough(company: string, goal: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmGetSalesGoalDrillThroughResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals/{goal}/drill-through", { "company": company, "goal": goal });
    return this._paginate<unknown, CrmGetSalesGoalDrillThroughResponses[200]>(path, params, "cursor", config, "items");
  }

  /** Retrieve the progress of a goal */
  async progress(company: string, goal: string, config?: RequestConfig): Promise<CrmGetSalesGoalProgressResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals/{goal}/progress", { "company": company, "goal": goal });
    return this._get<CrmGetSalesGoalProgressResponses[200]>(path, undefined, config);
  }

  /** Retrieve the evolution of a goal */
  async series(company: string, goal: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1CrmSalesGoalsSeriesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals/{goal}/series", { "company": company, "goal": goal });
    return this._get<PublicApiV1CrmSalesGoalsSeriesResponses[200]>(path, params, config);
  }

  /** Update a sales goal */
  async update(company: string, goal: string, body?: CrmUpdateSalesGoalData["body"], config?: RequestConfig): Promise<CrmUpdateSalesGoalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals/{goal}", { "company": company, "goal": goal });
    return this._send<CrmUpdateSalesGoalResponses[200]>("PATCH", path, body, config);
  }
}

export class CrmSalesTeamsMembersResource extends BaseResource {
  /** Set a member of a sales team */
  async set(company: string, team: string, user: string, body?: CrmSetSalesTeamMemberData["body"], config?: RequestConfig): Promise<CrmSetSalesTeamMemberResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-teams/{team}/members/{user}", { "company": company, "team": team, "user": user });
    return this._send<CrmSetSalesTeamMemberResponses[200]>("PATCH", path, body, config);
  }
}

export class CrmSalesTeamsResource extends BaseResource {
  readonly members: CrmSalesTeamsMembersResource;

  constructor(client: HttpClient) {
    super(client);
    this.members = new CrmSalesTeamsMembersResource(client);
  }

  /** Archive a sales team */
  async archive(company: string, team: string, body?: CrmArchiveSalesTeamData["body"], config?: RequestConfig): Promise<CrmArchiveSalesTeamResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-teams/{team}/archive", { "company": company, "team": team });
    return this._send<CrmArchiveSalesTeamResponses[200]>("POST", path, body, config);
  }

  /** Create a sales team */
  async create(company: string, body?: CrmCreateSalesTeamData["body"], config?: RequestConfig): Promise<CrmCreateSalesTeamResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/sales-teams", { "company": company });
    return this._send<CrmCreateSalesTeamResponses[201]>("POST", path, body, config);
  }

  /** List sales teams */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmListSalesTeamsResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/sales-teams", { "company": company });
    return this._paginate<unknown, CrmListSalesTeamsResponses[200]>(path, params, "cursor", config, "items");
  }

  /** Retrieve a sales team */
  async show(company: string, team: string, config?: RequestConfig): Promise<CrmGetSalesTeamResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-teams/{team}", { "company": company, "team": team });
    return this._get<CrmGetSalesTeamResponses[200]>(path, undefined, config);
  }

  /** Update a sales team */
  async update(company: string, team: string, body?: CrmUpdateSalesTeamData["body"], config?: RequestConfig): Promise<CrmUpdateSalesTeamResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-teams/{team}", { "company": company, "team": team });
    return this._send<CrmUpdateSalesTeamResponses[200]>("PATCH", path, body, config);
  }
}

export class CrmMakeWebhooksDeliveriesResource extends BaseResource {
  /** Retrieve a delivery sent to Make */
  async show(company: string, verificationId: string, receiptId: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetCrmMakeWebhookOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/make/webhooks/{verification_id}/deliveries/{receipt_id}/original", { "company": company, "verification_id": verificationId, "receipt_id": receiptId });
    return this._get<GetCrmMakeWebhookOriginalResponses[200]>(path, params, config);
  }
}

export class CrmMakeWebhooksResource extends BaseResource {
  readonly deliveries: CrmMakeWebhooksDeliveriesResource;

  constructor(client: HttpClient) {
    super(client);
    this.deliveries = new CrmMakeWebhooksDeliveriesResource(client);
  }

  /** Attach a Make webhook */
  async attach(company: string, verificationId: string, body?: AttachCrmMakeWebhookData["body"], config?: RequestConfig): Promise<AttachCrmMakeWebhookResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/make/webhooks/{verification_id}/attach", { "company": company, "verification_id": verificationId });
    return this._send<AttachCrmMakeWebhookResponses[200]>("POST", path, body, config);
  }

  /** Detach a Make webhook */
  async detach(company: string, verificationId: string, config?: RequestConfig): Promise<DetachCrmMakeWebhookResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/make/webhooks/{verification_id}", { "company": company, "verification_id": verificationId });
    return this._send<DetachCrmMakeWebhookResponses[200]>("DELETE", path, undefined, config);
  }

  /** Prepare a Make webhook */
  async prepare(company: string, body?: PrepareCrmMakeWebhookVerificationData["body"], config?: RequestConfig): Promise<PrepareCrmMakeWebhookVerificationResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/make/webhooks/preparations", { "company": company });
    return this._send<PrepareCrmMakeWebhookVerificationResponses[201]>("POST", path, body, config);
  }
}

export class CrmActivitiesCommentsResource extends BaseResource {
  /** Comment on an activity */
  async create(company: string, activity: string, body?: CrmCommentCrmActivityData["body"], config?: RequestConfig): Promise<CrmCommentCrmActivityResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}/comments", { "company": company, "activity": activity });
    return this._send<CrmCommentCrmActivityResponses[201]>("POST", path, body, config);
  }
}

export class CrmActivitiesAttachmentsResource extends BaseResource {
  /** Remove an attachment from an activity */
  async delete(company: string, activity: string, attachment: string, body?: CrmDeleteCrmActivityAttachmentData["body"], config?: RequestConfig): Promise<CrmDeleteCrmActivityAttachmentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}/attachments/{attachment}", { "company": company, "activity": activity, "attachment": attachment });
    return this._send<CrmDeleteCrmActivityAttachmentResponses[200]>("DELETE", path, body, config);
  }

  /** Retrieve an attachment of an activity */
  async show(company: string, activity: string, attachment: string, config?: RequestConfig): Promise<CrmDownloadCrmActivityAttachmentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}/attachments/{attachment}", { "company": company, "activity": activity, "attachment": attachment });
    return this._get<CrmDownloadCrmActivityAttachmentResponses[200]>(path, undefined, config);
  }

  /** Attach a file to an activity */
  async upload(company: string, activity: string, formData: FormData, config?: RequestConfig): Promise<CrmUploadCrmActivityAttachmentResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}/attachments", { "company": company, "activity": activity });
    return this._sendForm<CrmUploadCrmActivityAttachmentResponses[201]>(path, formData, config);
  }
}

export class CrmActivitiesResource extends BaseResource {
  readonly comments: CrmActivitiesCommentsResource;
  readonly attachments: CrmActivitiesAttachmentsResource;

  constructor(client: HttpClient) {
    super(client);
    this.comments = new CrmActivitiesCommentsResource(client);
    this.attachments = new CrmActivitiesAttachmentsResource(client);
  }

  /** Create an activity */
  async create(company: string, body?: CrmCreateCrmActivityData["body"], config?: RequestConfig): Promise<CrmCreateCrmActivityResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity", { "company": company });
    return this._send<CrmCreateCrmActivityResponses[201]>("POST", path, body, config);
  }

  /** List activities */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmListCrmActivitiesResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity", { "company": company });
    return this._paginate<unknown, CrmListCrmActivitiesResponses[200]>(path, params, "cursor", config, "items");
  }

  /**
   * Check the result of creating an activity
   * Looks up an earlier write: pass its `Idempotency-Key` as `config.idempotencyKey`.
   */
  async createResult(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetCrmActivityCreateOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/create/original", { "company": company });
    return this._get<CrmGetCrmActivityCreateOriginalResponses[200]>(path, params, config);
  }

  /** Retrieve the response time of an activity */
  async responseSla(company: string, activity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetActivityResponseSlaResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}/response-sla", { "company": company, "activity": activity });
    return this._get<CrmGetActivityResponseSlaResponses[200]>(path, params, config);
  }

  /** Retrieve activity statistics */
  async stats(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1CrmActivitiesStatsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/stats", { "company": company });
    return this._get<PublicApiV1CrmActivitiesStatsResponses[200]>(path, params, config);
  }

  /** Retrieve an activity */
  async show(company: string, activity: string, config?: RequestConfig): Promise<CrmGetCrmActivityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}", { "company": company, "activity": activity });
    return this._get<CrmGetCrmActivityResponses[200]>(path, undefined, config);
  }

  /** Update an activity */
  async update(company: string, activity: string, body?: CrmUpdateCrmActivityData["body"], config?: RequestConfig): Promise<CrmUpdateCrmActivityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}", { "company": company, "activity": activity });
    return this._send<CrmUpdateCrmActivityResponses[200]>("PATCH", path, body, config);
  }

  /** Log an email */
  async logEmail(company: string, body?: CrmLogCrmEmailData["body"], config?: RequestConfig): Promise<CrmLogCrmEmailResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/emails", { "company": company });
    return this._send<CrmLogCrmEmailResponses[201]>("POST", path, body, config);
  }

  /** Change the status of an activity */
  async transition(company: string, activity: string, body?: CrmTransitionCrmActivityData["body"], config?: RequestConfig): Promise<CrmTransitionCrmActivityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}/status", { "company": company, "activity": activity });
    return this._send<CrmTransitionCrmActivityResponses[200]>("POST", path, body, config);
  }
}

export class CrmStagePlaybooksResource extends BaseResource {
  /** Create the guide of a stage */
  async create(company: string, stage: string, body?: CreateCrmStagePlaybookData["body"], config?: RequestConfig): Promise<CreateCrmStagePlaybookResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/stages/{stage}/playbook", { "company": company, "stage": stage });
    return this._send<CreateCrmStagePlaybookResponses[201]>("POST", path, body, config);
  }

  /** Retrieve the guide of a stage */
  async show(company: string, stage: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<FindCrmStagePlaybookResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/stages/{stage}/playbook", { "company": company, "stage": stage });
    return this._get<FindCrmStagePlaybookResponses[200]>(path, params, config);
  }

  /** Update the guide of a stage */
  async update(company: string, stage: string, body?: SaveCrmStagePlaybookData["body"], config?: RequestConfig): Promise<SaveCrmStagePlaybookResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/stages/{stage}/playbook", { "company": company, "stage": stage });
    return this._send<SaveCrmStagePlaybookResponses[200]>("PATCH", path, body, config);
  }

  /** Publish the guide of a stage */
  async publish(company: string, stage: string, body?: PublishCrmStagePlaybookData["body"], config?: RequestConfig): Promise<PublishCrmStagePlaybookResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/stages/{stage}/playbook/publish", { "company": company, "stage": stage });
    return this._send<PublishCrmStagePlaybookResponses[200]>("POST", path, body, config);
  }
}

export class CrmTaskLinksResource extends BaseResource {
  /** Create a task for a record */
  async create(company: string, body?: CrmCreateLinkedCrmTaskData["body"], config?: RequestConfig): Promise<CrmCreateLinkedCrmTaskResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/task-links", { "company": company });
    return this._send<CrmCreateLinkedCrmTaskResponses[201]>("POST", path, body, config);
  }

  /** List the tasks of a record */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmListLinkedCrmTasksResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/task-links", { "company": company });
    return this._paginate<unknown, CrmListLinkedCrmTasksResponses[200]>(path, params, "cursor", config, "items");
  }

  /** Check what you can do with the tasks of a record */
  async availability(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetCrmTaskActionAvailabilityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/task-links/availability", { "company": company });
    return this._get<CrmGetCrmTaskActionAvailabilityResponses[200]>(path, params, config);
  }

  /** Unlink a task from a record */
  async unlink(company: string, task: string, link: string, body?: CrmUnlinkCrmTaskData["body"], config?: RequestConfig): Promise<CrmUnlinkCrmTaskResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/task-links/{task}/links/{link}", { "company": company, "task": task, "link": link });
    return this._send<CrmUnlinkCrmTaskResponses[200]>("DELETE", path, body, config);
  }

  /** Update a linked task */
  async update(company: string, task: string, body?: CrmUpdateLinkedCrmTaskData["body"], config?: RequestConfig): Promise<CrmUpdateLinkedCrmTaskResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/task-links/{task}", { "company": company, "task": task });
    return this._send<CrmUpdateLinkedCrmTaskResponses[200]>("PATCH", path, body, config);
  }
}

export class CrmSavedViewsExportsResource extends BaseResource {
  /** Export a saved view */
  async create(company: string, view: string, body?: CrmSavedViewsExportData["body"], config?: RequestConfig): Promise<CrmSavedViewsExportResponses[200 | 202]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/{view}/exports", { "company": company, "view": view });
    return this._send<CrmSavedViewsExportResponses[200 | 202]>("POST", path, body, config);
  }

  /** Retrieve the export of a saved view */
  async show(company: string, view: string, effect: string, config?: RequestConfig): Promise<CrmSavedViewsGetExportResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/{view}/exports/{effect}", { "company": company, "view": view, "effect": effect });
    return this._get<CrmSavedViewsGetExportResponses[200]>(path, undefined, config);
  }

  /** Check the result of requesting an export */
  async createResult(company: string, view: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmSavedViewsRecoverExportResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/{view}/exports/receipt", { "company": company, "view": view });
    return this._get<CrmSavedViewsRecoverExportResponses[200]>(path, params, config);
  }
}

export class CrmSavedViewsResource extends BaseResource {
  readonly exports: CrmSavedViewsExportsResource;

  constructor(client: HttpClient) {
    super(client);
    this.exports = new CrmSavedViewsExportsResource(client);
  }

  /** Delete a saved view */
  async delete(company: string, view: string, body?: CrmSavedViewsDeleteData["body"], config?: RequestConfig): Promise<CrmSavedViewsDeleteResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/{view}", { "company": company, "view": view });
    return this._send<CrmSavedViewsDeleteResponses[200]>("DELETE", path, body, config, { idempotent: true });
  }

  /** Retrieve a saved view */
  async show(company: string, view: string, config?: RequestConfig): Promise<CrmSavedViewsGetResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/{view}", { "company": company, "view": view });
    return this._get<CrmSavedViewsGetResponses[200]>(path, undefined, config);
  }

  /** Update a saved view */
  async update(company: string, view: string, body?: CrmSavedViewsUpdateData["body"], config?: RequestConfig): Promise<CrmSavedViewsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/{view}", { "company": company, "view": view });
    return this._send<CrmSavedViewsUpdateResponses[200]>("PATCH", path, body, config, { idempotent: true });
  }

  /** List the records of a saved view */
  async records(company: string, view: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmSavedViewsEvaluateResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/{view}/records", { "company": company, "view": view });
    return this._paginate<unknown, CrmSavedViewsEvaluateResponses[200]>(path, params, "cursor", config, "subject_ids");
  }

  /** Check the result of creating a view */
  async createResult(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmSavedViewsGetCreateReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/receipts/create", { "company": company });
    return this._get<CrmSavedViewsGetCreateReceiptResponses[200]>(path, params, config);
  }

  /** Check the result of updating a view */
  async updateResult(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmSavedViewsGetUpdateReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/receipts/update", { "company": company });
    return this._get<CrmSavedViewsGetUpdateReceiptResponses[200]>(path, params, config);
  }

  /** Check the result of deleting a view */
  async deleteResult(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmSavedViewsGetDeleteReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/receipts/delete", { "company": company });
    return this._get<CrmSavedViewsGetDeleteReceiptResponses[200]>(path, params, config);
  }

  /** List saved views */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmSavedViewsListResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview", { "company": company });
    return this._paginate<unknown, CrmSavedViewsListResponses[200]>(path, params, "cursor", config, "items");
  }

  /** Create a saved view */
  async create(company: string, body?: CrmSavedViewsSaveData["body"], config?: RequestConfig): Promise<CrmSavedViewsSaveResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview", { "company": company });
    return this._send<CrmSavedViewsSaveResponses[200]>("POST", path, body, config);
  }
}

export class CrmExportsResource extends BaseResource {
  /** Download a CRM export */
  async download(company: string, exportParam: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/crm/entity-exports/{export}/download", { "company": company, "export": exportParam });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** Retrieve a CRM export */
  async show(company: string, exportParam: string, config?: RequestConfig): Promise<PublicApiV1CrmEntityExportsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/entity-exports/{export}", { "company": company, "export": exportParam });
    return this._get<PublicApiV1CrmEntityExportsShowResponses[200]>(path, undefined, config);
  }

  /** Request a CRM export */
  async request(company: string, body?: PublicApiV1CrmEntityExportsRequestData["body"], config?: RequestConfig): Promise<PublicApiV1CrmEntityExportsRequestResponses[200 | 202]> {
    const path = this.buildPath("/companies/{company}/crm/entity-exports", { "company": company });
    return this._send<PublicApiV1CrmEntityExportsRequestResponses[200 | 202]>("POST", path, body, config);
  }
}

export class CrmInsightsExportsResource extends BaseResource {
  /** Download the export of a report */
  async download(company: string, uuid: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/exports/{uuid}/download", { "company": company, "uuid": uuid });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** Export a sales report */
  async create(company: string, body?: ExportCrmInsightsData["body"], config?: RequestConfig): Promise<ExportCrmInsightsResponses[200 | 202]> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/exports", { "company": company });
    return this._send<ExportCrmInsightsResponses[200 | 202]>("POST", path, body, config);
  }

  /** Retrieve the export of a report */
  async show(company: string, uuid: string, config?: RequestConfig): Promise<PublicApiV1CrmInsightsExportStatusResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/exports/{uuid}", { "company": company, "uuid": uuid });
    return this._get<PublicApiV1CrmInsightsExportStatusResponses[200]>(path, undefined, config);
  }
}

export class CrmInsightsResource extends BaseResource {
  readonly exports: CrmInsightsExportsResource;

  constructor(client: HttpClient) {
    super(client);
    this.exports = new CrmInsightsExportsResource(client);
  }

  /** Retrieve sales results */
  async funnel(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetCrmSalesInsightsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/funnel", { "company": company });
    return this._get<GetCrmSalesInsightsResponses[200]>(path, params, config);
  }

  /** Retrieve the flow between stages */
  async stageFlow(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1CrmInsightsStageFlowResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/stage-flow", { "company": company });
    return this._get<PublicApiV1CrmInsightsStageFlowResponses[200]>(path, params, config);
  }

  /** List stalled opportunities */
  async stalledOpportunities(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, ListStalledOpportunitiesResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/stalled", { "company": company });
    return this._paginate<unknown, ListStalledOpportunitiesResponses[200]>(path, params, "cursor", config, "items");
  }
}

export class CrmCaptureFormsResource extends BaseResource {
  /** Retrieve a capture form */
  async show(company: string, form: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetCaptureFormResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/{form}", { "company": company, "form": form });
    return this._get<CrmGetCaptureFormResponses[200]>(path, params, config);
  }

  /** Retrieve the metrics of all forms */
  async metricsSummary(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetCaptureMetricsSummaryResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/metrics", { "company": company });
    return this._get<CrmGetCaptureMetricsSummaryResponses[200]>(path, params, config);
  }

  /** Retrieve the metrics of a form */
  async metrics(company: string, form: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetCaptureMetricsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/{form}/metrics", { "company": company, "form": form });
    return this._get<CrmGetCaptureMetricsResponses[200]>(path, params, config);
  }

  /**
   * Check the result of saving a form
   * Declared headers (X-Crm-Save-Attempt) go in `config.headers`.
   */
  async saveResult(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetOriginalCaptureFormSaveResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/save-original", { "company": company });
    return this._get<CrmGetOriginalCaptureFormSaveResponses[200]>(path, params, config);
  }

  /** List capture forms */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmListCaptureFormsResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms", { "company": company });
    return this._paginate<unknown, CrmListCaptureFormsResponses[200]>(path, params, "cursor", config);
  }

  /**
   * Create or update a capture form
   * Declared headers (X-Crm-Save-Attempt) go in `config.headers`.
   */
  async save(company: string, body?: CrmSaveCaptureFormData["body"], config?: RequestConfig): Promise<CrmSaveCaptureFormResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms", { "company": company });
    return this._send<CrmSaveCaptureFormResponses[201]>("POST", path, body, config);
  }

  /** Prepare a safe save of a form */
  async prepareSave(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmPrepareCaptureFormSaveResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/save-attempt", { "company": company });
    return this._get<CrmPrepareCaptureFormSaveResponses[200]>(path, params, config);
  }

  /** Publish a capture form */
  async publish(company: string, form: string, body?: CrmPublishCaptureFormData["body"], config?: RequestConfig): Promise<CrmPublishCaptureFormResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/{form}/publish", { "company": company, "form": form });
    return this._send<CrmPublishCaptureFormResponses[200]>("POST", path, body, config);
  }

  /** Change the person responsible for a form */
  async reauthorize(company: string, form: string, body?: CrmReauthorizeCaptureFormData["body"], config?: RequestConfig): Promise<CrmReauthorizeCaptureFormResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/{form}/reauthorize", { "company": company, "form": form });
    return this._send<CrmReauthorizeCaptureFormResponses[200]>("POST", path, body, config);
  }

  /** Renew the code of a form */
  async rotateAccess(company: string, form: string, body?: CrmRotateCaptureAccessData["body"], config?: RequestConfig): Promise<CrmRotateCaptureAccessResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/{form}/rotate", { "company": company, "form": form });
    return this._send<CrmRotateCaptureAccessResponses[200]>("POST", path, body, config);
  }
}

export class CrmAccessContextResource extends BaseResource {
  /** Retrieve your CRM access */
  async show(company: string, config?: RequestConfig): Promise<CrmGetCrmAccessContextResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/access-context", { "company": company });
    return this._get<CrmGetCrmAccessContextResponses[200]>(path, undefined, config);
  }
}

export class CrmForecastResource extends BaseResource {
  /** Retrieve the forecast by month */
  async series(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1CrmInsightsForecastSeriesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/forecast/series", { "company": company });
    return this._get<PublicApiV1CrmInsightsForecastSeriesResponses[200]>(path, params, config);
  }

  /** Retrieve the sales forecast */
  async show(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetCrmForecastResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/forecast", { "company": company });
    return this._get<GetCrmForecastResponses[200]>(path, params, config);
  }
}

export class CrmCaptureSubmissionsResource extends BaseResource {
  /** Retrieve a form submission */
  async show(company: string, submission: string, config?: RequestConfig): Promise<CrmGetServiceFormSubmissionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/submissions/{submission}", { "company": company, "submission": submission });
    return this._get<CrmGetServiceFormSubmissionResponses[200]>(path, undefined, config);
  }

  /** List form submissions */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmListCaptureSubmissionsResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/capture/submissions", { "company": company });
    return this._paginate<unknown, CrmListCaptureSubmissionsResponses[200]>(path, params, "cursor", config);
  }

  /** Retry a form submission */
  async replay(company: string, submission: string, body?: CrmReplayCaptureSubmissionData["body"], config?: RequestConfig): Promise<CrmReplayCaptureSubmissionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/submissions/{submission}/replay", { "company": company, "submission": submission });
    return this._send<CrmReplayCaptureSubmissionResponses[200]>("POST", path, body, config);
  }

  /** Send a submission to a form */
  async submit(company: string, form: string, body?: CrmSubmitAuthenticatedCaptureData["body"], config?: RequestConfig): Promise<CrmSubmitAuthenticatedCaptureResponses[202]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/{form}/submissions", { "company": company, "form": form });
    return this._send<CrmSubmitAuthenticatedCaptureResponses[202]>("POST", path, body, config);
  }
}

export class CrmAccessPoliciesResource extends BaseResource {
  /** List CRM permissions */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmListCrmAccessPoliciesResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/access-policies", { "company": company });
    return this._paginate<unknown, CrmListCrmAccessPoliciesResponses[200]>(path, params, "cursor", config, "items");
  }

  /** Set the CRM permissions of a person */
  async set(company: string, user: string, body?: CrmSetCrmAccessPolicyData["body"], config?: RequestConfig): Promise<CrmSetCrmAccessPolicyResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/access-policies/{user}", { "company": company, "user": user });
    return this._send<CrmSetCrmAccessPolicyResponses[200]>("PATCH", path, body, config);
  }
}

export class CrmCredentialContextResource extends BaseResource {
  /** Retrieve the CRM credential context */
  async show(company: string, config?: RequestConfig): Promise<CrmGetOAuthCredentialContextResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/credential-context", { "company": company });
    return this._get<CrmGetOAuthCredentialContextResponses[200]>(path, undefined, config);
  }
}

export class CrmResource extends BaseResource {
  readonly opportunities: CrmOpportunitiesResource;
  readonly imports: CrmImportsResource;
  readonly documents: CrmDocumentsResource;
  readonly contactPeople: CrmContactPeopleResource;
  readonly configuration: CrmConfigurationResource;
  readonly pipelines: CrmPipelinesResource;
  readonly salesGoals: CrmSalesGoalsResource;
  readonly salesTeams: CrmSalesTeamsResource;
  readonly makeWebhooks: CrmMakeWebhooksResource;
  readonly activities: CrmActivitiesResource;
  readonly stagePlaybooks: CrmStagePlaybooksResource;
  readonly taskLinks: CrmTaskLinksResource;
  readonly savedViews: CrmSavedViewsResource;
  readonly exports: CrmExportsResource;
  readonly insights: CrmInsightsResource;
  readonly captureForms: CrmCaptureFormsResource;
  readonly accessContext: CrmAccessContextResource;
  readonly forecast: CrmForecastResource;
  readonly captureSubmissions: CrmCaptureSubmissionsResource;
  readonly accessPolicies: CrmAccessPoliciesResource;
  readonly credentialContext: CrmCredentialContextResource;

  constructor(client: HttpClient) {
    super(client);
    this.opportunities = new CrmOpportunitiesResource(client);
    this.imports = new CrmImportsResource(client);
    this.documents = new CrmDocumentsResource(client);
    this.contactPeople = new CrmContactPeopleResource(client);
    this.configuration = new CrmConfigurationResource(client);
    this.pipelines = new CrmPipelinesResource(client);
    this.salesGoals = new CrmSalesGoalsResource(client);
    this.salesTeams = new CrmSalesTeamsResource(client);
    this.makeWebhooks = new CrmMakeWebhooksResource(client);
    this.activities = new CrmActivitiesResource(client);
    this.stagePlaybooks = new CrmStagePlaybooksResource(client);
    this.taskLinks = new CrmTaskLinksResource(client);
    this.savedViews = new CrmSavedViewsResource(client);
    this.exports = new CrmExportsResource(client);
    this.insights = new CrmInsightsResource(client);
    this.captureForms = new CrmCaptureFormsResource(client);
    this.accessContext = new CrmAccessContextResource(client);
    this.forecast = new CrmForecastResource(client);
    this.captureSubmissions = new CrmCaptureSubmissionsResource(client);
    this.accessPolicies = new CrmAccessPoliciesResource(client);
    this.credentialContext = new CrmCredentialContextResource(client);
  }
}
