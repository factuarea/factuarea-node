// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1CrmInsightsExportDownloadResponses, PublicApiV1CrmInsightsExportStatusResponses } from "../generated/types.gen.js";


export class CrmInsightsResource extends BaseResource {
  /** Download the generated native commercial export */
  async exportDownload(company: string, uuid: string, config?: RequestConfig): Promise<PublicApiV1CrmInsightsExportDownloadResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/exports/{uuid}/download", { "company": company, "uuid": uuid });
    return this._get<PublicApiV1CrmInsightsExportDownloadResponses[200]>(path, undefined, config);
  }

  /** Read the current status of a native commercial export */
  async exportStatus(company: string, uuid: string, config?: RequestConfig): Promise<PublicApiV1CrmInsightsExportStatusResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/exports/{uuid}", { "company": company, "uuid": uuid });
    return this._get<PublicApiV1CrmInsightsExportStatusResponses[200]>(path, undefined, config);
  }
}
