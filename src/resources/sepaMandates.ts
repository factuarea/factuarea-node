// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1SepaMandatesConfirmB2bData, PublicApiV1SepaMandatesConfirmB2bResponses, PublicApiV1SepaMandatesCreateData, PublicApiV1SepaMandatesCreateResponses, PublicApiV1SepaMandatesEvidenceResponses, PublicApiV1SepaMandatesRecordEvidenceData, PublicApiV1SepaMandatesRecordEvidenceResponses, PublicApiV1SepaMandatesRevokeData, PublicApiV1SepaMandatesRevokeResponses, PublicApiV1SepaMandatesShowResponses, PublicApiV1SepaMandatesSignatureLinkGenerateResponses, PublicApiV1SepaMandatesSignatureLinkRegenerateResponses, PublicApiV1SepaMandatesSignatureLinkResponses, PublicApiV1SepaMandatesSignatureLinkRevokeResponses, PublicApiV1SepaMandatesSignatureLinkSendData, PublicApiV1SepaMandatesSignatureLinkSendResponses } from "../generated/types.gen.js";


export class SepaMandatesResource extends BaseResource {
  /** Confirm a B2B SEPA mandate */
  async confirmB2b(company: string, sepaMandate: string, body?: PublicApiV1SepaMandatesConfirmB2bData["body"], config?: RequestConfig): Promise<PublicApiV1SepaMandatesConfirmB2bResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-mandates/{sepa_mandate}/confirm-b2b", { "company": company, "sepa_mandate": sepaMandate });
    return this._send<PublicApiV1SepaMandatesConfirmB2bResponses[200]>("POST", path, body, config);
  }

  /** Create a SEPA mandate */
  async create(company: string, body?: PublicApiV1SepaMandatesCreateData["body"], config?: RequestConfig): Promise<PublicApiV1SepaMandatesCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/sepa-mandates", { "company": company });
    return this._send<PublicApiV1SepaMandatesCreateResponses[201]>("POST", path, body, config);
  }

  /** List SEPA mandates */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/sepa-mandates", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete a SEPA mandate */
  async delete(company: string, sepaMandate: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/sepa-mandates/{sepa_mandate}", { "company": company, "sepa_mandate": sepaMandate });
    return this._send<unknown>("DELETE", path, undefined, config);
  }

  /** Retrieve a SEPA mandate */
  async show(company: string, sepaMandate: string, config?: RequestConfig): Promise<PublicApiV1SepaMandatesShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-mandates/{sepa_mandate}", { "company": company, "sepa_mandate": sepaMandate });
    return this._get<PublicApiV1SepaMandatesShowResponses[200]>(path, undefined, config);
  }

  /** Download the PDF of a SEPA mandate */
  async pdf(company: string, sepaMandate: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/sepa-mandates/{sepa_mandate}/pdf", { "company": company, "sepa_mandate": sepaMandate });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** Generate the signature link of a SEPA mandate */
  async signatureLinkGenerate(company: string, sepaMandate: string, config?: RequestConfig): Promise<PublicApiV1SepaMandatesSignatureLinkGenerateResponses[201]> {
    const path = this.buildPath("/companies/{company}/sepa-mandates/{sepa_mandate}/signature-link", { "company": company, "sepa_mandate": sepaMandate });
    return this._send<PublicApiV1SepaMandatesSignatureLinkGenerateResponses[201]>("POST", path, undefined, config);
  }

  /** Retrieve the signature link status of a SEPA mandate */
  async signatureLink(company: string, sepaMandate: string, config?: RequestConfig): Promise<PublicApiV1SepaMandatesSignatureLinkResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-mandates/{sepa_mandate}/signature-link", { "company": company, "sepa_mandate": sepaMandate });
    return this._get<PublicApiV1SepaMandatesSignatureLinkResponses[200]>(path, undefined, config);
  }

  /** Record the signature of a SEPA mandate */
  async recordEvidence(company: string, sepaMandate: string, body?: PublicApiV1SepaMandatesRecordEvidenceData["body"], config?: RequestConfig): Promise<PublicApiV1SepaMandatesRecordEvidenceResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-mandates/{sepa_mandate}/evidence", { "company": company, "sepa_mandate": sepaMandate });
    return this._send<PublicApiV1SepaMandatesRecordEvidenceResponses[200]>("POST", path, body, config);
  }

  /** Retrieve the evidence of a SEPA mandate */
  async evidence(company: string, sepaMandate: string, config?: RequestConfig): Promise<PublicApiV1SepaMandatesEvidenceResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-mandates/{sepa_mandate}/evidence", { "company": company, "sepa_mandate": sepaMandate });
    return this._get<PublicApiV1SepaMandatesEvidenceResponses[200]>(path, undefined, config);
  }

  /** Regenerate the signature link of a SEPA mandate */
  async signatureLinkRegenerate(company: string, sepaMandate: string, config?: RequestConfig): Promise<PublicApiV1SepaMandatesSignatureLinkRegenerateResponses[201]> {
    const path = this.buildPath("/companies/{company}/sepa-mandates/{sepa_mandate}/signature-link/regenerate", { "company": company, "sepa_mandate": sepaMandate });
    return this._send<PublicApiV1SepaMandatesSignatureLinkRegenerateResponses[201]>("POST", path, undefined, config);
  }

  /** Revoke a SEPA mandate */
  async revoke(company: string, sepaMandate: string, body?: PublicApiV1SepaMandatesRevokeData["body"], config?: RequestConfig): Promise<PublicApiV1SepaMandatesRevokeResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-mandates/{sepa_mandate}/revoke", { "company": company, "sepa_mandate": sepaMandate });
    return this._send<PublicApiV1SepaMandatesRevokeResponses[200]>("POST", path, body, config);
  }

  /** Revoke the signature link of a SEPA mandate */
  async signatureLinkRevoke(company: string, sepaMandate: string, config?: RequestConfig): Promise<PublicApiV1SepaMandatesSignatureLinkRevokeResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-mandates/{sepa_mandate}/signature-link/revoke", { "company": company, "sepa_mandate": sepaMandate });
    return this._send<PublicApiV1SepaMandatesSignatureLinkRevokeResponses[200]>("POST", path, undefined, config);
  }

  /** Email the signature link of a SEPA mandate */
  async signatureLinkSend(company: string, sepaMandate: string, body?: PublicApiV1SepaMandatesSignatureLinkSendData["body"], config?: RequestConfig): Promise<PublicApiV1SepaMandatesSignatureLinkSendResponses[202]> {
    const path = this.buildPath("/companies/{company}/sepa-mandates/{sepa_mandate}/signature-link/send", { "company": company, "sepa_mandate": sepaMandate });
    return this._send<PublicApiV1SepaMandatesSignatureLinkSendResponses[202]>("POST", path, body, config);
  }
}
