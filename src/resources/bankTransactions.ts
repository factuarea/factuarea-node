// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankTransactionsAllocationsResponses, PublicApiV1BankTransactionsCategorizeData, PublicApiV1BankTransactionsCategorizeResponses, PublicApiV1BankTransactionsCreateExpenseData, PublicApiV1BankTransactionsCreateExpenseResponses, PublicApiV1BankTransactionsCreateManualData, PublicApiV1BankTransactionsCreateManualResponses, PublicApiV1BankTransactionsExportData, PublicApiV1BankTransactionsIgnoreResponses, PublicApiV1BankTransactionsReconcileData, PublicApiV1BankTransactionsReconcileResponses, PublicApiV1BankTransactionsReconciliationSuggestionsDismissResponses, PublicApiV1BankTransactionsReconciliationSuggestionsResponses, PublicApiV1BankTransactionsRestoreResponses, PublicApiV1BankTransactionsShowResponses, PublicApiV1BankTransactionsSplitData, PublicApiV1BankTransactionsSplitResponses, PublicApiV1BankTransactionsSuggestCategoriesData, PublicApiV1BankTransactionsSuggestCategoriesResponses, PublicApiV1BankTransactionsSuggestionsResponses, PublicApiV1BankTransactionsUnreconcileData, PublicApiV1BankTransactionsUnreconcileResponses, PublicApiV1BankTransactionsUpdateData, PublicApiV1BankTransactionsUpdateResponses } from "../generated/types.gen.js";


export class BankTransactionsResource extends BaseResource {
  /** Categorize a bank movement */
  async categorize(company: string, bankTransaction: string, body?: PublicApiV1BankTransactionsCategorizeData["body"], config?: RequestConfig): Promise<PublicApiV1BankTransactionsCategorizeResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/categorize", { "company": company, "bank_transaction": bankTransaction });
    return this._send<PublicApiV1BankTransactionsCategorizeResponses[200]>("POST", path, body, config);
  }

  /** Create the expense of a bank movement */
  async createExpense(company: string, bankTransaction: string, body?: PublicApiV1BankTransactionsCreateExpenseData["body"], config?: RequestConfig): Promise<PublicApiV1BankTransactionsCreateExpenseResponses[201]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/create-expense", { "company": company, "bank_transaction": bankTransaction });
    return this._send<PublicApiV1BankTransactionsCreateExpenseResponses[201]>("POST", path, body, config);
  }

  /** Create a manual bank movement */
  async createManual(company: string, body?: PublicApiV1BankTransactionsCreateManualData["body"], config?: RequestConfig): Promise<PublicApiV1BankTransactionsCreateManualResponses[201]> {
    const path = this.buildPath("/companies/{company}/bank-transactions", { "company": company });
    return this._send<PublicApiV1BankTransactionsCreateManualResponses[201]>("POST", path, body, config);
  }

  /** List bank movements */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/bank-transactions", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete a manual bank movement */
  async deleteManual(company: string, bankTransaction: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}", { "company": company, "bank_transaction": bankTransaction });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve a bank movement */
  async show(company: string, bankTransaction: string, config?: RequestConfig): Promise<PublicApiV1BankTransactionsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}", { "company": company, "bank_transaction": bankTransaction });
    return this._get<PublicApiV1BankTransactionsShowResponses[200]>(path, undefined, config);
  }

  /** Update a bank movement */
  async update(company: string, bankTransaction: string, body?: PublicApiV1BankTransactionsUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1BankTransactionsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}", { "company": company, "bank_transaction": bankTransaction });
    return this._send<PublicApiV1BankTransactionsUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Dismiss a reconciliation suggestion */
  async reconciliationSuggestionsDismiss(company: string, bankTransaction: string, suggestion: string, config?: RequestConfig): Promise<PublicApiV1BankTransactionsReconciliationSuggestionsDismissResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/reconciliation-suggestions/{suggestion}/dismiss", { "company": company, "bank_transaction": bankTransaction, "suggestion": suggestion });
    return this._send<PublicApiV1BankTransactionsReconciliationSuggestionsDismissResponses[200]>("POST", path, undefined, config);
  }

  /** Export bank movements */
  async export(company: string, body?: PublicApiV1BankTransactionsExportData["body"], config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/bank-transactions/export", { "company": company });
    return this._binary(path, "POST", undefined, body, config);
  }

  /** List the suggestions of a bank movement */
  async suggestions(company: string, bankTransaction: string, config?: RequestConfig): Promise<PublicApiV1BankTransactionsSuggestionsResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/suggestions", { "company": company, "bank_transaction": bankTransaction });
    return this._get<PublicApiV1BankTransactionsSuggestionsResponses[200]>(path, undefined, config);
  }

  /** Ignore a bank movement */
  async ignore(company: string, bankTransaction: string, config?: RequestConfig): Promise<PublicApiV1BankTransactionsIgnoreResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/ignore", { "company": company, "bank_transaction": bankTransaction });
    return this._send<PublicApiV1BankTransactionsIgnoreResponses[200]>("POST", path, undefined, config);
  }

  /** List the reconciliation suggestions of a bank movement */
  async reconciliationSuggestions(company: string, bankTransaction: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1BankTransactionsReconciliationSuggestionsResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/reconciliation-suggestions", { "company": company, "bank_transaction": bankTransaction });
    return this._get<PublicApiV1BankTransactionsReconciliationSuggestionsResponses[200]>(path, params, config);
  }

  /** List the allocations of a bank movement */
  async allocations(company: string, bankTransaction: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1BankTransactionsAllocationsResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/allocations", { "company": company, "bank_transaction": bankTransaction });
    return this._get<PublicApiV1BankTransactionsAllocationsResponses[200]>(path, params, config);
  }

  /** Reconcile a bank movement */
  async reconcile(company: string, bankTransaction: string, body?: PublicApiV1BankTransactionsReconcileData["body"], config?: RequestConfig): Promise<PublicApiV1BankTransactionsReconcileResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/reconcile", { "company": company, "bank_transaction": bankTransaction });
    return this._send<PublicApiV1BankTransactionsReconcileResponses[200]>("POST", path, body, config);
  }

  /** Restore an ignored bank movement */
  async restore(company: string, bankTransaction: string, config?: RequestConfig): Promise<PublicApiV1BankTransactionsRestoreResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/restore", { "company": company, "bank_transaction": bankTransaction });
    return this._send<PublicApiV1BankTransactionsRestoreResponses[200]>("POST", path, undefined, config);
  }

  /** Split a bank movement */
  async split(company: string, bankTransaction: string, body?: PublicApiV1BankTransactionsSplitData["body"], config?: RequestConfig): Promise<PublicApiV1BankTransactionsSplitResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/split", { "company": company, "bank_transaction": bankTransaction });
    return this._send<PublicApiV1BankTransactionsSplitResponses[200]>("POST", path, body, config);
  }

  /** Suggest categories for bank movements with AI */
  async suggestCategories(company: string, body?: PublicApiV1BankTransactionsSuggestCategoriesData["body"], config?: RequestConfig): Promise<PublicApiV1BankTransactionsSuggestCategoriesResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/suggest-categories", { "company": company });
    return this._send<PublicApiV1BankTransactionsSuggestCategoriesResponses[200]>("POST", path, body, config);
  }

  /** Undo the reconciliation of a bank movement */
  async unreconcile(company: string, bankTransaction: string, body?: PublicApiV1BankTransactionsUnreconcileData["body"], config?: RequestConfig): Promise<PublicApiV1BankTransactionsUnreconcileResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-transactions/{bank_transaction}/unreconcile", { "company": company, "bank_transaction": bankTransaction });
    return this._send<PublicApiV1BankTransactionsUnreconcileResponses[200]>("POST", path, body, config);
  }
}
