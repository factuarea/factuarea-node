// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmSavedViewsDeleteData, CrmSavedViewsDeleteResponses, CrmSavedViewsExportData, CrmSavedViewsExportResponses, CrmSavedViewsGetCreateReceiptResponses, CrmSavedViewsGetDeleteReceiptResponses, CrmSavedViewsGetExportResponses, CrmSavedViewsGetResponses, CrmSavedViewsGetUpdateReceiptResponses, CrmSavedViewsRecoverExportResponses, CrmSavedViewsSaveData, CrmSavedViewsSaveResponses, CrmSavedViewsUpdateData, CrmSavedViewsUpdateResponses } from "../generated/types.gen.js";


export class CrmSavedViewsResource extends BaseResource {
  /** Delete a saved view */
  async crmSavedViewsDelete(company: string, view: string, body?: CrmSavedViewsDeleteData["body"], config?: RequestConfig): Promise<CrmSavedViewsDeleteResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/{view}", { "company": company, "view": view });
    return this._send<CrmSavedViewsDeleteResponses[200]>("DELETE", path, body, config, { idempotent: true });
  }

  /** Retrieve a saved view */
  async crmSavedViewsGet(company: string, view: string, config?: RequestConfig): Promise<CrmSavedViewsGetResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/{view}", { "company": company, "view": view });
    return this._get<CrmSavedViewsGetResponses[200]>(path, undefined, config);
  }

  /** Update a saved view */
  async crmSavedViewsUpdate(company: string, view: string, body?: CrmSavedViewsUpdateData["body"], config?: RequestConfig): Promise<CrmSavedViewsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/{view}", { "company": company, "view": view });
    return this._send<CrmSavedViewsUpdateResponses[200]>("PATCH", path, body, config, { idempotent: true });
  }

  /** List the records of a saved view */
  async crmSavedViewsEvaluate(company: string, view: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/{view}/records", { "company": company, "view": view });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Export the records of a saved view */
  async crmSavedViewsExport(company: string, view: string, body?: CrmSavedViewsExportData["body"], config?: RequestConfig): Promise<CrmSavedViewsExportResponses[200 | 202]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/{view}/exports", { "company": company, "view": view });
    return this._send<CrmSavedViewsExportResponses[200 | 202]>("POST", path, body, config);
  }

  /** Retrieve a saved view export */
  async crmSavedViewsGetExport(company: string, view: string, effect: string, config?: RequestConfig): Promise<CrmSavedViewsGetExportResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/{view}/exports/{effect}", { "company": company, "view": view, "effect": effect });
    return this._get<CrmSavedViewsGetExportResponses[200]>(path, undefined, config);
  }

  /** Retrieve a saved view creation receipt */
  async crmSavedViewsGetCreateReceipt(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmSavedViewsGetCreateReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/receipts/create", { "company": company });
    return this._get<CrmSavedViewsGetCreateReceiptResponses[200]>(path, params, config);
  }

  /** Retrieve a saved view update receipt */
  async crmSavedViewsGetUpdateReceipt(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmSavedViewsGetUpdateReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/receipts/update", { "company": company });
    return this._get<CrmSavedViewsGetUpdateReceiptResponses[200]>(path, params, config);
  }

  /** Retrieve a saved view deletion receipt */
  async crmSavedViewsGetDeleteReceipt(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmSavedViewsGetDeleteReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/receipts/delete", { "company": company });
    return this._get<CrmSavedViewsGetDeleteReceiptResponses[200]>(path, params, config);
  }

  /** List saved views */
  async crmSavedViewsList(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Create a saved view */
  async crmSavedViewsSave(company: string, body?: CrmSavedViewsSaveData["body"], config?: RequestConfig): Promise<CrmSavedViewsSaveResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview", { "company": company });
    return this._send<CrmSavedViewsSaveResponses[200]>("POST", path, body, config);
  }

  /** Recover a saved view export */
  async crmSavedViewsRecoverExport(company: string, view: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmSavedViewsRecoverExportResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsavedview/{view}/exports/receipt", { "company": company, "view": view });
    return this._get<CrmSavedViewsRecoverExportResponses[200]>(path, params, config);
  }
}
