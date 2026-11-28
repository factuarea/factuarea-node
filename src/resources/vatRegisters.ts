// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1VatRegistersExportData, PublicApiV1VatRegistersSummaryResponses } from "../generated/types.gen.js";


export class VatRegistersResource extends BaseResource {
  /** Export the VAT registers */
  async export(company: string, book: string, body?: PublicApiV1VatRegistersExportData["body"], config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/vat-registers/{book}/export", { "company": company, "book": book });
    return this._binary(path, "POST", undefined, body, config);
  }

  /** Retrieve a VAT register summary */
  async summary(company: string, book: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1VatRegistersSummaryResponses[200]> {
    const path = this.buildPath("/companies/{company}/vat-registers/{book}/summary", { "company": company, "book": book });
    return this._get<PublicApiV1VatRegistersSummaryResponses[200]>(path, params, config);
  }
}
