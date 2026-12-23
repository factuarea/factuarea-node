// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1TreasuryScheduledItemsCreateData, PublicApiV1TreasuryScheduledItemsCreateResponses, PublicApiV1TreasuryScheduledItemsListResponses, PublicApiV1TreasuryScheduledItemsShowResponses, PublicApiV1TreasuryScheduledItemsUpdateData, PublicApiV1TreasuryScheduledItemsUpdateResponses } from "../generated/types.gen.js";


export class TreasuryScheduledItemsResource extends BaseResource {
  /** Create a scheduled treasury item */
  async create(company: string, body?: PublicApiV1TreasuryScheduledItemsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1TreasuryScheduledItemsCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/treasury/scheduled-items", { "company": company });
    return this._send<PublicApiV1TreasuryScheduledItemsCreateResponses[201]>("POST", path, body, config);
  }

  /** List scheduled treasury items */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, PublicApiV1TreasuryScheduledItemsListResponses[200]>> {
    const path = this.buildPath("/companies/{company}/treasury/scheduled-items", { "company": company });
    return this._paginate<unknown, PublicApiV1TreasuryScheduledItemsListResponses[200]>(path, params, "starting_after", config);
  }

  /** Delete a scheduled treasury item */
  async delete(company: string, scheduledItem: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/treasury/scheduled-items/{scheduled_item}", { "company": company, "scheduled_item": scheduledItem });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve a scheduled treasury item */
  async show(company: string, scheduledItem: string, config?: RequestConfig): Promise<PublicApiV1TreasuryScheduledItemsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/treasury/scheduled-items/{scheduled_item}", { "company": company, "scheduled_item": scheduledItem });
    return this._get<PublicApiV1TreasuryScheduledItemsShowResponses[200]>(path, undefined, config);
  }

  /** Update a scheduled treasury item */
  async update(company: string, scheduledItem: string, body?: PublicApiV1TreasuryScheduledItemsUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1TreasuryScheduledItemsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/treasury/scheduled-items/{scheduled_item}", { "company": company, "scheduled_item": scheduledItem });
    return this._send<PublicApiV1TreasuryScheduledItemsUpdateResponses[200]>("PATCH", path, body, config);
  }
}
