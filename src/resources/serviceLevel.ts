// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { ConfigureServiceSlaData, ConfigureServiceSlaResponses, GetServiceSlaHistoryResponses, GetServiceSlaStatusResponses, ListServiceCalendarsResponses, PauseServiceSlaData, PauseServiceSlaResponses, ResumeServiceSlaData, ResumeServiceSlaResponses, UpdateServiceCalendarData, UpdateServiceCalendarResponses } from "../generated/types.gen.js";


export class ServiceLevelResource extends BaseResource {
  /** Service SLA: configure */
  async configureServiceSla(company: string, ticket: string, body?: ConfigureServiceSlaData["body"], config?: RequestConfig): Promise<ConfigureServiceSlaResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/sla", { "company": company, "ticket": ticket });
    return this._send<ConfigureServiceSlaResponses[200]>("PATCH", path, body, config);
  }

  /** Service SLA: status */
  async getServiceSlaStatus(company: string, ticket: string, config?: RequestConfig): Promise<GetServiceSlaStatusResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/sla", { "company": company, "ticket": ticket });
    return this._get<GetServiceSlaStatusResponses[200]>(path, undefined, config);
  }

  /** Service SLA: history */
  async getServiceSlaHistory(company: string, ticket: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetServiceSlaHistoryResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/sla/history", { "company": company, "ticket": ticket });
    return this._get<GetServiceSlaHistoryResponses[200]>(path, params, config);
  }

  /** Service SLA: calendars */
  async listServiceCalendars(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<ListServiceCalendarsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-calendars", { "company": company });
    return this._get<ListServiceCalendarsResponses[200]>(path, params, config);
  }

  /** Service SLA: update_calendar */
  async updateServiceCalendar(company: string, body?: UpdateServiceCalendarData["body"], config?: RequestConfig): Promise<UpdateServiceCalendarResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-calendars", { "company": company });
    return this._send<UpdateServiceCalendarResponses[200]>("PATCH", path, body, config);
  }

  /** Service SLA: pause */
  async pauseServiceSla(company: string, ticket: string, body?: PauseServiceSlaData["body"], config?: RequestConfig): Promise<PauseServiceSlaResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/sla/pause", { "company": company, "ticket": ticket });
    return this._send<PauseServiceSlaResponses[200]>("POST", path, body, config);
  }

  /** Service SLA: resume */
  async resumeServiceSla(company: string, ticket: string, body?: ResumeServiceSlaData["body"], config?: RequestConfig): Promise<ResumeServiceSlaResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/service-tickets/{ticket}/sla/resume", { "company": company, "ticket": ticket });
    return this._send<ResumeServiceSlaResponses[200]>("POST", path, body, config);
  }
}
