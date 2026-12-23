// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1SepaBatchesAddItemsData, PublicApiV1SepaBatchesAddItemsResponses, PublicApiV1SepaBatchesCancelData, PublicApiV1SepaBatchesCancelResponses, PublicApiV1SepaBatchesCloseResponses, PublicApiV1SepaBatchesCreateData, PublicApiV1SepaBatchesCreateResponses, PublicApiV1SepaBatchesIssueResponses, PublicApiV1SepaBatchesMarkSentResponses, PublicApiV1SepaBatchesRemoveItemResponses, PublicApiV1SepaBatchesShowResponses, PublicApiV1SepaBatchesStatusReportResponses, PublicApiV1SepaBatchesUpdateItemData, PublicApiV1SepaBatchesUpdateItemResponses } from "../generated/types.gen.js";


export class SepaBatchesResource extends BaseResource {
  /** Add items to a SEPA batch */
  async addItems(company: string, sepaBatch: string, body?: PublicApiV1SepaBatchesAddItemsData["body"], config?: RequestConfig): Promise<PublicApiV1SepaBatchesAddItemsResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-batches/{sepa_batch}/items", { "company": company, "sepa_batch": sepaBatch });
    return this._send<PublicApiV1SepaBatchesAddItemsResponses[200]>("POST", path, body, config);
  }

  /** Cancel a SEPA batch */
  async cancel(company: string, sepaBatch: string, body?: PublicApiV1SepaBatchesCancelData["body"], config?: RequestConfig): Promise<PublicApiV1SepaBatchesCancelResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-batches/{sepa_batch}/cancel", { "company": company, "sepa_batch": sepaBatch });
    return this._send<PublicApiV1SepaBatchesCancelResponses[200]>("POST", path, body, config);
  }

  /** Close a SEPA batch */
  async close(company: string, sepaBatch: string, config?: RequestConfig): Promise<PublicApiV1SepaBatchesCloseResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-batches/{sepa_batch}/close", { "company": company, "sepa_batch": sepaBatch });
    return this._send<PublicApiV1SepaBatchesCloseResponses[200]>("POST", path, undefined, config);
  }

  /** Create a SEPA batch */
  async create(company: string, body?: PublicApiV1SepaBatchesCreateData["body"], config?: RequestConfig): Promise<PublicApiV1SepaBatchesCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/sepa-batches", { "company": company });
    return this._send<PublicApiV1SepaBatchesCreateResponses[201]>("POST", path, body, config);
  }

  /** List SEPA batches */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/sepa-batches", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete a SEPA batch */
  async delete(company: string, sepaBatch: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/sepa-batches/{sepa_batch}", { "company": company, "sepa_batch": sepaBatch });
    return this._send<unknown>("DELETE", path, undefined, config);
  }

  /** Retrieve a SEPA batch */
  async show(company: string, sepaBatch: string, config?: RequestConfig): Promise<PublicApiV1SepaBatchesShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-batches/{sepa_batch}", { "company": company, "sepa_batch": sepaBatch });
    return this._get<PublicApiV1SepaBatchesShowResponses[200]>(path, undefined, config);
  }

  /** Download the file of a SEPA batch */
  async downloadFile(company: string, sepaBatch: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/sepa-batches/{sepa_batch}/file", { "company": company, "sepa_batch": sepaBatch });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** Issue a SEPA batch */
  async issue(company: string, sepaBatch: string, config?: RequestConfig): Promise<PublicApiV1SepaBatchesIssueResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-batches/{sepa_batch}/issue", { "company": company, "sepa_batch": sepaBatch });
    return this._send<PublicApiV1SepaBatchesIssueResponses[200]>("POST", path, undefined, config);
  }

  /** Mark a SEPA batch as sent */
  async markSent(company: string, sepaBatch: string, config?: RequestConfig): Promise<PublicApiV1SepaBatchesMarkSentResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-batches/{sepa_batch}/send", { "company": company, "sepa_batch": sepaBatch });
    return this._send<PublicApiV1SepaBatchesMarkSentResponses[200]>("POST", path, undefined, config);
  }

  /** Upload the status report of a SEPA batch */
  async statusReport(company: string, sepaBatch: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1SepaBatchesStatusReportResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-batches/{sepa_batch}/status-report", { "company": company, "sepa_batch": sepaBatch });
    return this._sendForm<PublicApiV1SepaBatchesStatusReportResponses[200]>(path, formData, config);
  }

  /** Remove an item from a SEPA batch */
  async removeItem(company: string, sepaBatch: string, sepaBatchItem: string, config?: RequestConfig): Promise<PublicApiV1SepaBatchesRemoveItemResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-batches/{sepa_batch}/items/{sepa_batch_item}", { "company": company, "sepa_batch": sepaBatch, "sepa_batch_item": sepaBatchItem });
    return this._send<PublicApiV1SepaBatchesRemoveItemResponses[200]>("DELETE", path, undefined, config);
  }

  /** Update an item of a SEPA batch */
  async updateItem(company: string, sepaBatch: string, sepaBatchItem: string, body?: PublicApiV1SepaBatchesUpdateItemData["body"], config?: RequestConfig): Promise<PublicApiV1SepaBatchesUpdateItemResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-batches/{sepa_batch}/items/{sepa_batch_item}", { "company": company, "sepa_batch": sepaBatch, "sepa_batch_item": sepaBatchItem });
    return this._send<PublicApiV1SepaBatchesUpdateItemResponses[200]>("PATCH", path, body, config);
  }
}
