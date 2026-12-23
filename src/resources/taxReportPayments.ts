// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1TaxReportPaymentsShowResponses } from "../generated/types.gen.js";


export class TaxReportPaymentsResource extends BaseResource {
  /** List tax report payments */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/tax-report-payments", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Retrieve a tax report payment */
  async show(company: string, payment: string, config?: RequestConfig): Promise<PublicApiV1TaxReportPaymentsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/tax-report-payments/{payment}", { "company": company, "payment": payment });
    return this._get<PublicApiV1TaxReportPaymentsShowResponses[200]>(path, undefined, config);
  }
}
