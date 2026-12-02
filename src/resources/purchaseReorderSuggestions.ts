// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1PurchaseReorderSuggestionsAcceptData, PublicApiV1PurchaseReorderSuggestionsAcceptResponses, PublicApiV1PurchaseReorderSuggestionsListResponses, PublicApiV1PurchaseReorderSuggestionsPreviewData, PublicApiV1PurchaseReorderSuggestionsPreviewResponses } from "../generated/types.gen.js";


export class PurchaseReorderSuggestionsResource extends BaseResource {
  /** Accept a reorder suggestion */
  async accept(company: string, body?: PublicApiV1PurchaseReorderSuggestionsAcceptData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseReorderSuggestionsAcceptResponses[201]> {
    const path = this.buildPath("/companies/{company}/purchase-reorder-suggestions/accept", { "company": company });
    return this._send<PublicApiV1PurchaseReorderSuggestionsAcceptResponses[201]>("POST", path, body, config);
  }

  /** List reorder suggestions */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1PurchaseReorderSuggestionsListResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-reorder-suggestions", { "company": company });
    return this._get<PublicApiV1PurchaseReorderSuggestionsListResponses[200]>(path, params, config);
  }

  /** Preview the drafts of a reorder acceptance */
  async preview(company: string, body?: PublicApiV1PurchaseReorderSuggestionsPreviewData["body"], config?: RequestConfig): Promise<PublicApiV1PurchaseReorderSuggestionsPreviewResponses[200]> {
    const path = this.buildPath("/companies/{company}/purchase-reorder-suggestions/preview", { "company": company });
    return this._send<PublicApiV1PurchaseReorderSuggestionsPreviewResponses[200]>("POST", path, body, config);
  }
}
