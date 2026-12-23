// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1SepaCreditorIdentifiersArchiveResponses, PublicApiV1SepaCreditorIdentifiersCreateData, PublicApiV1SepaCreditorIdentifiersCreateResponses, PublicApiV1SepaCreditorIdentifiersListResponses } from "../generated/types.gen.js";


export class SepaCreditorIdentifiersResource extends BaseResource {
  /** Archive a SEPA creditor identifier */
  async archive(company: string, sepaCreditorIdentifier: string, config?: RequestConfig): Promise<PublicApiV1SepaCreditorIdentifiersArchiveResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-creditor-identifiers/{sepa_creditor_identifier}/archive", { "company": company, "sepa_creditor_identifier": sepaCreditorIdentifier });
    return this._send<PublicApiV1SepaCreditorIdentifiersArchiveResponses[200]>("POST", path, undefined, config);
  }

  /** Create a SEPA creditor identifier */
  async create(company: string, body?: PublicApiV1SepaCreditorIdentifiersCreateData["body"], config?: RequestConfig): Promise<PublicApiV1SepaCreditorIdentifiersCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/sepa-creditor-identifiers", { "company": company });
    return this._send<PublicApiV1SepaCreditorIdentifiersCreateResponses[201]>("POST", path, body, config);
  }

  /** List SEPA creditor identifiers */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1SepaCreditorIdentifiersListResponses[200]> {
    const path = this.buildPath("/companies/{company}/sepa-creditor-identifiers", { "company": company });
    return this._get<PublicApiV1SepaCreditorIdentifiersListResponses[200]>(path, params, config);
  }
}
