// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { GetCrmServiceInsightDrillThroughResponses, GetCrmServiceInsightsResponses, GetCrmServiceMetricsResponses } from "../generated/types.gen.js";


export class CrmServiceInsightsResource extends BaseResource {
  /** Retrieve CSAT metrics */
  async getCrmServiceInsights(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetCrmServiceInsightsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-insights", { "company": company });
    return this._get<GetCrmServiceInsightsResponses[200]>(path, params, config);
  }

  /** Get the detail of a service metric */
  async getCrmServiceInsightDrillThrough(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetCrmServiceInsightDrillThroughResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-insights/drill", { "company": company });
    return this._get<GetCrmServiceInsightDrillThroughResponses[200]>(path, params, config);
  }

  /** Get service metrics */
  async getCrmServiceMetrics(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetCrmServiceMetricsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-insights/service-metrics", { "company": company });
    return this._get<GetCrmServiceMetricsResponses[200]>(path, params, config);
  }
}
