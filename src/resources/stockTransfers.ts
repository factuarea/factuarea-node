// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1StockTransfersCancelData, PublicApiV1StockTransfersCancelResponses, PublicApiV1StockTransfersCreateData, PublicApiV1StockTransfersCreateResponses, PublicApiV1StockTransfersDispatchResponses, PublicApiV1StockTransfersLinesCreateData, PublicApiV1StockTransfersLinesCreateResponses, PublicApiV1StockTransfersLinesListResponses, PublicApiV1StockTransfersLinesUpdateData, PublicApiV1StockTransfersLinesUpdateResponses, PublicApiV1StockTransfersPreparationUpdateData, PublicApiV1StockTransfersPreparationUpdateResponses, PublicApiV1StockTransfersReceiveData, PublicApiV1StockTransfersReceiveResponses, PublicApiV1StockTransfersSendData, PublicApiV1StockTransfersSendResponses, PublicApiV1StockTransfersShowResponses, PublicApiV1StockTransfersStatusesResponses, PublicApiV1StockTransfersUpdateData, PublicApiV1StockTransfersUpdateResponses } from "../generated/types.gen.js";


export class StockTransfersLinesResource extends BaseResource {
  /** Add a line to a stock transfer */
  async create(company: string, stockTransfer: string, body?: PublicApiV1StockTransfersLinesCreateData["body"], config?: RequestConfig): Promise<PublicApiV1StockTransfersLinesCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/stock-transfers/{stock_transfer}/lines", { "company": company, "stock_transfer": stockTransfer });
    return this._send<PublicApiV1StockTransfersLinesCreateResponses[201]>("POST", path, body, config);
  }

  /** List the lines of a stock transfer */
  async list(company: string, stockTransfer: string, config?: RequestConfig): Promise<PublicApiV1StockTransfersLinesListResponses[200]> {
    const path = this.buildPath("/companies/{company}/stock-transfers/{stock_transfer}/lines", { "company": company, "stock_transfer": stockTransfer });
    return this._get<PublicApiV1StockTransfersLinesListResponses[200]>(path, undefined, config);
  }

  /** Remove a line from a stock transfer */
  async delete(company: string, stockTransfer: string, line: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/stock-transfers/{stock_transfer}/lines/{line}", { "company": company, "stock_transfer": stockTransfer, "line": line });
    return this._send<unknown>("DELETE", path, undefined, config);
  }

  /** Update a line of a stock transfer */
  async update(company: string, stockTransfer: string, line: string, body?: PublicApiV1StockTransfersLinesUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1StockTransfersLinesUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/stock-transfers/{stock_transfer}/lines/{line}", { "company": company, "stock_transfer": stockTransfer, "line": line });
    return this._send<PublicApiV1StockTransfersLinesUpdateResponses[200]>("PATCH", path, body, config);
  }
}

export class StockTransfersPreparationResource extends BaseResource {
  /** Save the preparation of a stock transfer */
  async update(company: string, stockTransfer: string, body?: PublicApiV1StockTransfersPreparationUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1StockTransfersPreparationUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/stock-transfers/{stock_transfer}/preparation", { "company": company, "stock_transfer": stockTransfer });
    return this._send<PublicApiV1StockTransfersPreparationUpdateResponses[200]>("PUT", path, body, config);
  }
}

export class StockTransfersResource extends BaseResource {
  readonly lines: StockTransfersLinesResource;
  readonly preparation: StockTransfersPreparationResource;

  constructor(client: HttpClient) {
    super(client);
    this.lines = new StockTransfersLinesResource(client);
    this.preparation = new StockTransfersPreparationResource(client);
  }

  /** Cancel a stock transfer */
  async cancel(company: string, stockTransfer: string, body?: PublicApiV1StockTransfersCancelData["body"], config?: RequestConfig): Promise<PublicApiV1StockTransfersCancelResponses[200]> {
    const path = this.buildPath("/companies/{company}/stock-transfers/{stock_transfer}/cancel", { "company": company, "stock_transfer": stockTransfer });
    return this._send<PublicApiV1StockTransfersCancelResponses[200]>("POST", path, body, config);
  }

  /** Create a stock transfer */
  async create(company: string, body?: PublicApiV1StockTransfersCreateData["body"], config?: RequestConfig): Promise<PublicApiV1StockTransfersCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/stock-transfers", { "company": company });
    return this._send<PublicApiV1StockTransfersCreateResponses[201]>("POST", path, body, config);
  }

  /** List all stock transfers */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/stock-transfers", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Dispatch a stock transfer */
  async dispatch(company: string, stockTransfer: string, config?: RequestConfig): Promise<PublicApiV1StockTransfersDispatchResponses[200]> {
    const path = this.buildPath("/companies/{company}/stock-transfers/{stock_transfer}/dispatch", { "company": company, "stock_transfer": stockTransfer });
    return this._send<PublicApiV1StockTransfersDispatchResponses[200]>("POST", path, undefined, config);
  }

  /** Download stock transfer note PDF */
  async pdf(company: string, stockTransfer: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/stock-transfers/{stock_transfer}/pdf", { "company": company, "stock_transfer": stockTransfer });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** List stock transfer statuses */
  async statuses(company: string, config?: RequestConfig): Promise<PublicApiV1StockTransfersStatusesResponses[200]> {
    const path = this.buildPath("/companies/{company}/stock-transfers/statuses", { "company": company });
    return this._get<PublicApiV1StockTransfersStatusesResponses[200]>(path, undefined, config);
  }

  /** Receive a stock transfer */
  async receive(company: string, stockTransfer: string, body?: PublicApiV1StockTransfersReceiveData["body"], config?: RequestConfig): Promise<PublicApiV1StockTransfersReceiveResponses[200]> {
    const path = this.buildPath("/companies/{company}/stock-transfers/{stock_transfer}/receive", { "company": company, "stock_transfer": stockTransfer });
    return this._send<PublicApiV1StockTransfersReceiveResponses[200]>("POST", path, body, config);
  }

  /** Send a stock transfer note */
  async send(company: string, stockTransfer: string, body?: PublicApiV1StockTransfersSendData["body"], config?: RequestConfig): Promise<PublicApiV1StockTransfersSendResponses[202]> {
    const path = this.buildPath("/companies/{company}/stock-transfers/{stock_transfer}/send", { "company": company, "stock_transfer": stockTransfer });
    return this._send<PublicApiV1StockTransfersSendResponses[202]>("POST", path, body, config);
  }

  /** Retrieve a stock transfer */
  async show(company: string, stockTransfer: string, config?: RequestConfig): Promise<PublicApiV1StockTransfersShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/stock-transfers/{stock_transfer}", { "company": company, "stock_transfer": stockTransfer });
    return this._get<PublicApiV1StockTransfersShowResponses[200]>(path, undefined, config);
  }

  /** Update a stock transfer */
  async update(company: string, stockTransfer: string, body?: PublicApiV1StockTransfersUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1StockTransfersUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/stock-transfers/{stock_transfer}", { "company": company, "stock_transfer": stockTransfer });
    return this._send<PublicApiV1StockTransfersUpdateResponses[200]>("PATCH", path, body, config);
  }
}
