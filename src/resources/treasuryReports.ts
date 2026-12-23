// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1TreasuryReportsBudgetVsActualResponses, PublicApiV1TreasuryReportsPositionResponses, PublicApiV1TreasuryReportsRealVsForecastResponses, PublicApiV1TreasuryReportsUnreconciledAgingResponses } from "../generated/types.gen.js";


export class TreasuryReportsResource extends BaseResource {
  /** Compare the budgets with the real spend */
  async budgetVsActual(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1TreasuryReportsBudgetVsActualResponses[200]> {
    const path = this.buildPath("/companies/{company}/treasury/reports/budget-vs-actual", { "company": company });
    return this._get<PublicApiV1TreasuryReportsBudgetVsActualResponses[200]>(path, params, config);
  }

  /** Retrieve the treasury position */
  async position(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1TreasuryReportsPositionResponses[200]> {
    const path = this.buildPath("/companies/{company}/treasury/reports/position", { "company": company });
    return this._get<PublicApiV1TreasuryReportsPositionResponses[200]>(path, params, config);
  }

  /** Compare the real cash flow with the forecast */
  async realVsForecast(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1TreasuryReportsRealVsForecastResponses[200]> {
    const path = this.buildPath("/companies/{company}/treasury/reports/real-vs-forecast", { "company": company });
    return this._get<PublicApiV1TreasuryReportsRealVsForecastResponses[200]>(path, params, config);
  }

  /** Retrieve the aging of the unreconciled movements */
  async unreconciledAging(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1TreasuryReportsUnreconciledAgingResponses[200]> {
    const path = this.buildPath("/companies/{company}/treasury/reports/unreconciled-aging", { "company": company });
    return this._get<PublicApiV1TreasuryReportsUnreconciledAgingResponses[200]>(path, params, config);
  }
}
