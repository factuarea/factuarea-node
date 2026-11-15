// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1CrmEntityExportsDownloadResponses, PublicApiV1CrmEntityExportsRequestData, PublicApiV1CrmEntityExportsRequestResponses, PublicApiV1CrmEntityExportsShowResponses } from "../generated/types.gen.js";


export class CrmEntityExportsResource extends BaseResource {
  /** Download a CRM entity export */
  async download(company: string, exportId: string, config?: RequestConfig): Promise<PublicApiV1CrmEntityExportsDownloadResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/entity-exports/{export}/download", { "company": company, "export": exportId });
    return this._get<PublicApiV1CrmEntityExportsDownloadResponses[200]>(path, undefined, config);
  }

  /** Retrieve a CRM entity export */
  async show(company: string, exportId: string, config?: RequestConfig): Promise<PublicApiV1CrmEntityExportsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/entity-exports/{export}", { "company": company, "export": exportId });
    return this._get<PublicApiV1CrmEntityExportsShowResponses[200]>(path, undefined, config);
  }

  /** Request a CRM entity export */
  async request(company: string, body?: PublicApiV1CrmEntityExportsRequestData["body"], config?: RequestConfig): Promise<PublicApiV1CrmEntityExportsRequestResponses[200 | 202]> {
    const path = this.buildPath("/companies/{company}/crm/entity-exports", { "company": company });
    return this._send<PublicApiV1CrmEntityExportsRequestResponses[200 | 202]>("POST", path, body, config);
  }
}
