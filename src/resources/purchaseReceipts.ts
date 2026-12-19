// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1PurchaseReceiptsCreateData, PublicApiV1PurchaseReceiptsCreateResponses, PublicApiV1PurchaseReceiptsFindByExternalIdData, PublicApiV1PurchaseReceiptsFindByExternalIdResponses, PublicApiV1PurchaseReceiptsIssueData, PublicApiV1PurchaseReceiptsIssueResponses, PublicApiV1PurchaseReceiptsItpSummaryResponses, PublicApiV1PurchaseReceiptsShowResponses, PublicApiV1PurchaseReceiptsSignData, PublicApiV1PurchaseReceiptsSignResponses, PublicApiV1PurchaseReceiptsUpdateData, PublicApiV1PurchaseReceiptsUpdateResponses, PublicApiV1PurchaseReceiptsVoidData, PublicApiV1PurchaseReceiptsVoidResponses } from "../generated/types.gen.js";


export class PurchaseReceiptsResource extends BaseResource {
  /** Create a purchase receipt */
  async create(company: string, body?: PublicApiV1PurchaseReceiptsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseReceiptsCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/purchase-receipts", { "company": company });
    return this._send<PublicApiV1PurchaseReceiptsCreateResponses[201]>("POST", path, body, config);
  }

  /** List purchase receipts */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/purchase-receipts", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete a purchase receipt */
  async delete(company: string, purchaseReceipt: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/purchase-receipts/{purchase_receipt}", { "company": company, "purchase_receipt": purchaseReceipt });
    return this._send<unknown>("DELETE", path, undefined, config);
  }

  /** Retrieve a purchase receipt */
  async show(company: string, purchaseReceipt: string, config?: RequestConfig): Promise<PublicApiV1PurchaseReceiptsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-receipts/{purchase_receipt}", { "company": company, "purchase_receipt": purchaseReceipt });
    return this._get<PublicApiV1PurchaseReceiptsShowResponses[200]>(path, undefined, config);
  }

  /** Update a purchase receipt */
  async update(company: string, purchaseReceipt: string, body?: PublicApiV1PurchaseReceiptsUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseReceiptsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-receipts/{purchase_receipt}", { "company": company, "purchase_receipt": purchaseReceipt });
    return this._send<PublicApiV1PurchaseReceiptsUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Download purchase receipt PDF */
  async pdf(company: string, purchaseReceipt: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/purchase-receipts/{purchase_receipt}/pdf", { "company": company, "purchase_receipt": purchaseReceipt });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** Find a purchase receipt by external ID */
  async findByExternalId(company: string, body?: PublicApiV1PurchaseReceiptsFindByExternalIdData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseReceiptsFindByExternalIdResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-receipts/find-by-external-id", { "company": company });
    return this._send<PublicApiV1PurchaseReceiptsFindByExternalIdResponses[200]>("POST", path, body, config);
  }

  /** Get the monthly ITP summary */
  async itpSummary(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1PurchaseReceiptsItpSummaryResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-receipts/itp-summary", { "company": company });
    return this._get<PublicApiV1PurchaseReceiptsItpSummaryResponses[200]>(path, params, config);
  }

  /** Issue a purchase receipt */
  async issue(company: string, purchaseReceipt: string, body?: PublicApiV1PurchaseReceiptsIssueData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseReceiptsIssueResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-receipts/{purchase_receipt}/issue", { "company": company, "purchase_receipt": purchaseReceipt });
    return this._send<PublicApiV1PurchaseReceiptsIssueResponses[200]>("POST", path, body, config);
  }

  /** Sign a purchase receipt */
  async sign(company: string, purchaseReceipt: string, body?: PublicApiV1PurchaseReceiptsSignData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseReceiptsSignResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-receipts/{purchase_receipt}/sign", { "company": company, "purchase_receipt": purchaseReceipt });
    return this._send<PublicApiV1PurchaseReceiptsSignResponses[200]>("POST", path, body, config);
  }

  /** Void a purchase receipt */
  async void(company: string, purchaseReceipt: string, body?: PublicApiV1PurchaseReceiptsVoidData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseReceiptsVoidResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-receipts/{purchase_receipt}/void", { "company": company, "purchase_receipt": purchaseReceipt });
    return this._send<PublicApiV1PurchaseReceiptsVoidResponses[200]>("POST", path, body, config);
  }
}
