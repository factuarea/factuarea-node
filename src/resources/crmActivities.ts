// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmCommentCrmActivityData, CrmCommentCrmActivityResponses, CrmConfigureActivityResponseSlaData, CrmCreateCrmActivityData, CrmCreateCrmActivityResponses, CrmDeleteCrmActivityAttachmentData, CrmDeleteCrmActivityAttachmentResponses, CrmDownloadCrmActivityAttachmentResponses, CrmGetActivityResponseSlaResponses, CrmGetCrmActivityCreateOriginalResponses, CrmGetCrmActivityResponses, CrmTransitionCrmActivityData, CrmTransitionCrmActivityResponses, CrmUpdateCrmActivityData, CrmUpdateCrmActivityResponses, CrmUploadCrmActivityAttachmentResponses } from "../generated/types.gen.js";


export class CrmActivitiesResource extends BaseResource {
  /** Comment on an activity */
  async crmCommentCrmActivity(company: string, activity: string, body?: CrmCommentCrmActivityData["body"], config?: RequestConfig): Promise<CrmCommentCrmActivityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}/comments", { "company": company, "activity": activity });
    return this._send<CrmCommentCrmActivityResponses[200]>("POST", path, body, config);
  }

  /** Configure an explicit SLA policy and calendar revision */
  async crmConfigureActivityResponseSla(company: string, policy: string, body?: CrmConfigureActivityResponseSlaData["body"], config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity-response-sla/policies/{policy}", { "company": company, "policy": policy });
    return this._send<unknown>("PATCH", path, body, config);
  }

  /** Create a commercial activity */
  async crmCreateCrmActivity(company: string, body?: CrmCreateCrmActivityData["body"], config?: RequestConfig): Promise<CrmCreateCrmActivityResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity", { "company": company });
    return this._send<CrmCreateCrmActivityResponses[201]>("POST", path, body, config);
  }

  /** List authorized activities */
  async crmListCrmActivities(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Remove an attachment from an activity */
  async crmDeleteCrmActivityAttachment(company: string, activity: string, attachment: string, body?: CrmDeleteCrmActivityAttachmentData["body"], config?: RequestConfig): Promise<CrmDeleteCrmActivityAttachmentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}/attachments/{attachment}", { "company": company, "activity": activity, "attachment": attachment });
    return this._send<CrmDeleteCrmActivityAttachmentResponses[200]>("DELETE", path, body, config);
  }

  /** Get a ticket for a private attachment */
  async crmDownloadCrmActivityAttachment(company: string, activity: string, attachment: string, config?: RequestConfig): Promise<CrmDownloadCrmActivityAttachmentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}/attachments/{attachment}", { "company": company, "activity": activity, "attachment": attachment });
    return this._get<CrmDownloadCrmActivityAttachmentResponses[200]>(path, undefined, config);
  }

  /** Retrieve the original activity creation */
  async crmGetCrmActivityCreateOriginal(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetCrmActivityCreateOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/create/original", { "company": company });
    return this._get<CrmGetCrmActivityCreateOriginalResponses[200]>(path, params, config);
  }

  /** Read the own response clock and SLA policy of an activity */
  async crmGetActivityResponseSla(company: string, activity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetActivityResponseSlaResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}/response-sla", { "company": company, "activity": activity });
    return this._get<CrmGetActivityResponseSlaResponses[200]>(path, params, config);
  }

  /** Get an activity and its collaboration */
  async crmGetCrmActivity(company: string, activity: string, config?: RequestConfig): Promise<CrmGetCrmActivityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}", { "company": company, "activity": activity });
    return this._get<CrmGetCrmActivityResponses[200]>(path, undefined, config);
  }

  /** Edit a commercial activity */
  async crmUpdateCrmActivity(company: string, activity: string, body?: CrmUpdateCrmActivityData["body"], config?: RequestConfig): Promise<CrmUpdateCrmActivityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}", { "company": company, "activity": activity });
    return this._send<CrmUpdateCrmActivityResponses[200]>("PATCH", path, body, config);
  }

  /** Change the status of an activity */
  async crmTransitionCrmActivity(company: string, activity: string, body?: CrmTransitionCrmActivityData["body"], config?: RequestConfig): Promise<CrmTransitionCrmActivityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}/status", { "company": company, "activity": activity });
    return this._send<CrmTransitionCrmActivityResponses[200]>("POST", path, body, config);
  }

  /** Upload a private attachment to an activity */
  async crmUploadCrmActivityAttachment(company: string, activity: string, formData: FormData, config?: RequestConfig): Promise<CrmUploadCrmActivityAttachmentResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/crmactivity/{activity}/attachments", { "company": company, "activity": activity });
    return this._sendForm<CrmUploadCrmActivityAttachmentResponses[201]>(path, formData, config);
  }
}
