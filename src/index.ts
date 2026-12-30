/**
 * @factuarea/sdk — Official TypeScript SDK for the Factuarea API.
 *
 * Public surface (protected by SemVer). The generated layer (`./generated`)
 * is an implementation detail; only the symbols re-exported here are stable.
 *
 * This is the SERVER entry point: it authenticates with an integrator API key,
 * which is a secret and must never reach a browser. The browser SDK of the
 * anonymous shopper lane is a SEPARATE entry point, `@factuarea/sdk/storefront`
 * (`src/storefront/index.ts`), and the two are deliberately NOT re-exported
 * through each other: importing one must not pull the other into the bundle.
 * `test/storefront/browser-safety.test.ts` asserts the separation on the
 * resolved import graph, in both directions.
 */

export { Factuarea } from "./client.js";

export type { FactuareaConfig } from "./core/http-client.js";
export type {
  ApiResponse,
  BinaryOrJsonResponse,
  BinaryOutputResponse,
  BinaryResponse,
  HttpMethod,
  JsonOutputResponse,
  NotModifiedResponse,
  RequestOptions,
  ResponseMeta,
} from "./core/http-client.js";

export type { RequestConfig } from "./core/resource.js";

export { Page } from "./core/pagination.js";
export type { PaginatedList, CursorParam } from "./core/pagination.js";

export type { Environment } from "./core/auth.js";

export { SDK_VERSION, DEFAULT_FACTUAREA_VERSION } from "./core/version.js";

// Error hierarchy
export {
  FactuareaError,
  ValidationError,
  AuthenticationError,
  NotFoundError,
  ConflictError,
  RateLimitError,
  ServerError,
  ConnectionError,
  WebhookSignatureError,
} from "./core/errors.js";
export type { FactuareaErrorType, ErrorEnvelope, FieldError } from "./core/errors.js";

// Webhooks
export { verifyWebhook, Webhooks, SIGNATURE_HEADER, DEFAULT_TOLERANCE_SECONDS } from "./core/webhooks.js";
export type { VerifyOptions } from "./core/webhooks.js";

// Resource classes (for typing references / advanced composition)
export type { ResourceNamespaces } from "./resources/index.js";

// Generated domain types. The full surface (1400+ types) lives in
// `./generated/types.gen`; re-export the namespace so consumers can pull any
// request/response shape they need:  `import type { Invoice } from "@factuarea/sdk"`.
export type {
  Account,
  AccountDocumentOverage,
  AdditionalNifPricing,
  AdditionalNifTierBreakdownRow,
  BusinessContact,
  BusinessContactImportPreview,
  BusinessContactList,
  BusinessContactOptionsResource,
  BulkArchiveBusinessContactsV1Request,
  BulkChangeContactRoleStatusV1Request,
  ChangeContactRoleStatusV1Request,
  CompanyActivity,
  CreateBusinessContactV1Request,
  Event,
  EventData,
  Invoice,
  ImportBusinessContactsV1Request,
  PaginatedList as PaginatedListSchema,
  Product,
  PurchaseScan,
  PurchaseScanListItem,
  PurchaseScanExtractedField,
  PurchaseScanEmail,
  PurchaseScanStats,
  PurchaseScanUploadBatch,
  SavePurchaseScanReviewV1Request,
  PreviewBusinessContactImportV1Request,
  Proforma,
  Quote,
  Series,
  Tax,
  UpdateBusinessContactBankAccountsV1Request,
  UpdateBusinessContactV1Request,
  UpdateCustomerProfileV1Request,
  UpdateSupplierProfileV1Request,
  WebhookDelivery,
} from "./generated/types.gen.js";

// Tasks and projects: resources and request bodies.
export type {
  AddTaskCommentV1Request,
  AddTaskExternalLinkV1Request,
  AgendaItem,
  AgendaList,
  AssignTaskLabelV1Request,
  AssignTaskV1Request,
  BulkChangeTaskStatusV1Request,
  BulkDeleteTasksV1Request,
  BulkUpdateTasksV1Request,
  ChangeTaskStatusV1Request,
  CreateProjectColumnV1Request,
  CreateProjectV1Request,
  CreateTaskCustomFieldV1Request,
  CreateTaskLabelV1Request,
  CreateTaskRelationV1Request,
  CreateTaskUploadLinkV1Request,
  CreateTaskV1Request,
  DuplicateTaskV1Request,
  EditTaskCommentV1Request,
  FindProjectByKeyV1Request,
  FindTaskByKeyV1Request,
  ImportProjectTasksV1Request,
  InvoiceTaskTimeV1Request,
  LinkTaskToEntityV1Request,
  LinkedTask,
  LinkedTaskList,
  LogTaskTimeV1Request,
  MoveTaskOnBoardV1Request,
  MoveTaskToProjectV1Request,
  Notification,
  NotificationCounts,
  NotificationList,
  PreviewTaskTimeInvoiceV1Request,
  Project,
  ProjectColumn,
  ProjectColumnList,
  ProjectCustomField,
  ProjectCustomFieldList,
  ProjectList,
  ProjectTasksExport,
  ProjectTasksImport,
  ProjectTimeSummary,
  ReorderProjectColumnsV1Request,
  SetTaskCustomFieldValueV1Request,
  Task,
  TaskActivity,
  TaskActivityList,
  TaskAttachment,
  TaskAttachmentList,
  TaskBulkResult,
  TaskComment,
  TaskCommentList,
  TaskCustomFieldValue,
  TaskEntityLink,
  TaskEntityLinkList,
  TaskExternalLink,
  TaskExternalLinkList,
  TaskLabel,
  TaskLabelAssignment,
  TaskLabelList,
  TaskList,
  TaskRelation,
  TaskRelationList,
  TaskTimeEntry,
  TaskTimeEntryList,
  TaskTimeInvoice,
  TaskTimeInvoicePreview,
  TaskUploadLink,
  UpdateProjectColumnV1Request,
  UpdateProjectV1Request,
  UpdateTaskCustomFieldV1Request,
  UpdateTaskLabelV1Request,
  UpdateTaskTimeEntryV1Request,
  UpdateTaskV1Request,
  UploadTaskAttachmentV1Request,
  User,
  UserList,
} from "./generated/types.gen.js";

// Unattended checkout and VERI*FACTU: the request, the checkout blocks of the
// response, the annulment, and the remission representation.
export type {
  AnnulInvoiceV1Request,
  BusinessContactImport,
  CanAnnulInvoice,
  CompanyRepresentation,
  CreateCorrectiveInvoiceRequest,
  CreateInvoiceRequest,
  CreateSeriesRequest,
  InvoiceWithCheckoutBlocks,
  RegisterCompanyRepresentationV1Request,
  RemissionMode,
  RepresentationKind,
  UpdateInvoiceRequest,
  UpdateSeriesRequest,
  VeriFactuConfig,
  VeriFactuRecord,
  VeriFactuStats,
} from "./generated/types.gen.js";

// Document templates and presentation: library, per-document presentation,
// PDF artifacts and administrative revisions.
export type {
  AssignDocumentPresentationRequest,
  DocumentPdfOutputState,
  DocumentPresentationHistoryEnvelope,
  DocumentPresentationRevisionEnvelope,
  DocumentPresentationState,
  DocumentPresentationStateEnvelope,
  FaceSubmission,
  InvoiceAdministrativeHistory,
  InvoiceAdministrativeRevision,
  PdfArtifact,
  PdfCommercialIdentity,
  PdfCommercialIdentityList,
  PdfCommercialIdentityRevision,
  PdfLibraryImpact,
  PdfPreviewExampleSource,
  PdfPreviewForm,
  PdfPreviewPersistedDraftSource,
  PdfPreviewPresentationRevisionSource,
  PdfPreviewUnsavedFormSource,
  PdfTemplateAsset,
  PdfTemplateConfiguration,
  PdfTemplateConfigurationChanges,
  PdfTemplateContactPreference,
  PdfTemplateDefaults,
  PdfTemplateRevision,
  ReviseDocumentPresentationRequest,
  ReviseInvoiceAdministrativeRoutingRequest,
} from "./generated/types.gen.js";

// Transport control documents (DeCA): the resource, its parts, its evidence and
// the requests of each lifecycle step.
export type {
  CancelTransportDocumentRequest,
  CreateTransportDocumentRequest,
  ModifyTransportDocumentRequest,
  ReopenTransportDocumentRequest,
  SendTransportDocumentRequest,
  SupersedeTransportDocumentRequest,
  TransportAddress,
  TransportDocument,
  TransportDocumentChange,
  TransportDocumentEvidence,
  TransportDocumentParty,
  TransportDocumentShipment,
  TransportDocumentStatusItem,
  TransportDocumentVersion,
  UpdateTransportDocumentRequest,
} from "./generated/types.gen.js";

// Bank accounts, the collection account of a document or series, and the balance position.
// Paginated listings yield `unknown` items: cast them to these types.
export type {
  AssignCollectionAccountRequest,
  BankAccount,
  BankPosition,
  CollectionAccountAssignment,
  CreateBankAccountRequest,
  UpdateBankAccountRequest,
} from "./generated/types.gen.js";

// Bank statements: the resource, the import preview and the import result.
// Paginated listings yield `unknown` items: cast them to these types.
export type {
  BankStatement,
  BankStatementImportPreview,
  BankStatementImportResult,
  ConfirmBankStatementImportRequest,
  PreviewBankStatementImportRequest,
} from "./generated/types.gen.js";

// Bank movements, their splits, allocations and attachments. The counterparty of a movement is
// `BankTransaction["counterparty"]`, with its IBAN masked.
// Paginated listings yield `unknown` items: cast them to these types.
export type {
  BankAllocation,
  BankAllocationList,
  BankTransaction,
  BankTransactionAttachment,
  BankTransactionSplit,
  CreateManualBankTransactionRequest,
  ExportBankTransactionsRequest,
  SplitBankTransactionRequest,
  UpdateBankTransactionRequest,
  UploadBankTransactionAttachmentRequest,
} from "./generated/types.gen.js";

// Bank connections: institutions, authorizations and the accounts of a connection.
// Paginated listings yield `unknown` items: cast them to these types.
export type {
  BankConnection,
  BankConnectionAccount,
  BankConnectionAccountList,
  BankConnectionAuthorization,
  BankConnectionAuthorizationStarted,
  BankConnectionList,
  BankInstitution,
  BankInstitutionList,
  LinkBankConnectionAccountRequest,
  ReauthorizeBankConnectionRequest,
  StartBankConnectionAuthorizationRequest,
} from "./generated/types.gen.js";

// Reconciliation: preview, batch, suggestions and undo.
// Paginated listings yield `unknown` items: cast them to these types.
export type {
  BankReconciliationBatch,
  BankReconciliationPreview,
  BankReconciliationSuggestion,
  BankReconciliationSuggestionDismissal,
  BankReconciliationSuggestionList,
  BankReconciliationUndo,
  CreateBankReconciliationBatchRequest,
  PreviewBankReconciliationRequest,
  ReconcileBankTransactionRequest,
  UnreconcileBankTransactionRequest,
} from "./generated/types.gen.js";

// Bank rules and expense capture: rules, proposals, what a rule or the AI did to a movement and
// the expense created from it. The action of a rule is `BankRule["action"]`.
// Paginated listings yield `unknown` items: cast them to these types.
export type {
  BankAiSuggestionBatch,
  BankRule,
  BankRuleCondition,
  BankRuleList,
  BankRuleProposal,
  BankTransactionExpense,
  BankTransactionSuggestion,
  BankTransactionSuggestionList,
  CategorizeBankTransactionRequest,
  CreateBankRuleRequest,
  CreateExpenseFromBankTransactionRequest,
  ReorderBankRulesRequest,
  SuggestBankTransactionCategoriesRequest,
  UpdateBankRuleRequest,
} from "./generated/types.gen.js";

// Detection and loans: findings, internal transfers, settlement groups, tax payments, loans,
// installments and schedules.
// Paginated listings yield `unknown` items: cast them to these types.
export type {
  ApplyBankLoanEarlyRepaymentRequest,
  BankDetectionFinding,
  BankDetectionFindingList,
  BankInternalTransfer,
  BankLoan,
  BankLoanInstallment,
  BankLoanInstallmentList,
  BankLoanList,
  BankLoanSchedulePreview,
  BankSettlementGroup,
  BankSettlementGroupMember,
  ConfirmBankDetectionFindingRequest,
  CreateBankLoanRequest,
  PreviewBankLoanScheduleRequest,
  TaxReportPayment,
  UpdateBankLoanInstallmentRequest,
  UpdateBankLoanRequest,
} from "./generated/types.gen.js";

// Treasury: forecast, overview, reports, scenarios, budgets, alert rules, scheduled items and
// detected recurrences.
// Paginated listings yield `unknown` items: cast them to these types.
export type {
  CreateTreasuryAlertRuleV1Request,
  CreateTreasuryBudgetV1Request,
  CreateTreasuryScenarioV1Request,
  CreateTreasuryScheduledItemV1Request,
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
  UpdateTreasuryAlertRuleV1Request,
  UpdateTreasuryBudgetV1Request,
  UpdateTreasuryScenarioV1Request,
  UpdateTreasuryScheduledItemV1Request,
} from "./generated/types.gen.js";

// SEPA: batches and their items, mandates, signature links and creditor identifiers.
// Paginated listings yield `unknown` items: cast them to these types.
export type {
  AddSepaBatchItemsRequest,
  CancelSepaBatchRequest,
  ConfirmSepaMandateB2bRequest,
  CreateSepaBatchRequest,
  CreateSepaCreditorIdentifierRequest,
  CreateSepaMandateRequest,
  ProcessSepaBatchStatusReportRequest,
  RecordSepaMandateEvidenceRequest,
  RevokeSepaMandateRequest,
  SendSepaMandateSignatureLinkRequest,
  SepaBatch,
  SepaBatchItem,
  SepaCreditorIdentifier,
  SepaMandate,
  SepaMandateEvidence,
  SepaSignatureLink,
  SepaSignatureLinkStatus,
  UpdateSepaBatchItemRequest,
} from "./generated/types.gen.js";

// Bank payments: the payment order, its lines and the payee verification.
// Paginated listings yield `unknown` items: cast them to these types.
export type {
  BankPayeeVerification,
  BankPayeeVerificationList,
  BankPayment,
  BankPaymentLine,
  CancelBankPaymentRequest,
  CreateBankPaymentRequest,
  VerifyBankPayeesRequest,
} from "./generated/types.gen.js";

// CRM leads (`contacts.lead`): the lead role of a contact, its lifecycle and its data rights.
export type {
  AssignContactRoleV1Request,
  ContactLead,
  ContactLeadSummary,
  CrmAssignLeadRequest,
  CrmBulkUpdateLeadsRequest,
  CrmChangeLeadStageRequest,
  CrmDisqualifyLeadRequest,
  CrmPreviewLeadErasureRequest,
  CrmQualifyLeadRequest,
  CrmRecordLeadConsentRequest,
  CrmReopenLeadRequest,
  CrmUpdateLeadRequest,
  LeadBulkResult,
  LeadErasurePreview,
  LeadExport,
  LeadHistoryItem,
  LeadHistoryPage,
  LeadStats,
  LeadStatsFilters,
} from "./generated/types.gen.js";

// CRM contact people.
export type {
  ArchiveContactPersonV1Request,
  CreateContactPersonV1Request,
  CrmContactNormalizationPreview,
  CrmContactPeopleMergePreview,
  CrmContactPerson,
  CrmContactPersonDuplicate,
  CrmContactPersonInteractions,
  CrmContactPersonListItem,
  CrmContactRelationship,
  MergeContactPeopleV1Request,
  PreviewContactNormalizationV1Request,
  PreviewContactPeopleMergeV1Request,
  ReplaceContactRelationshipsV1Request,
  UpdateContactPersonV1Request,
} from "./generated/types.gen.js";

// CRM opportunities, their lines, documents and quotes.
// Paginated listings yield `unknown` items: cast them to these types.
export type {
  CrmAddOpportunityLineRequest,
  CrmBulkUpdateOpportunitiesRequest,
  CrmCloseOpportunityRequest,
  CrmConvertOpportunityQuoteToInvoiceRequest,
  CrmCreateOpportunityQuoteRequest,
  CrmCreateOpportunityRequest,
  CrmLinkOpportunityDocumentRequest,
  CrmMoveOpportunityStageRequest,
  CrmRemoveOpportunityLineRequest,
  CrmReopenOpportunityRequest,
  CrmReplaceOpportunityLinesRequest,
  CrmSetOpportunityParticipantsRequest,
  CrmUnlinkOpportunityDocumentRequest,
  CrmUpdateOpportunityLineRequest,
  CrmUpdateOpportunityRequest,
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
} from "./generated/types.gen.js";

// CRM pipelines, stages, loss reasons and stage guides.
export type {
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
} from "./generated/types.gen.js";

// CRM activities and the tasks of a record.
// Paginated listings yield `unknown` items: cast them to these types.
export type {
  CrmActivity,
  CrmActivityAttachment,
  CrmActivityComment,
  CrmActivityDetail,
  CrmActivityFilters,
  CrmActivityListItem,
  CrmActivityPage,
  CrmActivityStats,
  CrmActivityStatsFilters,
  CrmCommentCrmActivityRequest,
  CrmCreateCrmActivityRequest,
  CrmCreateLinkedCrmTaskRequest,
  CrmDeleteCrmActivityAttachmentRequest,
  CrmLinkedTask,
  CrmLinkedTaskPage,
  CrmLogCrmEmailRequest,
  CrmTaskActionAvailability,
  CrmTransitionCrmActivityRequest,
  CrmUnlinkCrmTaskRequest,
  CrmUpdateCrmActivityRequest,
  CrmUpdateLinkedCrmTaskRequest,
  CrmUploadCrmActivityAttachmentRequest,
} from "./generated/types.gen.js";

// CRM sales goals, forecast and reports.
export type {
  CrmArchiveSalesGoalRequest,
  CrmCreateSalesGoalRequest,
  CrmInsightsExportStatus,
  CrmUpdateSalesGoalRequest,
  ExportCrmInsightsRequest,
  ExportCrmInsightsV1Resource,
  GetCrmForecastSeriesResource,
  GetCrmForecastV1Resource,
  GetCrmSalesInsightsV1Resource,
  GetCrmStageFlowResource,
  ListStalledOpportunitiesV1Resource,
  SalesGoal,
  SalesGoalBreakdown,
  SalesGoalDrillThrough,
  SalesGoalList,
  SalesGoalProgress,
  SalesGoalSeries,
} from "./generated/types.gen.js";

// CRM access: your own permissions, those of each person and the sales teams.
export type {
  ArchiveSalesTeamV1Request,
  CreateSalesTeamV1Request,
  CrmAccessContext,
  CrmAccessPolicy,
  CrmAccessPolicyPage,
  CrmAccessSalesTeam,
  CrmAccessSalesTeamPage,
  SetCrmAccessPolicyV1Request,
  SetSalesTeamMemberV1Request,
  UpdateSalesTeamV1Request,
} from "./generated/types.gen.js";

// CRM custom fields. The request names are the contract's, with the verb capitalised.
export type {
  CrmConfigurationarchiveFieldDefinitionRequest as CrmConfigurationArchiveFieldDefinitionRequest,
  CrmConfigurationConfigurationOptions,
  CrmConfigurationConfigurationRows,
  CrmConfigurationenableContactLifecycleRequest as CrmConfigurationEnableContactLifecycleRequest,
  CrmConfigurationExport,
  CrmConfigurationFieldDefinitionRow,
  CrmConfigurationFieldOptionRow,
  CrmConfigurationFieldValues,
  CrmConfigurationPreview,
  CrmConfigurationpreviewFieldValuesRequest as CrmConfigurationPreviewFieldValuesRequest,
  CrmConfigurationreplaceFieldValuesRequest as CrmConfigurationReplaceFieldValuesRequest,
  CrmConfigurationsaveFieldDefinitionRequest as CrmConfigurationSaveFieldDefinitionRequest,
  CrmConfigurationsaveFieldOptionRequest as CrmConfigurationSaveFieldOptionRequest,
} from "./generated/types.gen.js";

// CRM saved views.
export type {
  CrmSavedViewCreate,
  CrmSavedViewDelete,
  CrmSavedViewExport,
  CrmSavedViewExportRequest,
  CrmSavedViewPage,
  CrmSavedViewSegment,
  CrmSavedViewUpdate,
  CrmSavedViewView,
} from "./generated/types.gen.js";

// CRM documents, imports, Make webhooks and capture forms.
export type {
  CrmInvoiceConversionOriginal,
  CrmPrivateDocument,
  CrmPrivateDocumentList,
  CrmPublishCaptureFormRequest,
  CrmReauthorizeCaptureFormRequest,
  CrmReplayCaptureSubmissionRequest,
  CrmRotateCaptureAccessRequest,
  CrmSaveCaptureFormRequest,
  CrmSubmitAuthenticatedCaptureRequest,
  PrepareMakeWebhookRequest,
  AttachMakeWebhookRequest,
} from "./generated/types.gen.js";

export type { AutomationStats } from "./generated/types.gen.js";
