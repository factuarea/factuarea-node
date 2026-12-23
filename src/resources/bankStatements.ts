// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankStatementsImportConfirmResponses, PublicApiV1BankStatementsImportPreviewResponses, PublicApiV1BankStatementsShowResponses } from "../generated/types.gen.js";


export class BankStatementsResource extends BaseResource {
  /** Confirm a statement import */
  async importConfirm(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1BankStatementsImportConfirmResponses[201]> {
    const path = this.buildPath("/companies/{company}/bank-statements/import", { "company": company });
    return this._sendForm<PublicApiV1BankStatementsImportConfirmResponses[201]>(path, formData, config);
  }

  /** Delete a bank statement */
  async delete(company: string, bankStatement: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/bank-statements/{bank_statement}", { "company": company, "bank_statement": bankStatement });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve a bank statement */
  async show(company: string, bankStatement: string, config?: RequestConfig): Promise<PublicApiV1BankStatementsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-statements/{bank_statement}", { "company": company, "bank_statement": bankStatement });
    return this._get<PublicApiV1BankStatementsShowResponses[200]>(path, undefined, config);
  }

  /** List bank statements */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/bank-statements", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Preview a statement import */
  async importPreview(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1BankStatementsImportPreviewResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-statements/import/preview", { "company": company });
    return this._sendForm<PublicApiV1BankStatementsImportPreviewResponses[200]>(path, formData, config);
  }
}
