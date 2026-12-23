// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankAccountsArchiveResponses, PublicApiV1BankAccountsCreateData, PublicApiV1BankAccountsCreateResponses, PublicApiV1BankAccountsSetDefaultResponses, PublicApiV1BankAccountsShowResponses, PublicApiV1BankAccountsUpdateData, PublicApiV1BankAccountsUpdateResponses } from "../generated/types.gen.js";


export class BankAccountsResource extends BaseResource {
  /** Archive a bank account */
  async archive(company: string, bankAccount: string, config?: RequestConfig): Promise<PublicApiV1BankAccountsArchiveResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-accounts/{bank_account}/archive", { "company": company, "bank_account": bankAccount });
    return this._send<PublicApiV1BankAccountsArchiveResponses[200]>("POST", path, undefined, config);
  }

  /** Create a bank account */
  async create(company: string, body?: PublicApiV1BankAccountsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1BankAccountsCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/bank-accounts", { "company": company });
    return this._send<PublicApiV1BankAccountsCreateResponses[201]>("POST", path, body, config);
  }

  /** List bank accounts */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/bank-accounts", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Set the default bank account */
  async setDefault(company: string, bankAccount: string, config?: RequestConfig): Promise<PublicApiV1BankAccountsSetDefaultResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-accounts/{bank_account}/set-default", { "company": company, "bank_account": bankAccount });
    return this._send<PublicApiV1BankAccountsSetDefaultResponses[200]>("POST", path, undefined, config);
  }

  /** Retrieve a bank account */
  async show(company: string, bankAccount: string, config?: RequestConfig): Promise<PublicApiV1BankAccountsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-accounts/{bank_account}", { "company": company, "bank_account": bankAccount });
    return this._get<PublicApiV1BankAccountsShowResponses[200]>(path, undefined, config);
  }

  /** Update a bank account */
  async update(company: string, bankAccount: string, body?: PublicApiV1BankAccountsUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1BankAccountsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-accounts/{bank_account}", { "company": company, "bank_account": bankAccount });
    return this._send<PublicApiV1BankAccountsUpdateResponses[200]>("PATCH", path, body, config);
  }
}
