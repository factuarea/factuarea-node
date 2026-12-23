// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1CollectionAccountAssignmentsInvoiceAssignData, PublicApiV1CollectionAccountAssignmentsInvoiceAssignResponses, PublicApiV1CollectionAccountAssignmentsSeriesAssignData, PublicApiV1CollectionAccountAssignmentsSeriesAssignResponses } from "../generated/types.gen.js";


export class CollectionAccountAssignmentsResource extends BaseResource {
  /** Assign a collection account to an invoice */
  async invoiceAssign(company: string, invoice: string, body?: PublicApiV1CollectionAccountAssignmentsInvoiceAssignData["body"], config?: RequestConfig): Promise<PublicApiV1CollectionAccountAssignmentsInvoiceAssignResponses[200]> {
    const path = this.buildPath("/companies/{company}/invoices/{invoice}/collection-account", { "company": company, "invoice": invoice });
    return this._send<PublicApiV1CollectionAccountAssignmentsInvoiceAssignResponses[200]>("PATCH", path, body, config);
  }

  /** Remove the collection account of an invoice */
  async invoiceRemove(company: string, invoice: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/invoices/{invoice}/collection-account", { "company": company, "invoice": invoice });
    return this._send<unknown>("DELETE", path, undefined, config);
  }

  /** Assign a collection account to a series */
  async seriesAssign(company: string, series: string, body?: PublicApiV1CollectionAccountAssignmentsSeriesAssignData["body"], config?: RequestConfig): Promise<PublicApiV1CollectionAccountAssignmentsSeriesAssignResponses[200]> {
    const path = this.buildPath("/companies/{company}/series/{series}/collection-account", { "company": company, "series": series });
    return this._send<PublicApiV1CollectionAccountAssignmentsSeriesAssignResponses[200]>("PATCH", path, body, config);
  }

  /** Remove the collection account of a series */
  async seriesRemove(company: string, series: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/series/{series}/collection-account", { "company": company, "series": series });
    return this._send<unknown>("DELETE", path, undefined, config);
  }

  /** List collection account assignments */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/collection-account-assignments", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }
}
