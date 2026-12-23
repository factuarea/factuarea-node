// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1TreasuryAlertRulesCreateData, PublicApiV1TreasuryAlertRulesCreateResponses, PublicApiV1TreasuryAlertRulesListResponses, PublicApiV1TreasuryAlertRulesShowResponses, PublicApiV1TreasuryAlertRulesUpdateData, PublicApiV1TreasuryAlertRulesUpdateResponses } from "../generated/types.gen.js";


export class TreasuryAlertRulesResource extends BaseResource {
  /** Create a treasury alert rule */
  async create(company: string, body?: PublicApiV1TreasuryAlertRulesCreateData["body"], config?: RequestConfig): Promise<PublicApiV1TreasuryAlertRulesCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/treasury/alert-rules", { "company": company });
    return this._send<PublicApiV1TreasuryAlertRulesCreateResponses[201]>("POST", path, body, config);
  }

  /** List treasury alert rules */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, PublicApiV1TreasuryAlertRulesListResponses[200]>> {
    const path = this.buildPath("/companies/{company}/treasury/alert-rules", { "company": company });
    return this._paginate<unknown, PublicApiV1TreasuryAlertRulesListResponses[200]>(path, params, "starting_after", config);
  }

  /** Delete a treasury alert rule */
  async delete(company: string, alertRule: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/treasury/alert-rules/{alert_rule}", { "company": company, "alert_rule": alertRule });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve a treasury alert rule */
  async show(company: string, alertRule: string, config?: RequestConfig): Promise<PublicApiV1TreasuryAlertRulesShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/treasury/alert-rules/{alert_rule}", { "company": company, "alert_rule": alertRule });
    return this._get<PublicApiV1TreasuryAlertRulesShowResponses[200]>(path, undefined, config);
  }

  /** Update a treasury alert rule */
  async update(company: string, alertRule: string, body?: PublicApiV1TreasuryAlertRulesUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1TreasuryAlertRulesUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/treasury/alert-rules/{alert_rule}", { "company": company, "alert_rule": alertRule });
    return this._send<PublicApiV1TreasuryAlertRulesUpdateResponses[200]>("PATCH", path, body, config);
  }
}
