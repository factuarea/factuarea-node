// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, splitQueryAndConfig, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1PurchaseInvoicesAttachFileResponses, PublicApiV1PurchaseInvoicesBulkDeleteData, PublicApiV1PurchaseInvoicesBulkDeleteResponses, PublicApiV1PurchaseInvoicesBulkStatusData, PublicApiV1PurchaseInvoicesBulkStatusResponses, PublicApiV1PurchaseInvoicesCreateData, PublicApiV1PurchaseInvoicesCreateResponses, PublicApiV1PurchaseInvoicesExpenseCategoriesArchiveResponses, PublicApiV1PurchaseInvoicesExpenseCategoriesCreateData, PublicApiV1PurchaseInvoicesExpenseCategoriesCreateResponses, PublicApiV1PurchaseInvoicesExpenseCategoriesResponses, PublicApiV1PurchaseInvoicesExpenseCategoriesRestoreResponses, PublicApiV1PurchaseInvoicesExpenseCategoriesUpdateData, PublicApiV1PurchaseInvoicesExpenseCategoriesUpdateResponses, PublicApiV1PurchaseInvoicesFindByExternalIdData, PublicApiV1PurchaseInvoicesFindByExternalIdResponses, PublicApiV1PurchaseInvoicesListPaymentsResponses, PublicApiV1PurchaseInvoicesMarkPaidData, PublicApiV1PurchaseInvoicesMarkPaidResponses, PublicApiV1PurchaseInvoicesMatchAcceptData, PublicApiV1PurchaseInvoicesMatchAcceptResponses, PublicApiV1PurchaseInvoicesMatchCandidatesResponses, PublicApiV1PurchaseInvoicesMatchLinkData, PublicApiV1PurchaseInvoicesMatchLinkResponses, PublicApiV1PurchaseInvoicesMatchRejectData, PublicApiV1PurchaseInvoicesMatchRejectResponses, PublicApiV1PurchaseInvoicesMatchShowResponses, PublicApiV1PurchaseInvoicesMatchUnlinkResponses, PublicApiV1PurchaseInvoicesRegisterPaymentData, PublicApiV1PurchaseInvoicesRegisterPaymentResponses, PublicApiV1PurchaseInvoicesRegisterRefundData, PublicApiV1PurchaseInvoicesRegisterRefundResponses, PublicApiV1PurchaseInvoicesShowResponses, PublicApiV1PurchaseInvoicesStatsResponses, PublicApiV1PurchaseInvoicesUpdateData, PublicApiV1PurchaseInvoicesUpdatePaymentData, PublicApiV1PurchaseInvoicesUpdatePaymentResponses, PublicApiV1PurchaseInvoicesUpdateResponses } from "../generated/types.gen.js";


/**
 * A group of operations that is also callable: the listing and the group share
 * their name, so `parent.name(...)` runs the listing and `parent.name.method(...)`
 * the group's methods. Methods and namespaces of the group are bound to it.
 */
function callableGroup<G extends BaseResource, C extends { invoke(...args: never[]): unknown }>(
  group: G,
  caller: C,
): G & C["invoke"] {
  const callable = ((...args: unknown[]): unknown =>
    (caller.invoke as (...args: unknown[]) => unknown).apply(caller, args)) as unknown as G & C["invoke"];
  const names = new Set<string>(Object.keys(group));
  for (
    let proto = Object.getPrototypeOf(group) as object | null;
    proto && proto !== BaseResource.prototype;
    proto = Object.getPrototypeOf(proto) as object | null
  ) {
    for (const name of Object.getOwnPropertyNames(proto)) names.add(name);
  }
  names.delete("constructor");
  const members = group as unknown as Record<string, unknown>;
  for (const name of names) {
    const member = members[name];
    if (typeof member === "function") {
      Object.defineProperty(callable, name, { value: member.bind(group), enumerable: true, configurable: true });
    } else if (member instanceof BaseResource) {
      Object.defineProperty(callable, name, { value: member, enumerable: true, configurable: true });
    }
  }
  return callable;
}

export class PurchaseInvoicesMatchResource extends BaseResource {
  /** Accept the deviation of a purchase invoice match */
  async accept(company: string, purchaseInvoice: string, body?: PublicApiV1PurchaseInvoicesMatchAcceptData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesMatchAcceptResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/match/accept", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._send<PublicApiV1PurchaseInvoicesMatchAcceptResponses[200]>("POST", path, body, config);
  }

  /** Get the three-way match of a purchase invoice */
  async show(company: string, purchaseInvoice: string, config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesMatchShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/match", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._get<PublicApiV1PurchaseInvoicesMatchShowResponses[200]>(path, undefined, config);
  }

  /** Link a purchase invoice to a purchase order */
  async link(company: string, purchaseInvoice: string, body?: PublicApiV1PurchaseInvoicesMatchLinkData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesMatchLinkResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/match/link", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._send<PublicApiV1PurchaseInvoicesMatchLinkResponses[200]>("POST", path, body, config);
  }

  /** List purchase orders a purchase invoice can be linked to */
  async candidates(company: string, purchaseInvoice: string, config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesMatchCandidatesResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/match/candidates", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._get<PublicApiV1PurchaseInvoicesMatchCandidatesResponses[200]>(path, undefined, config);
  }

  /** Reject a purchase invoice match */
  async reject(company: string, purchaseInvoice: string, body?: PublicApiV1PurchaseInvoicesMatchRejectData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesMatchRejectResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/match/reject", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._send<PublicApiV1PurchaseInvoicesMatchRejectResponses[200]>("POST", path, body, config);
  }

  /** Unlink a purchase invoice from its purchase order */
  async unlink(company: string, purchaseInvoice: string, config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesMatchUnlinkResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/match/unlink", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._send<PublicApiV1PurchaseInvoicesMatchUnlinkResponses[200]>("POST", path, undefined, config);
  }
}

export class PurchaseInvoicesExpenseCategoriesResource extends BaseResource {
  /** Archive an expense category */
  async archive(company: string, expenseCategory: string, config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesExpenseCategoriesArchiveResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/expense-categories/{expense_category}/archive", { "company": company, "expense_category": expenseCategory });
    return this._send<PublicApiV1PurchaseInvoicesExpenseCategoriesArchiveResponses[200]>("POST", path, undefined, config);
  }

  /** Create an expense category */
  async create(company: string, body?: PublicApiV1PurchaseInvoicesExpenseCategoriesCreateData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesExpenseCategoriesCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/expense-categories", { "company": company });
    return this._send<PublicApiV1PurchaseInvoicesExpenseCategoriesCreateResponses[201]>("POST", path, body, config);
  }

  /** Restore an expense category */
  async restore(company: string, expenseCategory: string, config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesExpenseCategoriesRestoreResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/expense-categories/{expense_category}/restore", { "company": company, "expense_category": expenseCategory });
    return this._send<PublicApiV1PurchaseInvoicesExpenseCategoriesRestoreResponses[200]>("POST", path, undefined, config);
  }

  /** Rename an expense category */
  async update(company: string, expenseCategory: string, body?: PublicApiV1PurchaseInvoicesExpenseCategoriesUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesExpenseCategoriesUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/expense-categories/{expense_category}", { "company": company, "expense_category": expenseCategory });
    return this._send<PublicApiV1PurchaseInvoicesExpenseCategoriesUpdateResponses[200]>("PATCH", path, body, config);
  }
}

export class PurchaseInvoicesExpenseCategoriesCall extends BaseResource {
  /** List expense categories */
  invoke(company: string, config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesExpenseCategoriesResponses[200]>;
  invoke(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesExpenseCategoriesResponses[200]>;
  async invoke(company: string, paramsOrConfig?: Record<string, unknown> | RequestConfig, config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesExpenseCategoriesResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/expense-categories", { "company": company });
    const args = splitQueryAndConfig(paramsOrConfig, config);
    return this._get<PublicApiV1PurchaseInvoicesExpenseCategoriesResponses[200]>(path, args.params, args.config);
  }
}

/**
 * `expenseCategories(...)` runs the operation public-api.v1.purchase_invoices.expense_categories, and the methods of the group of the same name hang from the same member.
 */
export type PurchaseInvoicesExpenseCategories = PurchaseInvoicesExpenseCategoriesResource & PurchaseInvoicesExpenseCategoriesCall["invoke"];

export class PurchaseInvoicesResource extends BaseResource {
  readonly match: PurchaseInvoicesMatchResource;
  readonly expenseCategories: PurchaseInvoicesExpenseCategories;

  constructor(client: HttpClient) {
    super(client);
    this.match = new PurchaseInvoicesMatchResource(client);
    this.expenseCategories = callableGroup(new PurchaseInvoicesExpenseCategoriesResource(client), new PurchaseInvoicesExpenseCategoriesCall(client));
  }

  /** Attach a file to an expense */
  async attachFile(company: string, purchaseInvoice: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesAttachFileResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/attach-file", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._sendForm<PublicApiV1PurchaseInvoicesAttachFileResponses[200]>(path, formData, config);
  }

  /** Bulk delete expenses */
  async bulkDelete(company: string, body?: PublicApiV1PurchaseInvoicesBulkDeleteData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesBulkDeleteResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/bulk-delete", { "company": company });
    return this._send<PublicApiV1PurchaseInvoicesBulkDeleteResponses[200]>("POST", path, body, config);
  }

  /** Bulk change expense status */
  async bulkStatus(company: string, body?: PublicApiV1PurchaseInvoicesBulkStatusData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesBulkStatusResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/bulk-status", { "company": company });
    return this._send<PublicApiV1PurchaseInvoicesBulkStatusResponses[200]>("POST", path, body, config);
  }

  /** Create an expense */
  async create(company: string, body?: PublicApiV1PurchaseInvoicesCreateData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices", { "company": company });
    return this._send<PublicApiV1PurchaseInvoicesCreateResponses[201]>("POST", path, body, config);
  }

  /** List all expenses */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/purchase-invoices", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete an expense */
  async delete(company: string, purchaseInvoice: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve an expense */
  async show(company: string, purchaseInvoice: string, config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._get<PublicApiV1PurchaseInvoicesShowResponses[200]>(path, undefined, config);
  }

  /** Update an expense */
  async update(company: string, purchaseInvoice: string, body?: PublicApiV1PurchaseInvoicesUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._send<PublicApiV1PurchaseInvoicesUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Remove an expense file */
  async deleteFile(company: string, purchaseInvoice: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/file", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._send<unknown>("DELETE", path, undefined, config);
  }

  /**
   * Download the original expense file
   * Answers with JSON metadata by default; send `config.headers: { Accept: "image/png" }` (or another image type) to get the stored bytes.
   */
  async file(company: string, purchaseInvoice: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/file", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** Download the receipt PDF of an expense payment */
  async paymentReceipt(company: string, purchaseInvoice: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/payment-receipt", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** Find an expense by external ID */
  async findByExternalId(company: string, body?: PublicApiV1PurchaseInvoicesFindByExternalIdData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesFindByExternalIdResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/find-by-external-id", { "company": company });
    return this._send<PublicApiV1PurchaseInvoicesFindByExternalIdResponses[200]>("POST", path, body, config);
  }

  /** Get expense stats */
  async stats(company: string, config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesStatsResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/stats", { "company": company });
    return this._get<PublicApiV1PurchaseInvoicesStatsResponses[200]>(path, undefined, config);
  }

  /** List overdue expenses */
  async overdue(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/overdue", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** List pending expenses */
  async pending(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/pending", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** List expense payments */
  async listPayments(company: string, purchaseInvoice: string, config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesListPaymentsResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/payments", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._get<PublicApiV1PurchaseInvoicesListPaymentsResponses[200]>(path, undefined, config);
  }

  /** Register an expense payment */
  async registerPayment(company: string, purchaseInvoice: string, body?: PublicApiV1PurchaseInvoicesRegisterPaymentData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesRegisterPaymentResponses[201]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/payments", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._send<PublicApiV1PurchaseInvoicesRegisterPaymentResponses[201]>("POST", path, body, config);
  }

  /** Mark expense as paid */
  async markPaid(company: string, purchaseInvoice: string, body?: PublicApiV1PurchaseInvoicesMarkPaidData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesMarkPaidResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/mark-paid", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._send<PublicApiV1PurchaseInvoicesMarkPaidResponses[200]>("POST", path, body, config);
  }

  /** Register an expense refund */
  async registerRefund(company: string, purchaseInvoice: string, body?: PublicApiV1PurchaseInvoicesRegisterRefundData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesRegisterRefundResponses[201]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/refunds", { "company": company, "purchase_invoice": purchaseInvoice });
    return this._send<PublicApiV1PurchaseInvoicesRegisterRefundResponses[201]>("POST", path, body, config);
  }

  /** Edit an expense payment */
  async updatePayment(company: string, purchaseInvoice: string, payment: string, body?: PublicApiV1PurchaseInvoicesUpdatePaymentData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseInvoicesUpdatePaymentResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-invoices/{purchase_invoice}/payments/{payment}", { "company": company, "purchase_invoice": purchaseInvoice, "payment": payment });
    return this._send<PublicApiV1PurchaseInvoicesUpdatePaymentResponses[200]>("PATCH", path, body, config);
  }
}
