// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { AddServiceNoteData, AddServiceNoteResponses, AddServiceWatcherData, AddServiceWatcherResponses, ApplyServiceMacroData, ApplyServiceMacroResponses, ApplyServiceTicketBulkActionData, ApplyServiceTicketBulkActionResponses, ArchiveServiceMacroData, ArchiveServiceMacroResponses, ArchiveServiceTicketData, ArchiveServiceTicketResponses, AssignServiceTicketData, AssignServiceTicketResponses, AttachServiceTicketDocumentData, AttachServiceTicketDocumentResponses, CancelServiceApprovalData, CancelServiceApprovalResponses, CloseServiceTicketData, CloseServiceTicketResponses, CreateServiceTicketData, CreateServiceTicketResponses, DetachServiceTicketDocumentData, DetachServiceTicketDocumentResponses, GetOriginalApplyServiceMacroReceiptResponses, GetOriginalArchiveServiceMacroReceiptResponses, GetOriginalLogServiceTicketTaskTimeReceiptData, GetOriginalLogServiceTicketTaskTimeReceiptResponses, GetOriginalSaveServiceMacroReceiptResponses, GetOriginalServiceTicketBulkItemResponses, GetOriginalServiceTicketTaskLinkReceiptData, GetOriginalServiceTicketTaskLinkReceiptResponses, GetOriginalServiceTicketTaskUnlinkReceiptData, GetOriginalServiceTicketTaskUnlinkReceiptResponses, GetOriginalServiceTimeInvoiceReceiptData, GetOriginalServiceTimeInvoiceReceiptResponses, GetOriginalStartServiceTicketTaskTimerReceiptData, GetOriginalStartServiceTicketTaskTimerReceiptResponses, GetOriginalStopServiceTicketTaskTimerReceiptData, GetOriginalStopServiceTicketTaskTimerReceiptResponses, GetOriginalUpdateServiceTicketTaskTimeReceiptData, GetOriginalUpdateServiceTicketTaskTimeReceiptResponses, GetServiceApprovalCancelOriginalResponses, GetServiceApprovalRequestOriginalResponses, GetServiceMacroUsageResponses, GetServiceReplyOriginalResponses, GetServiceStageOriginalResponses, GetServiceTicketBulkOptionsResponses, GetServiceTicketMergeAdmissionResponses, GetServiceTicketMergeReceiptData, GetServiceTicketMergeReceiptResponses, GetServiceTicketParentLinkAdmissionResponses, GetServiceTicketParentLinkReceiptData, GetServiceTicketParentLinkReceiptResponses, GetServiceTicketParentUnlinkAdmissionResponses, GetServiceTicketParentUnlinkReceiptData, GetServiceTicketParentUnlinkReceiptResponses, GetServiceTicketResponses, GetServiceTicketTimelineResponses, GetServiceTicketTreeResponses, GetServiceTicketUnmergeAdmissionResponses, GetServiceTicketUnmergeReceiptData, GetServiceTicketUnmergeReceiptResponses, InvoiceServiceTicketTimeData, InvoiceServiceTicketTimeResponses, LinkServiceTicketParentData, LinkServiceTicketParentResponses, LinkServiceTicketTaskData, LinkServiceTicketTaskResponses, ListServiceMacrosResponses, ListServiceStagesResponses, ListServiceTicketTasksResponses, ListServiceTicketsResponses, LogServiceTicketTaskTimeData, LogServiceTicketTaskTimeResponses, MergeServiceTicketsData, MergeServiceTicketsResponses, MoveServiceTicketToStageData, MoveServiceTicketToStageResponses, PreviewServiceTicketMergeResponses, PreviewServiceTimeInvoiceData, PreviewServiceTimeInvoiceResponses, RemoveServiceWatcherData, RemoveServiceWatcherResponses, RenderServiceMacroData, RenderServiceMacroResponses, ReopenServiceTicketData, ReopenServiceTicketResponses, RequestServiceApprovalData, RequestServiceApprovalResponses, ResolveServiceTicketData, ResolveServiceTicketResponses, SaveServiceMacroData, SaveServiceMacroResponses, SendServiceReplyData, SendServiceReplyResponses, StartServiceTicketTaskTimerData, StartServiceTicketTaskTimerResponses, StopServiceTicketTaskTimerData, StopServiceTicketTaskTimerResponses, UnlinkServiceTicketParentData, UnlinkServiceTicketParentResponses, UnlinkServiceTicketTaskData, UnlinkServiceTicketTaskResponses, UnmergeServiceTicketsData, UnmergeServiceTicketsResponses, UpdateServiceMacroData, UpdateServiceMacroResponses, UpdateServiceStageData, UpdateServiceStageResponses, UpdateServiceTicketData, UpdateServiceTicketResponses, UpdateServiceTicketTaskTimeData, UpdateServiceTicketTaskTimeResponses } from "../generated/types.gen.js";


export class CustomerServiceResource extends BaseResource {
  /** Customer tickets: add note */
  async addServiceNote(company: string, ticket: string, body?: AddServiceNoteData["body"], config?: RequestConfig): Promise<AddServiceNoteResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/notes", { "company": company, "ticket": ticket });
    return this._send<AddServiceNoteResponses[201]>("POST", path, body, config);
  }

  /** Customer tickets: add watcher */
  async addServiceWatcher(company: string, ticket: string, body?: AddServiceWatcherData["body"], config?: RequestConfig): Promise<AddServiceWatcherResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/watchers", { "company": company, "ticket": ticket });
    return this._send<AddServiceWatcherResponses[200]>("POST", path, body, config);
  }

  /** Confirm a render or apply reviewed actions */
  async applyServiceMacro(company: string, macro: string, body?: ApplyServiceMacroData["body"], config?: RequestConfig): Promise<ApplyServiceMacroResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-macros/{macro}/apply", { "company": company, "macro": macro });
    return this._send<ApplyServiceMacroResponses[200]>("POST", path, body, config);
  }

  /** Apply an action to an exact selection of tickets */
  async applyServiceTicketBulkAction(company: string, body?: ApplyServiceTicketBulkActionData["body"], config?: RequestConfig): Promise<ApplyServiceTicketBulkActionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/bulk-actions", { "company": company });
    return this._send<ApplyServiceTicketBulkActionResponses[200]>("POST", path, body, config);
  }

  /** Archive a macro with CAS */
  async archiveServiceMacro(company: string, macro: string, body?: ArchiveServiceMacroData["body"], config?: RequestConfig): Promise<ArchiveServiceMacroResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-macros/{macro}/archive", { "company": company, "macro": macro });
    return this._send<ArchiveServiceMacroResponses[200]>("POST", path, body, config);
  }

  /** Customer tickets: archive */
  async archiveServiceTicket(company: string, ticket: string, body?: ArchiveServiceTicketData["body"], config?: RequestConfig): Promise<ArchiveServiceTicketResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/archive", { "company": company, "ticket": ticket });
    return this._send<ArchiveServiceTicketResponses[200]>("POST", path, body, config);
  }

  /** Customer tickets: assign */
  async assignServiceTicket(company: string, ticket: string, body?: AssignServiceTicketData["body"], config?: RequestConfig): Promise<AssignServiceTicketResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/assign", { "company": company, "ticket": ticket });
    return this._send<AssignServiceTicketResponses[200]>("POST", path, body, config);
  }

  /** Customer tickets: attach document */
  async attachServiceTicketDocument(company: string, ticket: string, body?: AttachServiceTicketDocumentData["body"], config?: RequestConfig): Promise<AttachServiceTicketDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/attachments", { "company": company, "ticket": ticket });
    return this._send<AttachServiceTicketDocumentResponses[200]>("POST", path, body, config);
  }

  /** Cancel approval request */
  async cancelServiceApproval(company: string, ticket: string, approval: string, body?: CancelServiceApprovalData["body"], config?: RequestConfig): Promise<CancelServiceApprovalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/approvals/{approval}/cancel", { "company": company, "ticket": ticket, "approval": approval });
    return this._send<CancelServiceApprovalResponses[200]>("PATCH", path, body, config, { idempotent: true });
  }

  /** Customer tickets: close */
  async closeServiceTicket(company: string, ticket: string, body?: CloseServiceTicketData["body"], config?: RequestConfig): Promise<CloseServiceTicketResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/close", { "company": company, "ticket": ticket });
    return this._send<CloseServiceTicketResponses[200]>("POST", path, body, config);
  }

  /** Customer tickets: create */
  async createServiceTicket(company: string, body?: CreateServiceTicketData["body"], config?: RequestConfig): Promise<CreateServiceTicketResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets", { "company": company });
    return this._send<CreateServiceTicketResponses[201]>("POST", path, body, config);
  }

  /** Customer tickets: list */
  async listServiceTickets(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<ListServiceTicketsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets", { "company": company });
    return this._get<ListServiceTicketsResponses[200]>(path, params, config);
  }

  /** Customer tickets: detach document */
  async detachServiceTicketDocument(company: string, ticket: string, body?: DetachServiceTicketDocumentData["body"], config?: RequestConfig): Promise<DetachServiceTicketDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/attachments/remove", { "company": company, "ticket": ticket });
    return this._send<DetachServiceTicketDocumentResponses[200]>("POST", path, body, config);
  }

  /** Get the original result of a ticket action */
  async getOriginalServiceTicketBulkItem(company: string, ticket: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetOriginalServiceTicketBulkItemResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/bulk-actions/original", { "company": company, "ticket": ticket });
    return this._get<GetOriginalServiceTicketBulkItemResponses[200]>(path, params, config);
  }

  /** Get the original receipt of link */
  async getOriginalServiceTicketTaskLinkReceipt(company: string, ticket: string, body?: GetOriginalServiceTicketTaskLinkReceiptData["body"], config?: RequestConfig): Promise<GetOriginalServiceTicketTaskLinkReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/task-time/link/original-receipt", { "company": company, "ticket": ticket });
    return this._send<GetOriginalServiceTicketTaskLinkReceiptResponses[200]>("POST", path, body, config);
  }

  /** Retrieve the original timer start receipt */
  async getOriginalStartServiceTicketTaskTimerReceipt(company: string, ticket: string, body?: GetOriginalStartServiceTicketTaskTimerReceiptData["body"], config?: RequestConfig): Promise<GetOriginalStartServiceTicketTaskTimerReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/task-time/start/original-receipt", { "company": company, "ticket": ticket });
    return this._send<GetOriginalStartServiceTicketTaskTimerReceiptResponses[200]>("POST", path, body, config);
  }

  /** Retrieve the original timer stop receipt */
  async getOriginalStopServiceTicketTaskTimerReceipt(company: string, ticket: string, body?: GetOriginalStopServiceTicketTaskTimerReceiptData["body"], config?: RequestConfig): Promise<GetOriginalStopServiceTicketTaskTimerReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/task-time/stop/original-receipt", { "company": company, "ticket": ticket });
    return this._send<GetOriginalStopServiceTicketTaskTimerReceiptResponses[200]>("POST", path, body, config);
  }

  /** Retrieve the original time log receipt */
  async getOriginalLogServiceTicketTaskTimeReceipt(company: string, ticket: string, body?: GetOriginalLogServiceTicketTaskTimeReceiptData["body"], config?: RequestConfig): Promise<GetOriginalLogServiceTicketTaskTimeReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/task-time/log/original-receipt", { "company": company, "ticket": ticket });
    return this._send<GetOriginalLogServiceTicketTaskTimeReceiptResponses[200]>("POST", path, body, config);
  }

  /** Retrieve the original time update receipt */
  async getOriginalUpdateServiceTicketTaskTimeReceipt(company: string, ticket: string, body?: GetOriginalUpdateServiceTicketTaskTimeReceiptData["body"], config?: RequestConfig): Promise<GetOriginalUpdateServiceTicketTaskTimeReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/task-time/update/original-receipt", { "company": company, "ticket": ticket });
    return this._send<GetOriginalUpdateServiceTicketTaskTimeReceiptResponses[200]>("POST", path, body, config);
  }

  /** Get the original receipt of the time draft */
  async getOriginalServiceTimeInvoiceReceipt(company: string, ticket: string, body?: GetOriginalServiceTimeInvoiceReceiptData["body"], config?: RequestConfig): Promise<GetOriginalServiceTimeInvoiceReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/task-time/invoice/original-receipt", { "company": company, "ticket": ticket });
    return this._send<GetOriginalServiceTimeInvoiceReceiptResponses[200]>("POST", path, body, config);
  }

  /** Get the original approval receipt */
  async getServiceApprovalRequestOriginal(company: string, ticket: string, config?: RequestConfig): Promise<GetServiceApprovalRequestOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/approvals/original/request", { "company": company, "ticket": ticket });
    return this._get<GetServiceApprovalRequestOriginalResponses[200]>(path, undefined, config);
  }

  /** Get the original approval receipt */
  async getServiceApprovalCancelOriginal(company: string, ticket: string, approval: string, config?: RequestConfig): Promise<GetServiceApprovalCancelOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/approvals/{approval}/cancel/original", { "company": company, "ticket": ticket, "approval": approval });
    return this._get<GetServiceApprovalCancelOriginalResponses[200]>(path, undefined, config);
  }

  /** Billable hours of the ticket */
  async getServiceBillableTime(company: string, ticket: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/billable-time", { "company": company, "ticket": ticket });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Get the original macro receipt */
  async getOriginalSaveServiceMacroReceipt(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetOriginalSaveServiceMacroReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-macro-receipts/save", { "company": company });
    return this._get<GetOriginalSaveServiceMacroReceiptResponses[200]>(path, params, config);
  }

  /** Get the original macro receipt */
  async getOriginalArchiveServiceMacroReceipt(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetOriginalArchiveServiceMacroReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-macro-receipts/archive", { "company": company });
    return this._get<GetOriginalArchiveServiceMacroReceiptResponses[200]>(path, params, config);
  }

  /** Get the original macro receipt */
  async getOriginalApplyServiceMacroReceipt(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetOriginalApplyServiceMacroReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-macro-receipts/apply", { "company": company });
    return this._get<GetOriginalApplyServiceMacroReceiptResponses[200]>(path, params, config);
  }

  /** Get confirmed macro usage */
  async getServiceMacroUsage(company: string, macro: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetServiceMacroUsageResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-macros/{macro}/usage", { "company": company, "macro": macro });
    return this._get<GetServiceMacroUsageResponses[200]>(path, params, config);
  }

  /** Get the original receipt of send_reply */
  async getServiceReplyOriginal(company: string, ticket: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetServiceReplyOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/replies/original", { "company": company, "ticket": ticket });
    return this._get<GetServiceReplyOriginalResponses[200]>(path, params, config);
  }

  /** Get the original result of the stage */
  async getServiceStageOriginal(company: string, stage: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetServiceStageOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-stages/{stage}/original", { "company": company, "stage": stage });
    return this._get<GetServiceStageOriginalResponses[200]>(path, params, config);
  }

  /** Get the original receipt of unlink */
  async getOriginalServiceTicketTaskUnlinkReceipt(company: string, ticket: string, body?: GetOriginalServiceTicketTaskUnlinkReceiptData["body"], config?: RequestConfig): Promise<GetOriginalServiceTicketTaskUnlinkReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/task-time/unlink/original-receipt", { "company": company, "ticket": ticket });
    return this._send<GetOriginalServiceTicketTaskUnlinkReceiptResponses[200]>("POST", path, body, config);
  }

  /** List the tags available for editing tickets */
  async getServiceTicketBulkOptions(company: string, config?: RequestConfig): Promise<GetServiceTicketBulkOptionsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/bulk-actions/tag-options", { "company": company });
    return this._get<GetServiceTicketBulkOptionsResponses[200]>(path, undefined, config);
  }

  /** Retrieve the parent link admission */
  async getServiceTicketParentLinkAdmission(company: string, ticket: string, related: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetServiceTicketParentLinkAdmissionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/hierarchy-merge/{related}/admissions/link-parent", { "company": company, "ticket": ticket, "related": related });
    return this._get<GetServiceTicketParentLinkAdmissionResponses[200]>(path, params, config);
  }

  /** Retrieve the parent unlink admission */
  async getServiceTicketParentUnlinkAdmission(company: string, ticket: string, related: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetServiceTicketParentUnlinkAdmissionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/hierarchy-merge/{related}/admissions/unlink-parent", { "company": company, "ticket": ticket, "related": related });
    return this._get<GetServiceTicketParentUnlinkAdmissionResponses[200]>(path, params, config);
  }

  /** Retrieve the merge admission */
  async getServiceTicketMergeAdmission(company: string, ticket: string, related: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetServiceTicketMergeAdmissionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/hierarchy-merge/{related}/admissions/merge", { "company": company, "ticket": ticket, "related": related });
    return this._get<GetServiceTicketMergeAdmissionResponses[200]>(path, params, config);
  }

  /** Retrieve the unmerge admission */
  async getServiceTicketUnmergeAdmission(company: string, ticket: string, related: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetServiceTicketUnmergeAdmissionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/hierarchy-merge/{related}/admissions/unmerge", { "company": company, "ticket": ticket, "related": related });
    return this._get<GetServiceTicketUnmergeAdmissionResponses[200]>(path, params, config);
  }

  /** Retrieve the original parent link receipt */
  async getServiceTicketParentLinkReceipt(company: string, ticket: string, related: string, body?: GetServiceTicketParentLinkReceiptData["body"], config?: RequestConfig): Promise<GetServiceTicketParentLinkReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/hierarchy-merge/{related}/receipts/link-parent", { "company": company, "ticket": ticket, "related": related });
    return this._send<GetServiceTicketParentLinkReceiptResponses[200]>("POST", path, body, config);
  }

  /** Retrieve the original parent unlink receipt */
  async getServiceTicketParentUnlinkReceipt(company: string, ticket: string, related: string, body?: GetServiceTicketParentUnlinkReceiptData["body"], config?: RequestConfig): Promise<GetServiceTicketParentUnlinkReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/hierarchy-merge/{related}/receipts/unlink-parent", { "company": company, "ticket": ticket, "related": related });
    return this._send<GetServiceTicketParentUnlinkReceiptResponses[200]>("POST", path, body, config);
  }

  /** Retrieve the original merge receipt */
  async getServiceTicketMergeReceipt(company: string, ticket: string, related: string, body?: GetServiceTicketMergeReceiptData["body"], config?: RequestConfig): Promise<GetServiceTicketMergeReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/hierarchy-merge/{related}/receipts/merge", { "company": company, "ticket": ticket, "related": related });
    return this._send<GetServiceTicketMergeReceiptResponses[200]>("POST", path, body, config);
  }

  /** Retrieve the original unmerge receipt */
  async getServiceTicketUnmergeReceipt(company: string, ticket: string, related: string, body?: GetServiceTicketUnmergeReceiptData["body"], config?: RequestConfig): Promise<GetServiceTicketUnmergeReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/hierarchy-merge/{related}/receipts/unmerge", { "company": company, "ticket": ticket, "related": related });
    return this._send<GetServiceTicketUnmergeReceiptResponses[200]>("POST", path, body, config);
  }

  /** Customer tickets: timeline */
  async getServiceTicketTimeline(company: string, ticket: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetServiceTicketTimelineResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/timeline", { "company": company, "ticket": ticket });
    return this._get<GetServiceTicketTimelineResponses[200]>(path, params, config);
  }

  /** Retrieve a service ticket tree */
  async getServiceTicketTree(company: string, ticket: string, config?: RequestConfig): Promise<GetServiceTicketTreeResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/tree", { "company": company, "ticket": ticket });
    return this._get<GetServiceTicketTreeResponses[200]>(path, undefined, config);
  }

  /** Customer tickets: get */
  async getServiceTicket(company: string, ticket: string, config?: RequestConfig): Promise<GetServiceTicketResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}", { "company": company, "ticket": ticket });
    return this._get<GetServiceTicketResponses[200]>(path, undefined, config);
  }

  /** Customer tickets: update */
  async updateServiceTicket(company: string, ticket: string, body?: UpdateServiceTicketData["body"], config?: RequestConfig): Promise<UpdateServiceTicketResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}", { "company": company, "ticket": ticket });
    return this._send<UpdateServiceTicketResponses[200]>("PATCH", path, body, config);
  }

  /** Ticket timesheet */
  async getServiceTimesheet(company: string, ticket: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/timesheet", { "company": company, "ticket": ticket });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Create a time draft for the ticket */
  async invoiceServiceTicketTime(company: string, ticket: string, body?: InvoiceServiceTicketTimeData["body"], config?: RequestConfig): Promise<InvoiceServiceTicketTimeResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/time-invoice", { "company": company, "ticket": ticket });
    return this._send<InvoiceServiceTicketTimeResponses[200]>("POST", path, body, config);
  }

  /** Link a service ticket to a parent */
  async linkServiceTicketParent(company: string, ticket: string, related: string, body?: LinkServiceTicketParentData["body"], config?: RequestConfig): Promise<LinkServiceTicketParentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/parents/{related}/link", { "company": company, "ticket": ticket, "related": related });
    return this._send<LinkServiceTicketParentResponses[200]>("POST", path, body, config);
  }

  /** Link a Task to the ticket */
  async linkServiceTicketTask(company: string, ticket: string, body?: LinkServiceTicketTaskData["body"], config?: RequestConfig): Promise<LinkServiceTicketTaskResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/tasks/link", { "company": company, "ticket": ticket });
    return this._send<LinkServiceTicketTaskResponses[200]>("POST", path, body, config);
  }

  /** List visible macros */
  async listServiceMacros(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<ListServiceMacrosResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-macros", { "company": company });
    return this._get<ListServiceMacrosResponses[200]>(path, params, config);
  }

  /** Save a macro with CAS */
  async saveServiceMacro(company: string, body?: SaveServiceMacroData["body"], config?: RequestConfig): Promise<SaveServiceMacroResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/service-macros", { "company": company });
    return this._send<SaveServiceMacroResponses[201]>("POST", path, body, config);
  }

  /** List the service stages that you are authorized to see */
  async listServiceStages(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<ListServiceStagesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-stages", { "company": company });
    return this._get<ListServiceStagesResponses[200]>(path, params, config);
  }

  /** Tasks linked to the ticket */
  async listServiceTicketTasks(company: string, ticket: string, config?: RequestConfig): Promise<ListServiceTicketTasksResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/tasks", { "company": company, "ticket": ticket });
    return this._get<ListServiceTicketTasksResponses[200]>(path, undefined, config);
  }

  /** Merge service tickets */
  async mergeServiceTickets(company: string, ticket: string, related: string, body?: MergeServiceTicketsData["body"], config?: RequestConfig): Promise<MergeServiceTicketsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/merge/{related}", { "company": company, "ticket": ticket, "related": related });
    return this._send<MergeServiceTicketsResponses[200]>("POST", path, body, config);
  }

  /** Customer tickets: move to stage */
  async moveServiceTicketToStage(company: string, ticket: string, body?: MoveServiceTicketToStageData["body"], config?: RequestConfig): Promise<MoveServiceTicketToStageResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/move-to-stage", { "company": company, "ticket": ticket });
    return this._send<MoveServiceTicketToStageResponses[200]>("POST", path, body, config);
  }

  /** Start a service ticket timer */
  async startServiceTicketTaskTimer(company: string, ticket: string, body?: StartServiceTicketTaskTimerData["body"], config?: RequestConfig): Promise<StartServiceTicketTaskTimerResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/task-time/start", { "company": company, "ticket": ticket });
    return this._send<StartServiceTicketTaskTimerResponses[200]>("POST", path, body, config);
  }

  /** Stop a service ticket timer */
  async stopServiceTicketTaskTimer(company: string, ticket: string, body?: StopServiceTicketTaskTimerData["body"], config?: RequestConfig): Promise<StopServiceTicketTaskTimerResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/task-time/stop", { "company": company, "ticket": ticket });
    return this._send<StopServiceTicketTaskTimerResponses[200]>("POST", path, body, config);
  }

  /** Log time on a service ticket */
  async logServiceTicketTaskTime(company: string, ticket: string, body?: LogServiceTicketTaskTimeData["body"], config?: RequestConfig): Promise<LogServiceTicketTaskTimeResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/task-time/log", { "company": company, "ticket": ticket });
    return this._send<LogServiceTicketTaskTimeResponses[200]>("POST", path, body, config);
  }

  /** Update a service ticket time entry */
  async updateServiceTicketTaskTime(company: string, ticket: string, body?: UpdateServiceTicketTaskTimeData["body"], config?: RequestConfig): Promise<UpdateServiceTicketTaskTimeResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/task-time/update", { "company": company, "ticket": ticket });
    return this._send<UpdateServiceTicketTaskTimeResponses[200]>("POST", path, body, config);
  }

  /** Preview a service ticket merge */
  async previewServiceTicketMerge(company: string, ticket: string, related: string, config?: RequestConfig): Promise<PreviewServiceTicketMergeResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/merge/{related}/preview", { "company": company, "ticket": ticket, "related": related });
    return this._get<PreviewServiceTicketMergeResponses[200]>(path, undefined, config);
  }

  /** Preview the time draft */
  async previewServiceTimeInvoice(company: string, ticket: string, body?: PreviewServiceTimeInvoiceData["body"], config?: RequestConfig): Promise<PreviewServiceTimeInvoiceResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/time-invoice-preview", { "company": company, "ticket": ticket });
    return this._send<PreviewServiceTimeInvoiceResponses[200]>("POST", path, body, config);
  }

  /** Customer tickets: remove watcher */
  async removeServiceWatcher(company: string, ticket: string, body?: RemoveServiceWatcherData["body"], config?: RequestConfig): Promise<RemoveServiceWatcherResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/watchers/remove", { "company": company, "ticket": ticket });
    return this._send<RemoveServiceWatcherResponses[200]>("POST", path, body, config);
  }

  /** Render an editable draft without sending */
  async renderServiceMacro(company: string, macro: string, body?: RenderServiceMacroData["body"], config?: RequestConfig): Promise<RenderServiceMacroResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-macros/{macro}/render", { "company": company, "macro": macro });
    return this._send<RenderServiceMacroResponses[200]>("POST", path, body, config);
  }

  /** Customer tickets: reopen */
  async reopenServiceTicket(company: string, ticket: string, body?: ReopenServiceTicketData["body"], config?: RequestConfig): Promise<ReopenServiceTicketResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/reopen", { "company": company, "ticket": ticket });
    return this._send<ReopenServiceTicketResponses[200]>("POST", path, body, config);
  }

  /** Request closure approval */
  async requestServiceApproval(company: string, ticket: string, body?: RequestServiceApprovalData["body"], config?: RequestConfig): Promise<RequestServiceApprovalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/approvals", { "company": company, "ticket": ticket });
    return this._send<RequestServiceApprovalResponses[200]>("POST", path, body, config);
  }

  /** Customer tickets: resolve */
  async resolveServiceTicket(company: string, ticket: string, body?: ResolveServiceTicketData["body"], config?: RequestConfig): Promise<ResolveServiceTicketResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/resolve", { "company": company, "ticket": ticket });
    return this._send<ResolveServiceTicketResponses[200]>("POST", path, body, config);
  }

  /** Save a macro with CAS */
  async updateServiceMacro(company: string, macro: string, body?: UpdateServiceMacroData["body"], config?: RequestConfig): Promise<UpdateServiceMacroResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-macros/{macro}", { "company": company, "macro": macro });
    return this._send<UpdateServiceMacroResponses[200]>("PATCH", path, body, config, { idempotent: true });
  }

  /** Customer tickets: send reply */
  async sendServiceReply(company: string, ticket: string, body?: SendServiceReplyData["body"], config?: RequestConfig): Promise<SendServiceReplyResponses[202]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/replies", { "company": company, "ticket": ticket });
    return this._send<SendServiceReplyResponses[202]>("POST", path, body, config);
  }

  /** Unlink a service ticket from its parent */
  async unlinkServiceTicketParent(company: string, ticket: string, related: string, body?: UnlinkServiceTicketParentData["body"], config?: RequestConfig): Promise<UnlinkServiceTicketParentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/parents/{related}/unlink", { "company": company, "ticket": ticket, "related": related });
    return this._send<UnlinkServiceTicketParentResponses[200]>("POST", path, body, config);
  }

  /** Unlink a Task from the ticket */
  async unlinkServiceTicketTask(company: string, ticket: string, body?: UnlinkServiceTicketTaskData["body"], config?: RequestConfig): Promise<UnlinkServiceTicketTaskResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/tasks/unlink", { "company": company, "ticket": ticket });
    return this._send<UnlinkServiceTicketTaskResponses[200]>("POST", path, body, config);
  }

  /** Undo a service ticket merge */
  async unmergeServiceTickets(company: string, ticket: string, related: string, body?: UnmergeServiceTicketsData["body"], config?: RequestConfig): Promise<UnmergeServiceTicketsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/merge/{related}/undo", { "company": company, "ticket": ticket, "related": related });
    return this._send<UnmergeServiceTicketsResponses[200]>("POST", path, body, config);
  }

  /** Update a customer service stage with CAS */
  async updateServiceStage(company: string, stage: string, body?: UpdateServiceStageData["body"], config?: RequestConfig): Promise<UpdateServiceStageResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-stages/{stage}", { "company": company, "stage": stage });
    return this._send<UpdateServiceStageResponses[200]>("PATCH", path, body, config, { idempotent: true });
  }
}
