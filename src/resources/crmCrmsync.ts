// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1CrmCrmsyncConflictsResolveData, PublicApiV1CrmCrmsyncConflictsResolveResponses, PublicApiV1CrmCrmsyncDisconnectData, PublicApiV1CrmCrmsyncDisconnectResponses, PublicApiV1CrmCrmsyncIssuesExportData, PublicApiV1CrmCrmsyncIssuesExportDownloadResponses, PublicApiV1CrmCrmsyncIssuesExportResponses, PublicApiV1CrmCrmsyncListResponses, PublicApiV1CrmCrmsyncPreviewData, PublicApiV1CrmCrmsyncPreviewResponses, PublicApiV1CrmCrmsyncProfilesResponses, PublicApiV1CrmCrmsyncRunControlPauseData, PublicApiV1CrmCrmsyncRunControlPauseResponses, PublicApiV1CrmCrmsyncRunControlResumeData, PublicApiV1CrmCrmsyncRunControlResumeResponses, PublicApiV1CrmCrmsyncRunResponses, PublicApiV1CrmCrmsyncRunsStartData, PublicApiV1CrmCrmsyncRunsStartResponses } from "../generated/types.gen.js";


export class CrmCrmsyncIssuesExportResource extends BaseResource {
  /** Download a CRM sync issues export */
  async download(company: string, run: string, exportId: string, config?: RequestConfig): Promise<PublicApiV1CrmCrmsyncIssuesExportDownloadResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsync/runs/{run}/exports/{export}/download", { "company": company, "run": run, "export": exportId });
    return this._get<PublicApiV1CrmCrmsyncIssuesExportDownloadResponses[200]>(path, undefined, config);
  }
}

export class CrmCrmsyncIssuesResource extends BaseResource {
  readonly exportGroup: CrmCrmsyncIssuesExportResource;

  constructor(client: HttpClient) {
    super(client);
    this.exportGroup = new CrmCrmsyncIssuesExportResource(client);
  }

  /** Export the issues of a CRM sync run */
  async export(company: string, run: string, body?: PublicApiV1CrmCrmsyncIssuesExportData["body"], config?: RequestConfig): Promise<PublicApiV1CrmCrmsyncIssuesExportResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsync/runs/{run}/exports", { "company": company, "run": run });
    return this._send<PublicApiV1CrmCrmsyncIssuesExportResponses[200]>("POST", path, body, config);
  }
}

export class CrmCrmsyncRunControlResource extends BaseResource {
  /** Pause a CRM sync run */
  async pause(company: string, run: string, body?: PublicApiV1CrmCrmsyncRunControlPauseData["body"], config?: RequestConfig): Promise<PublicApiV1CrmCrmsyncRunControlPauseResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsync/runs/{run}/pause", { "company": company, "run": run });
    return this._send<PublicApiV1CrmCrmsyncRunControlPauseResponses[200]>("POST", path, body, config);
  }

  /** Resume a CRM sync run */
  async resume(company: string, run: string, body?: PublicApiV1CrmCrmsyncRunControlResumeData["body"], config?: RequestConfig): Promise<PublicApiV1CrmCrmsyncRunControlResumeResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsync/runs/{run}/resume", { "company": company, "run": run });
    return this._send<PublicApiV1CrmCrmsyncRunControlResumeResponses[200]>("POST", path, body, config);
  }
}

export class CrmCrmsyncConflictsResource extends BaseResource {
  /** Resolve a CRM sync conflict */
  async resolve(company: string, conflict: string, body?: PublicApiV1CrmCrmsyncConflictsResolveData["body"], config?: RequestConfig): Promise<PublicApiV1CrmCrmsyncConflictsResolveResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsync/conflicts/{conflict}", { "company": company, "conflict": conflict });
    return this._send<PublicApiV1CrmCrmsyncConflictsResolveResponses[200]>("POST", path, body, config);
  }
}

export class CrmCrmsyncRunsResource extends BaseResource {
  /** Start a CRM sync run */
  async start(company: string, connection: string, body?: PublicApiV1CrmCrmsyncRunsStartData["body"], config?: RequestConfig): Promise<PublicApiV1CrmCrmsyncRunsStartResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsync/{connection}/runs", { "company": company, "connection": connection });
    return this._send<PublicApiV1CrmCrmsyncRunsStartResponses[200]>("POST", path, body, config);
  }
}

export class CrmCrmsyncResource extends BaseResource {
  readonly issues: CrmCrmsyncIssuesResource;
  readonly runControl: CrmCrmsyncRunControlResource;
  readonly conflicts: CrmCrmsyncConflictsResource;
  readonly runs: CrmCrmsyncRunsResource;

  constructor(client: HttpClient) {
    super(client);
    this.issues = new CrmCrmsyncIssuesResource(client);
    this.runControl = new CrmCrmsyncRunControlResource(client);
    this.conflicts = new CrmCrmsyncConflictsResource(client);
    this.runs = new CrmCrmsyncRunsResource(client);
  }

  /** Disconnect a CRM connection */
  async disconnect(company: string, connection: string, body?: PublicApiV1CrmCrmsyncDisconnectData["body"], config?: RequestConfig): Promise<PublicApiV1CrmCrmsyncDisconnectResponses[200 | 202]> {
    const path = this.buildPath("/companies/{company}/crm/crmsync/{connection}/disconnect", { "company": company, "connection": connection });
    return this._send<PublicApiV1CrmCrmsyncDisconnectResponses[200 | 202]>("POST", path, body, config);
  }

  /** Retrieve a CRM sync run */
  async run(company: string, connection: string, run: string, config?: RequestConfig): Promise<PublicApiV1CrmCrmsyncRunResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsync/{connection}/runs/{run}", { "company": company, "connection": connection, "run": run });
    return this._get<PublicApiV1CrmCrmsyncRunResponses[200]>(path, undefined, config);
  }

  /** List CRM sync connections */
  async list(company: string, config?: RequestConfig): Promise<PublicApiV1CrmCrmsyncListResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsync", { "company": company });
    return this._get<PublicApiV1CrmCrmsyncListResponses[200]>(path, undefined, config);
  }

  /** List published CRM sync profiles */
  async profiles(company: string, connection: string, config?: RequestConfig): Promise<PublicApiV1CrmCrmsyncProfilesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsync/{connection}/profiles", { "company": company, "connection": connection });
    return this._get<PublicApiV1CrmCrmsyncProfilesResponses[200]>(path, undefined, config);
  }

  /** Preview a CRM import */
  async preview(company: string, connection: string, body?: PublicApiV1CrmCrmsyncPreviewData["body"], config?: RequestConfig): Promise<PublicApiV1CrmCrmsyncPreviewResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsync/{connection}/preview", { "company": company, "connection": connection });
    return this._send<PublicApiV1CrmCrmsyncPreviewResponses[200]>("POST", path, body, config);
  }
}
