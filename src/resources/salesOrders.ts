// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1SalesOrdersAssignPresentationData, PublicApiV1SalesOrdersAssignPresentationResponses, PublicApiV1SalesOrdersBulkCreateData, PublicApiV1SalesOrdersBulkCreateResponses, PublicApiV1SalesOrdersBulkDeleteData, PublicApiV1SalesOrdersBulkDeleteResponses, PublicApiV1SalesOrdersBulkStatusData, PublicApiV1SalesOrdersBulkStatusResponses, PublicApiV1SalesOrdersBuyerUpdateData, PublicApiV1SalesOrdersBuyerUpdateResponses, PublicApiV1SalesOrdersCancelData, PublicApiV1SalesOrdersCancelResponses, PublicApiV1SalesOrdersCloseResponses, PublicApiV1SalesOrdersConfirmResponses, PublicApiV1SalesOrdersConvertToDeliveryNoteData, PublicApiV1SalesOrdersConvertToDeliveryNoteResponses, PublicApiV1SalesOrdersConvertToDeliveryNotesData, PublicApiV1SalesOrdersConvertToDeliveryNotesResponses, PublicApiV1SalesOrdersConvertToInvoiceData, PublicApiV1SalesOrdersConvertToInvoiceResponses, PublicApiV1SalesOrdersCreateData, PublicApiV1SalesOrdersCreateResponses, PublicApiV1SalesOrdersFindByExternalIdData, PublicApiV1SalesOrdersFindByExternalIdResponses, PublicApiV1SalesOrdersGetPresentationResponses, PublicApiV1SalesOrdersImportResponses, PublicApiV1SalesOrdersImportsShowResponses, PublicApiV1SalesOrdersLinesCreateData, PublicApiV1SalesOrdersLinesCreateResponses, PublicApiV1SalesOrdersLinesDeleteResponses, PublicApiV1SalesOrdersLinesListResponses, PublicApiV1SalesOrdersLinesUpdateData, PublicApiV1SalesOrdersLinesUpdateResponses, PublicApiV1SalesOrdersLinkContactData, PublicApiV1SalesOrdersLinkContactResponses, PublicApiV1SalesOrdersListPresentationsResponses, PublicApiV1SalesOrdersPreviewImportResponses, PublicApiV1SalesOrdersPublicLinkGetResponses, PublicApiV1SalesOrdersPublicLinkRegenerateResponses, PublicApiV1SalesOrdersPublicLinkUpdateData, PublicApiV1SalesOrdersPublicLinkUpdateResponses, PublicApiV1SalesOrdersRevisePresentationData, PublicApiV1SalesOrdersRevisePresentationResponses, PublicApiV1SalesOrdersSendData, PublicApiV1SalesOrdersSendResponses, PublicApiV1SalesOrdersServingPlanResponses, PublicApiV1SalesOrdersShippingAddressUpdateData, PublicApiV1SalesOrdersShippingAddressUpdateResponses, PublicApiV1SalesOrdersShowResponses, PublicApiV1SalesOrdersStatsResponses, PublicApiV1SalesOrdersStatusesResponses, PublicApiV1SalesOrdersUpdateData, PublicApiV1SalesOrdersUpdateResponses } from "../generated/types.gen.js";


export class SalesOrdersLinesResource extends BaseResource {
  /** Add a line to a sales order */
  async create(company: string, salesOrder: string, body?: PublicApiV1SalesOrdersLinesCreateData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersLinesCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/lines", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersLinesCreateResponses[201]>("POST", path, body, config);
  }

  /** List the lines of a sales order */
  async list(company: string, salesOrder: string, config?: RequestConfig): Promise<PublicApiV1SalesOrdersLinesListResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/lines", { "company": company, "sales_order": salesOrder });
    return this._get<PublicApiV1SalesOrdersLinesListResponses[200]>(path, undefined, config);
  }

  /** Delete a line of a sales order */
  async delete(company: string, salesOrder: string, line: string, config?: RequestConfig): Promise<PublicApiV1SalesOrdersLinesDeleteResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/lines/{line}", { "company": company, "sales_order": salesOrder, "line": line });
    return this._send<PublicApiV1SalesOrdersLinesDeleteResponses[200]>("DELETE", path, undefined, config);
  }

  /** Update a line of a sales order */
  async update(company: string, salesOrder: string, line: string, body?: PublicApiV1SalesOrdersLinesUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersLinesUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/lines/{line}", { "company": company, "sales_order": salesOrder, "line": line });
    return this._send<PublicApiV1SalesOrdersLinesUpdateResponses[200]>("PATCH", path, body, config);
  }
}

export class SalesOrdersImportsResource extends BaseResource {
  /** Download sales order import errors */
  async errors(company: string, id: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/sales-orders/imports/{id}/errors.csv", { "company": company, "id": id });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** Retrieve a sales order import */
  async show(company: string, id: string, config?: RequestConfig): Promise<PublicApiV1SalesOrdersImportsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/imports/{id}", { "company": company, "id": id });
    return this._get<PublicApiV1SalesOrdersImportsShowResponses[200]>(path, undefined, config);
  }
}

export class SalesOrdersPublicLinkResource extends BaseResource {
  /** Retrieve a sales order public link */
  async get(company: string, salesOrder: string, config?: RequestConfig): Promise<PublicApiV1SalesOrdersPublicLinkGetResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/public-link", { "company": company, "sales_order": salesOrder });
    return this._get<PublicApiV1SalesOrdersPublicLinkGetResponses[200]>(path, undefined, config);
  }

  /** Update a sales order public link */
  async update(company: string, salesOrder: string, body?: PublicApiV1SalesOrdersPublicLinkUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersPublicLinkUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/public-link", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersPublicLinkUpdateResponses[200]>("PATCH", path, body, config);
  }
}

export class SalesOrdersBuyerResource extends BaseResource {
  /** Update the buyer of a sales order */
  async update(company: string, salesOrder: string, body?: PublicApiV1SalesOrdersBuyerUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersBuyerUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/buyer", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersBuyerUpdateResponses[200]>("PATCH", path, body, config);
  }
}

export class SalesOrdersShippingAddressResource extends BaseResource {
  /** Update the shipping address of a sales order */
  async update(company: string, salesOrder: string, body?: PublicApiV1SalesOrdersShippingAddressUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersShippingAddressUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/shipping-address", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersShippingAddressUpdateResponses[200]>("PATCH", path, body, config);
  }
}

export class SalesOrdersResource extends BaseResource {
  readonly lines: SalesOrdersLinesResource;
  readonly imports: SalesOrdersImportsResource;
  readonly publicLink: SalesOrdersPublicLinkResource;
  readonly buyer: SalesOrdersBuyerResource;
  readonly shippingAddress: SalesOrdersShippingAddressResource;

  constructor(client: HttpClient) {
    super(client);
    this.lines = new SalesOrdersLinesResource(client);
    this.imports = new SalesOrdersImportsResource(client);
    this.publicLink = new SalesOrdersPublicLinkResource(client);
    this.buyer = new SalesOrdersBuyerResource(client);
    this.shippingAddress = new SalesOrdersShippingAddressResource(client);
  }

  /**
   * Assign the sales-order visual template
   * Conditional: pass the `ETag` of the last read as `config.ifMatch`.
   */
  async assignPresentation(company: string, salesOrder: string, body?: PublicApiV1SalesOrdersAssignPresentationData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersAssignPresentationResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/presentation", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersAssignPresentationResponses[200]>("PATCH", path, body, config);
  }

  /** Get the sales-order presentation */
  async getPresentation(company: string, salesOrder: string, config?: RequestConfig): Promise<PublicApiV1SalesOrdersGetPresentationResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/presentation", { "company": company, "sales_order": salesOrder });
    return this._get<PublicApiV1SalesOrdersGetPresentationResponses[200]>(path, undefined, config);
  }

  /** Bulk create sales orders */
  async bulkCreate(company: string, body?: PublicApiV1SalesOrdersBulkCreateData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersBulkCreateResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/bulk-create", { "company": company });
    return this._send<PublicApiV1SalesOrdersBulkCreateResponses[200]>("POST", path, body, config);
  }

  /** Bulk delete sales orders */
  async bulkDelete(company: string, body?: PublicApiV1SalesOrdersBulkDeleteData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersBulkDeleteResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/bulk-delete", { "company": company });
    return this._send<PublicApiV1SalesOrdersBulkDeleteResponses[200]>("POST", path, body, config);
  }

  /** Bulk change sales order status */
  async bulkStatus(company: string, body?: PublicApiV1SalesOrdersBulkStatusData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersBulkStatusResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/bulk-status", { "company": company });
    return this._send<PublicApiV1SalesOrdersBulkStatusResponses[200]>("POST", path, body, config);
  }

  /** Cancel a sales order */
  async cancel(company: string, salesOrder: string, body?: PublicApiV1SalesOrdersCancelData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersCancelResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/cancel", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersCancelResponses[200]>("POST", path, body, config);
  }

  /** Close a sales order */
  async close(company: string, salesOrder: string, config?: RequestConfig): Promise<PublicApiV1SalesOrdersCloseResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/close", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersCloseResponses[200]>("POST", path, undefined, config);
  }

  /** Confirm a sales order */
  async confirm(company: string, salesOrder: string, config?: RequestConfig): Promise<PublicApiV1SalesOrdersConfirmResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/confirm", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersConfirmResponses[200]>("POST", path, undefined, config);
  }

  /** Convert a sales order to a delivery note */
  async convertToDeliveryNote(company: string, salesOrder: string, body?: PublicApiV1SalesOrdersConvertToDeliveryNoteData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersConvertToDeliveryNoteResponses[201]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/convert-to-delivery-note", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersConvertToDeliveryNoteResponses[201]>("POST", path, body, config);
  }

  /** Serve a sales order from several warehouses */
  async convertToDeliveryNotes(company: string, salesOrder: string, body?: PublicApiV1SalesOrdersConvertToDeliveryNotesData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersConvertToDeliveryNotesResponses[201]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/convert-to-delivery-notes", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersConvertToDeliveryNotesResponses[201]>("POST", path, body, config);
  }

  /** Convert a sales order to an invoice */
  async convertToInvoice(company: string, salesOrder: string, body?: PublicApiV1SalesOrdersConvertToInvoiceData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersConvertToInvoiceResponses[201]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/convert-to-invoice", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersConvertToInvoiceResponses[201]>("POST", path, body, config);
  }

  /** Create a sales order */
  async create(company: string, body?: PublicApiV1SalesOrdersCreateData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/sales-orders", { "company": company });
    return this._send<PublicApiV1SalesOrdersCreateResponses[201]>("POST", path, body, config);
  }

  /** List all sales orders */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/sales-orders", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete a sales order */
  async delete(company: string, salesOrder: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}", { "company": company, "sales_order": salesOrder });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve a sales order */
  async show(company: string, salesOrder: string, config?: RequestConfig): Promise<PublicApiV1SalesOrdersShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}", { "company": company, "sales_order": salesOrder });
    return this._get<PublicApiV1SalesOrdersShowResponses[200]>(path, undefined, config);
  }

  /** Update a sales order */
  async update(company: string, salesOrder: string, body?: PublicApiV1SalesOrdersUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Download the sales order import template */
  async importTemplate(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/sales-orders/import/template", { "company": company });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** Download sales order PDF */
  async pdf(company: string, salesOrder: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/pdf", { "company": company, "sales_order": salesOrder });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** Find a sales order by external id */
  async findByExternalId(company: string, body?: PublicApiV1SalesOrdersFindByExternalIdData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersFindByExternalIdResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/find-by-external-id", { "company": company });
    return this._send<PublicApiV1SalesOrdersFindByExternalIdResponses[200]>("POST", path, body, config);
  }

  /** Retrieve the serving plan of a sales order */
  async servingPlan(company: string, salesOrder: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1SalesOrdersServingPlanResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/serving-plan", { "company": company, "sales_order": salesOrder });
    return this._get<PublicApiV1SalesOrdersServingPlanResponses[200]>(path, params, config);
  }

  /** Retrieve sales order stats */
  async stats(company: string, config?: RequestConfig): Promise<PublicApiV1SalesOrdersStatsResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/stats", { "company": company });
    return this._get<PublicApiV1SalesOrdersStatsResponses[200]>(path, undefined, config);
  }

  /** Import sales orders */
  async import(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1SalesOrdersImportResponses[201 | 202]> {
    const path = this.buildPath("/companies/{company}/sales-orders/import", { "company": company });
    return this._sendForm<PublicApiV1SalesOrdersImportResponses[201 | 202]>(path, formData, config);
  }

  /** Link a contact to a sales order */
  async linkContact(company: string, salesOrder: string, body?: PublicApiV1SalesOrdersLinkContactData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersLinkContactResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/link-contact", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersLinkContactResponses[200]>("POST", path, body, config);
  }

  /** List retained sales-order presentations */
  async listPresentations(company: string, salesOrder: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1SalesOrdersListPresentationsResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/presentation-history", { "company": company, "sales_order": salesOrder });
    return this._get<PublicApiV1SalesOrdersListPresentationsResponses[200]>(path, params, config);
  }

  /** List sales order activity */
  async activities(company: string, salesOrder: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/activities", { "company": company, "sales_order": salesOrder });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** List sales order statuses */
  async statuses(company: string, config?: RequestConfig): Promise<PublicApiV1SalesOrdersStatusesResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/statuses", { "company": company });
    return this._get<PublicApiV1SalesOrdersStatusesResponses[200]>(path, undefined, config);
  }

  /** Preview an import of sales orders */
  async previewImport(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1SalesOrdersPreviewImportResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/import/preview", { "company": company });
    return this._sendForm<PublicApiV1SalesOrdersPreviewImportResponses[200]>(path, formData, config);
  }

  /** Regenerate sales order public link */
  async publicLinkRegenerate(company: string, salesOrder: string, config?: RequestConfig): Promise<PublicApiV1SalesOrdersPublicLinkRegenerateResponses[200]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/public-link/regenerate", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersPublicLinkRegenerateResponses[200]>("POST", path, undefined, config);
  }

  /** Create a sales-order presentation revision */
  async revisePresentation(company: string, salesOrder: string, body?: PublicApiV1SalesOrdersRevisePresentationData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersRevisePresentationResponses[201]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/presentation-revisions", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersRevisePresentationResponses[201]>("POST", path, body, config);
  }

  /** Send a sales order */
  async send(company: string, salesOrder: string, body?: PublicApiV1SalesOrdersSendData["body"], config?: RequestConfig): Promise<PublicApiV1SalesOrdersSendResponses[202]> {
    const path = this.buildPath("/companies/{company}/sales-orders/{sales_order}/send", { "company": company, "sales_order": salesOrder });
    return this._send<PublicApiV1SalesOrdersSendResponses[202]>("POST", path, body, config);
  }
}
