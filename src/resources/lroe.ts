// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1LroeCashReceiptsProposalsAcceptData, PublicApiV1LroeCashReceiptsProposalsAcceptResponses, PublicApiV1LroeCashReceiptsProposalsPreviewResponses, PublicApiV1LroeChaptersListResponses, PublicApiV1LroeEntriesAnnulResponses, PublicApiV1LroeEntriesCreateData, PublicApiV1LroeEntriesCreateResponses, PublicApiV1LroeEntriesExcludeData, PublicApiV1LroeEntriesExcludeResponses, PublicApiV1LroeEntriesFindBySourceData, PublicApiV1LroeEntriesFindBySourceResponses, PublicApiV1LroeEntriesIncludeResponses, PublicApiV1LroeEntriesShowResponses, PublicApiV1LroeEntriesUpdateData, PublicApiV1LroeEntriesUpdateResponses, PublicApiV1LroeEpigraphsListResponses, PublicApiV1LroeProfileShowResponses, PublicApiV1LroeProfileUpdateData, PublicApiV1LroeProfileUpdateResponses, PublicApiV1LroeReconciliationsCreateData, PublicApiV1LroeReconciliationsCreateResponses, PublicApiV1LroeSubmissionsRetryResponses, PublicApiV1LroeSubmissionsSendData, PublicApiV1LroeSubmissionsSendResponses, PublicApiV1LroeSubmissionsShowResponses, PublicApiV1LroeSummaryResponses } from "../generated/types.gen.js";


export class LroeCashReceiptsProposalsResource extends BaseResource {
  /** Accept the cash receipts proposal */
  async accept(company: string, body?: PublicApiV1LroeCashReceiptsProposalsAcceptData["body"], config?: RequestConfig): Promise<PublicApiV1LroeCashReceiptsProposalsAcceptResponses[200]> {
    const path = this.buildPath("/companies/{company}/lroe/cash-receipts-proposals", { "company": company });
    return this._send<PublicApiV1LroeCashReceiptsProposalsAcceptResponses[200]>("POST", path, body, config);
  }

  /** Preview the cash receipts proposal */
  async preview(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1LroeCashReceiptsProposalsPreviewResponses[200]> {
    const path = this.buildPath("/companies/{company}/lroe/cash-receipts-proposals", { "company": company });
    return this._get<PublicApiV1LroeCashReceiptsProposalsPreviewResponses[200]>(path, params, config);
  }
}

export class LroeEntriesResource extends BaseResource {
  /** Annul an LROE entry */
  async annul(company: string, entry: string, config?: RequestConfig): Promise<PublicApiV1LroeEntriesAnnulResponses[200]> {
    const path = this.buildPath("/companies/{company}/lroe/entries/{entry}/annul", { "company": company, "entry": entry });
    return this._send<PublicApiV1LroeEntriesAnnulResponses[200]>("POST", path, undefined, config);
  }

  /** Create a manual LROE entry */
  async create(company: string, body?: PublicApiV1LroeEntriesCreateData["body"], config?: RequestConfig): Promise<PublicApiV1LroeEntriesCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/lroe/entries", { "company": company });
    return this._send<PublicApiV1LroeEntriesCreateResponses[201]>("POST", path, body, config);
  }

  /** List LROE entries */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/lroe/entries", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete a draft LROE entry */
  async delete(company: string, entry: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/lroe/entries/{entry}", { "company": company, "entry": entry });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve an LROE entry */
  async show(company: string, entry: string, config?: RequestConfig): Promise<PublicApiV1LroeEntriesShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/lroe/entries/{entry}", { "company": company, "entry": entry });
    return this._get<PublicApiV1LroeEntriesShowResponses[200]>(path, undefined, config);
  }

  /** Update an LROE entry */
  async update(company: string, entry: string, body?: PublicApiV1LroeEntriesUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1LroeEntriesUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/lroe/entries/{entry}", { "company": company, "entry": entry });
    return this._send<PublicApiV1LroeEntriesUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Exclude an LROE entry */
  async exclude(company: string, entry: string, body?: PublicApiV1LroeEntriesExcludeData["body"], config?: RequestConfig): Promise<PublicApiV1LroeEntriesExcludeResponses[200]> {
    const path = this.buildPath("/companies/{company}/lroe/entries/{entry}/exclude", { "company": company, "entry": entry });
    return this._send<PublicApiV1LroeEntriesExcludeResponses[200]>("POST", path, body, config);
  }

  /** Find the LROE entries of a source */
  async findBySource(company: string, body?: PublicApiV1LroeEntriesFindBySourceData["body"], config?: RequestConfig): Promise<PublicApiV1LroeEntriesFindBySourceResponses[200]> {
    const path = this.buildPath("/companies/{company}/lroe/entries/find-by-source", { "company": company });
    return this._send<PublicApiV1LroeEntriesFindBySourceResponses[200]>("POST", path, body, config);
  }

  /** Include an LROE entry again */
  async include(company: string, entry: string, config?: RequestConfig): Promise<PublicApiV1LroeEntriesIncludeResponses[200]> {
    const path = this.buildPath("/companies/{company}/lroe/entries/{entry}/include", { "company": company, "entry": entry });
    return this._send<PublicApiV1LroeEntriesIncludeResponses[200]>("POST", path, undefined, config);
  }
}

export class LroeSubmissionsResource extends BaseResource {
  /** Download an LROE submission file */
  async file(company: string, submission: string, kind: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/lroe/submissions/{submission}/files/{kind}", { "company": company, "submission": submission, "kind": kind });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** Retrieve an LROE submission */
  async show(company: string, submission: string, config?: RequestConfig): Promise<PublicApiV1LroeSubmissionsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/lroe/submissions/{submission}", { "company": company, "submission": submission });
    return this._get<PublicApiV1LroeSubmissionsShowResponses[200]>(path, undefined, config);
  }

  /** List LROE submissions */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/lroe/submissions", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Retry an LROE submission */
  async retry(company: string, submission: string, config?: RequestConfig): Promise<PublicApiV1LroeSubmissionsRetryResponses[202]> {
    const path = this.buildPath("/companies/{company}/lroe/submissions/{submission}/retry", { "company": company, "submission": submission });
    return this._send<PublicApiV1LroeSubmissionsRetryResponses[202]>("POST", path, undefined, config);
  }

  /** Send the pending LROE entries */
  async send(company: string, body?: PublicApiV1LroeSubmissionsSendData["body"], config?: RequestConfig): Promise<PublicApiV1LroeSubmissionsSendResponses[202]> {
    const path = this.buildPath("/companies/{company}/lroe/submissions/send", { "company": company });
    return this._send<PublicApiV1LroeSubmissionsSendResponses[202]>("POST", path, body, config);
  }
}

export class LroeProfileResource extends BaseResource {
  /** Retrieve the LROE profile */
  async show(company: string, config?: RequestConfig): Promise<PublicApiV1LroeProfileShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/lroe/profile", { "company": company });
    return this._get<PublicApiV1LroeProfileShowResponses[200]>(path, undefined, config);
  }

  /** Update the LROE profile */
  async update(company: string, body?: PublicApiV1LroeProfileUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1LroeProfileUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/lroe/profile", { "company": company });
    return this._send<PublicApiV1LroeProfileUpdateResponses[200]>("PATCH", path, body, config);
  }
}

export class LroeChaptersResource extends BaseResource {
  /** List the LROE chapters */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1LroeChaptersListResponses[200]> {
    const path = this.buildPath("/companies/{company}/lroe/chapters", { "company": company });
    return this._get<PublicApiV1LroeChaptersListResponses[200]>(path, params, config);
  }
}

export class LroeReconciliationsResource extends BaseResource {
  /** Reconcile an LROE chapter */
  async create(company: string, body?: PublicApiV1LroeReconciliationsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1LroeReconciliationsCreateResponses[202]> {
    const path = this.buildPath("/companies/{company}/lroe/reconciliations", { "company": company });
    return this._send<PublicApiV1LroeReconciliationsCreateResponses[202]>("POST", path, body, config);
  }
}

export class LroeEpigraphsResource extends BaseResource {
  /** Search the IAE epigraphs */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1LroeEpigraphsListResponses[200]> {
    const path = this.buildPath("/companies/{company}/lroe/epigraphs", { "company": company });
    return this._get<PublicApiV1LroeEpigraphsListResponses[200]>(path, params, config);
  }
}

export class LroeResource extends BaseResource {
  readonly cashReceiptsProposals: LroeCashReceiptsProposalsResource;
  readonly entries: LroeEntriesResource;
  readonly submissions: LroeSubmissionsResource;
  readonly profile: LroeProfileResource;
  readonly chapters: LroeChaptersResource;
  readonly reconciliations: LroeReconciliationsResource;
  readonly epigraphs: LroeEpigraphsResource;

  constructor(client: HttpClient) {
    super(client);
    this.cashReceiptsProposals = new LroeCashReceiptsProposalsResource(client);
    this.entries = new LroeEntriesResource(client);
    this.submissions = new LroeSubmissionsResource(client);
    this.profile = new LroeProfileResource(client);
    this.chapters = new LroeChaptersResource(client);
    this.reconciliations = new LroeReconciliationsResource(client);
    this.epigraphs = new LroeEpigraphsResource(client);
  }

  /** Retrieve the LROE summary */
  async summary(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1LroeSummaryResponses[200]> {
    const path = this.buildPath("/companies/{company}/lroe/summary", { "company": company });
    return this._get<PublicApiV1LroeSummaryResponses[200]>(path, params, config);
  }
}
