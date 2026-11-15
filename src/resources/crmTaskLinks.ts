// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmCreateLinkedCrmTaskData, CrmCreateLinkedCrmTaskResponses, CrmGetCrmTaskActionAvailabilityResponses, CrmUnlinkCrmTaskData, CrmUnlinkCrmTaskResponses, CrmUpdateLinkedCrmTaskData, CrmUpdateLinkedCrmTaskResponses } from "../generated/types.gen.js";


export class CrmTaskLinksResource extends BaseResource {
  /** Create and link a canonical task */
  async crmCreateLinkedCrmTask(company: string, body?: CrmCreateLinkedCrmTaskData["body"], config?: RequestConfig): Promise<CrmCreateLinkedCrmTaskResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/task-links", { "company": company });
    return this._send<CrmCreateLinkedCrmTaskResponses[201]>("POST", path, body, config);
  }

  /** List tasks linked to a CRM record */
  async crmListLinkedCrmTasks(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/task-links", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Get the available actions for linked tasks */
  async crmGetCrmTaskActionAvailability(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetCrmTaskActionAvailabilityResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/task-links/availability", { "company": company });
    return this._get<CrmGetCrmTaskActionAvailabilityResponses[200]>(path, params, config);
  }

  /** Unlink a task from a CRM record */
  async crmUnlinkCrmTask(company: string, task: string, link: string, body?: CrmUnlinkCrmTaskData["body"], config?: RequestConfig): Promise<CrmUnlinkCrmTaskResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/task-links/{task}/links/{link}", { "company": company, "task": task, "link": link });
    return this._send<CrmUnlinkCrmTaskResponses[200]>("DELETE", path, body, config);
  }

  /** Edit a linked canonical task */
  async crmUpdateLinkedCrmTask(company: string, task: string, body?: CrmUpdateLinkedCrmTaskData["body"], config?: RequestConfig): Promise<CrmUpdateLinkedCrmTaskResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/task-links/{task}", { "company": company, "task": task });
    return this._send<CrmUpdateLinkedCrmTaskResponses[200]>("PATCH", path, body, config);
  }
}
