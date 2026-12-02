// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1PurchaseOrdersAssignPresentationData, PublicApiV1PurchaseOrdersAssignPresentationResponses, PublicApiV1PurchaseOrdersBulkCreateData, PublicApiV1PurchaseOrdersBulkCreateResponses, PublicApiV1PurchaseOrdersBulkDeleteData, PublicApiV1PurchaseOrdersBulkDeleteResponses, PublicApiV1PurchaseOrdersBulkStatusData, PublicApiV1PurchaseOrdersBulkStatusResponses, PublicApiV1PurchaseOrdersCancelData, PublicApiV1PurchaseOrdersCancelResponses, PublicApiV1PurchaseOrdersCloseData, PublicApiV1PurchaseOrdersCloseResponses, PublicApiV1PurchaseOrdersConfirmData, PublicApiV1PurchaseOrdersConfirmResponses, PublicApiV1PurchaseOrdersCreateData, PublicApiV1PurchaseOrdersCreateResponses, PublicApiV1PurchaseOrdersFindBySupplierReferenceData, PublicApiV1PurchaseOrdersFindBySupplierReferenceResponses, PublicApiV1PurchaseOrdersGetPresentationResponses, PublicApiV1PurchaseOrdersImportResponses, PublicApiV1PurchaseOrdersImportsShowResponses, PublicApiV1PurchaseOrdersLinesCreateData, PublicApiV1PurchaseOrdersLinesCreateResponses, PublicApiV1PurchaseOrdersLinesDeleteResponses, PublicApiV1PurchaseOrdersLinesListResponses, PublicApiV1PurchaseOrdersLinesUpdateData, PublicApiV1PurchaseOrdersLinesUpdateResponses, PublicApiV1PurchaseOrdersListPresentationsResponses, PublicApiV1PurchaseOrdersMarkAsSentData, PublicApiV1PurchaseOrdersMarkAsSentResponses, PublicApiV1PurchaseOrdersMatchResponses, PublicApiV1PurchaseOrdersPreviewImportResponses, PublicApiV1PurchaseOrdersReceiptsCreateData, PublicApiV1PurchaseOrdersReceiptsCreateResponses, PublicApiV1PurchaseOrdersReceivingPlanResponses, PublicApiV1PurchaseOrdersRevisePresentationData, PublicApiV1PurchaseOrdersRevisePresentationResponses, PublicApiV1PurchaseOrdersSendData, PublicApiV1PurchaseOrdersSendResponses, PublicApiV1PurchaseOrdersShowResponses, PublicApiV1PurchaseOrdersStatsResponses, PublicApiV1PurchaseOrdersStatusesResponses, PublicApiV1PurchaseOrdersUpdateData, PublicApiV1PurchaseOrdersUpdateResponses } from "../generated/types.gen.js";


export class PurchaseOrdersLinesResource extends BaseResource {
  /** Add a line to a purchase order */
  async create(company: string, purchaseOrder: string, body?: PublicApiV1PurchaseOrdersLinesCreateData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersLinesCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/lines", { "company": company, "purchase_order": purchaseOrder });
    return this._send<PublicApiV1PurchaseOrdersLinesCreateResponses[201]>("POST", path, body, config);
  }

  /** List the lines of a purchase order */
  async list(company: string, purchaseOrder: string, config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersLinesListResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/lines", { "company": company, "purchase_order": purchaseOrder });
    return this._get<PublicApiV1PurchaseOrdersLinesListResponses[200]>(path, undefined, config);
  }

  /** Delete a line of a purchase order */
  async delete(company: string, purchaseOrder: string, line: string, config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersLinesDeleteResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/lines/{line}", { "company": company, "purchase_order": purchaseOrder, "line": line });
    return this._send<PublicApiV1PurchaseOrdersLinesDeleteResponses[200]>("DELETE", path, undefined, config);
  }

  /** Update a line of a purchase order */
  async update(company: string, purchaseOrder: string, line: string, body?: PublicApiV1PurchaseOrdersLinesUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersLinesUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/lines/{line}", { "company": company, "purchase_order": purchaseOrder, "line": line });
    return this._send<PublicApiV1PurchaseOrdersLinesUpdateResponses[200]>("PATCH", path, body, config);
  }
}

export class PurchaseOrdersImportsResource extends BaseResource {
  /** Download purchase order import errors */
  async errors(company: string, id: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/purchase-orders/imports/{id}/errors.csv", { "company": company, "id": id });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** Retrieve a purchase order import */
  async show(company: string, id: string, config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersImportsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/imports/{id}", { "company": company, "id": id });
    return this._get<PublicApiV1PurchaseOrdersImportsShowResponses[200]>(path, undefined, config);
  }
}

export class PurchaseOrdersReceiptsResource extends BaseResource {
  /** List the goods receipts of a purchase order */
  async list(company: string, purchaseOrder: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/receipts", { "company": company, "purchase_order": purchaseOrder });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Register a goods receipt for a purchase order */
  async create(company: string, purchaseOrder: string, body?: PublicApiV1PurchaseOrdersReceiptsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersReceiptsCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/receipts", { "company": company, "purchase_order": purchaseOrder });
    return this._send<PublicApiV1PurchaseOrdersReceiptsCreateResponses[201]>("POST", path, body, config);
  }
}

export class PurchaseOrdersResource extends BaseResource {
  readonly lines: PurchaseOrdersLinesResource;
  readonly imports: PurchaseOrdersImportsResource;
  readonly receipts: PurchaseOrdersReceiptsResource;

  constructor(client: HttpClient) {
    super(client);
    this.lines = new PurchaseOrdersLinesResource(client);
    this.imports = new PurchaseOrdersImportsResource(client);
    this.receipts = new PurchaseOrdersReceiptsResource(client);
  }

  /**
   * Assign the purchase-order visual template
   * Conditional: pass the `ETag` of the last read as `config.ifMatch`.
   */
  async assignPresentation(company: string, purchaseOrder: string, body?: PublicApiV1PurchaseOrdersAssignPresentationData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersAssignPresentationResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/presentation", { "company": company, "purchase_order": purchaseOrder });
    return this._send<PublicApiV1PurchaseOrdersAssignPresentationResponses[200]>("PATCH", path, body, config);
  }

  /** Get the purchase-order presentation */
  async getPresentation(company: string, purchaseOrder: string, config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersGetPresentationResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/presentation", { "company": company, "purchase_order": purchaseOrder });
    return this._get<PublicApiV1PurchaseOrdersGetPresentationResponses[200]>(path, undefined, config);
  }

  /** Bulk create purchase orders */
  async bulkCreate(company: string, body?: PublicApiV1PurchaseOrdersBulkCreateData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersBulkCreateResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/bulk-create", { "company": company });
    return this._send<PublicApiV1PurchaseOrdersBulkCreateResponses[200]>("POST", path, body, config);
  }

  /** Bulk delete purchase orders */
  async bulkDelete(company: string, body?: PublicApiV1PurchaseOrdersBulkDeleteData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersBulkDeleteResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/bulk-delete", { "company": company });
    return this._send<PublicApiV1PurchaseOrdersBulkDeleteResponses[200]>("POST", path, body, config);
  }

  /** Bulk change purchase order status */
  async bulkStatus(company: string, body?: PublicApiV1PurchaseOrdersBulkStatusData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersBulkStatusResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/bulk-status", { "company": company });
    return this._send<PublicApiV1PurchaseOrdersBulkStatusResponses[200]>("POST", path, body, config);
  }

  /** Cancel a purchase order */
  async cancel(company: string, purchaseOrder: string, body?: PublicApiV1PurchaseOrdersCancelData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersCancelResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/cancel", { "company": company, "purchase_order": purchaseOrder });
    return this._send<PublicApiV1PurchaseOrdersCancelResponses[200]>("POST", path, body, config);
  }

  /** Close a purchase order */
  async close(company: string, purchaseOrder: string, body?: PublicApiV1PurchaseOrdersCloseData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersCloseResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/close", { "company": company, "purchase_order": purchaseOrder });
    return this._send<PublicApiV1PurchaseOrdersCloseResponses[200]>("POST", path, body, config);
  }

  /** Confirm a purchase order */
  async confirm(company: string, purchaseOrder: string, body?: PublicApiV1PurchaseOrdersConfirmData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersConfirmResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/confirm", { "company": company, "purchase_order": purchaseOrder });
    return this._send<PublicApiV1PurchaseOrdersConfirmResponses[200]>("POST", path, body, config);
  }

  /** Create a purchase order */
  async create(company: string, body?: PublicApiV1PurchaseOrdersCreateData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/purchase-orders", { "company": company });
    return this._send<PublicApiV1PurchaseOrdersCreateResponses[201]>("POST", path, body, config);
  }

  /** List all purchase orders */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/purchase-orders", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete a purchase order */
  async delete(company: string, purchaseOrder: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}", { "company": company, "purchase_order": purchaseOrder });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve a purchase order */
  async show(company: string, purchaseOrder: string, config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}", { "company": company, "purchase_order": purchaseOrder });
    return this._get<PublicApiV1PurchaseOrdersShowResponses[200]>(path, undefined, config);
  }

  /** Update a purchase order */
  async update(company: string, purchaseOrder: string, body?: PublicApiV1PurchaseOrdersUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}", { "company": company, "purchase_order": purchaseOrder });
    return this._send<PublicApiV1PurchaseOrdersUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Download the purchase order import template */
  async importTemplate(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/purchase-orders/import/template", { "company": company });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** Download purchase order PDF */
  async pdf(company: string, purchaseOrder: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/pdf", { "company": company, "purchase_order": purchaseOrder });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** Find a purchase order by supplier reference */
  async findBySupplierReference(company: string, body?: PublicApiV1PurchaseOrdersFindBySupplierReferenceData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersFindBySupplierReferenceResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/find-by-supplier-reference", { "company": company });
    return this._send<PublicApiV1PurchaseOrdersFindBySupplierReferenceResponses[200]>("POST", path, body, config);
  }

  /** Retrieve the three-way match of a purchase order */
  async match(company: string, purchaseOrder: string, config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersMatchResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/match", { "company": company, "purchase_order": purchaseOrder });
    return this._get<PublicApiV1PurchaseOrdersMatchResponses[200]>(path, undefined, config);
  }

  /** Retrieve the receiving plan of a purchase order */
  async receivingPlan(company: string, purchaseOrder: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersReceivingPlanResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/receiving-plan", { "company": company, "purchase_order": purchaseOrder });
    return this._get<PublicApiV1PurchaseOrdersReceivingPlanResponses[200]>(path, params, config);
  }

  /** Retrieve purchase order stats */
  async stats(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersStatsResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/stats", { "company": company });
    return this._get<PublicApiV1PurchaseOrdersStatsResponses[200]>(path, params, config);
  }

  /** Import purchase orders */
  async import(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersImportResponses[201 | 202]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/import", { "company": company });
    return this._sendForm<PublicApiV1PurchaseOrdersImportResponses[201 | 202]>(path, formData, config);
  }

  /** List retained purchase-order presentations */
  async listPresentations(company: string, purchaseOrder: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersListPresentationsResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/presentation-history", { "company": company, "purchase_order": purchaseOrder });
    return this._get<PublicApiV1PurchaseOrdersListPresentationsResponses[200]>(path, params, config);
  }

  /** List purchase order activity */
  async activities(company: string, purchaseOrder: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/activities", { "company": company, "purchase_order": purchaseOrder });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** List purchase order statuses */
  async statuses(company: string, config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersStatusesResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/statuses", { "company": company });
    return this._get<PublicApiV1PurchaseOrdersStatusesResponses[200]>(path, undefined, config);
  }

  /** Mark a purchase order as sent */
  async markAsSent(company: string, purchaseOrder: string, body?: PublicApiV1PurchaseOrdersMarkAsSentData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersMarkAsSentResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/mark-as-sent", { "company": company, "purchase_order": purchaseOrder });
    return this._send<PublicApiV1PurchaseOrdersMarkAsSentResponses[200]>("POST", path, body, config);
  }

  /** Preview an import of purchase orders */
  async previewImport(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersPreviewImportResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/import/preview", { "company": company });
    return this._sendForm<PublicApiV1PurchaseOrdersPreviewImportResponses[200]>(path, formData, config);
  }

  /** Create a purchase-order presentation revision */
  async revisePresentation(company: string, purchaseOrder: string, body?: PublicApiV1PurchaseOrdersRevisePresentationData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersRevisePresentationResponses[201]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/presentation-revisions", { "company": company, "purchase_order": purchaseOrder });
    return this._send<PublicApiV1PurchaseOrdersRevisePresentationResponses[201]>("POST", path, body, config);
  }

  /** Send a purchase order to its supplier */
  async send(company: string, purchaseOrder: string, body?: PublicApiV1PurchaseOrdersSendData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseOrdersSendResponses[202]> {
    const path = this.buildPath("/companies/{company}/purchase-orders/{purchase_order}/send", { "company": company, "purchase_order": purchaseOrder });
    return this._send<PublicApiV1PurchaseOrdersSendResponses[202]>("POST", path, body, config);
  }
}
