// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankDetectionFindingsConfirmData, PublicApiV1BankDetectionFindingsConfirmResponses, PublicApiV1BankDetectionFindingsDismissResponses, PublicApiV1BankDetectionFindingsListResponses, PublicApiV1BankDetectionFindingsShowResponses } from "../generated/types.gen.js";


export class BankDetectionFindingsResource extends BaseResource {
  /** Confirm a bank detection finding */
  async confirm(company: string, finding: string, body?: PublicApiV1BankDetectionFindingsConfirmData["body"], config?: RequestConfig): Promise<PublicApiV1BankDetectionFindingsConfirmResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-detection-findings/{finding}/confirm", { "company": company, "finding": finding });
    return this._send<PublicApiV1BankDetectionFindingsConfirmResponses[200]>("POST", path, body, config);
  }

  /** Dismiss a bank detection finding */
  async dismiss(company: string, finding: string, config?: RequestConfig): Promise<PublicApiV1BankDetectionFindingsDismissResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-detection-findings/{finding}/dismiss", { "company": company, "finding": finding });
    return this._send<PublicApiV1BankDetectionFindingsDismissResponses[200]>("POST", path, undefined, config);
  }

  /** List bank detection findings */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, PublicApiV1BankDetectionFindingsListResponses[200]>> {
    const path = this.buildPath("/companies/{company}/bank-detection-findings", { "company": company });
    return this._paginate<unknown, PublicApiV1BankDetectionFindingsListResponses[200]>(path, params, "starting_after", config);
  }

  /** Retrieve a bank detection finding */
  async show(company: string, finding: string, config?: RequestConfig): Promise<PublicApiV1BankDetectionFindingsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-detection-findings/{finding}", { "company": company, "finding": finding });
    return this._get<PublicApiV1BankDetectionFindingsShowResponses[200]>(path, undefined, config);
  }
}
