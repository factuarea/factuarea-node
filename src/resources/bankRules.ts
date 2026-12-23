// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankRulesCreateData, PublicApiV1BankRulesCreateResponses, PublicApiV1BankRulesReorderData, PublicApiV1BankRulesReorderResponses, PublicApiV1BankRulesShowResponses, PublicApiV1BankRulesUpdateData, PublicApiV1BankRulesUpdateResponses } from "../generated/types.gen.js";


export class BankRulesResource extends BaseResource {
  /** Create a bank rule */
  async create(company: string, body?: PublicApiV1BankRulesCreateData["body"], config?: RequestConfig): Promise<PublicApiV1BankRulesCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/bank-rules", { "company": company });
    return this._send<PublicApiV1BankRulesCreateResponses[201]>("POST", path, body, config);
  }

  /** List bank rules */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/bank-rules", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete a bank rule */
  async delete(company: string, bankRule: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/bank-rules/{bank_rule}", { "company": company, "bank_rule": bankRule });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve a bank rule */
  async show(company: string, bankRule: string, config?: RequestConfig): Promise<PublicApiV1BankRulesShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-rules/{bank_rule}", { "company": company, "bank_rule": bankRule });
    return this._get<PublicApiV1BankRulesShowResponses[200]>(path, undefined, config);
  }

  /** Update a bank rule */
  async update(company: string, bankRule: string, body?: PublicApiV1BankRulesUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1BankRulesUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-rules/{bank_rule}", { "company": company, "bank_rule": bankRule });
    return this._send<PublicApiV1BankRulesUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Reorder the bank rules */
  async reorder(company: string, body?: PublicApiV1BankRulesReorderData["body"], config?: RequestConfig): Promise<PublicApiV1BankRulesReorderResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-rules/order", { "company": company });
    return this._send<PublicApiV1BankRulesReorderResponses[200]>("PUT", path, body, config);
  }
}
