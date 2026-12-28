// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1AutomationsCatalogShowResponses, PublicApiV1AutomationsCatalogTriggerFieldsResponses, PublicApiV1AutomationsRulesActivateResponses, PublicApiV1AutomationsRulesCreateData, PublicApiV1AutomationsRulesCreateResponses, PublicApiV1AutomationsRulesDryRunData, PublicApiV1AutomationsRulesDryRunResponses, PublicApiV1AutomationsRulesPauseResponses, PublicApiV1AutomationsRulesShowResponses, PublicApiV1AutomationsRulesUpdateData, PublicApiV1AutomationsRulesUpdateResponses, PublicApiV1AutomationsRulesVersionsShowResponses, PublicApiV1AutomationsRunsReplayResponses, PublicApiV1AutomationsRunsShowResponses, PublicApiV1AutomationsRunsStepsReplayResponses, PublicApiV1AutomationsStatsShowResponses, PublicApiV1AutomationsUsageShowResponses } from "../generated/types.gen.js";


export class AutomationsRulesVersionsResource extends BaseResource {
  /** List the versions of an automation rule */
  async list(company: string, rule: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/automations/rules/{rule}/versions", { "company": company, "rule": rule });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Retrieve a version of an automation rule */
  async show(company: string, rule: string, version: string, config?: RequestConfig): Promise<PublicApiV1AutomationsRulesVersionsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/automations/rules/{rule}/versions/{version}", { "company": company, "rule": rule, "version": version });
    return this._get<PublicApiV1AutomationsRulesVersionsShowResponses[200]>(path, undefined, config);
  }
}

export class AutomationsRulesResource extends BaseResource {
  readonly versions: AutomationsRulesVersionsResource;

  constructor(client: HttpClient) {
    super(client);
    this.versions = new AutomationsRulesVersionsResource(client);
  }

  /** Activate an automation rule */
  async activate(company: string, rule: string, config?: RequestConfig): Promise<PublicApiV1AutomationsRulesActivateResponses[200]> {
    const path = this.buildPath("/companies/{company}/automations/rules/{rule}/activate", { "company": company, "rule": rule });
    return this._send<PublicApiV1AutomationsRulesActivateResponses[200]>("POST", path, undefined, config);
  }

  /** Create an automation rule */
  async create(company: string, body?: PublicApiV1AutomationsRulesCreateData["body"], config?: RequestConfig): Promise<PublicApiV1AutomationsRulesCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/automations/rules", { "company": company });
    return this._send<PublicApiV1AutomationsRulesCreateResponses[201]>("POST", path, body, config);
  }

  /** List your automation rules */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/automations/rules", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete an automation rule */
  async delete(company: string, rule: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/automations/rules/{rule}", { "company": company, "rule": rule });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve an automation rule */
  async show(company: string, rule: string, config?: RequestConfig): Promise<PublicApiV1AutomationsRulesShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/automations/rules/{rule}", { "company": company, "rule": rule });
    return this._get<PublicApiV1AutomationsRulesShowResponses[200]>(path, undefined, config);
  }

  /** Update an automation rule */
  async update(company: string, rule: string, body?: PublicApiV1AutomationsRulesUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1AutomationsRulesUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/automations/rules/{rule}", { "company": company, "rule": rule });
    return this._send<PublicApiV1AutomationsRulesUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Dry-run an automation rule */
  async dryRun(company: string, rule: string, body?: PublicApiV1AutomationsRulesDryRunData["body"], config?: RequestConfig): Promise<PublicApiV1AutomationsRulesDryRunResponses[200]> {
    const path = this.buildPath("/companies/{company}/automations/rules/{rule}/dry-run", { "company": company, "rule": rule });
    return this._send<PublicApiV1AutomationsRulesDryRunResponses[200]>("POST", path, body, config);
  }

  /** Pause an automation rule */
  async pause(company: string, rule: string, config?: RequestConfig): Promise<PublicApiV1AutomationsRulesPauseResponses[200]> {
    const path = this.buildPath("/companies/{company}/automations/rules/{rule}/pause", { "company": company, "rule": rule });
    return this._send<PublicApiV1AutomationsRulesPauseResponses[200]>("POST", path, undefined, config);
  }
}

export class AutomationsCatalogResource extends BaseResource {
  /** Retrieve the automation catalog */
  async show(company: string, config?: RequestConfig): Promise<PublicApiV1AutomationsCatalogShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/automations/catalog", { "company": company });
    return this._get<PublicApiV1AutomationsCatalogShowResponses[200]>(path, undefined, config);
  }

  /** Retrieve the evaluable fields of a trigger */
  async triggerFields(company: string, trigger: string, config?: RequestConfig): Promise<PublicApiV1AutomationsCatalogTriggerFieldsResponses[200]> {
    const path = this.buildPath("/companies/{company}/automations/catalog/triggers/{trigger}/fields", { "company": company, "trigger": trigger });
    return this._get<PublicApiV1AutomationsCatalogTriggerFieldsResponses[200]>(path, undefined, config);
  }
}

export class AutomationsStatsResource extends BaseResource {
  /** Retrieve automation run statistics */
  async show(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1AutomationsStatsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/automations/stats", { "company": company });
    return this._get<PublicApiV1AutomationsStatsShowResponses[200]>(path, params, config);
  }
}

export class AutomationsUsageResource extends BaseResource {
  /** Retrieve automation usage */
  async show(company: string, config?: RequestConfig): Promise<PublicApiV1AutomationsUsageShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/automations/usage", { "company": company });
    return this._get<PublicApiV1AutomationsUsageShowResponses[200]>(path, undefined, config);
  }
}

export class AutomationsRunsStepsResource extends BaseResource {
  /** List the steps of an automation run */
  async list(company: string, run: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/automations/runs/{run}/steps", { "company": company, "run": run });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Replay one step of an automation run */
  async replay(company: string, run: string, stepIndex: string, config?: RequestConfig): Promise<PublicApiV1AutomationsRunsStepsReplayResponses[202]> {
    const path = this.buildPath("/companies/{company}/automations/runs/{run}/steps/{step_index}/replay", { "company": company, "run": run, "step_index": stepIndex });
    return this._send<PublicApiV1AutomationsRunsStepsReplayResponses[202]>("POST", path, undefined, config);
  }
}

export class AutomationsRunsResource extends BaseResource {
  readonly steps: AutomationsRunsStepsResource;

  constructor(client: HttpClient) {
    super(client);
    this.steps = new AutomationsRunsStepsResource(client);
  }

  /** List automation runs */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/automations/runs", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Replay the parked steps of an automation run */
  async replay(company: string, run: string, config?: RequestConfig): Promise<PublicApiV1AutomationsRunsReplayResponses[202]> {
    const path = this.buildPath("/companies/{company}/automations/runs/{run}/replay", { "company": company, "run": run });
    return this._send<PublicApiV1AutomationsRunsReplayResponses[202]>("POST", path, undefined, config);
  }

  /** Retrieve an automation run */
  async show(company: string, run: string, config?: RequestConfig): Promise<PublicApiV1AutomationsRunsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/automations/runs/{run}", { "company": company, "run": run });
    return this._get<PublicApiV1AutomationsRunsShowResponses[200]>(path, undefined, config);
  }
}

export class AutomationsResource extends BaseResource {
  readonly rules: AutomationsRulesResource;
  readonly catalog: AutomationsCatalogResource;
  readonly stats: AutomationsStatsResource;
  readonly usage: AutomationsUsageResource;
  readonly runs: AutomationsRunsResource;

  constructor(client: HttpClient) {
    super(client);
    this.rules = new AutomationsRulesResource(client);
    this.catalog = new AutomationsCatalogResource(client);
    this.stats = new AutomationsStatsResource(client);
    this.usage = new AutomationsUsageResource(client);
    this.runs = new AutomationsRunsResource(client);
  }
}
