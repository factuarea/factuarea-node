// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankInternalTransfersShowResponses } from "../generated/types.gen.js";


export class BankInternalTransfersResource extends BaseResource {
  /** List own-account bank transfers */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/bank-internal-transfers", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Retrieve an own-account bank transfer */
  async show(company: string, transfer: string, config?: RequestConfig): Promise<PublicApiV1BankInternalTransfersShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-internal-transfers/{transfer}", { "company": company, "transfer": transfer });
    return this._get<PublicApiV1BankInternalTransfersShowResponses[200]>(path, undefined, config);
  }
}
