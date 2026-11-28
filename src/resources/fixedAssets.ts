// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1FixedAssetsCreateData, PublicApiV1FixedAssetsCreateResponses, PublicApiV1FixedAssetsDisposeData, PublicApiV1FixedAssetsDisposeResponses, PublicApiV1FixedAssetsShowResponses, PublicApiV1FixedAssetsUpdateData, PublicApiV1FixedAssetsUpdateResponses } from "../generated/types.gen.js";


export class FixedAssetsResource extends BaseResource {
  /** Create a fixed asset */
  async create(company: string, body?: PublicApiV1FixedAssetsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1FixedAssetsCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/fixed-assets", { "company": company });
    return this._send<PublicApiV1FixedAssetsCreateResponses[201]>("POST", path, body, config);
  }

  /** List fixed assets */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/fixed-assets", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete a fixed asset */
  async delete(company: string, fixedAsset: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/fixed-assets/{fixed_asset}", { "company": company, "fixed_asset": fixedAsset });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve a fixed asset */
  async show(company: string, fixedAsset: string, config?: RequestConfig): Promise<PublicApiV1FixedAssetsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/fixed-assets/{fixed_asset}", { "company": company, "fixed_asset": fixedAsset });
    return this._get<PublicApiV1FixedAssetsShowResponses[200]>(path, undefined, config);
  }

  /** Update a fixed asset */
  async update(company: string, fixedAsset: string, body?: PublicApiV1FixedAssetsUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1FixedAssetsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/fixed-assets/{fixed_asset}", { "company": company, "fixed_asset": fixedAsset });
    return this._send<PublicApiV1FixedAssetsUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Dispose of a fixed asset */
  async dispose(company: string, fixedAsset: string, body?: PublicApiV1FixedAssetsDisposeData["body"], config?: RequestConfig): Promise<PublicApiV1FixedAssetsDisposeResponses[200]> {
    const path = this.buildPath("/companies/{company}/fixed-assets/{fixed_asset}/dispose", { "company": company, "fixed_asset": fixedAsset });
    return this._send<PublicApiV1FixedAssetsDisposeResponses[200]>("POST", path, body, config);
  }
}
