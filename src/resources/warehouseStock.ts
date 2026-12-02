// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1WarehouseStockImportResponses, PublicApiV1WarehouseStockImportsShowResponses, PublicApiV1WarehouseStockPreviewImportResponses } from "../generated/types.gen.js";


export class WarehouseStockImportsResource extends BaseResource {
  /** Download warehouse stock import errors */
  async errors(company: string, id: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/warehouse-stock/imports/{id}/errors.csv", { "company": company, "id": id });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** Retrieve a warehouse stock import */
  async show(company: string, id: string, config?: RequestConfig): Promise<PublicApiV1WarehouseStockImportsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/warehouse-stock/imports/{id}", { "company": company, "id": id });
    return this._get<PublicApiV1WarehouseStockImportsShowResponses[200]>(path, undefined, config);
  }
}

export class WarehouseStockResource extends BaseResource {
  readonly imports: WarehouseStockImportsResource;

  constructor(client: HttpClient) {
    super(client);
    this.imports = new WarehouseStockImportsResource(client);
  }

  /** Download the warehouse stock import template */
  async importTemplate(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/warehouse-stock/import/template", { "company": company });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** Import initial stock per warehouse */
  async import(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1WarehouseStockImportResponses[201 | 202]> {
    const path = this.buildPath("/companies/{company}/warehouse-stock/import", { "company": company });
    return this._sendForm<PublicApiV1WarehouseStockImportResponses[201 | 202]>(path, formData, config);
  }

  /** Preview an import of initial stock per warehouse */
  async previewImport(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1WarehouseStockPreviewImportResponses[200]> {
    const path = this.buildPath("/companies/{company}/warehouse-stock/import/preview", { "company": company });
    return this._sendForm<PublicApiV1WarehouseStockPreviewImportResponses[200]>(path, formData, config);
  }
}
