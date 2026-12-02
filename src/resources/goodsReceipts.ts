// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1GoodsReceiptsBulkStatusData, PublicApiV1GoodsReceiptsBulkStatusResponses, PublicApiV1GoodsReceiptsCancelResponses, PublicApiV1GoodsReceiptsCreateData, PublicApiV1GoodsReceiptsCreateResponses, PublicApiV1GoodsReceiptsLinesListResponses, PublicApiV1GoodsReceiptsPostResponses, PublicApiV1GoodsReceiptsShowResponses, PublicApiV1GoodsReceiptsStatsResponses, PublicApiV1GoodsReceiptsStatusesResponses, PublicApiV1GoodsReceiptsUpdateData, PublicApiV1GoodsReceiptsUpdateResponses } from "../generated/types.gen.js";


export class GoodsReceiptsLinesResource extends BaseResource {
  /** List the lines of a goods receipt */
  async list(company: string, goodsReceipt: string, config?: RequestConfig): Promise<PublicApiV1GoodsReceiptsLinesListResponses[200]> {
    const path = this.buildPath("/companies/{company}/goods-receipts/{goods_receipt}/lines", { "company": company, "goods_receipt": goodsReceipt });
    return this._get<PublicApiV1GoodsReceiptsLinesListResponses[200]>(path, undefined, config);
  }
}

export class GoodsReceiptsResource extends BaseResource {
  readonly lines: GoodsReceiptsLinesResource;

  constructor(client: HttpClient) {
    super(client);
    this.lines = new GoodsReceiptsLinesResource(client);
  }

  /** Bulk change goods receipt status */
  async bulkStatus(company: string, body?: PublicApiV1GoodsReceiptsBulkStatusData["body"], config?: RequestConfig): Promise<PublicApiV1GoodsReceiptsBulkStatusResponses[200]> {
    const path = this.buildPath("/companies/{company}/goods-receipts/bulk-status", { "company": company });
    return this._send<PublicApiV1GoodsReceiptsBulkStatusResponses[200]>("POST", path, body, config);
  }

  /** Cancel a goods receipt */
  async cancel(company: string, goodsReceipt: string, config?: RequestConfig): Promise<PublicApiV1GoodsReceiptsCancelResponses[200]> {
    const path = this.buildPath("/companies/{company}/goods-receipts/{goods_receipt}/cancel", { "company": company, "goods_receipt": goodsReceipt });
    return this._send<PublicApiV1GoodsReceiptsCancelResponses[200]>("POST", path, undefined, config);
  }

  /** Download goods receipt sheet */
  async sheet(company: string, goodsReceipt: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/goods-receipts/{goods_receipt}/sheet", { "company": company, "goods_receipt": goodsReceipt });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** Retrieve goods receipt stats */
  async stats(company: string, config?: RequestConfig): Promise<PublicApiV1GoodsReceiptsStatsResponses[200]> {
    const path = this.buildPath("/companies/{company}/goods-receipts/stats", { "company": company });
    return this._get<PublicApiV1GoodsReceiptsStatsResponses[200]>(path, undefined, config);
  }

  /** List goods receipt statuses */
  async statuses(company: string, config?: RequestConfig): Promise<PublicApiV1GoodsReceiptsStatusesResponses[200]> {
    const path = this.buildPath("/companies/{company}/goods-receipts/statuses", { "company": company });
    return this._get<PublicApiV1GoodsReceiptsStatusesResponses[200]>(path, undefined, config);
  }

  /** List all goods receipts */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/goods-receipts", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Register a goods receipt */
  async create(company: string, body?: PublicApiV1GoodsReceiptsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1GoodsReceiptsCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/goods-receipts", { "company": company });
    return this._send<PublicApiV1GoodsReceiptsCreateResponses[201]>("POST", path, body, config);
  }

  /** Post a goods receipt */
  async post(company: string, goodsReceipt: string, config?: RequestConfig): Promise<PublicApiV1GoodsReceiptsPostResponses[200]> {
    const path = this.buildPath("/companies/{company}/goods-receipts/{goods_receipt}/post", { "company": company, "goods_receipt": goodsReceipt });
    return this._send<PublicApiV1GoodsReceiptsPostResponses[200]>("POST", path, undefined, config);
  }

  /** Update a goods receipt */
  async update(company: string, goodsReceipt: string, body?: PublicApiV1GoodsReceiptsUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1GoodsReceiptsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/goods-receipts/{goods_receipt}", { "company": company, "goods_receipt": goodsReceipt });
    return this._send<PublicApiV1GoodsReceiptsUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Retrieve a goods receipt */
  async show(company: string, goodsReceipt: string, config?: RequestConfig): Promise<PublicApiV1GoodsReceiptsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/goods-receipts/{goods_receipt}", { "company": company, "goods_receipt": goodsReceipt });
    return this._get<PublicApiV1GoodsReceiptsShowResponses[200]>(path, undefined, config);
  }
}
