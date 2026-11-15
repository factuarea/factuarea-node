// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmCreateCrmFieldAccessPolicyData, CrmCreateCrmFieldAccessPolicyResponses, CrmGetCrmFieldAccessPolicyResponses, CrmSaveCrmFieldAccessPolicyData, CrmSaveCrmFieldAccessPolicyResponses } from "../generated/types.gen.js";


export class CrmFieldAccessPoliciesResource extends BaseResource {
  /** Create a CRM field access policy */
  async crmCreateCrmFieldAccessPolicy(company: string, body?: CrmCreateCrmFieldAccessPolicyData["body"], config?: RequestConfig): Promise<CrmCreateCrmFieldAccessPolicyResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/field-policies", { "company": company });
    return this._send<CrmCreateCrmFieldAccessPolicyResponses[201]>("POST", path, body, config);
  }

  /** List CRM field access policies */
  async crmListCrmFieldAccessPolicies(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/field-policies", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Retrieve a CRM field access policy */
  async crmGetCrmFieldAccessPolicy(company: string, policy: string, config?: RequestConfig): Promise<CrmGetCrmFieldAccessPolicyResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/field-policies/{policy}", { "company": company, "policy": policy });
    return this._get<CrmGetCrmFieldAccessPolicyResponses[200]>(path, undefined, config);
  }

  /** Update a CRM field access policy */
  async crmSaveCrmFieldAccessPolicy(company: string, policy: string, body?: CrmSaveCrmFieldAccessPolicyData["body"], config?: RequestConfig): Promise<CrmSaveCrmFieldAccessPolicyResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/field-policies/{policy}", { "company": company, "policy": policy });
    return this._send<CrmSaveCrmFieldAccessPolicyResponses[200]>("PATCH", path, body, config);
  }
}
