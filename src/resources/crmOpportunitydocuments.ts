// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmConvertOpportunityQuoteToInvoiceData, CrmConvertOpportunityQuoteToInvoiceResponses, CrmCreateOpportunityQuoteData, CrmCreateOpportunityQuoteResponses, CrmGetOpportunityFinancialSummaryResponses, CrmLinkOpportunityDocumentData, CrmLinkOpportunityDocumentResponses, CrmUnlinkOpportunityDocumentData, CrmUnlinkOpportunityDocumentResponses } from "../generated/types.gen.js";


export class CrmOpportunitydocumentsResource extends BaseResource {
  /** Convert Opportunity Quote To Invoice */
  async crmConvertOpportunityQuoteToInvoice(company: string, opportunity: string, quote: string, body?: CrmConvertOpportunityQuoteToInvoiceData["body"], config?: RequestConfig): Promise<CrmConvertOpportunityQuoteToInvoiceResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/opportunitydocuments/{opportunity}/quotes/{quote}/convert-to-invoice", { "company": company, "opportunity": opportunity, "quote": quote });
    return this._send<CrmConvertOpportunityQuoteToInvoiceResponses[201]>("POST", path, body, config);
  }

  /** Create Opportunity Quote */
  async crmCreateOpportunityQuote(company: string, opportunity: string, body?: CrmCreateOpportunityQuoteData["body"], config?: RequestConfig): Promise<CrmCreateOpportunityQuoteResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/opportunitydocuments/{opportunity}/quotes", { "company": company, "opportunity": opportunity });
    return this._send<CrmCreateOpportunityQuoteResponses[201]>("POST", path, body, config);
  }

  /** Get Opportunity Financial Summary */
  async crmGetOpportunityFinancialSummary(company: string, opportunity: string, config?: RequestConfig): Promise<CrmGetOpportunityFinancialSummaryResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunitydocuments/{opportunity}/financial-summary", { "company": company, "opportunity": opportunity });
    return this._get<CrmGetOpportunityFinancialSummaryResponses[200]>(path, undefined, config);
  }

  /** Link Opportunity Document */
  async crmLinkOpportunityDocument(company: string, opportunity: string, body?: CrmLinkOpportunityDocumentData["body"], config?: RequestConfig): Promise<CrmLinkOpportunityDocumentResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/opportunitydocuments/{opportunity}/documents", { "company": company, "opportunity": opportunity });
    return this._send<CrmLinkOpportunityDocumentResponses[201]>("POST", path, body, config);
  }

  /** List Opportunity Documents */
  async crmListOpportunityDocuments(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/opportunitydocuments/{opportunity}/documents", { "company": company, "opportunity": opportunity });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Search authorized document candidates of an opportunity */
  async crmListOpportunityDocumentCandidates(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/opportunities/{opportunity}/documents/candidates", { "company": company, "opportunity": opportunity });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Unlink Opportunity Document */
  async crmUnlinkOpportunityDocument(company: string, opportunity: string, link: string, body?: CrmUnlinkOpportunityDocumentData["body"], config?: RequestConfig): Promise<CrmUnlinkOpportunityDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunitydocuments/{opportunity}/documents/{link}", { "company": company, "opportunity": opportunity, "link": link });
    return this._send<CrmUnlinkOpportunityDocumentResponses[200]>("DELETE", path, body, config);
  }
}
