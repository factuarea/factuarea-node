// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { ListKnowledgeCategoriesResponses, RecoverKnowledgeCategoryReceiptResponses, SaveKnowledgeCategoryData, SaveKnowledgeCategoryResponses } from "../generated/types.gen.js";


export class CrmKnowledgeCategoriesResource extends BaseResource {
  /** List knowledge categories */
  async listKnowledgeCategories(company: string, config?: RequestConfig): Promise<ListKnowledgeCategoriesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/categories", { "company": company });
    return this._get<ListKnowledgeCategoriesResponses[200]>(path, undefined, config);
  }

  /** Recover the original category receipt */
  async recoverKnowledgeCategoryReceipt(company: string, config?: RequestConfig): Promise<RecoverKnowledgeCategoryReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/categories/receipts/category-save", { "company": company });
    return this._get<RecoverKnowledgeCategoryReceiptResponses[200]>(path, undefined, config);
  }

  /** Save a knowledge category */
  async saveKnowledgeCategory(company: string, body?: SaveKnowledgeCategoryData["body"], config?: RequestConfig): Promise<SaveKnowledgeCategoryResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/categories/save", { "company": company });
    return this._send<SaveKnowledgeCategoryResponses[200 | 201]>("POST", path, body, config);
  }
}
