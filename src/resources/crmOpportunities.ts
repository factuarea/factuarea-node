// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmBulkUpdateOpportunitiesData, CrmBulkUpdateOpportunitiesResponses, CrmCloseOpportunityData, CrmCloseOpportunityResponses, CrmCreateOpportunityData, CrmCreateOpportunityResponses, CrmExportOpportunitiesResponses, CrmGetOpportunityCreateOriginalResponses, CrmGetOpportunityResponses, CrmGetOpportunityStageOriginalResponses, CrmMoveOpportunityStageData, CrmMoveOpportunityStageResponses, CrmReopenOpportunityData, CrmReopenOpportunityResponses, CrmSetOpportunityParticipantsData, CrmSetOpportunityParticipantsResponses, CrmUpdateOpportunityData, CrmUpdateOpportunityResponses } from "../generated/types.gen.js";


export class CrmOpportunitiesResource extends BaseResource {
  /** Bulk Update Opportunities */
  async crmBulkUpdateOpportunities(company: string, body?: CrmBulkUpdateOpportunitiesData["body"], config?: RequestConfig): Promise<CrmBulkUpdateOpportunitiesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/bulk", { "company": company });
    return this._send<CrmBulkUpdateOpportunitiesResponses[200]>("POST", path, body, config);
  }

  /** Close Opportunity */
  async crmCloseOpportunity(company: string, opportunity: string, body?: CrmCloseOpportunityData["body"], config?: RequestConfig): Promise<CrmCloseOpportunityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/close", { "company": company, "opportunity": opportunity });
    return this._send<CrmCloseOpportunityResponses[200]>("POST", path, body, config);
  }

  /** Create Opportunity */
  async crmCreateOpportunity(company: string, body?: CrmCreateOpportunityData["body"], config?: RequestConfig): Promise<CrmCreateOpportunityResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity", { "company": company });
    return this._send<CrmCreateOpportunityResponses[201]>("POST", path, body, config);
  }

  /** List Opportunities */
  async crmListOpportunities(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/opportunity", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Export Opportunities */
  async crmExportOpportunities(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmExportOpportunitiesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/export", { "company": company });
    return this._get<CrmExportOpportunitiesResponses[200]>(path, params, config);
  }

  /** Retrieve the original opportunity creation */
  async crmGetOpportunityCreateOriginal(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetOpportunityCreateOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/create/original", { "company": company });
    return this._get<CrmGetOpportunityCreateOriginalResponses[200]>(path, params, config);
  }

  /** Retrieve the original opportunity transition */
  async crmGetOpportunityStageOriginal(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetOpportunityStageOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/stage/original", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetOpportunityStageOriginalResponses[200]>(path, params, config);
  }

  /** Get Opportunity */
  async crmGetOpportunity(company: string, opportunity: string, config?: RequestConfig): Promise<CrmGetOpportunityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetOpportunityResponses[200]>(path, undefined, config);
  }

  /** Update Opportunity */
  async crmUpdateOpportunity(company: string, opportunity: string, body?: CrmUpdateOpportunityData["body"], config?: RequestConfig): Promise<CrmUpdateOpportunityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}", { "company": company, "opportunity": opportunity });
    return this._send<CrmUpdateOpportunityResponses[200]>("PATCH", path, body, config);
  }

  /** Move Opportunity Stage */
  async crmMoveOpportunityStage(company: string, opportunity: string, body?: CrmMoveOpportunityStageData["body"], config?: RequestConfig): Promise<CrmMoveOpportunityStageResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/stage", { "company": company, "opportunity": opportunity });
    return this._send<CrmMoveOpportunityStageResponses[200]>("POST", path, body, config);
  }

  /** Reopen Opportunity */
  async crmReopenOpportunity(company: string, opportunity: string, body?: CrmReopenOpportunityData["body"], config?: RequestConfig): Promise<CrmReopenOpportunityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/reopen", { "company": company, "opportunity": opportunity });
    return this._send<CrmReopenOpportunityResponses[200]>("POST", path, body, config);
  }

  /** Set Opportunity Participants */
  async crmSetOpportunityParticipants(company: string, opportunity: string, body?: CrmSetOpportunityParticipantsData["body"], config?: RequestConfig): Promise<CrmSetOpportunityParticipantsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/participants", { "company": company, "opportunity": opportunity });
    return this._send<CrmSetOpportunityParticipantsResponses[200]>("PATCH", path, body, config);
  }
}
