// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { ArchivePipelineData, ArchivePipelineResponses, ArchivePipelineStageData, ArchivePipelineStageResponses, CreateCrmStagePlaybookData, CreateCrmStagePlaybookResponses, CreatePipelineData, CreatePipelineResponses, FindCrmStagePlaybookResponses, GetPipelineResponses, PreviewStageRemapData, PreviewStageRemapResponses, PublishCrmStagePlaybookData, PublishCrmStagePlaybookResponses, ReorderPipelineStagesData, ReorderPipelineStagesResponses, SaveCrmStagePlaybookData, SaveCrmStagePlaybookResponses, SaveLossReasonData, SaveLossReasonResponses, SavePipelineStageData, SavePipelineStageResponses, SaveStageHealthConfigurationData, SaveStageHealthConfigurationResponses, UpdatePipelineData, UpdatePipelineResponses } from "../generated/types.gen.js";


export class CrmPipelinesResource extends BaseResource {
  /** Archive a stage */
  async archivePipelineStage(company: string, pipeline: string, stage: string, body?: ArchivePipelineStageData["body"], config?: RequestConfig): Promise<ArchivePipelineStageResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}/stages/{stage}/archive", { "company": company, "pipeline": pipeline, "stage": stage });
    return this._send<ArchivePipelineStageResponses[200]>("POST", path, body, config);
  }

  /** Archive a pipeline */
  async archivePipeline(company: string, pipeline: string, body?: ArchivePipelineData["body"], config?: RequestConfig): Promise<ArchivePipelineResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}/archive", { "company": company, "pipeline": pipeline });
    return this._send<ArchivePipelineResponses[200]>("POST", path, body, config);
  }

  /** Create a stage playbook */
  async createCrmStagePlaybook(company: string, stage: string, body?: CreateCrmStagePlaybookData["body"], config?: RequestConfig): Promise<CreateCrmStagePlaybookResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/stages/{stage}/playbook", { "company": company, "stage": stage });
    return this._send<CreateCrmStagePlaybookResponses[201]>("POST", path, body, config);
  }

  /** Get a stage playbook */
  async findCrmStagePlaybook(company: string, stage: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<FindCrmStagePlaybookResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/stages/{stage}/playbook", { "company": company, "stage": stage });
    return this._get<FindCrmStagePlaybookResponses[200]>(path, params, config);
  }

  /** Save a stage playbook */
  async saveCrmStagePlaybook(company: string, stage: string, body?: SaveCrmStagePlaybookData["body"], config?: RequestConfig): Promise<SaveCrmStagePlaybookResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/stages/{stage}/playbook", { "company": company, "stage": stage });
    return this._send<SaveCrmStagePlaybookResponses[200]>("PATCH", path, body, config);
  }

  /** Create a pipeline */
  async createPipeline(company: string, body?: CreatePipelineData["body"], config?: RequestConfig): Promise<CreatePipelineResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines", { "company": company });
    return this._send<CreatePipelineResponses[201]>("POST", path, body, config);
  }

  /** List pipelines */
  async listPipelines(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/pipelines", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Get a pipeline */
  async getPipeline(company: string, pipeline: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetPipelineResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}", { "company": company, "pipeline": pipeline });
    return this._get<GetPipelineResponses[200]>(path, params, config);
  }

  /** Edit a pipeline */
  async updatePipeline(company: string, pipeline: string, body?: UpdatePipelineData["body"], config?: RequestConfig): Promise<UpdatePipelineResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}", { "company": company, "pipeline": pipeline });
    return this._send<UpdatePipelineResponses[200]>("PATCH", path, body, config);
  }

  /** Preview archiving */
  async previewStageRemap(company: string, pipeline: string, body?: PreviewStageRemapData["body"], config?: RequestConfig): Promise<PreviewStageRemapResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}/archive-preview", { "company": company, "pipeline": pipeline });
    return this._send<PreviewStageRemapResponses[200]>("POST", path, body, config);
  }

  /** Publish a stage playbook */
  async publishCrmStagePlaybook(company: string, stage: string, body?: PublishCrmStagePlaybookData["body"], config?: RequestConfig): Promise<PublishCrmStagePlaybookResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/stages/{stage}/playbook/publish", { "company": company, "stage": stage });
    return this._send<PublishCrmStagePlaybookResponses[200]>("POST", path, body, config);
  }

  /** Reorder stages */
  async reorderPipelineStages(company: string, pipeline: string, body?: ReorderPipelineStagesData["body"], config?: RequestConfig): Promise<ReorderPipelineStagesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}/stages/order", { "company": company, "pipeline": pipeline });
    return this._send<ReorderPipelineStagesResponses[200]>("PATCH", path, body, config);
  }

  /** Save a loss reason */
  async saveLossReason(company: string, pipeline: string, body?: SaveLossReasonData["body"], config?: RequestConfig): Promise<SaveLossReasonResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}/loss-reasons/save", { "company": company, "pipeline": pipeline });
    return this._send<SaveLossReasonResponses[200]>("POST", path, body, config);
  }

  /** Save a stage */
  async savePipelineStage(company: string, pipeline: string, body?: SavePipelineStageData["body"], config?: RequestConfig): Promise<SavePipelineStageResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}/stages/save", { "company": company, "pipeline": pipeline });
    return this._send<SavePipelineStageResponses[200]>("POST", path, body, config);
  }

  /** Configure stage health */
  async saveStageHealthConfiguration(company: string, pipeline: string, stage: string, body?: SaveStageHealthConfigurationData["body"], config?: RequestConfig): Promise<SaveStageHealthConfigurationResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/pipelines/{pipeline}/stages/{stage}/health-configuration", { "company": company, "pipeline": pipeline, "stage": stage });
    return this._send<SaveStageHealthConfigurationResponses[200]>("PATCH", path, body, config);
  }
}
