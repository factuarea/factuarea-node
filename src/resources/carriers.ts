// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1CarriersCreateData, PublicApiV1CarriersCreateResponses, PublicApiV1CarriersFindByCodeData, PublicApiV1CarriersFindByCodeResponses, PublicApiV1CarriersShowResponses, PublicApiV1CarriersUpdateData, PublicApiV1CarriersUpdateResponses } from "../generated/types.gen.js";


export class CarriersResource extends BaseResource {
  /** Create a carrier */
  async create(company: string, body?: PublicApiV1CarriersCreateData["body"], config?: RequestConfig): Promise<PublicApiV1CarriersCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/carriers", { "company": company });
    return this._send<PublicApiV1CarriersCreateResponses[201]>("POST", path, body, config);
  }

  /** List all carriers */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/carriers", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete a carrier */
  async delete(company: string, carrier: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/carriers/{carrier}", { "company": company, "carrier": carrier });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve a carrier */
  async show(company: string, carrier: string, config?: RequestConfig): Promise<PublicApiV1CarriersShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/carriers/{carrier}", { "company": company, "carrier": carrier });
    return this._get<PublicApiV1CarriersShowResponses[200]>(path, undefined, config);
  }

  /** Update a carrier */
  async update(company: string, carrier: string, body?: PublicApiV1CarriersUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1CarriersUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/carriers/{carrier}", { "company": company, "carrier": carrier });
    return this._send<PublicApiV1CarriersUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Find a carrier by code */
  async findByCode(company: string, body?: PublicApiV1CarriersFindByCodeData["body"], config?: RequestConfig): Promise<PublicApiV1CarriersFindByCodeResponses[200]> {
    const path = this.buildPath("/companies/{company}/carriers/find-by-code", { "company": company });
    return this._send<PublicApiV1CarriersFindByCodeResponses[200]>("POST", path, body, config);
  }
}
