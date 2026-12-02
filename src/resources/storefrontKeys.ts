// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1StorefrontKeysCreateData, PublicApiV1StorefrontKeysCreateResponses, PublicApiV1StorefrontKeysRevokeData, PublicApiV1StorefrontKeysRevokeResponses, PublicApiV1StorefrontKeysRotateSecretResponses, PublicApiV1StorefrontKeysScopesResponses, PublicApiV1StorefrontKeysShowResponses, PublicApiV1StorefrontKeysUpdateData, PublicApiV1StorefrontKeysUpdateResponses } from "../generated/types.gen.js";


export class StorefrontKeysResource extends BaseResource {
  /** Create a publishable storefront key */
  async create(company: string, body?: PublicApiV1StorefrontKeysCreateData["body"], config?: RequestConfig): Promise<PublicApiV1StorefrontKeysCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/storefront-keys", { "company": company });
    return this._send<PublicApiV1StorefrontKeysCreateResponses[201]>("POST", path, body, config);
  }

  /** List publishable storefront keys */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/storefront-keys", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** List assignable storefront key scopes */
  async scopes(company: string, config?: RequestConfig): Promise<PublicApiV1StorefrontKeysScopesResponses[200]> {
    const path = this.buildPath("/companies/{company}/storefront-keys/scopes", { "company": company });
    return this._get<PublicApiV1StorefrontKeysScopesResponses[200]>(path, undefined, config);
  }

  /** Revoke a publishable storefront key */
  async revoke(company: string, storefrontKey: string, body?: PublicApiV1StorefrontKeysRevokeData["body"], config?: RequestConfig): Promise<PublicApiV1StorefrontKeysRevokeResponses[200]> {
    const path = this.buildPath("/companies/{company}/storefront-keys/{storefront_key}/revoke", { "company": company, "storefront_key": storefrontKey });
    return this._send<PublicApiV1StorefrontKeysRevokeResponses[200]>("POST", path, body, config);
  }

  /** Rotate a storefront key secret */
  async rotateSecret(company: string, storefrontKey: string, config?: RequestConfig): Promise<PublicApiV1StorefrontKeysRotateSecretResponses[200]> {
    const path = this.buildPath("/companies/{company}/storefront-keys/{storefront_key}/rotate-secret", { "company": company, "storefront_key": storefrontKey });
    return this._send<PublicApiV1StorefrontKeysRotateSecretResponses[200]>("POST", path, undefined, config);
  }

  /** Retrieve a publishable storefront key */
  async show(company: string, storefrontKey: string, config?: RequestConfig): Promise<PublicApiV1StorefrontKeysShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/storefront-keys/{storefront_key}", { "company": company, "storefront_key": storefrontKey });
    return this._get<PublicApiV1StorefrontKeysShowResponses[200]>(path, undefined, config);
  }

  /** Update a publishable storefront key */
  async update(company: string, storefrontKey: string, body?: PublicApiV1StorefrontKeysUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1StorefrontKeysUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/storefront-keys/{storefront_key}", { "company": company, "storefront_key": storefrontKey });
    return this._send<PublicApiV1StorefrontKeysUpdateResponses[200]>("PATCH", path, body, config);
  }
}
