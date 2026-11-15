// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CompleteCrmMetaOAuthData, CompleteCrmMetaOAuthResponses, GetCrmMetaMappingResponses, InspectCrmMetaMappingData, InspectCrmMetaMappingResponses, ListCrmMetaConnectionOptionsResponses, PrepareCrmMetaOAuthData, PrepareCrmMetaOAuthResponses, PublishCrmMetaConsentData, PublishCrmMetaConsentResponses, PublishCrmMetaMappingData, PublishCrmMetaMappingResponses } from "../generated/types.gen.js";


export class CrmConnectionsResource extends BaseResource {
  /** Complete human Meta authorization */
  async completeCrmMetaOAuth(company: string, body?: CompleteCrmMetaOAuthData["body"], config?: RequestConfig): Promise<CompleteCrmMetaOAuthResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/connections/meta-lead-ads/oauth/complete", { "company": company });
    return this._send<CompleteCrmMetaOAuthResponses[200]>("POST", path, body, config);
  }

  /** List current Meta connection options */
  async listCrmMetaConnectionOptions(company: string, config?: RequestConfig): Promise<ListCrmMetaConnectionOptionsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/connections/meta-lead-ads/options", { "company": company });
    return this._get<ListCrmMetaConnectionOptionsResponses[200]>(path, undefined, config);
  }

  /** Retrieve the published Meta mapping */
  async getCrmMetaMapping(company: string, connectionUuid: string, formUuid: string, config?: RequestConfig): Promise<GetCrmMetaMappingResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/connections/meta-lead-ads/{connectionUuid}/mappings/{formUuid}", { "company": company, "connectionUuid": connectionUuid, "formUuid": formUuid });
    return this._get<GetCrmMetaMappingResponses[200]>(path, undefined, config);
  }

  /** Publish a reviewed Meta mapping */
  async publishCrmMetaMapping(company: string, connectionUuid: string, formUuid: string, body?: PublishCrmMetaMappingData["body"], config?: RequestConfig): Promise<PublishCrmMetaMappingResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/connections/meta-lead-ads/{connectionUuid}/mappings/{formUuid}", { "company": company, "connectionUuid": connectionUuid, "formUuid": formUuid });
    return this._send<PublishCrmMetaMappingResponses[200]>("PATCH", path, body, config);
  }

  /** Inspect a Meta form mapping */
  async inspectCrmMetaMapping(company: string, connectionUuid: string, formUuid: string, body?: InspectCrmMetaMappingData["body"], config?: RequestConfig): Promise<InspectCrmMetaMappingResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/connections/meta-lead-ads/{connectionUuid}/mappings/{formUuid}/inspect", { "company": company, "connectionUuid": connectionUuid, "formUuid": formUuid });
    return this._send<InspectCrmMetaMappingResponses[200]>("POST", path, body, config);
  }

  /** Prepare human Meta authorization */
  async prepareCrmMetaOAuth(company: string, body?: PrepareCrmMetaOAuthData["body"], config?: RequestConfig): Promise<PrepareCrmMetaOAuthResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/connections/meta-lead-ads/oauth/prepare", { "company": company });
    return this._send<PrepareCrmMetaOAuthResponses[200]>("POST", path, body, config);
  }

  /** Publish human Meta capture consent */
  async publishCrmMetaConsent(company: string, connectionUuid: string, body?: PublishCrmMetaConsentData["body"], config?: RequestConfig): Promise<PublishCrmMetaConsentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/connections/meta-lead-ads/{connectionUuid}/consent", { "company": company, "connectionUuid": connectionUuid });
    return this._send<PublishCrmMetaConsentResponses[200]>("POST", path, body, config);
  }
}
