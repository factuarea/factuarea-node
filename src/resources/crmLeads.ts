// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmApplyLeadScoreRecalculationData, CrmApplyLeadScoreRecalculationResponses, CrmAssignLeadData, CrmAssignLeadResponses, CrmBulkUpdateLeadsData, CrmBulkUpdateLeadsResponses, CrmChangeLeadStageData, CrmChangeLeadStageResponses, CrmConvertLeadData, CrmConvertLeadResponses, CrmCreateLeadData, CrmCreateLeadResponses, CrmDeleteLeadData, CrmDeleteLeadResponses, CrmDisqualifyLeadData, CrmDisqualifyLeadResponses, CrmExportLeadDataResponses, CrmFindLeadResponses, CrmGetLeadCreateOriginalResponses, CrmGetLeadStatsResponses, CrmPreviewLeadConversionData, CrmPreviewLeadConversionResponses, CrmPreviewLeadErasureData, CrmPreviewLeadErasureResponses, CrmPreviewLeadScoreRecalculationData, CrmPreviewLeadScoreRecalculationResponses, CrmQualifyLeadData, CrmQualifyLeadResponses, CrmRecalculateLeadScoreData, CrmRecalculateLeadScoreResponses, CrmRecordLeadConsentData, CrmRecordLeadConsentResponses, CrmReopenLeadData, CrmReopenLeadResponses, CrmUpdateLeadData, CrmUpdateLeadResponses } from "../generated/types.gen.js";


export class CrmLeadsResource extends BaseResource {
  /** Apply Lead Score Recalculation */
  async crmApplyLeadScoreRecalculation(company: string, run: string, body?: CrmApplyLeadScoreRecalculationData["body"], config?: RequestConfig): Promise<CrmApplyLeadScoreRecalculationResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/lead-score-runs/{run}/apply", { "company": company, "run": run });
    return this._send<CrmApplyLeadScoreRecalculationResponses[200]>("POST", path, body, config);
  }

  /** Assign Lead */
  async crmAssignLead(company: string, lead: string, body?: CrmAssignLeadData["body"], config?: RequestConfig): Promise<CrmAssignLeadResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}/owner", { "company": company, "lead": lead });
    return this._send<CrmAssignLeadResponses[200]>("PATCH", path, body, config);
  }

  /** Bulk Update Leads */
  async crmBulkUpdateLeads(company: string, body?: CrmBulkUpdateLeadsData["body"], config?: RequestConfig): Promise<CrmBulkUpdateLeadsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/bulk", { "company": company });
    return this._send<CrmBulkUpdateLeadsResponses[200]>("POST", path, body, config);
  }

  /** Change Lead Stage */
  async crmChangeLeadStage(company: string, lead: string, body?: CrmChangeLeadStageData["body"], config?: RequestConfig): Promise<CrmChangeLeadStageResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}/stage", { "company": company, "lead": lead });
    return this._send<CrmChangeLeadStageResponses[200]>("PATCH", path, body, config);
  }

  /** Convert Lead */
  async crmConvertLead(company: string, lead: string, body?: CrmConvertLeadData["body"], config?: RequestConfig): Promise<CrmConvertLeadResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}/convert", { "company": company, "lead": lead });
    return this._send<CrmConvertLeadResponses[200]>("POST", path, body, config);
  }

  /** Create Lead */
  async crmCreateLead(company: string, body?: CrmCreateLeadData["body"], config?: RequestConfig): Promise<CrmCreateLeadResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/leads", { "company": company });
    return this._send<CrmCreateLeadResponses[200 | 201]>("POST", path, body, config);
  }

  /** List Leads */
  async crmListLeads(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/leads", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Delete Lead */
  async crmDeleteLead(company: string, lead: string, body?: CrmDeleteLeadData["body"], config?: RequestConfig): Promise<CrmDeleteLeadResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}", { "company": company, "lead": lead });
    return this._send<CrmDeleteLeadResponses[200]>("DELETE", path, body, config);
  }

  /** Find Lead */
  async crmFindLead(company: string, lead: string, config?: RequestConfig): Promise<CrmFindLeadResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}", { "company": company, "lead": lead });
    return this._get<CrmFindLeadResponses[200]>(path, undefined, config);
  }

  /** Update Lead */
  async crmUpdateLead(company: string, lead: string, body?: CrmUpdateLeadData["body"], config?: RequestConfig): Promise<CrmUpdateLeadResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}", { "company": company, "lead": lead });
    return this._send<CrmUpdateLeadResponses[200]>("PATCH", path, body, config);
  }

  /** Disqualify Lead */
  async crmDisqualifyLead(company: string, lead: string, body?: CrmDisqualifyLeadData["body"], config?: RequestConfig): Promise<CrmDisqualifyLeadResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}/disqualify", { "company": company, "lead": lead });
    return this._send<CrmDisqualifyLeadResponses[200]>("POST", path, body, config);
  }

  /** Export Lead Data */
  async crmExportLeadData(company: string, lead: string, config?: RequestConfig): Promise<CrmExportLeadDataResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}/export", { "company": company, "lead": lead });
    return this._get<CrmExportLeadDataResponses[200]>(path, undefined, config);
  }

  /** Find Lead Duplicates */
  async crmFindLeadDuplicates(company: string, lead: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}/duplicates", { "company": company, "lead": lead });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Find Lead Score Recalculation Run */
  async crmFindLeadScoreRecalculationRun(company: string, run: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/lead-score-runs/{run}", { "company": company, "run": run });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Retrieve the original lead creation */
  async crmGetLeadCreateOriginal(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetLeadCreateOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/create/original", { "company": company });
    return this._get<CrmGetLeadCreateOriginalResponses[200]>(path, params, config);
  }

  /** Get Lead History */
  async crmGetLeadHistory(company: string, lead: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}/history", { "company": company, "lead": lead });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Get Lead Stats */
  async crmGetLeadStats(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetLeadStatsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/stats", { "company": company });
    return this._get<CrmGetLeadStatsResponses[200]>(path, params, config);
  }

  /** Preview Lead Conversion */
  async crmPreviewLeadConversion(company: string, lead: string, body?: CrmPreviewLeadConversionData["body"], config?: RequestConfig): Promise<CrmPreviewLeadConversionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}/conversion-preview", { "company": company, "lead": lead });
    return this._send<CrmPreviewLeadConversionResponses[200]>("POST", path, body, config);
  }

  /** Preview Lead Erasure */
  async crmPreviewLeadErasure(company: string, lead: string, body?: CrmPreviewLeadErasureData["body"], config?: RequestConfig): Promise<CrmPreviewLeadErasureResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}/erasure-preview", { "company": company, "lead": lead });
    return this._send<CrmPreviewLeadErasureResponses[200]>("POST", path, body, config);
  }

  /** Preview Lead Score Recalculation */
  async crmPreviewLeadScoreRecalculation(company: string, body?: CrmPreviewLeadScoreRecalculationData["body"], config?: RequestConfig): Promise<CrmPreviewLeadScoreRecalculationResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/lead-score-runs/preview", { "company": company });
    return this._send<CrmPreviewLeadScoreRecalculationResponses[200 | 201]>("POST", path, body, config);
  }

  /** Qualify Lead */
  async crmQualifyLead(company: string, lead: string, body?: CrmQualifyLeadData["body"], config?: RequestConfig): Promise<CrmQualifyLeadResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}/qualify", { "company": company, "lead": lead });
    return this._send<CrmQualifyLeadResponses[200]>("POST", path, body, config);
  }

  /** Recalculate Lead Score */
  async crmRecalculateLeadScore(company: string, lead: string, body?: CrmRecalculateLeadScoreData["body"], config?: RequestConfig): Promise<CrmRecalculateLeadScoreResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}/score/recalculate", { "company": company, "lead": lead });
    return this._send<CrmRecalculateLeadScoreResponses[200]>("POST", path, body, config);
  }

  /** Record Lead Consent */
  async crmRecordLeadConsent(company: string, lead: string, body?: CrmRecordLeadConsentData["body"], config?: RequestConfig): Promise<CrmRecordLeadConsentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}/consents", { "company": company, "lead": lead });
    return this._send<CrmRecordLeadConsentResponses[200]>("POST", path, body, config);
  }

  /** Reopen Lead */
  async crmReopenLead(company: string, lead: string, body?: CrmReopenLeadData["body"], config?: RequestConfig): Promise<CrmReopenLeadResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/leads/{lead}/reopen", { "company": company, "lead": lead });
    return this._send<CrmReopenLeadResponses[200]>("POST", path, body, config);
  }

  /** Search Leads */
  async crmSearchLeads(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/leads/search", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }
}
