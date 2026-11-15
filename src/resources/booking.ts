// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CreateBookingServiceData, CreateBookingServiceResponses, GetBookingSequenceStopDecisionResponses, GetBookingServiceResponses, RecoverBookingServiceReceiptData, RecoverBookingServiceReceiptResponses, SaveBookingServiceData, SaveBookingServiceResponses } from "../generated/types.gen.js";


export class BookingResource extends BaseResource {
  /** Retrieve a booking sequence stop decision */
  async getBookingSequenceStopDecision(company: string, booking: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetBookingSequenceStopDecisionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/booking/bookings/{booking}/sequence-stop-decision", { "company": company, "booking": booking });
    return this._get<GetBookingSequenceStopDecisionResponses[200]>(path, params, config);
  }

  /** Retrieve a booking service */
  async getBookingService(company: string, service: string, config?: RequestConfig): Promise<GetBookingServiceResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/booking/services/{service}", { "company": company, "service": service });
    return this._get<GetBookingServiceResponses[200]>(path, undefined, config);
  }

  /** Polymorphic: create without `{service}` and save with `{service}`, which reads `$request->target()` */
  async saveBookingService(company: string, service: string, body?: SaveBookingServiceData["body"], config?: RequestConfig): Promise<SaveBookingServiceResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/booking/services/{service}", { "company": company, "service": service });
    return this._send<SaveBookingServiceResponses[200]>("PATCH", path, body, config, { idempotent: true });
  }

  /** List booking services */
  async listBookingServices(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/booking/services", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Polymorphic: create without `{service}` and save with `{service}`, which reads `$request->target()` */
  async createBookingService(company: string, body?: CreateBookingServiceData["body"], config?: RequestConfig): Promise<CreateBookingServiceResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/booking/services", { "company": company });
    return this._send<CreateBookingServiceResponses[201]>("POST", path, body, config);
  }

  /** List bookings */
  async listBookings(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/booking/bookings", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Recover a booking service receipt */
  async recoverBookingServiceReceipt(company: string, service: string, body?: RecoverBookingServiceReceiptData["body"], config?: RequestConfig): Promise<RecoverBookingServiceReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/booking/services/receipts/{service}", { "company": company, "service": service });
    return this._send<RecoverBookingServiceReceiptResponses[200]>("POST", path, body, config);
  }
}
