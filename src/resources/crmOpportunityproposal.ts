// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmLinkOpportunityProposalData, CrmLinkOpportunityProposalResponses, CrmUnlinkOpportunityProposalData, CrmUnlinkOpportunityProposalResponses } from "../generated/types.gen.js";


export class CrmOpportunityproposalResource extends BaseResource {
  /** Link Opportunity Proposal */
  async crmLinkOpportunityProposal(company: string, opportunity: string, body?: CrmLinkOpportunityProposalData["body"], config?: RequestConfig): Promise<CrmLinkOpportunityProposalResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/opportunityproposal/{opportunity}/proposals", { "company": company, "opportunity": opportunity });
    return this._send<CrmLinkOpportunityProposalResponses[201]>("POST", path, body, config);
  }

  /** List Opportunity Proposals */
  async crmListOpportunityProposals(company: string, opportunity: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/opportunityproposal/{opportunity}/proposals", { "company": company, "opportunity": opportunity });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Unlink Opportunity Proposal */
  async crmUnlinkOpportunityProposal(company: string, opportunity: string, proposal: string, body?: CrmUnlinkOpportunityProposalData["body"], config?: RequestConfig): Promise<CrmUnlinkOpportunityProposalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/opportunityproposal/{opportunity}/proposals/{proposal}", { "company": company, "opportunity": opportunity, "proposal": proposal });
    return this._send<CrmUnlinkOpportunityProposalResponses[200]>("DELETE", path, body, config);
  }
}
