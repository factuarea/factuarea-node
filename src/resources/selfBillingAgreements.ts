// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1SelfBillingAgreementsCreateData, PublicApiV1SelfBillingAgreementsCreateResponses, PublicApiV1SelfBillingAgreementsDocumentUploadResponses, PublicApiV1SelfBillingAgreementsRevokeData, PublicApiV1SelfBillingAgreementsRevokeResponses, PublicApiV1SelfBillingAgreementsShowResponses, PublicApiV1SelfBillingAgreementsUpdateData, PublicApiV1SelfBillingAgreementsUpdateResponses } from "../generated/types.gen.js";


export class SelfBillingAgreementsDocumentResource extends BaseResource {
  /**
   * Download the signed copy of a self-billing agreement
   * Answers with JSON metadata by default; send `config.headers: { Accept: "image/png" }` (or another image type) to get the stored bytes.
   */
  async download(company: string, selfBillingAgreement: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/self-billing-agreements/{self_billing_agreement}/document", { "company": company, "self_billing_agreement": selfBillingAgreement });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** Upload the signed copy of a self-billing agreement */
  async upload(company: string, selfBillingAgreement: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1SelfBillingAgreementsDocumentUploadResponses[200]> {
    const path = this.buildPath("/companies/{company}/self-billing-agreements/{self_billing_agreement}/document", { "company": company, "self_billing_agreement": selfBillingAgreement });
    return this._sendForm<PublicApiV1SelfBillingAgreementsDocumentUploadResponses[200]>(path, formData, config);
  }
}

export class SelfBillingAgreementsResource extends BaseResource {
  readonly document: SelfBillingAgreementsDocumentResource;

  constructor(client: HttpClient) {
    super(client);
    this.document = new SelfBillingAgreementsDocumentResource(client);
  }

  /** Create a self-billing agreement */
  async create(company: string, body?: PublicApiV1SelfBillingAgreementsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1SelfBillingAgreementsCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/self-billing-agreements", { "company": company });
    return this._send<PublicApiV1SelfBillingAgreementsCreateResponses[201]>("POST", path, body, config);
  }

  /** List self-billing agreements */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/self-billing-agreements", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Download self-billing agreement PDF */
  async pdf(company: string, selfBillingAgreement: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/self-billing-agreements/{self_billing_agreement}/pdf", { "company": company, "self_billing_agreement": selfBillingAgreement });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** Revoke a self-billing agreement */
  async revoke(company: string, selfBillingAgreement: string, body?: PublicApiV1SelfBillingAgreementsRevokeData["body"], config?: RequestConfig): Promise<PublicApiV1SelfBillingAgreementsRevokeResponses[200]> {
    const path = this.buildPath("/companies/{company}/self-billing-agreements/{self_billing_agreement}/revoke", { "company": company, "self_billing_agreement": selfBillingAgreement });
    return this._send<PublicApiV1SelfBillingAgreementsRevokeResponses[200]>("POST", path, body, config);
  }

  /** Retrieve a self-billing agreement */
  async show(company: string, selfBillingAgreement: string, config?: RequestConfig): Promise<PublicApiV1SelfBillingAgreementsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/self-billing-agreements/{self_billing_agreement}", { "company": company, "self_billing_agreement": selfBillingAgreement });
    return this._get<PublicApiV1SelfBillingAgreementsShowResponses[200]>(path, undefined, config);
  }

  /** Update a self-billing agreement */
  async update(company: string, selfBillingAgreement: string, body?: PublicApiV1SelfBillingAgreementsUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1SelfBillingAgreementsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/self-billing-agreements/{self_billing_agreement}", { "company": company, "self_billing_agreement": selfBillingAgreement });
    return this._send<PublicApiV1SelfBillingAgreementsUpdateResponses[200]>("PATCH", path, body, config);
  }
}
