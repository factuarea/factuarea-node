// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1WarehousesCreateData, PublicApiV1WarehousesCreateResponses, PublicApiV1WarehousesDefaultResponses, PublicApiV1WarehousesFindByCodeData, PublicApiV1WarehousesFindByCodeResponses, PublicApiV1WarehousesImportResponses, PublicApiV1WarehousesImportsShowResponses, PublicApiV1WarehousesLocationsCreateData, PublicApiV1WarehousesLocationsCreateResponses, PublicApiV1WarehousesLocationsShowResponses, PublicApiV1WarehousesLocationsUpdateData, PublicApiV1WarehousesLocationsUpdateResponses, PublicApiV1WarehousesMarkAsDefaultResponses, PublicApiV1WarehousesPreviewImportResponses, PublicApiV1WarehousesShowResponses, PublicApiV1WarehousesStatusesResponses, PublicApiV1WarehousesUpdateData, PublicApiV1WarehousesUpdateResponses } from "../generated/types.gen.js";


export class WarehousesLocationsResource extends BaseResource {
  /** Archive a location of a warehouse */
  async delete(company: string, warehouse: string, location: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/warehouses/{warehouse}/locations/{location}", { "company": company, "warehouse": warehouse, "location": location });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve a location of a warehouse */
  async show(company: string, warehouse: string, location: string, config?: RequestConfig): Promise<PublicApiV1WarehousesLocationsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/warehouses/{warehouse}/locations/{location}", { "company": company, "warehouse": warehouse, "location": location });
    return this._get<PublicApiV1WarehousesLocationsShowResponses[200]>(path, undefined, config);
  }

  /** Update a location of a warehouse */
  async update(company: string, warehouse: string, location: string, body?: PublicApiV1WarehousesLocationsUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1WarehousesLocationsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/warehouses/{warehouse}/locations/{location}", { "company": company, "warehouse": warehouse, "location": location });
    return this._send<PublicApiV1WarehousesLocationsUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Create a location in a warehouse */
  async create(company: string, warehouse: string, body?: PublicApiV1WarehousesLocationsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1WarehousesLocationsCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/warehouses/{warehouse}/locations", { "company": company, "warehouse": warehouse });
    return this._send<PublicApiV1WarehousesLocationsCreateResponses[201]>("POST", path, body, config);
  }

  /** List the locations of a warehouse */
  async list(company: string, warehouse: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/warehouses/{warehouse}/locations", { "company": company, "warehouse": warehouse });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }
}

export class WarehousesImportsResource extends BaseResource {
  /** Download warehouse import errors */
  async errors(company: string, id: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/warehouses/imports/{id}/errors.csv", { "company": company, "id": id });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** Retrieve a warehouse import */
  async show(company: string, id: string, config?: RequestConfig): Promise<PublicApiV1WarehousesImportsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/warehouses/imports/{id}", { "company": company, "id": id });
    return this._get<PublicApiV1WarehousesImportsShowResponses[200]>(path, undefined, config);
  }
}

export class WarehousesResource extends BaseResource {
  readonly locations: WarehousesLocationsResource;
  readonly imports: WarehousesImportsResource;

  constructor(client: HttpClient) {
    super(client);
    this.locations = new WarehousesLocationsResource(client);
    this.imports = new WarehousesImportsResource(client);
  }

  /** Archive a warehouse */
  async delete(company: string, warehouse: string, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/warehouses/{warehouse}", { "company": company, "warehouse": warehouse });
    return this._send<unknown>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve a warehouse */
  async show(company: string, warehouse: string, config?: RequestConfig): Promise<PublicApiV1WarehousesShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/warehouses/{warehouse}", { "company": company, "warehouse": warehouse });
    return this._get<PublicApiV1WarehousesShowResponses[200]>(path, undefined, config);
  }

  /** Update a warehouse */
  async update(company: string, warehouse: string, body?: PublicApiV1WarehousesUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1WarehousesUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/warehouses/{warehouse}", { "company": company, "warehouse": warehouse });
    return this._send<PublicApiV1WarehousesUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Create a warehouse */
  async create(company: string, body?: PublicApiV1WarehousesCreateData["body"], config?: RequestConfig): Promise<PublicApiV1WarehousesCreateResponses[201]> {
    const path = this.buildPath("/companies/{company}/warehouses", { "company": company });
    return this._send<PublicApiV1WarehousesCreateResponses[201]>("POST", path, body, config);
  }

  /** List all warehouses */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/warehouses", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Download the warehouse import template */
  async importTemplate(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/warehouses/import/template", { "company": company });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** Find a warehouse by code */
  async findByCode(company: string, body?: PublicApiV1WarehousesFindByCodeData["body"], config?: RequestConfig): Promise<PublicApiV1WarehousesFindByCodeResponses[200]> {
    const path = this.buildPath("/companies/{company}/warehouses/find-by-code", { "company": company });
    return this._send<PublicApiV1WarehousesFindByCodeResponses[200]>("POST", path, body, config);
  }

  /** Retrieve the default warehouse */
  async default(company: string, config?: RequestConfig): Promise<PublicApiV1WarehousesDefaultResponses[200]> {
    const path = this.buildPath("/companies/{company}/warehouses/default", { "company": company });
    return this._get<PublicApiV1WarehousesDefaultResponses[200]>(path, undefined, config);
  }

  /** Import warehouses */
  async import(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1WarehousesImportResponses[201 | 202]> {
    const path = this.buildPath("/companies/{company}/warehouses/import", { "company": company });
    return this._sendForm<PublicApiV1WarehousesImportResponses[201 | 202]>(path, formData, config);
  }

  /** List warehouse statuses */
  async statuses(company: string, config?: RequestConfig): Promise<PublicApiV1WarehousesStatusesResponses[200]> {
    const path = this.buildPath("/companies/{company}/warehouses/statuses", { "company": company });
    return this._get<PublicApiV1WarehousesStatusesResponses[200]>(path, undefined, config);
  }

  /** Mark a warehouse as default */
  async markAsDefault(company: string, warehouse: string, config?: RequestConfig): Promise<PublicApiV1WarehousesMarkAsDefaultResponses[200]> {
    const path = this.buildPath("/companies/{company}/warehouses/{warehouse}/mark-as-default", { "company": company, "warehouse": warehouse });
    return this._send<PublicApiV1WarehousesMarkAsDefaultResponses[200]>("POST", path, undefined, config);
  }

  /** Preview an import of warehouses */
  async previewImport(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1WarehousesPreviewImportResponses[200]> {
    const path = this.buildPath("/companies/{company}/warehouses/import/preview", { "company": company });
    return this._sendForm<PublicApiV1WarehousesPreviewImportResponses[200]>(path, formData, config);
  }
}
