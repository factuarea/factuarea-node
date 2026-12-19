// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1SelfBilledInvoicesAcceptanceData, PublicApiV1SelfBilledInvoicesAcceptanceResponses, PublicApiV1SelfBilledInvoicesAnnulData, PublicApiV1SelfBilledInvoicesAnnulResponses, PublicApiV1SelfBilledInvoicesCreateData, PublicApiV1SelfBilledInvoicesCreateResponses, PublicApiV1SelfBilledInvoicesFindByExternalIdData, PublicApiV1SelfBilledInvoicesFindByExternalIdResponses, PublicApiV1SelfBilledInvoicesIssueData, PublicApiV1SelfBilledInvoicesIssueResponses, PublicApiV1SelfBilledInvoicesSendData, PublicApiV1SelfBilledInvoicesSendResponses, PublicApiV1SelfBilledInvoicesShowResponses, PublicApiV1SelfBilledInvoicesUpdateData, PublicApiV1SelfBilledInvoicesUpdateResponses, PublicApiV1SelfBilledInvoicesVerifactuGetResponses } from "../generated/types.gen.js";


export class SelfBilledInvoicesResource extends BaseResource {
  /** Annul a self-billed invoice */
  async annul(company: string, selfBilledInvoice: string, body?: PublicApiV1SelfBilledInvoicesAnnulData["body"], config?: RequestConfig): Promise<PublicApiV1SelfBilledInvoicesAnnulResponses[200]> {
    const path = this.buildPath("/companies/{company}/self-billed-invoices/{self_billed_invoice}/annul", { "company": company, "self_billed_invoice": selfBilledInvoice });
    return this._send<PublicApiV1SelfBilledInvoicesAnnulResponses[200]>("POST", path, body, config);
  }

  /** Create a self-billed invoice */
  async create(company: string, body?: PublicApiV1SelfBilledInvoicesCreateData["body"], config?: RequestConfig): Promise<PublicApiV1SelfBilledInvoicesCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/self-billed-invoices", { "company": company });
    return this._send<PublicApiV1SelfBilledInvoicesCreateResponses[201]>("POST", path, body, config);
  }

  /** List self-billed invoices */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/self-billed-invoices", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete a self-billed invoice */
  async delete(company: string, selfBilledInvoice: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/self-billed-invoices/{self_billed_invoice}", { "company": company, "self_billed_invoice": selfBilledInvoice });
    return this._send<unknown>("DELETE", path, undefined, config);
  }

  /** Retrieve a self-billed invoice */
  async show(company: string, selfBilledInvoice: string, config?: RequestConfig): Promise<PublicApiV1SelfBilledInvoicesShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/self-billed-invoices/{self_billed_invoice}", { "company": company, "self_billed_invoice": selfBilledInvoice });
    return this._get<PublicApiV1SelfBilledInvoicesShowResponses[200]>(path, undefined, config);
  }

  /** Update a self-billed invoice */
  async update(company: string, selfBilledInvoice: string, body?: PublicApiV1SelfBilledInvoicesUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1SelfBilledInvoicesUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/self-billed-invoices/{self_billed_invoice}", { "company": company, "self_billed_invoice": selfBilledInvoice });
    return this._send<PublicApiV1SelfBilledInvoicesUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Download self-billed invoice PDF */
  async pdf(company: string, selfBilledInvoice: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/self-billed-invoices/{self_billed_invoice}/pdf", { "company": company, "self_billed_invoice": selfBilledInvoice });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** Find a self-billed invoice by external ID */
  async findByExternalId(company: string, body?: PublicApiV1SelfBilledInvoicesFindByExternalIdData["body"], config?: RequestConfig): Promise<PublicApiV1SelfBilledInvoicesFindByExternalIdResponses[200]> {
    const path = this.buildPath("/companies/{company}/self-billed-invoices/find-by-external-id", { "company": company });
    return this._send<PublicApiV1SelfBilledInvoicesFindByExternalIdResponses[200]>("POST", path, body, config);
  }

  /** Retrieve self-billed invoice VeriFactu record */
  async verifactuGet(company: string, selfBilledInvoice: string, config?: RequestConfig): Promise<PublicApiV1SelfBilledInvoicesVerifactuGetResponses[200]> {
    const path = this.buildPath("/companies/{company}/self-billed-invoices/{self_billed_invoice}/verifactu", { "company": company, "self_billed_invoice": selfBilledInvoice });
    return this._get<PublicApiV1SelfBilledInvoicesVerifactuGetResponses[200]>(path, undefined, config);
  }

  /** Issue a self-billed invoice */
  async issue(company: string, selfBilledInvoice: string, body?: PublicApiV1SelfBilledInvoicesIssueData["body"], config?: RequestConfig): Promise<PublicApiV1SelfBilledInvoicesIssueResponses[200]> {
    const path = this.buildPath("/companies/{company}/self-billed-invoices/{self_billed_invoice}/issue", { "company": company, "self_billed_invoice": selfBilledInvoice });
    return this._send<PublicApiV1SelfBilledInvoicesIssueResponses[200]>("POST", path, body, config);
  }

  /** Record the decision of the supplier on a self-billed invoice */
  async acceptance(company: string, selfBilledInvoice: string, body?: PublicApiV1SelfBilledInvoicesAcceptanceData["body"], config?: RequestConfig): Promise<PublicApiV1SelfBilledInvoicesAcceptanceResponses[200]> {
    const path = this.buildPath("/companies/{company}/self-billed-invoices/{self_billed_invoice}/acceptance", { "company": company, "self_billed_invoice": selfBilledInvoice });
    return this._send<PublicApiV1SelfBilledInvoicesAcceptanceResponses[200]>("POST", path, body, config);
  }

  /** Send a self-billed invoice to the supplier */
  async send(company: string, selfBilledInvoice: string, body?: PublicApiV1SelfBilledInvoicesSendData["body"], config?: RequestConfig): Promise<PublicApiV1SelfBilledInvoicesSendResponses[200]> {
    const path = this.buildPath("/companies/{company}/self-billed-invoices/{self_billed_invoice}/send", { "company": company, "self_billed_invoice": selfBilledInvoice });
    return this._send<PublicApiV1SelfBilledInvoicesSendResponses[200]>("POST", path, body, config);
  }
}
