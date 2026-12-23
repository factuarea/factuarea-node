// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankTransactionAttachmentsListResponses, PublicApiV1BankTransactionAttachmentsUploadResponses } from "../generated/types.gen.js";


export class BankTransactionAttachmentsResource extends BaseResource {
  /** Delete an attachment of a bank movement */
  async delete(company: string, bankTransaction: string, bankTransactionAttachment: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/attachments/{bank_transaction_attachment}", { "company": company, "bank_transaction": bankTransaction, "bank_transaction_attachment": bankTransactionAttachment });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Download an attachment of a bank movement */
  async download(company: string, bankTransaction: string, bankTransactionAttachment: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/attachments/{bank_transaction_attachment}", { "company": company, "bank_transaction": bankTransaction, "bank_transaction_attachment": bankTransactionAttachment });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** List the attachments of a bank movement */
  async list(company: string, bankTransaction: string, config?: RequestConfig): Promise<PublicApiV1BankTransactionAttachmentsListResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/attachments", { "company": company, "bank_transaction": bankTransaction });
    return this._get<PublicApiV1BankTransactionAttachmentsListResponses[200]>(path, undefined, config);
  }

  /** Upload an attachment to a bank movement */
  async upload(company: string, bankTransaction: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1BankTransactionAttachmentsUploadResponses[201]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/attachments", { "company": company, "bank_transaction": bankTransaction });
    return this._sendForm<PublicApiV1BankTransactionAttachmentsUploadResponses[201]>(path, formData, config);
  }
}
