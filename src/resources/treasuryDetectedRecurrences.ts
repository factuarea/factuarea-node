// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1TreasuryDetectedRecurrencesDismissResponses, PublicApiV1TreasuryDetectedRecurrencesRestoreResponses } from "../generated/types.gen.js";


export class TreasuryDetectedRecurrencesResource extends BaseResource {
  /** Dismiss a detected recurring outflow */
  async dismiss(company: string, detectedRecurrence: string, config?: RequestConfig): Promise<PublicApiV1TreasuryDetectedRecurrencesDismissResponses[200]> {
    const path = this.buildPath("/companies/{company}/treasury/detected-recurrences/{detected_recurrence}/dismiss", { "company": company, "detected_recurrence": detectedRecurrence });
    return this._send<PublicApiV1TreasuryDetectedRecurrencesDismissResponses[200]>("POST", path, undefined, config);
  }

  /** List detected recurring outflows */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/treasury/detected-recurrences", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Restore a dismissed recurring outflow */
  async restore(company: string, detectedRecurrence: string, config?: RequestConfig): Promise<PublicApiV1TreasuryDetectedRecurrencesRestoreResponses[200]> {
    const path = this.buildPath("/companies/{company}/treasury/detected-recurrences/{detected_recurrence}/restore", { "company": company, "detected_recurrence": detectedRecurrence });
    return this._send<PublicApiV1TreasuryDetectedRecurrencesRestoreResponses[200]>("POST", path, undefined, config);
  }
}
