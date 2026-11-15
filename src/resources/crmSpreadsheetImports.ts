// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1CrmSpreadsheetImportsApplyData, PublicApiV1CrmSpreadsheetImportsApplyOriginalResponses, PublicApiV1CrmSpreadsheetImportsApplyResponses, PublicApiV1CrmSpreadsheetImportsPreviewData, PublicApiV1CrmSpreadsheetImportsPreviewResponses, PublicApiV1CrmSpreadsheetImportsRecoveryPreviewData, PublicApiV1CrmSpreadsheetImportsRecoveryPreviewResponses } from "../generated/types.gen.js";


export class CrmSpreadsheetImportsResource extends BaseResource {
  /** Apply a CRM spreadsheet import */
  async apply(company: string, run: string, body?: PublicApiV1CrmSpreadsheetImportsApplyData["body"], config?: RequestConfig): Promise<PublicApiV1CrmSpreadsheetImportsApplyResponses[202]> {
    const path = this.buildPath("/companies/{company}/crm/imports/{run}/apply", { "company": company, "run": run });
    return this._send<PublicApiV1CrmSpreadsheetImportsApplyResponses[202]>("POST", path, body, config);
  }

  /** Retrieve a CRM spreadsheet import */
  async show(company: string, run: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/imports/{run}", { "company": company, "run": run });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Retrieve the original import apply response */
  async applyOriginal(company: string, run: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1CrmSpreadsheetImportsApplyOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/imports/{run}/apply/original", { "company": company, "run": run });
    return this._get<PublicApiV1CrmSpreadsheetImportsApplyOriginalResponses[200]>(path, params, config);
  }

  /** Preview an import recovery */
  async recoveryPreview(company: string, run: string, body?: PublicApiV1CrmSpreadsheetImportsRecoveryPreviewData["body"], config?: RequestConfig): Promise<PublicApiV1CrmSpreadsheetImportsRecoveryPreviewResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/imports/{run}/recovery-preview", { "company": company, "run": run });
    return this._send<PublicApiV1CrmSpreadsheetImportsRecoveryPreviewResponses[200]>("POST", path, body, config);
  }

  /** Preview a CRM spreadsheet import */
  async preview(company: string, body?: PublicApiV1CrmSpreadsheetImportsPreviewData["body"], config?: RequestConfig): Promise<PublicApiV1CrmSpreadsheetImportsPreviewResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/imports/preview", { "company": company });
    return this._send<PublicApiV1CrmSpreadsheetImportsPreviewResponses[201]>("POST", path, body, config);
  }
}
