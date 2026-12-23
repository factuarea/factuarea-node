// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankReconciliationBatchesCreateData, PublicApiV1BankReconciliationBatchesCreateResponses, PublicApiV1BankReconciliationBatchesShowResponses } from "../generated/types.gen.js";


export class BankReconciliationBatchesResource extends BaseResource {
  /** Create a bank reconciliation batch */
  async create(company: string, body?: PublicApiV1BankReconciliationBatchesCreateData["body"], config?: RequestConfig): Promise<PublicApiV1BankReconciliationBatchesCreateResponses[202]> {
    const path = this.buildPath("/companies/{company}/bank-reconciliation-batches", { "company": company });
    return this._send<PublicApiV1BankReconciliationBatchesCreateResponses[202]>("POST", path, body, config);
  }

  /** Retrieve a bank reconciliation batch */
  async show(company: string, batch: string, config?: RequestConfig): Promise<PublicApiV1BankReconciliationBatchesShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-reconciliation-batches/{batch}", { "company": company, "batch": batch });
    return this._get<PublicApiV1BankReconciliationBatchesShowResponses[200]>(path, undefined, config);
  }
}
