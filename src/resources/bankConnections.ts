// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankConnectionsListResponses, PublicApiV1BankConnectionsReauthorizeData, PublicApiV1BankConnectionsReauthorizeResponses, PublicApiV1BankConnectionsRevokeResponses, PublicApiV1BankConnectionsShowResponses, PublicApiV1BankConnectionsSyncResponses } from "../generated/types.gen.js";


export class BankConnectionsResource extends BaseResource {
  /** List bank connections */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, PublicApiV1BankConnectionsListResponses[200]>> {
    const path = this.buildPath("/companies/{company}/bank-connections", { "company": company });
    return this._paginate<unknown, PublicApiV1BankConnectionsListResponses[200]>(path, params, "starting_after", config);
  }

  /** Reauthorize a bank connection */
  async reauthorize(company: string, connection: string, body?: PublicApiV1BankConnectionsReauthorizeData["body"], config?: RequestConfig): Promise<PublicApiV1BankConnectionsReauthorizeResponses[201]> {
    const path = this.buildPath("/companies/{company}/bank-connections/{connection}/reauthorize", { "company": company, "connection": connection });
    return this._send<PublicApiV1BankConnectionsReauthorizeResponses[201]>("POST", path, body, config);
  }

  /** Revoke a bank connection */
  async revoke(company: string, connection: string, config?: RequestConfig): Promise<PublicApiV1BankConnectionsRevokeResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-connections/{connection}/revoke", { "company": company, "connection": connection });
    return this._send<PublicApiV1BankConnectionsRevokeResponses[200]>("POST", path, undefined, config);
  }

  /** Retrieve a bank connection */
  async show(company: string, connection: string, config?: RequestConfig): Promise<PublicApiV1BankConnectionsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-connections/{connection}", { "company": company, "connection": connection });
    return this._get<PublicApiV1BankConnectionsShowResponses[200]>(path, undefined, config);
  }

  /** Synchronize a bank connection now */
  async sync(company: string, connection: string, config?: RequestConfig): Promise<PublicApiV1BankConnectionsSyncResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-connections/{connection}/sync", { "company": company, "connection": connection });
    return this._send<PublicApiV1BankConnectionsSyncResponses[200]>("POST", path, undefined, config);
  }
}
