// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1CrmPublicHelpCenterGetResponses, PublicApiV1CrmPublicHelpCenterPublishData, PublicApiV1CrmPublicHelpCenterPublishResponses, PublicApiV1CrmPublicHelpCenterReceiptPublishResponses, PublicApiV1CrmPublicHelpCenterReceiptUnpublishResponses, PublicApiV1CrmPublicHelpCenterUnpublishData, PublicApiV1CrmPublicHelpCenterUnpublishResponses } from "../generated/types.gen.js";


export class CrmPublicHelpCenterResource extends BaseResource {
  /** Get current help center administration */
  async get(company: string, config?: RequestConfig): Promise<PublicApiV1CrmPublicHelpCenterGetResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/public-help-center", { "company": company });
    return this._get<PublicApiV1CrmPublicHelpCenterGetResponses[200]>(path, undefined, config);
  }

  /** Recover the original publish receipt */
  async receiptPublish(company: string, config?: RequestConfig): Promise<PublicApiV1CrmPublicHelpCenterReceiptPublishResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/public-help-center/receipts/publish", { "company": company });
    return this._get<PublicApiV1CrmPublicHelpCenterReceiptPublishResponses[200]>(path, undefined, config);
  }

  /** Recover the original unpublish receipt */
  async receiptUnpublish(company: string, config?: RequestConfig): Promise<PublicApiV1CrmPublicHelpCenterReceiptUnpublishResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/public-help-center/receipts/unpublish", { "company": company });
    return this._get<PublicApiV1CrmPublicHelpCenterReceiptUnpublishResponses[200]>(path, undefined, config);
  }

  /** Publish the help center with its original intent */
  async publish(company: string, body?: PublicApiV1CrmPublicHelpCenterPublishData["body"], config?: RequestConfig): Promise<PublicApiV1CrmPublicHelpCenterPublishResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/public-help-center/publish", { "company": company });
    return this._send<PublicApiV1CrmPublicHelpCenterPublishResponses[200 | 201]>("POST", path, body, config);
  }

  /** Withdraw the help center with its original intent */
  async unpublish(company: string, center: string, body?: PublicApiV1CrmPublicHelpCenterUnpublishData["body"], config?: RequestConfig): Promise<PublicApiV1CrmPublicHelpCenterUnpublishResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/public-help-center/{center}/unpublish", { "company": company, "center": center });
    return this._send<PublicApiV1CrmPublicHelpCenterUnpublishResponses[200]>("POST", path, body, config);
  }
}
