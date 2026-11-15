// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmCreateCrmAssignmentPolicyData, CrmCreateCrmAssignmentPolicyResponses, CrmGetCrmAssignmentPolicyResponses, CrmPreviewCrmAssignmentPolicyData, CrmPreviewCrmAssignmentPolicyResponses, CrmSaveCrmAssignmentPolicyData, CrmSaveCrmAssignmentPolicyResponses } from "../generated/types.gen.js";


export class CrmAssignmentPoliciesResource extends BaseResource {
  /** Create a CRM assignment policy */
  async crmCreateCrmAssignmentPolicy(company: string, body?: CrmCreateCrmAssignmentPolicyData["body"], config?: RequestConfig): Promise<CrmCreateCrmAssignmentPolicyResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/assignment-policies", { "company": company });
    return this._send<CrmCreateCrmAssignmentPolicyResponses[201]>("POST", path, body, config);
  }

  /** List CRM assignment policies */
  async crmListCrmAssignmentPolicies(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/assignment-policies", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Retrieve a CRM assignment policy */
  async crmGetCrmAssignmentPolicy(company: string, policy: string, config?: RequestConfig): Promise<CrmGetCrmAssignmentPolicyResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/assignment-policies/{policy}", { "company": company, "policy": policy });
    return this._get<CrmGetCrmAssignmentPolicyResponses[200]>(path, undefined, config);
  }

  /** Update a CRM assignment policy */
  async crmSaveCrmAssignmentPolicy(company: string, policy: string, body?: CrmSaveCrmAssignmentPolicyData["body"], config?: RequestConfig): Promise<CrmSaveCrmAssignmentPolicyResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/assignment-policies/{policy}", { "company": company, "policy": policy });
    return this._send<CrmSaveCrmAssignmentPolicyResponses[200]>("PATCH", path, body, config);
  }

  /** Preview a CRM assignment policy */
  async crmPreviewCrmAssignmentPolicy(company: string, policy: string, body?: CrmPreviewCrmAssignmentPolicyData["body"], config?: RequestConfig): Promise<CrmPreviewCrmAssignmentPolicyResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/assignment-policies/{policy}/preview", { "company": company, "policy": policy });
    return this._send<CrmPreviewCrmAssignmentPolicyResponses[200]>("POST", path, body, config);
  }
}
