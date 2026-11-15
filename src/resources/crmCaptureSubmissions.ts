// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmGetOriginalWebToTicketSubmissionResponses, CrmGetServiceFormSubmissionResponses, CrmRecoverMetaCaptureData, CrmRecoverMetaCaptureResponses, CrmReplayCaptureSubmissionData, CrmReplayCaptureSubmissionResponses, CrmSubmitAuthenticatedCaptureData, CrmSubmitAuthenticatedCaptureResponses } from "../generated/types.gen.js";


export class CrmCaptureSubmissionsResource extends BaseResource {
  /** Read original service submission by its exact key */
  async crmGetOriginalWebToTicketSubmission(company: string, form: string, config?: RequestConfig): Promise<CrmGetOriginalWebToTicketSubmissionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/{form}/submissions/original", { "company": company, "form": form });
    return this._get<CrmGetOriginalWebToTicketSubmissionResponses[200]>(path, undefined, config);
  }

  /** Read authorized capture submission metadata */
  async crmGetServiceFormSubmission(company: string, submission: string, config?: RequestConfig): Promise<CrmGetServiceFormSubmissionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/submissions/{submission}", { "company": company, "submission": submission });
    return this._get<CrmGetServiceFormSubmissionResponses[200]>(path, undefined, config);
  }

  /** List Capture Submissions */
  async crmListCaptureSubmissions(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/capture/submissions", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Recover the original Meta capture receipt */
  async crmRecoverMetaCapture(company: string, connection: string, form: string, body?: CrmRecoverMetaCaptureData["body"], config?: RequestConfig): Promise<CrmRecoverMetaCaptureResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/connections/{connection}/capture-forms/{form}/meta-recovery", { "company": company, "connection": connection, "form": form });
    return this._send<CrmRecoverMetaCaptureResponses[200]>("POST", path, body, config);
  }

  /** Replay Capture Submission */
  async crmReplayCaptureSubmission(company: string, submission: string, body?: CrmReplayCaptureSubmissionData["body"], config?: RequestConfig): Promise<CrmReplayCaptureSubmissionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/submissions/{submission}/replay", { "company": company, "submission": submission });
    return this._send<CrmReplayCaptureSubmissionResponses[200]>("POST", path, body, config);
  }

  /** Submit Authenticated Capture */
  async crmSubmitAuthenticatedCapture(company: string, form: string, body?: CrmSubmitAuthenticatedCaptureData["body"], config?: RequestConfig): Promise<CrmSubmitAuthenticatedCaptureResponses[202]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/{form}/submissions", { "company": company, "form": form });
    return this._send<CrmSubmitAuthenticatedCaptureResponses[202]>("POST", path, body, config);
  }
}
