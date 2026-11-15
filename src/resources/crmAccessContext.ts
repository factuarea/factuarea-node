// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmGetCrmAccessContextResponses } from "../generated/types.gen.js";


export class CrmAccessContextResource extends BaseResource {
  /** Retrieve the current CRM access context */
  async crmGetCrmAccessContext(company: string, config?: RequestConfig): Promise<CrmGetCrmAccessContextResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/access-context", { "company": company });
    return this._get<CrmGetCrmAccessContextResponses[200]>(path, undefined, config);
  }
}
