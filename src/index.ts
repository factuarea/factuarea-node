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
  BusinessContact,
  BusinessContactImportPreview,
  BusinessContactList,
  BusinessContactOptionsResource,
  BulkArchiveBusinessContactsV1Request,
  BulkChangeContactRoleStatusV1Request,
  ChangeContactRoleStatusV1Request,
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

// TicketBAI (the electronic invoice file of Araba, Bizkaia and Gipuzkoa): the
// resources the `ticketbai.*` methods return, with the requests of the writes.
// `ticketbai.records.list` yields `Page<unknown>`: cast its items to `TicketBaiRecord`.
export type {
  AuthorizationKind,
  CreateTicketBaiCorrectionV1Request,
  InvoiceTicketBai,
  RegisterSubmissionAuthorizationV1Request,
  TicketBaiAuthorization,
  TicketBaiChainValidation,
  TicketBaiConfig,
  TicketBaiCorrectableField,
  TicketBaiCorrection,
  TicketBaiRecord,
  TicketBaiRecordCorrectableData,
  TicketBaiRetryBlocked,
  TicketBaiSoftware,
  TicketBaiStats,
  UpdateTicketBaiSettingsV1Request,
} from "./generated/types.gen.js";

// LROE (the book of Batuz): the profile, the entries, the submissions and the
// requests of each write. `LroeEntryCreate` is the union of the bodies of the
// manual chapters (narrow it by `chapter`). `lroe.entries.list` and
// `lroe.submissions.list` yield `Page<unknown>`: cast their items to `LroeEntry`
// and `LroeSubmission`.
export type {
  AcceptCashReceiptsProposalV1Request,
  ExcludeLroeEntryV1Request,
  FindLroeEntryBySourceV1Request,
  IaeEpigraph,
  LroeAcceptedOperation,
  LroeCashReceiptsProposal,
  LroeChapter,
  LroeDescriptor,
  LroeDescriptorField,
  LroeEntry,
  LroeEntryCreate,
  LroeEntryUpdate,
  LroeProfile,
  LroeSubmission,
  LroeSubmissionCountsByStatus,
  LroeSummary,
  ReconcileLroeChapterV1Request,
  SendLroeSubmissionsV1Request,
  UpdateLroeProfileV1Request,
} from "./generated/types.gen.js";
