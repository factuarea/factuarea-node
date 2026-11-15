// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { AttachCrmMakeWebhookData, AttachCrmMakeWebhookResponses, DetachCrmMakeWebhookResponses, GetCrmMakeWebhookOriginalResponses, PrepareCrmMakeWebhookVerificationData, PrepareCrmMakeWebhookVerificationResponses } from "../generated/types.gen.js";


export class CrmMakeWebhooksResource extends BaseResource {
  /** Attach a Make webhook */
  async attachCrmMakeWebhook(company: string, verificationId: string, body?: AttachCrmMakeWebhookData["body"], config?: RequestConfig): Promise<AttachCrmMakeWebhookResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/make/webhooks/{verification_id}/attach", { "company": company, "verification_id": verificationId });
    return this._send<AttachCrmMakeWebhookResponses[200]>("POST", path, body, config);
  }

  /** Detach a Make webhook */
  async detachCrmMakeWebhook(company: string, verificationId: string, config?: RequestConfig): Promise<DetachCrmMakeWebhookResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/make/webhooks/{verification_id}", { "company": company, "verification_id": verificationId });
    return this._send<DetachCrmMakeWebhookResponses[200]>("DELETE", path, undefined, config);
  }

  /** Retrieve the original Make webhook delivery */
  async getCrmMakeWebhookOriginal(company: string, verificationId: string, receiptId: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetCrmMakeWebhookOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/make/webhooks/{verification_id}/deliveries/{receipt_id}/original", { "company": company, "verification_id": verificationId, "receipt_id": receiptId });
    return this._get<GetCrmMakeWebhookOriginalResponses[200]>(path, params, config);
  }

  /** Prepare a Make webhook verification */
  async prepareCrmMakeWebhookVerification(company: string, body?: PrepareCrmMakeWebhookVerificationData["body"], config?: RequestConfig): Promise<PrepareCrmMakeWebhookVerificationResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/make/webhooks/preparations", { "company": company });
    return this._send<PrepareCrmMakeWebhookVerificationResponses[201]>("POST", path, body, config);
  }
}
