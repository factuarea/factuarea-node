// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1StockReservationsCreateData, PublicApiV1StockReservationsCreateResponses, PublicApiV1StockReservationsFindByHolderData, PublicApiV1StockReservationsFindByHolderResponses, PublicApiV1StockReservationsReleaseByHolderData, PublicApiV1StockReservationsReleaseByHolderResponses, PublicApiV1StockReservationsReleaseResponses, PublicApiV1StockReservationsShowResponses, PublicApiV1StockReservationsStatusesResponses } from "../generated/types.gen.js";


export class StockReservationsResource extends BaseResource {
  /** Create a stock reservation */
  async create(company: string, body?: PublicApiV1StockReservationsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1StockReservationsCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/stock-reservations", { "company": company });
    return this._send<PublicApiV1StockReservationsCreateResponses[201]>("POST", path, body, config);
  }

  /** List all stock reservations */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/stock-reservations", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Find the stock reservations of a holder */
  async findByHolder(company: string, body?: PublicApiV1StockReservationsFindByHolderData["body"], config?: RequestConfig): Promise<PublicApiV1StockReservationsFindByHolderResponses[200]> {
    const path = this.buildPath("/companies/{company}/stock-reservations/find-by-holder", { "company": company });
    return this._send<PublicApiV1StockReservationsFindByHolderResponses[200]>("POST", path, body, config);
  }

  /** List stock reservation statuses */
  async statuses(company: string, config?: RequestConfig): Promise<PublicApiV1StockReservationsStatusesResponses[200]> {
    const path = this.buildPath("/companies/{company}/stock-reservations/statuses", { "company": company });
    return this._get<PublicApiV1StockReservationsStatusesResponses[200]>(path, undefined, config);
  }

  /** Release a stock reservation */
  async release(company: string, stockReservation: string, config?: RequestConfig): Promise<PublicApiV1StockReservationsReleaseResponses[200]> {
    const path = this.buildPath("/companies/{company}/stock-reservations/{stock_reservation}/release", { "company": company, "stock_reservation": stockReservation });
    return this._send<PublicApiV1StockReservationsReleaseResponses[200]>("POST", path, undefined, config);
  }

  /** Release the stock reservations of a holder */
  async releaseByHolder(company: string, body?: PublicApiV1StockReservationsReleaseByHolderData["body"], config?: RequestConfig): Promise<PublicApiV1StockReservationsReleaseByHolderResponses[200]> {
    const path = this.buildPath("/companies/{company}/stock-reservations/release-by-holder", { "company": company });
    return this._send<PublicApiV1StockReservationsReleaseByHolderResponses[200]>("POST", path, body, config);
  }

  /** Retrieve a stock reservation */
  async show(company: string, stockReservation: string, config?: RequestConfig): Promise<PublicApiV1StockReservationsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/stock-reservations/{stock_reservation}", { "company": company, "stock_reservation": stockReservation });
    return this._get<PublicApiV1StockReservationsShowResponses[200]>(path, undefined, config);
  }
}
