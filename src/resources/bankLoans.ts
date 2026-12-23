// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankLoansArchiveResponses, PublicApiV1BankLoansCreateResponses, PublicApiV1BankLoansEarlyRepaymentData, PublicApiV1BankLoansEarlyRepaymentResponses, PublicApiV1BankLoansInstallmentsListResponses, PublicApiV1BankLoansInstallmentsUpdateData, PublicApiV1BankLoansInstallmentsUpdateResponses, PublicApiV1BankLoansListResponses, PublicApiV1BankLoansSchedulePreviewResponses, PublicApiV1BankLoansShowResponses, PublicApiV1BankLoansUpdateData, PublicApiV1BankLoansUpdateResponses } from "../generated/types.gen.js";


export class BankLoansInstallmentsResource extends BaseResource {
  /** List the installments of a bank loan */
  async list(company: string, loan: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, PublicApiV1BankLoansInstallmentsListResponses[200]>> {
    const path = this.buildPath("/companies/{company}/bank-loans/{loan}/installments", { "company": company, "loan": loan });
    return this._paginate<unknown, PublicApiV1BankLoansInstallmentsListResponses[200]>(path, params, "starting_after", config);
  }

  /** Update an installment of a bank loan */
  async update(company: string, loan: string, installment: string, body?: PublicApiV1BankLoansInstallmentsUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1BankLoansInstallmentsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-loans/{loan}/installments/{installment}", { "company": company, "loan": loan, "installment": installment });
    return this._send<PublicApiV1BankLoansInstallmentsUpdateResponses[200]>("PATCH", path, body, config);
  }
}

export class BankLoansResource extends BaseResource {
  readonly installments: BankLoansInstallmentsResource;

  constructor(client: HttpClient) {
    super(client);
    this.installments = new BankLoansInstallmentsResource(client);
  }

  /** Apply an early repayment to a bank loan */
  async earlyRepayment(company: string, loan: string, body?: PublicApiV1BankLoansEarlyRepaymentData["body"], config?: RequestConfig): Promise<PublicApiV1BankLoansEarlyRepaymentResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-loans/{loan}/early-repayment", { "company": company, "loan": loan });
    return this._send<PublicApiV1BankLoansEarlyRepaymentResponses[200]>("POST", path, body, config);
  }

  /** Archive a bank loan */
  async archive(company: string, loan: string, config?: RequestConfig): Promise<PublicApiV1BankLoansArchiveResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-loans/{loan}/archive", { "company": company, "loan": loan });
    return this._send<PublicApiV1BankLoansArchiveResponses[200]>("POST", path, undefined, config);
  }

  /** Create a bank loan */
  async create(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1BankLoansCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/bank-loans", { "company": company });
    return this._sendForm<PublicApiV1BankLoansCreateResponses[201]>(path, formData, config);
  }

  /** List bank loans */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, PublicApiV1BankLoansListResponses[200]>> {
    const path = this.buildPath("/companies/{company}/bank-loans", { "company": company });
    return this._paginate<unknown, PublicApiV1BankLoansListResponses[200]>(path, params, "starting_after", config);
  }

  /** Preview the schedule of a bank loan */
  async schedulePreview(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1BankLoansSchedulePreviewResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-loans/schedule-preview", { "company": company });
    return this._sendForm<PublicApiV1BankLoansSchedulePreviewResponses[200]>(path, formData, config);
  }

  /** Retrieve a bank loan */
  async show(company: string, loan: string, config?: RequestConfig): Promise<PublicApiV1BankLoansShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-loans/{loan}", { "company": company, "loan": loan });
    return this._get<PublicApiV1BankLoansShowResponses[200]>(path, undefined, config);
  }

  /** Update a bank loan */
  async update(company: string, loan: string, body?: PublicApiV1BankLoansUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1BankLoansUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-loans/{loan}", { "company": company, "loan": loan });
    return this._send<PublicApiV1BankLoansUpdateResponses[200]>("PATCH", path, body, config);
  }
}
