// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmArchiveSalesTeamData, CrmArchiveSalesTeamResponses, CrmCreateSalesTeamData, CrmCreateSalesTeamResponses, CrmGetSalesTeamResponses, CrmSetSalesTeamMemberData, CrmSetSalesTeamMemberResponses, CrmUpdateSalesTeamData, CrmUpdateSalesTeamResponses } from "../generated/types.gen.js";


export class CrmSalesTeamsResource extends BaseResource {
  /** Archive a sales team */
  async crmArchiveSalesTeam(company: string, team: string, body?: CrmArchiveSalesTeamData["body"], config?: RequestConfig): Promise<CrmArchiveSalesTeamResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-teams/{team}/archive", { "company": company, "team": team });
    return this._send<CrmArchiveSalesTeamResponses[200]>("POST", path, body, config);
  }

  /** Create a sales team */
  async crmCreateSalesTeam(company: string, body?: CrmCreateSalesTeamData["body"], config?: RequestConfig): Promise<CrmCreateSalesTeamResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/sales-teams", { "company": company });
    return this._send<CrmCreateSalesTeamResponses[201]>("POST", path, body, config);
  }

  /** List sales teams */
  async crmListSalesTeams(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/sales-teams", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Retrieve a sales team */
  async crmGetSalesTeam(company: string, team: string, config?: RequestConfig): Promise<CrmGetSalesTeamResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-teams/{team}", { "company": company, "team": team });
    return this._get<CrmGetSalesTeamResponses[200]>(path, undefined, config);
  }

  /** Update a sales team */
  async crmUpdateSalesTeam(company: string, team: string, body?: CrmUpdateSalesTeamData["body"], config?: RequestConfig): Promise<CrmUpdateSalesTeamResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-teams/{team}", { "company": company, "team": team });
    return this._send<CrmUpdateSalesTeamResponses[200]>("PATCH", path, body, config);
  }

  /** Set a sales team member */
  async crmSetSalesTeamMember(company: string, team: string, user: string, body?: CrmSetSalesTeamMemberData["body"], config?: RequestConfig): Promise<CrmSetSalesTeamMemberResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/sales-teams/{team}/members/{user}", { "company": company, "team": team, "user": user });
    return this._send<CrmSetSalesTeamMemberResponses[200]>("PATCH", path, body, config);
  }
}
