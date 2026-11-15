// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmArchiveSalesGoalData, CrmArchiveSalesGoalResponses, CrmBindSalesGoalDealTypeData, CrmBindSalesGoalDealTypeResponses, CrmCreateSalesGoalData, CrmCreateSalesGoalResponses, CrmGetOpportunityHealthResponses, CrmGetSalesGoalDealTypeBindingResponses, CrmGetSalesGoalProgressResponses, CrmUpdateSalesGoalData, CrmUpdateSalesGoalResponses } from "../generated/types.gen.js";


export class CrmSalesGoalsResource extends BaseResource {
  /** Archive Sales Goal */
  async crmArchiveSalesGoal(company: string, goal: string, body?: CrmArchiveSalesGoalData["body"], config?: RequestConfig): Promise<CrmArchiveSalesGoalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals/{goal}/archive", { "company": company, "goal": goal });
    return this._send<CrmArchiveSalesGoalResponses[200]>("POST", path, body, config);
  }

  /** Select the published deal type */
  async crmBindSalesGoalDealType(company: string, body?: CrmBindSalesGoalDealTypeData["body"], config?: RequestConfig): Promise<CrmBindSalesGoalDealTypeResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals/deal-type-binding", { "company": company });
    return this._send<CrmBindSalesGoalDealTypeResponses[200 | 201]>("POST", path, body, config);
  }

  /** Read the current deal type selection */
  async crmGetSalesGoalDealTypeBinding(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetSalesGoalDealTypeBindingResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals/deal-type-binding", { "company": company });
    return this._get<CrmGetSalesGoalDealTypeBindingResponses[200]>(path, params, config);
  }

  /** Create Sales Goal */
  async crmCreateSalesGoal(company: string, body?: CrmCreateSalesGoalData["body"], config?: RequestConfig): Promise<CrmCreateSalesGoalResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals", { "company": company });
    return this._send<CrmCreateSalesGoalResponses[201]>("POST", path, body, config);
  }

  /** List Sales Goals */
  async crmListSalesGoals(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Get Opportunity Health */
  async crmGetOpportunityHealth(company: string, opportunity: string, config?: RequestConfig): Promise<CrmGetOpportunityHealthResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunities/{opportunity}/health", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetOpportunityHealthResponses[200]>(path, undefined, config);
  }

  /** Get Sales Goal Drill Through */
  async crmGetSalesGoalDrillThrough(company: string, goal: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals/{goal}/drill-through", { "company": company, "goal": goal });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Get Sales Goal Progress */
  async crmGetSalesGoalProgress(company: string, goal: string, config?: RequestConfig): Promise<CrmGetSalesGoalProgressResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals/{goal}/progress", { "company": company, "goal": goal });
    return this._get<CrmGetSalesGoalProgressResponses[200]>(path, undefined, config);
  }

  /** Update Sales Goal */
  async crmUpdateSalesGoal(company: string, goal: string, body?: CrmUpdateSalesGoalData["body"], config?: RequestConfig): Promise<CrmUpdateSalesGoalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-goals/{goal}", { "company": company, "goal": goal });
    return this._send<CrmUpdateSalesGoalResponses[200]>("PATCH", path, body, config);
  }
}
