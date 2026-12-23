// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1TreasuryBudgetsCreateData, PublicApiV1TreasuryBudgetsCreateResponses, PublicApiV1TreasuryBudgetsShowResponses, PublicApiV1TreasuryBudgetsUpdateData, PublicApiV1TreasuryBudgetsUpdateResponses } from "../generated/types.gen.js";


export class TreasuryBudgetsResource extends BaseResource {
  /** Create a treasury budget */
  async create(company: string, body?: PublicApiV1TreasuryBudgetsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1TreasuryBudgetsCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/treasury/budgets", { "company": company });
    return this._send<PublicApiV1TreasuryBudgetsCreateResponses[201]>("POST", path, body, config);
  }

  /** List treasury budgets */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/treasury/budgets", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete a treasury budget */
  async delete(company: string, budget: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/treasury/budgets/{budget}", { "company": company, "budget": budget });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve a treasury budget */
  async show(company: string, budget: string, config?: RequestConfig): Promise<PublicApiV1TreasuryBudgetsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/treasury/budgets/{budget}", { "company": company, "budget": budget });
    return this._get<PublicApiV1TreasuryBudgetsShowResponses[200]>(path, undefined, config);
  }

  /** Update a treasury budget */
  async update(company: string, budget: string, body?: PublicApiV1TreasuryBudgetsUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1TreasuryBudgetsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/treasury/budgets/{budget}", { "company": company, "budget": budget });
    return this._send<PublicApiV1TreasuryBudgetsUpdateResponses[200]>("PATCH", path, body, config);
  }
}
