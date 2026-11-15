// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmGetOAuthCredentialContextResponses } from "../generated/types.gen.js";


export class CrmCredentialContextResource extends BaseResource {
  /** Retrieve the CRM credential context */
  async crmGetOAuthCredentialContext(company: string, config?: RequestConfig): Promise<CrmGetOAuthCredentialContextResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/credential-context", { "company": company });
    return this._get<CrmGetOAuthCredentialContextResponses[200]>(path, undefined, config);
  }
}
