// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmAddOpportunityLineData, CrmAddOpportunityLineResponses, CrmGetAddOpportunityLineOriginalResponses, CrmGetOpportunityLineTotalsResponses, CrmGetOpportunityQuotePreviewResponses, CrmGetRemoveOpportunityLineOriginalResponses, CrmGetReplaceOpportunityLinesOriginalResponses, CrmGetUpdateOpportunityLineOriginalResponses, CrmRemoveOpportunityLineData, CrmRemoveOpportunityLineResponses, CrmReplaceOpportunityLinesData, CrmReplaceOpportunityLinesResponses, CrmUpdateOpportunityLineData, CrmUpdateOpportunityLineResponses } from "../generated/types.gen.js";


export class CrmOpportunityLineItemsResource extends BaseResource {
  /** Add Opportunity Line */
  async crmAddOpportunityLine(company: string, opportunity: string, body?: CrmAddOpportunityLineData["body"], config?: RequestConfig): Promise<CrmAddOpportunityLineResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines", { "company": company, "opportunity": opportunity });
    return this._send<CrmAddOpportunityLineResponses[201]>("POST", path, body, config);
  }

  /** Replace Opportunity Lines */
  async crmReplaceOpportunityLines(company: string, opportunity: string, body?: CrmReplaceOpportunityLinesData["body"], config?: RequestConfig): Promise<CrmReplaceOpportunityLinesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines", { "company": company, "opportunity": opportunity });
    return this._send<CrmReplaceOpportunityLinesResponses[200]>("PATCH", path, body, config);
  }

  /** Get Add Opportunity Line Original */
  async crmGetAddOpportunityLineOriginal(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetAddOpportunityLineOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/add/original", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetAddOpportunityLineOriginalResponses[200]>(path, params, config);
  }

  /** Get Replace Opportunity Lines Original */
  async crmGetReplaceOpportunityLinesOriginal(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetReplaceOpportunityLinesOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/replace/original", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetReplaceOpportunityLinesOriginalResponses[200]>(path, params, config);
  }

  /** Get Update Opportunity Line Original */
  async crmGetUpdateOpportunityLineOriginal(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetUpdateOpportunityLineOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/update/original", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetUpdateOpportunityLineOriginalResponses[200]>(path, params, config);
  }

  /** Get Remove Opportunity Line Original */
  async crmGetRemoveOpportunityLineOriginal(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetRemoveOpportunityLineOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/remove/original", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetRemoveOpportunityLineOriginalResponses[200]>(path, params, config);
  }

  /** Get Opportunity Line Totals */
  async crmGetOpportunityLineTotals(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetOpportunityLineTotalsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/totals", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetOpportunityLineTotalsResponses[200]>(path, params, config);
  }

  /** Get Opportunity Quote Preview */
  async crmGetOpportunityQuotePreview(company: string, opportunity: string, config?: RequestConfig): Promise<CrmGetOpportunityQuotePreviewResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/quote-preview", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetOpportunityQuotePreviewResponses[200]>(path, undefined, config);
  }

  /** Remove Opportunity Line */
  async crmRemoveOpportunityLine(company: string, opportunity: string, line: string, body?: CrmRemoveOpportunityLineData["body"], config?: RequestConfig): Promise<CrmRemoveOpportunityLineResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/{line}", { "company": company, "opportunity": opportunity, "line": line });
    return this._send<CrmRemoveOpportunityLineResponses[200]>("DELETE", path, body, config);
  }

  /** Update Opportunity Line */
  async crmUpdateOpportunityLine(company: string, opportunity: string, line: string, body?: CrmUpdateOpportunityLineData["body"], config?: RequestConfig): Promise<CrmUpdateOpportunityLineResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunity/{opportunity}/lines/{line}", { "company": company, "opportunity": opportunity, "line": line });
    return this._send<CrmUpdateOpportunityLineResponses[200]>("PATCH", path, body, config);
  }
}
