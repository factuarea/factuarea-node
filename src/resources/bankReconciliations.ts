// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankReconciliationsPreviewData, PublicApiV1BankReconciliationsPreviewResponses } from "../generated/types.gen.js";


export class BankReconciliationsResource extends BaseResource {
  /** Preview a bank reconciliation */
  async preview(company: string, body?: PublicApiV1BankReconciliationsPreviewData["body"], config?: RequestConfig): Promise<PublicApiV1BankReconciliationsPreviewResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-reconciliations/preview", { "company": company });
    return this._send<PublicApiV1BankReconciliationsPreviewResponses[200]>("POST", path, body, config);
  }
}
