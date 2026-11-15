// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmContactPeopleArchiveData, CrmContactPeopleArchiveResponses, CrmContactPeopleCreateData, CrmContactPeopleCreateResponses, CrmContactPeopleDuplicatesResponses, CrmContactPeopleIndexResponses, CrmContactPeopleMergeData, CrmContactPeopleMergePreviewData, CrmContactPeopleMergePreviewResponses, CrmContactPeopleMergeResponses, CrmContactPeopleNormalizeData, CrmContactPeopleNormalizeResponses, CrmContactPeopleOptionsResponses, CrmContactPeopleRelationshipsData, CrmContactPeopleRelationshipsResponses, CrmContactPeopleShowResponses, CrmContactPeopleUpdateData, CrmContactPeopleUpdateResponses } from "../generated/types.gen.js";


export class CrmContactPeopleResource extends BaseResource {
  /** Archive a CRM contact person or organization */
  async crmContactPeopleArchive(company: string, person: string, body?: CrmContactPeopleArchiveData["body"], config?: RequestConfig): Promise<CrmContactPeopleArchiveResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/{person}/archive", { "company": company, "person": person });
    return this._send<CrmContactPeopleArchiveResponses[200]>("POST", path, body, config);
  }

  /** Create a CRM contact person or organization */
  async crmContactPeopleCreate(company: string, body?: CrmContactPeopleCreateData["body"], config?: RequestConfig): Promise<CrmContactPeopleCreateResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people", { "company": company });
    return this._send<CrmContactPeopleCreateResponses[200 | 201]>("POST", path, body, config);
  }

  /** List CRM contact people and organizations */
  async crmContactPeopleIndex(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmContactPeopleIndexResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people", { "company": company });
    return this._get<CrmContactPeopleIndexResponses[200]>(path, params, config);
  }

  /** Find visible CRM contact duplicate suggestions */
  async crmContactPeopleDuplicates(company: string, person: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmContactPeopleDuplicatesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/{person}/duplicates", { "company": company, "person": person });
    return this._get<CrmContactPeopleDuplicatesResponses[200]>(path, params, config);
  }

  /** Retrieve a CRM contact person or organization */
  async crmContactPeopleShow(company: string, person: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmContactPeopleShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/{person}", { "company": company, "person": person });
    return this._get<CrmContactPeopleShowResponses[200]>(path, params, config);
  }

  /** Update a CRM contact person or organization */
  async crmContactPeopleUpdate(company: string, person: string, body?: CrmContactPeopleUpdateData["body"], config?: RequestConfig): Promise<CrmContactPeopleUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/{person}", { "company": company, "person": person });
    return this._send<CrmContactPeopleUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** List authorized CRM contact relationship options */
  async crmContactPeopleOptions(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmContactPeopleOptionsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/options", { "company": company });
    return this._get<CrmContactPeopleOptionsResponses[200]>(path, params, config);
  }

  /** Merge CRM contact people or organizations */
  async crmContactPeopleMerge(company: string, body?: CrmContactPeopleMergeData["body"], config?: RequestConfig): Promise<CrmContactPeopleMergeResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/merge", { "company": company });
    return this._send<CrmContactPeopleMergeResponses[200]>("POST", path, body, config);
  }

  /** Preview CRM contact normalization */
  async crmContactPeopleNormalize(company: string, body?: CrmContactPeopleNormalizeData["body"], config?: RequestConfig): Promise<CrmContactPeopleNormalizeResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/normalization-preview", { "company": company });
    return this._send<CrmContactPeopleNormalizeResponses[200]>("POST", path, body, config);
  }

  /** Preview a CRM contact people merge */
  async crmContactPeopleMergePreview(company: string, body?: CrmContactPeopleMergePreviewData["body"], config?: RequestConfig): Promise<CrmContactPeopleMergePreviewResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/merge-preview", { "company": company });
    return this._send<CrmContactPeopleMergePreviewResponses[200]>("POST", path, body, config);
  }

  /** Replace CRM contact relationships */
  async crmContactPeopleRelationships(company: string, person: string, body?: CrmContactPeopleRelationshipsData["body"], config?: RequestConfig): Promise<CrmContactPeopleRelationshipsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/contact-people/{person}/relationships", { "company": company, "person": person });
    return this._send<CrmContactPeopleRelationshipsResponses[200]>("PATCH", path, body, config);
  }
}
