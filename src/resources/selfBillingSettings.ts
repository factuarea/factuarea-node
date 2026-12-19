// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1SelfBillingSettingsShowResponses, PublicApiV1SelfBillingSettingsUpdateData, PublicApiV1SelfBillingSettingsUpdateResponses } from "../generated/types.gen.js";


export class SelfBillingSettingsResource extends BaseResource {
  /** Retrieve the self-billing settings */
  async show(company: string, config?: RequestConfig): Promise<PublicApiV1SelfBillingSettingsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/self-billing/settings", { "company": company });
    return this._get<PublicApiV1SelfBillingSettingsShowResponses[200]>(path, undefined, config);
  }

  /** Update the self-billing settings */
  async update(company: string, body?: PublicApiV1SelfBillingSettingsUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1SelfBillingSettingsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/self-billing/settings", { "company": company });
    return this._send<PublicApiV1SelfBillingSettingsUpdateResponses[200]>("PATCH", path, body, config);
  }
}
