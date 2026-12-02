// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1ReturnsApproveData, PublicApiV1ReturnsApproveResponses, PublicApiV1ReturnsCorrectiveCandidatesListResponses, PublicApiV1ReturnsCreateData, PublicApiV1ReturnsCreateResponses, PublicApiV1ReturnsReceiveData, PublicApiV1ReturnsReceiveResponses, PublicApiV1ReturnsRefundData, PublicApiV1ReturnsRefundPreviewResponses, PublicApiV1ReturnsRefundResponses, PublicApiV1ReturnsRejectData, PublicApiV1ReturnsRejectResponses, PublicApiV1ReturnsReturnableLinesResponses, PublicApiV1ReturnsSendData, PublicApiV1ReturnsSendResponses, PublicApiV1ReturnsShowResponses, PublicApiV1ReturnsStatusesResponses, PublicApiV1ReturnsUpdateData, PublicApiV1ReturnsUpdateResponses } from "../generated/types.gen.js";


export class ReturnsCorrectiveCandidatesResource extends BaseResource {
  /** List the corrective invoice candidates of a return */
  async list(company: string, returnParam: string, config?: RequestConfig): Promise<PublicApiV1ReturnsCorrectiveCandidatesListResponses[200]> {
    const path = this.buildPath("/companies/{company}/returns/{return}/corrective-candidates", { "company": company, "return": returnParam });
    return this._get<PublicApiV1ReturnsCorrectiveCandidatesListResponses[200]>(path, undefined, config);
  }
}

export class ReturnsResource extends BaseResource {
  readonly correctiveCandidates: ReturnsCorrectiveCandidatesResource;

  constructor(client: HttpClient) {
    super(client);
    this.correctiveCandidates = new ReturnsCorrectiveCandidatesResource(client);
  }

  /** Approve a return */
  async approve(company: string, returnParam: string, body?: PublicApiV1ReturnsApproveData["body"], config?: RequestConfig): Promise<PublicApiV1ReturnsApproveResponses[200]> {
    const path = this.buildPath("/companies/{company}/returns/{return}/approve", { "company": company, "return": returnParam });
    return this._send<PublicApiV1ReturnsApproveResponses[200]>("POST", path, body, config);
  }

  /** Request a return */
  async create(company: string, body?: PublicApiV1ReturnsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1ReturnsCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/returns", { "company": company });
    return this._send<PublicApiV1ReturnsCreateResponses[201]>("POST", path, body, config);
  }

  /** List all returns */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/returns", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete a return */
  async delete(company: string, returnParam: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/returns/{return}", { "company": company, "return": returnParam });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve a return */
  async show(company: string, returnParam: string, config?: RequestConfig): Promise<PublicApiV1ReturnsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/returns/{return}", { "company": company, "return": returnParam });
    return this._get<PublicApiV1ReturnsShowResponses[200]>(path, undefined, config);
  }

  /** Update a return */
  async update(company: string, returnParam: string, body?: PublicApiV1ReturnsUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1ReturnsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/returns/{return}", { "company": company, "return": returnParam });
    return this._send<PublicApiV1ReturnsUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Download return sheet PDF */
  async pdf(company: string, returnParam: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/returns/{return}/pdf", { "company": company, "return": returnParam });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** List return statuses */
  async statuses(company: string, config?: RequestConfig): Promise<PublicApiV1ReturnsStatusesResponses[200]> {
    const path = this.buildPath("/companies/{company}/returns/statuses", { "company": company });
    return this._get<PublicApiV1ReturnsStatusesResponses[200]>(path, undefined, config);
  }

  /** List the returnable lines of a document */
  async returnableLines(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1ReturnsReturnableLinesResponses[200]> {
    const path = this.buildPath("/companies/{company}/returns/returnable-lines", { "company": company });
    return this._get<PublicApiV1ReturnsReturnableLinesResponses[200]>(path, params, config);
  }

  /** List the returnable origins */
  async origins(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/returns/origins", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Preview the refund of a return */
  async refundPreview(company: string, returnParam: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1ReturnsRefundPreviewResponses[200]> {
    const path = this.buildPath("/companies/{company}/returns/{return}/refund-preview", { "company": company, "return": returnParam });
    return this._get<PublicApiV1ReturnsRefundPreviewResponses[200]>(path, params, config);
  }

  /** Receive a return */
  async receive(company: string, returnParam: string, body?: PublicApiV1ReturnsReceiveData["body"], config?: RequestConfig): Promise<PublicApiV1ReturnsReceiveResponses[200]> {
    const path = this.buildPath("/companies/{company}/returns/{return}/receive", { "company": company, "return": returnParam });
    return this._send<PublicApiV1ReturnsReceiveResponses[200]>("POST", path, body, config);
  }

  /** Refund a return */
  async refund(company: string, returnParam: string, body?: PublicApiV1ReturnsRefundData["body"], config?: RequestConfig): Promise<PublicApiV1ReturnsRefundResponses[200]> {
    const path = this.buildPath("/companies/{company}/returns/{return}/refund", { "company": company, "return": returnParam });
    return this._send<PublicApiV1ReturnsRefundResponses[200]>("POST", path, body, config);
  }

  /** Reject a return */
  async reject(company: string, returnParam: string, body?: PublicApiV1ReturnsRejectData["body"], config?: RequestConfig): Promise<PublicApiV1ReturnsRejectResponses[200]> {
    const path = this.buildPath("/companies/{company}/returns/{return}/reject", { "company": company, "return": returnParam });
    return this._send<PublicApiV1ReturnsRejectResponses[200]>("POST", path, body, config);
  }

  /** Send a return sheet */
  async send(company: string, returnParam: string, body?: PublicApiV1ReturnsSendData["body"], config?: RequestConfig): Promise<PublicApiV1ReturnsSendResponses[202]> {
    const path = this.buildPath("/companies/{company}/returns/{return}/send", { "company": company, "return": returnParam });
    return this._send<PublicApiV1ReturnsSendResponses[202]>("POST", path, body, config);
  }
}
