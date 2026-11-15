// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CaptureCrmForecastSnapshotData, CaptureCrmForecastSnapshotResponses, CompareCrmForecastSnapshotResponses, CreateCrmForecastAdjustmentData, CreateCrmForecastAdjustmentResponses, CreateCrmForecastPeriodPolicyData, CreateCrmForecastPeriodPolicyResponses, CreateCrmReportDefinitionData, CreateCrmReportDefinitionResponses, ExportCrmInsightsData, ExportCrmInsightsResponses, GetCrmForecastPeriodPolicyResponses, GetCrmForecastResponses, GetCrmReportCatalogResponses, GetCrmReportDefinitionOriginalResponses, GetCrmSalesInsightsResponses, ReviseCrmForecastAdjustmentData, ReviseCrmForecastAdjustmentResponses, SaveCrmReportDefinitionData, SaveCrmReportDefinitionResponses, SetCrmForecastAdjustmentData, SetCrmForecastAdjustmentResponses, SetCrmForecastPeriodPolicyData, SetCrmForecastPeriodPolicyResponses, SetCrmSalesTargetData, SetCrmSalesTargetResponses } from "../generated/types.gen.js";


export class CrmForecastResource extends BaseResource {
  /** Capture a native commercial forecast snapshot */
  async CaptureCrmForecastSnapshot(company: string, body?: CaptureCrmForecastSnapshotData["body"], config?: RequestConfig): Promise<CaptureCrmForecastSnapshotResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/forecast/snapshots", { "company": company });
    return this._send<CaptureCrmForecastSnapshotResponses[201]>("POST", path, body, config);
  }

  /** Compare an original forecast snapshot with its actual cut */
  async CompareCrmForecastSnapshot(company: string, snapshot: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CompareCrmForecastSnapshotResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/forecast/snapshots/{snapshot}/comparison", { "company": company, "snapshot": snapshot });
    return this._get<CompareCrmForecastSnapshotResponses[200]>(path, params, config);
  }

  /** Create a native commercial forecast adjustment */
  async CreateCrmForecastAdjustment(company: string, body?: CreateCrmForecastAdjustmentData["body"], config?: RequestConfig): Promise<CreateCrmForecastAdjustmentResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/forecast/adjustments", { "company": company });
    return this._send<CreateCrmForecastAdjustmentResponses[201]>("POST", path, body, config);
  }

  /** Create a forecast period policy */
  async CreateCrmForecastPeriodPolicy(company: string, body?: CreateCrmForecastPeriodPolicyData["body"], config?: RequestConfig): Promise<CreateCrmForecastPeriodPolicyResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/forecast/period-policies", { "company": company });
    return this._send<CreateCrmForecastPeriodPolicyResponses[201]>("POST", path, body, config);
  }

  /** Create a native draft report definition */
  async CreateCrmReportDefinition(company: string, body?: CreateCrmReportDefinitionData["body"], config?: RequestConfig): Promise<CreateCrmReportDefinitionResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/report-definitions", { "company": company });
    return this._send<CreateCrmReportDefinitionResponses[201]>("POST", path, body, config);
  }

  /** List current authorized CRM report definitions */
  async ListCrmReportDefinitions(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/report-definitions", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Prepare and request the SAME native commercial export */
  async ExportCrmInsights(company: string, body?: ExportCrmInsightsData["body"], config?: RequestConfig): Promise<ExportCrmInsightsResponses[200 | 202]> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/exports", { "company": company });
    return this._send<ExportCrmInsightsResponses[200 | 202]>("POST", path, body, config);
  }

  /** Retrieve the forecast period policy */
  async GetCrmForecastPeriodPolicy(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetCrmForecastPeriodPolicyResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/forecast/period-policy", { "company": company });
    return this._get<GetCrmForecastPeriodPolicyResponses[200]>(path, params, config);
  }

  /** Read the current authorized commercial forecast */
  async GetCrmForecast(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetCrmForecastResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/forecast", { "company": company });
    return this._get<GetCrmForecastResponses[200]>(path, params, config);
  }

  /** List the CRM report catalog */
  async GetCrmReportCatalog(company: string, config?: RequestConfig): Promise<GetCrmReportCatalogResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/report-catalog", { "company": company });
    return this._get<GetCrmReportCatalogResponses[200]>(path, undefined, config);
  }

  /** Recover the persisted report Original without another write */
  async GetCrmReportDefinitionOriginal(company: string, definition: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetCrmReportDefinitionOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/report-definitions/{definition}/original", { "company": company, "definition": definition });
    return this._get<GetCrmReportDefinitionOriginalResponses[200]>(path, params, config);
  }

  /** Read current authorized closed-cohort sales insights */
  async GetCrmSalesInsights(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetCrmSalesInsightsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/funnel", { "company": company });
    return this._get<GetCrmSalesInsightsResponses[200]>(path, params, config);
  }

  /** List native stalled opportunities under current record and field authority */
  async ListStalledOpportunities(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/stalled", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Revise a forecast adjustment */
  async ReviseCrmForecastAdjustment(company: string, adjustment: string, body?: ReviseCrmForecastAdjustmentData["body"], config?: RequestConfig): Promise<ReviseCrmForecastAdjustmentResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/forecast/adjustments/{adjustment}/revisions", { "company": company, "adjustment": adjustment });
    return this._send<ReviseCrmForecastAdjustmentResponses[201]>("POST", path, body, config);
  }

  /** Run a saved governed CRM report */
  async RunCrmReportDefinition(company: string, definition: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/report-definitions/{definition}/result", { "company": company, "definition": definition });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Save an existing governed report definition with native CAS */
  async SaveCrmReportDefinition(company: string, definition: string, body?: SaveCrmReportDefinitionData["body"], config?: RequestConfig): Promise<SaveCrmReportDefinitionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/report-definitions/{definition}", { "company": company, "definition": definition });
    return this._send<SaveCrmReportDefinitionResponses[200]>("PATCH", path, body, config, { idempotent: true });
  }

  /** Modify an existing commercial adjustment with native CAS and Original recovery */
  async SetCrmForecastAdjustment(company: string, adjustment: string, body?: SetCrmForecastAdjustmentData["body"], config?: RequestConfig): Promise<SetCrmForecastAdjustmentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/forecast/adjustments/{adjustment}", { "company": company, "adjustment": adjustment });
    return this._send<SetCrmForecastAdjustmentResponses[200]>("PATCH", path, body, config, { idempotent: true });
  }

  /** Update a forecast period policy */
  async SetCrmForecastPeriodPolicy(company: string, policy: string, body?: SetCrmForecastPeriodPolicyData["body"], config?: RequestConfig): Promise<SetCrmForecastPeriodPolicyResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/forecast/period-policies/{policy}", { "company": company, "policy": policy });
    return this._send<SetCrmForecastPeriodPolicyResponses[200]>("PATCH", path, body, config);
  }

  /** Modify an existing commercial target with native CAS and Original recovery */
  async SetCrmSalesTarget(company: string, target: string, body?: SetCrmSalesTargetData["body"], config?: RequestConfig): Promise<SetCrmSalesTargetResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/crminsights/targets/{target}", { "company": company, "target": target });
    return this._send<SetCrmSalesTargetResponses[200]>("PATCH", path, body, config, { idempotent: true });
  }
}
