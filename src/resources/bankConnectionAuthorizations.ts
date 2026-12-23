// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankConnectionAuthorizationsCreateData, PublicApiV1BankConnectionAuthorizationsCreateResponses, PublicApiV1BankConnectionAuthorizationsShowResponses } from "../generated/types.gen.js";


export class BankConnectionAuthorizationsResource extends BaseResource {
  /** Retrieve a bank connection authorization */
  async show(company: string, authorization: string, config?: RequestConfig): Promise<PublicApiV1BankConnectionAuthorizationsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-connections/authorizations/{authorization}", { "company": company, "authorization": authorization });
    return this._get<PublicApiV1BankConnectionAuthorizationsShowResponses[200]>(path, undefined, config);
  }

  /** Start a bank connection */
  async create(company: string, body?: PublicApiV1BankConnectionAuthorizationsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1BankConnectionAuthorizationsCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/bank-connections/authorizations", { "company": company });
    return this._send<PublicApiV1BankConnectionAuthorizationsCreateResponses[201]>("POST", path, body, config);
  }
}
