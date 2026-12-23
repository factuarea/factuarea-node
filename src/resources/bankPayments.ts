// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankPaymentsApproveResponses, PublicApiV1BankPaymentsCancelData, PublicApiV1BankPaymentsCancelResponses, PublicApiV1BankPaymentsCreateData, PublicApiV1BankPaymentsCreateResponses, PublicApiV1BankPaymentsShowResponses, PublicApiV1BankPaymentsVerifyPayeesData, PublicApiV1BankPaymentsVerifyPayeesResponses } from "../generated/types.gen.js";


export class BankPaymentsResource extends BaseResource {
  /** Approve a bank payment batch */
  async approve(company: string, bankPayment: string, config?: RequestConfig): Promise<PublicApiV1BankPaymentsApproveResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-payments/{bank_payment}/approve", { "company": company, "bank_payment": bankPayment });
    return this._send<PublicApiV1BankPaymentsApproveResponses[200]>("POST", path, undefined, config);
  }

  /** Cancel a bank payment */
  async cancel(company: string, bankPayment: string, body?: PublicApiV1BankPaymentsCancelData["body"], config?: RequestConfig): Promise<PublicApiV1BankPaymentsCancelResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-payments/{bank_payment}/cancel", { "company": company, "bank_payment": bankPayment });
    return this._send<PublicApiV1BankPaymentsCancelResponses[200]>("POST", path, body, config);
  }

  /** Create a bank payment */
  async create(company: string, body?: PublicApiV1BankPaymentsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1BankPaymentsCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/bank-payments", { "company": company });
    return this._send<PublicApiV1BankPaymentsCreateResponses[201]>("POST", path, body, config);
  }

  /** List bank payments */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/bank-payments", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Retrieve a bank payment */
  async show(company: string, bankPayment: string, config?: RequestConfig): Promise<PublicApiV1BankPaymentsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-payments/{bank_payment}", { "company": company, "bank_payment": bankPayment });
    return this._get<PublicApiV1BankPaymentsShowResponses[200]>(path, undefined, config);
  }

  /** Verify the payees of a bank payment */
  async verifyPayees(company: string, body?: PublicApiV1BankPaymentsVerifyPayeesData["body"], config?: RequestConfig): Promise<PublicApiV1BankPaymentsVerifyPayeesResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-payments/verify-payees", { "company": company });
    return this._send<PublicApiV1BankPaymentsVerifyPayeesResponses[200]>("POST", path, body, config);
  }
}
