// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmConfigurationApplyPackData, CrmConfigurationApplyPackResponses, CrmConfigurationArchiveFieldDefinitionData, CrmConfigurationArchiveFieldDefinitionResponses, CrmConfigurationCreateCrmScoringPolicyData, CrmConfigurationCreateCrmScoringPolicyResponses, CrmConfigurationEnableContactLifecycleData, CrmConfigurationEnableContactLifecycleResponses, CrmConfigurationExportCrmFieldValuesResponses, CrmConfigurationGetCrmFieldValuesResponses, CrmConfigurationGetOriginalPackReceiptData, CrmConfigurationGetOriginalPackReceiptResponses, CrmConfigurationGetPackConflictsData, CrmConfigurationGetPackConflictsResponses, CrmConfigurationGetPackPlanData, CrmConfigurationGetPackPlanResponses, CrmConfigurationPreviewCrmFieldValuesData, CrmConfigurationPreviewCrmFieldValuesResponses, CrmConfigurationPreviewPackData, CrmConfigurationPreviewPackResponses, CrmConfigurationPublishCrmScoringPolicyData, CrmConfigurationPublishCrmScoringPolicyResponses, CrmConfigurationReplaceCrmFieldValuesData, CrmConfigurationReplaceCrmFieldValuesResponses, CrmConfigurationSaveCrmScoringPolicyData, CrmConfigurationSaveCrmScoringPolicyResponses, CrmConfigurationSaveFieldDefinitionData, CrmConfigurationSaveFieldDefinitionResponses, CrmConfigurationSaveFieldOptionData, CrmConfigurationSaveFieldOptionResponses, CrmConfigurationSaveTaxonomyData, CrmConfigurationSaveTaxonomyResponses, CrmConfigurationSaveTaxonomyTermData, CrmConfigurationSaveTaxonomyTermResponses, CrmConfigurationSimulateCrmScoringPolicyData, CrmConfigurationSimulateCrmScoringPolicyResponses, CrmConfigurationUndoPackInstallationData, CrmConfigurationUndoPackInstallationResponses } from "../generated/types.gen.js";


export class CrmConfigurationResource extends BaseResource {
  /** ApplyPack */
  async crmConfigurationApplyPack(company: string, plan: string, body?: CrmConfigurationApplyPackData["body"], config?: RequestConfig): Promise<CrmConfigurationApplyPackResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/pack-plans/{plan}/apply", { "company": company, "plan": plan });
    return this._send<CrmConfigurationApplyPackResponses[200]>("POST", path, body, config);
  }

  /** ArchiveFieldDefinition */
  async crmConfigurationArchiveFieldDefinition(company: string, id: string, body?: CrmConfigurationArchiveFieldDefinitionData["body"], config?: RequestConfig): Promise<CrmConfigurationArchiveFieldDefinitionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/field-definitions/{id}/archive", { "company": company, "id": id });
    return this._send<CrmConfigurationArchiveFieldDefinitionResponses[200]>("POST", path, body, config);
  }

  /** CreateCrmScoringPolicy */
  async crmConfigurationCreateCrmScoringPolicy(company: string, body?: CrmConfigurationCreateCrmScoringPolicyData["body"], config?: RequestConfig): Promise<CrmConfigurationCreateCrmScoringPolicyResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/scoring-policies", { "company": company });
    return this._send<CrmConfigurationCreateCrmScoringPolicyResponses[201]>("POST", path, body, config);
  }

  /** ListCrmScoringPolicies */
  async crmConfigurationListCrmScoringPolicies(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/scoring-policies", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** EnableContactLifecycle */
  async crmConfigurationEnableContactLifecycle(company: string, body?: CrmConfigurationEnableContactLifecycleData["body"], config?: RequestConfig): Promise<CrmConfigurationEnableContactLifecycleResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/contact-lifecycle", { "company": company });
    return this._send<CrmConfigurationEnableContactLifecycleResponses[200 | 201]>("POST", path, body, config);
  }

  /** ExportCrmFieldValues */
  async crmConfigurationExportCrmFieldValues(company: string, id: string, scope: string, config?: RequestConfig): Promise<CrmConfigurationExportCrmFieldValuesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/values/{scope}/{id}/export", { "company": company, "id": id, "scope": scope });
    return this._get<CrmConfigurationExportCrmFieldValuesResponses[200]>(path, undefined, config);
  }

  /** GetCrmFieldValues */
  async crmConfigurationGetCrmFieldValues(company: string, id: string, scope: string, config?: RequestConfig): Promise<CrmConfigurationGetCrmFieldValuesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/values/{scope}/{id}", { "company": company, "id": id, "scope": scope });
    return this._get<CrmConfigurationGetCrmFieldValuesResponses[200]>(path, undefined, config);
  }

  /** ReplaceCrmFieldValues */
  async crmConfigurationReplaceCrmFieldValues(company: string, id: string, scope: string, body?: CrmConfigurationReplaceCrmFieldValuesData["body"], config?: RequestConfig): Promise<CrmConfigurationReplaceCrmFieldValuesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/values/{scope}/{id}", { "company": company, "id": id, "scope": scope });
    return this._send<CrmConfigurationReplaceCrmFieldValuesResponses[200]>("PATCH", path, body, config);
  }

  /** GetCrmOptions */
  async crmConfigurationGetCrmOptions(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/configuration/options", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** GetPackConflicts */
  async crmConfigurationGetPackConflicts(company: string, plan: string, body?: CrmConfigurationGetPackConflictsData["body"], config?: RequestConfig): Promise<CrmConfigurationGetPackConflictsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/pack-plans/{plan}/conflicts", { "company": company, "plan": plan });
    return this._send<CrmConfigurationGetPackConflictsResponses[200]>("POST", path, body, config);
  }

  /** GetPackPlan */
  async crmConfigurationGetPackPlan(company: string, plan: string, body?: CrmConfigurationGetPackPlanData["body"], config?: RequestConfig): Promise<CrmConfigurationGetPackPlanResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/pack-plans/{plan}/read", { "company": company, "plan": plan });
    return this._send<CrmConfigurationGetPackPlanResponses[200]>("POST", path, body, config);
  }

  /** GetOriginalPackReceipt */
  async crmConfigurationGetOriginalPackReceipt(company: string, body?: CrmConfigurationGetOriginalPackReceiptData["body"], config?: RequestConfig): Promise<CrmConfigurationGetOriginalPackReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/pack-original-receipts/read", { "company": company });
    return this._send<CrmConfigurationGetOriginalPackReceiptResponses[200]>("POST", path, body, config);
  }

  /** ListCrmConfiguration */
  async crmConfigurationListCrmConfiguration(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/configuration", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** ListPacks */
  async crmConfigurationListPacks(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/configuration/packs", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** PreviewCrmFieldValues */
  async crmConfigurationPreviewCrmFieldValues(company: string, body?: CrmConfigurationPreviewCrmFieldValuesData["body"], config?: RequestConfig): Promise<CrmConfigurationPreviewCrmFieldValuesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/values/preview", { "company": company });
    return this._send<CrmConfigurationPreviewCrmFieldValuesResponses[200]>("POST", path, body, config);
  }

  /** PreviewPack */
  async crmConfigurationPreviewPack(company: string, pack: string, body?: CrmConfigurationPreviewPackData["body"], config?: RequestConfig): Promise<CrmConfigurationPreviewPackResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/packs/{pack}/preview", { "company": company, "pack": pack });
    return this._send<CrmConfigurationPreviewPackResponses[200]>("POST", path, body, config);
  }

  /** PublishCrmScoringPolicy */
  async crmConfigurationPublishCrmScoringPolicy(company: string, policy: string, body?: CrmConfigurationPublishCrmScoringPolicyData["body"], config?: RequestConfig): Promise<CrmConfigurationPublishCrmScoringPolicyResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/scoring-policies/{policy}/publish", { "company": company, "policy": policy });
    return this._send<CrmConfigurationPublishCrmScoringPolicyResponses[200]>("POST", path, body, config);
  }

  /** SaveCrmScoringPolicy */
  async crmConfigurationSaveCrmScoringPolicy(company: string, policy: string, body?: CrmConfigurationSaveCrmScoringPolicyData["body"], config?: RequestConfig): Promise<CrmConfigurationSaveCrmScoringPolicyResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/scoring-policies/{policy}", { "company": company, "policy": policy });
    return this._send<CrmConfigurationSaveCrmScoringPolicyResponses[200]>("PATCH", path, body, config);
  }

  /** SaveFieldDefinition */
  async crmConfigurationSaveFieldDefinition(company: string, body?: CrmConfigurationSaveFieldDefinitionData["body"], config?: RequestConfig): Promise<CrmConfigurationSaveFieldDefinitionResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/field-definitions/save", { "company": company });
    return this._send<CrmConfigurationSaveFieldDefinitionResponses[200 | 201]>("POST", path, body, config);
  }

  /** SaveFieldOption */
  async crmConfigurationSaveFieldOption(company: string, body?: CrmConfigurationSaveFieldOptionData["body"], config?: RequestConfig): Promise<CrmConfigurationSaveFieldOptionResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/field-options/save", { "company": company });
    return this._send<CrmConfigurationSaveFieldOptionResponses[200 | 201]>("POST", path, body, config);
  }

  /** SaveTaxonomyTerm */
  async crmConfigurationSaveTaxonomyTerm(company: string, body?: CrmConfigurationSaveTaxonomyTermData["body"], config?: RequestConfig): Promise<CrmConfigurationSaveTaxonomyTermResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/taxonomy-terms/save", { "company": company });
    return this._send<CrmConfigurationSaveTaxonomyTermResponses[200 | 201]>("POST", path, body, config);
  }

  /** SaveTaxonomy */
  async crmConfigurationSaveTaxonomy(company: string, body?: CrmConfigurationSaveTaxonomyData["body"], config?: RequestConfig): Promise<CrmConfigurationSaveTaxonomyResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/taxonomies/save", { "company": company });
    return this._send<CrmConfigurationSaveTaxonomyResponses[200 | 201]>("POST", path, body, config);
  }

  /** SimulateCrmScoringPolicy */
  async crmConfigurationSimulateCrmScoringPolicy(company: string, policy: string, body?: CrmConfigurationSimulateCrmScoringPolicyData["body"], config?: RequestConfig): Promise<CrmConfigurationSimulateCrmScoringPolicyResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/scoring-policies/{policy}/simulate", { "company": company, "policy": policy });
    return this._send<CrmConfigurationSimulateCrmScoringPolicyResponses[200]>("POST", path, body, config);
  }

  /** UndoPackInstallation */
  async crmConfigurationUndoPackInstallation(company: string, installation: string, body?: CrmConfigurationUndoPackInstallationData["body"], config?: RequestConfig): Promise<CrmConfigurationUndoPackInstallationResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/configuration/pack-installations/{installation}/undo", { "company": company, "installation": installation });
    return this._send<CrmConfigurationUndoPackInstallationResponses[200]>("POST", path, body, config);
  }
}
