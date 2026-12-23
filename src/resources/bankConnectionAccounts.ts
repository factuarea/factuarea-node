// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankConnectionAccountsLinkData, PublicApiV1BankConnectionAccountsLinkResponses, PublicApiV1BankConnectionAccountsListResponses } from "../generated/types.gen.js";


export class BankConnectionAccountsResource extends BaseResource {
  /** Link a bank account */
  async link(company: string, connection: string, account: string, body?: PublicApiV1BankConnectionAccountsLinkData["body"], config?: RequestConfig): Promise<PublicApiV1BankConnectionAccountsLinkResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-connections/{connection}/accounts/{account}/link", { "company": company, "connection": connection, "account": account });
    return this._send<PublicApiV1BankConnectionAccountsLinkResponses[200]>("POST", path, body, config);
  }

  /** Unlink a bank account */
  async unlink(company: string, connection: string, account: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/bank-connections/{connection}/accounts/{account}/link", { "company": company, "connection": connection, "account": account });
    return this._send<unknown>("DELETE", path, undefined, config);
  }

  /** List the accounts of a bank connection */
  async list(company: string, connection: string, config?: RequestConfig): Promise<PublicApiV1BankConnectionAccountsListResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-connections/{connection}/accounts", { "company": company, "connection": connection });
    return this._get<PublicApiV1BankConnectionAccountsListResponses[200]>(path, undefined, config);
  }
}
