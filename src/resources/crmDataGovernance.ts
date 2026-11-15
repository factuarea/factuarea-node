// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryOrJsonResponse, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmApproveCrmDataRequestData, CrmApproveCrmDataRequestResponses, CrmCancelCrmDataRequestData, CrmCancelCrmDataRequestResponses, CrmDownloadCrmDataExportResponses, CrmExecuteCrmDataRequestData, CrmExecuteCrmDataRequestResponses, CrmGetCrmContactabilityResponses, CrmGetCrmDataRequestResponses, CrmPreviewCrmDataRequestData, CrmPreviewCrmDataRequestResponses, CrmRatifyCrmPrivacyPolicyData, CrmRatifyCrmPrivacyPolicyResponses, CrmSetCrmContactabilityData, CrmSetCrmContactabilityResponses } from "../generated/types.gen.js";


export class CrmDataGovernanceResource extends BaseResource {
  /** Approve a CRM data request */
  async crmApproveCrmDataRequest(company: string, request: string, body?: CrmApproveCrmDataRequestData["body"], config?: RequestConfig): Promise<CrmApproveCrmDataRequestResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmdatagovernance/requests/{request}/approve", { "company": company, "request": request });
    return this._send<CrmApproveCrmDataRequestResponses[200]>("POST", path, body, config);
  }

  /** Cancel a CRM data request */
  async crmCancelCrmDataRequest(company: string, request: string, body?: CrmCancelCrmDataRequestData["body"], config?: RequestConfig): Promise<CrmCancelCrmDataRequestResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmdatagovernance/requests/{request}/cancel", { "company": company, "request": request });
    return this._send<CrmCancelCrmDataRequestResponses[200]>("POST", path, body, config);
  }

  /** Download private CRM export */
  async crmDownloadCrmDataExport(company: string, request: string, config?: RequestConfig): Promise<BinaryOrJsonResponse<CrmDownloadCrmDataExportResponses[200]>> {
    const path = this.buildPath("/companies/{company}/crm/crmdatagovernance/requests/{request}/download", { "company": company, "request": request });
    return this._binaryOrJson<CrmDownloadCrmDataExportResponses[200]>(path, "GET", undefined, undefined, config);
  }

  /** Execute a CRM data request */
  async crmExecuteCrmDataRequest(company: string, request: string, body?: CrmExecuteCrmDataRequestData["body"], config?: RequestConfig): Promise<CrmExecuteCrmDataRequestResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmdatagovernance/requests/{request}/execute", { "company": company, "request": request });
    return this._send<CrmExecuteCrmDataRequestResponses[200]>("POST", path, body, config);
  }

  /** Retrieve the contactability of a subject */
  async crmGetCrmContactability(company: string, subject: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetCrmContactabilityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmdatagovernance/subjects/{subject}/contactability", { "company": company, "subject": subject });
    return this._get<CrmGetCrmContactabilityResponses[200]>(path, params, config);
  }

  /** Set the contactability of a subject */
  async crmSetCrmContactability(company: string, subject: string, body?: CrmSetCrmContactabilityData["body"], config?: RequestConfig): Promise<CrmSetCrmContactabilityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmdatagovernance/subjects/{subject}/contactability", { "company": company, "subject": subject });
    return this._send<CrmSetCrmContactabilityResponses[200]>("PATCH", path, body, config);
  }

  /** Retrieve a CRM data request */
  async crmGetCrmDataRequest(company: string, request: string, config?: RequestConfig): Promise<CrmGetCrmDataRequestResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmdatagovernance/requests/{request}", { "company": company, "request": request });
    return this._get<CrmGetCrmDataRequestResponses[200]>(path, undefined, config);
  }

  /** List CRM privacy requests */
  async crmListCrmDataRequest(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/crmdatagovernance/requests", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Preview a CRM data request */
  async crmPreviewCrmDataRequest(company: string, body?: CrmPreviewCrmDataRequestData["body"], config?: RequestConfig): Promise<CrmPreviewCrmDataRequestResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/crmdatagovernance/requests/preview", { "company": company });
    return this._send<CrmPreviewCrmDataRequestResponses[201]>("POST", path, body, config);
  }

  /** Ratify a CRM privacy policy */
  async crmRatifyCrmPrivacyPolicy(company: string, request: string, body?: CrmRatifyCrmPrivacyPolicyData["body"], config?: RequestConfig): Promise<CrmRatifyCrmPrivacyPolicyResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmdatagovernance/requests/{request}/privacy-policy", { "company": company, "request": request });
    return this._send<CrmRatifyCrmPrivacyPolicyResponses[200]>("POST", path, body, config);
  }
}
