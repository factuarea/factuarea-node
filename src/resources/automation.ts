// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { V1CrmSequencesCancelData, V1CrmSequencesEnrolData, V1CrmSequencesEnrolResponses, V1CrmSequencesGetResponses, V1CrmSequencesOriginalEnrolResponses, V1CrmSequencesOriginalSaveResponses, V1CrmSequencesPauseData, V1CrmSequencesPreviewResponses, V1CrmSequencesResumeData, V1CrmSequencesSaveExistingData, V1CrmSequencesSaveExistingResponses, V1CrmSequencesSaveNewData, V1CrmSequencesSaveNewResponses, V1CrmSequencesSavePutData, V1CrmSequencesSavePutResponses } from "../generated/types.gen.js";


export class AutomationResource extends BaseResource {
  /** Cancel CRM sequence */
  async cancel(company: string, enrolment: string, body?: V1CrmSequencesCancelData["body"], config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/crm/crmsequence/enrolments/{enrolment}/cancel", { "company": company, "enrolment": enrolment });
    return this._send<unknown>("PATCH", path, body, config);
  }

  /** Enrol CRM sequence */
  async enrol(company: string, sequence: string, body?: V1CrmSequencesEnrolData["body"], config?: RequestConfig): Promise<V1CrmSequencesEnrolResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsequence/{sequence}/enrolments", { "company": company, "sequence": sequence });
    return this._send<V1CrmSequencesEnrolResponses[200]>("POST", path, body, config);
  }

  /** Original Enrol CRM sequence */
  async originalEnrol(company: string, config?: RequestConfig): Promise<V1CrmSequencesOriginalEnrolResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsequence/enrolments/original", { "company": company });
    return this._get<V1CrmSequencesOriginalEnrolResponses[200]>(path, undefined, config);
  }

  /** Original Save CRM sequence */
  async originalSave(company: string, config?: RequestConfig): Promise<V1CrmSequencesOriginalSaveResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsequence/original", { "company": company });
    return this._get<V1CrmSequencesOriginalSaveResponses[200]>(path, undefined, config);
  }

  /** Get current CRM sequence */
  async get(company: string, sequence: string, config?: RequestConfig): Promise<V1CrmSequencesGetResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsequence/{sequence}", { "company": company, "sequence": sequence });
    return this._get<V1CrmSequencesGetResponses[200]>(path, undefined, config);
  }

  /** Save CRM sequence */
  async saveExisting(company: string, sequence: string, body?: V1CrmSequencesSaveExistingData["body"], config?: RequestConfig): Promise<V1CrmSequencesSaveExistingResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsequence/{sequence}", { "company": company, "sequence": sequence });
    return this._send<V1CrmSequencesSaveExistingResponses[200]>("POST", path, body, config);
  }

  /** Save CRM sequence */
  async savePut(company: string, sequence: string, body?: V1CrmSequencesSavePutData["body"], config?: RequestConfig): Promise<V1CrmSequencesSavePutResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsequence/{sequence}", { "company": company, "sequence": sequence });
    return this._send<V1CrmSequencesSavePutResponses[200]>("PATCH", path, body, config, { idempotent: true });
  }

  /** List CRM sequence */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/crmsequence", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Save CRM sequence */
  async saveNew(company: string, body?: V1CrmSequencesSaveNewData["body"], config?: RequestConfig): Promise<V1CrmSequencesSaveNewResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsequence", { "company": company });
    return this._send<V1CrmSequencesSaveNewResponses[200]>("POST", path, body, config);
  }

  /** Pause CRM sequence */
  async pause(company: string, enrolment: string, body?: V1CrmSequencesPauseData["body"], config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/crm/crmsequence/enrolments/{enrolment}/pause", { "company": company, "enrolment": enrolment });
    return this._send<unknown>("PATCH", path, body, config);
  }

  /** Preview CRM sequence */
  async preview(company: string, sequence: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<V1CrmSequencesPreviewResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crmsequence/{sequence}/preview", { "company": company, "sequence": sequence });
    return this._get<V1CrmSequencesPreviewResponses[200]>(path, params, config);
  }

  /** Resume CRM sequence */
  async resume(company: string, enrolment: string, body?: V1CrmSequencesResumeData["body"], config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/crm/crmsequence/enrolments/{enrolment}/resume", { "company": company, "enrolment": enrolment });
    return this._send<unknown>("PATCH", path, body, config);
  }
}
