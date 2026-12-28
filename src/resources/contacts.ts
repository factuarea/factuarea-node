// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, splitQueryAndConfig, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmAssignLeadData, CrmAssignLeadResponses, CrmBulkUpdateLeadsData, CrmBulkUpdateLeadsResponses, CrmChangeLeadStageData, CrmChangeLeadStageResponses, CrmDisqualifyLeadData, CrmDisqualifyLeadResponses, CrmExportLeadDataResponses, CrmFindLeadResponses, CrmGetLeadHistoryResponses, CrmGetLeadStatsResponses, CrmPreviewLeadErasureData, CrmPreviewLeadErasureResponses, CrmQualifyLeadData, CrmQualifyLeadResponses, CrmRecordLeadConsentData, CrmRecordLeadConsentResponses, CrmReopenLeadData, CrmReopenLeadResponses, CrmUpdateLeadData, CrmUpdateLeadResponses, PublicApiV1ContactsActivitiesResponses, PublicApiV1ContactsArchiveResponses, PublicApiV1ContactsAssignContactRoleData, PublicApiV1ContactsAssignContactRoleResponses, PublicApiV1ContactsBulkArchiveData, PublicApiV1ContactsBulkArchiveResponses, PublicApiV1ContactsBulkChangeContactRoleStatusData, PublicApiV1ContactsBulkChangeContactRoleStatusResponses, PublicApiV1ContactsBulkCreateData, PublicApiV1ContactsBulkCreateResponses, PublicApiV1ContactsBulkDeleteData, PublicApiV1ContactsBulkDeleteResponses, PublicApiV1ContactsChangeContactRoleStatusData, PublicApiV1ContactsChangeContactRoleStatusResponses, PublicApiV1ContactsCreateData, PublicApiV1ContactsCreateResponses, PublicApiV1ContactsDeleteResponses, PublicApiV1ContactsFindByExternalIdData, PublicApiV1ContactsFindByExternalIdResponses, PublicApiV1ContactsFindByTaxIdData, PublicApiV1ContactsFindByTaxIdResponses, PublicApiV1ContactsImportResponses, PublicApiV1ContactsImportTemplateResponses, PublicApiV1ContactsImportsShowResponses, PublicApiV1ContactsLogoAcceptResponses, PublicApiV1ContactsLogoRemoveResponses, PublicApiV1ContactsLogoSearchResponses, PublicApiV1ContactsLogoUploadResponses, PublicApiV1ContactsOptionsResponses, PublicApiV1ContactsPreviewImportResponses, PublicApiV1ContactsRemoveContactRoleResponses, PublicApiV1ContactsRestoreResponses, PublicApiV1ContactsShowResponses, PublicApiV1ContactsStatsResponses, PublicApiV1ContactsUpdateBankAccountsData, PublicApiV1ContactsUpdateBankAccountsResponses, PublicApiV1ContactsUpdateCustomerProfileData, PublicApiV1ContactsUpdateCustomerProfileResponses, PublicApiV1ContactsUpdateData, PublicApiV1ContactsUpdateResponses, PublicApiV1ContactsUpdateSupplierProfileData, PublicApiV1ContactsUpdateSupplierProfileResponses, PublicApiV1ContactsVerifyCensusData, PublicApiV1ContactsVerifyCensusResponses } from "../generated/types.gen.js";


/**
 * The server reads a list from repeated `name[]` fields; a repeated bare `name`
 * keeps only its last value. When the form uses the bare name (one value, or
 * several separated by commas or semicolons), returns a copy with every value
 * under `name[]`. Otherwise returns the form as it is.
 */
function bracketListField(form: FormData, name: string): FormData {
  if (!form.has(name)) return form;
  const listName = `${name}[]`;
  const items = new Set<string>();
  const copy = new FormData();
  form.forEach((value, field) => {
    if ((field === name || field === listName) && typeof value === "string") {
      for (const item of value.split(/[,;]+/)) {
        if (item.trim() !== "") items.add(item.trim());
      }
      return;
    }
    copy.append(field, value);
  });
  for (const item of items) copy.append(listName, item);
  return copy;
}

export class ContactsLogoResource extends BaseResource {
  /** Accept a suggested contact logo */
  async accept(company: string, contact: string, config?: RequestConfig): Promise<PublicApiV1ContactsLogoAcceptResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/logo/accept", { "company": company, "contact": contact });
    return this._send<PublicApiV1ContactsLogoAcceptResponses[200]>("POST", path, undefined, config);
  }

  /** Remove a contact logo */
  async remove(company: string, contact: string, config?: RequestConfig): Promise<PublicApiV1ContactsLogoRemoveResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/logo", { "company": company, "contact": contact });
    return this._send<PublicApiV1ContactsLogoRemoveResponses[200]>("DELETE", path, undefined, config);
  }

  /** Upload a contact logo */
  async upload(company: string, contact: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1ContactsLogoUploadResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/logo", { "company": company, "contact": contact });
    return this._sendForm<PublicApiV1ContactsLogoUploadResponses[200]>(path, formData, config);
  }

  /** Look for a contact logo again */
  async search(company: string, contact: string, config?: RequestConfig): Promise<PublicApiV1ContactsLogoSearchResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/logo/search", { "company": company, "contact": contact });
    return this._send<PublicApiV1ContactsLogoSearchResponses[200]>("POST", path, undefined, config);
  }
}

export class ContactsLeadResource extends BaseResource {
  /** Assign a lead */
  async assign(company: string, contact: string, body?: CrmAssignLeadData["body"], config?: RequestConfig): Promise<CrmAssignLeadResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/lead/assign", { "company": company, "contact": contact });
    return this._send<CrmAssignLeadResponses[200]>("PATCH", path, body, config);
  }

  /** Update leads in bulk */
  async bulkUpdate(company: string, body?: CrmBulkUpdateLeadsData["body"], config?: RequestConfig): Promise<CrmBulkUpdateLeadsResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/lead/bulk", { "company": company });
    return this._send<CrmBulkUpdateLeadsResponses[200]>("POST", path, body, config);
  }

  /** Change the stage of a lead */
  async changeStage(company: string, contact: string, body?: CrmChangeLeadStageData["body"], config?: RequestConfig): Promise<CrmChangeLeadStageResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/lead/stage", { "company": company, "contact": contact });
    return this._send<CrmChangeLeadStageResponses[200]>("PATCH", path, body, config);
  }

  /** Discard a lead */
  async disqualify(company: string, contact: string, body?: CrmDisqualifyLeadData["body"], config?: RequestConfig): Promise<CrmDisqualifyLeadResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/lead/disqualify", { "company": company, "contact": contact });
    return this._send<CrmDisqualifyLeadResponses[200]>("POST", path, body, config);
  }

  /** Export the data of a lead */
  async export(company: string, contact: string, config?: RequestConfig): Promise<CrmExportLeadDataResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/lead/export", { "company": company, "contact": contact });
    return this._get<CrmExportLeadDataResponses[200]>(path, undefined, config);
  }

  /** List the history of a lead */
  async history(company: string, contact: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown, CrmGetLeadHistoryResponses[200]>> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/lead/history", { "company": company, "contact": contact });
    return this._paginate<unknown, CrmGetLeadHistoryResponses[200]>(path, params, "cursor", config, "data");
  }

  /** Retrieve lead statistics */
  async stats(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetLeadStatsResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/lead-stats", { "company": company });
    return this._get<CrmGetLeadStatsResponses[200]>(path, params, config);
  }

  /** Retrieve the lead of a contact */
  async show(company: string, contact: string, config?: RequestConfig): Promise<CrmFindLeadResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/lead", { "company": company, "contact": contact });
    return this._get<CrmFindLeadResponses[200]>(path, undefined, config);
  }

  /** Update a lead */
  async update(company: string, contact: string, body?: CrmUpdateLeadData["body"], config?: RequestConfig): Promise<CrmUpdateLeadResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/lead", { "company": company, "contact": contact });
    return this._send<CrmUpdateLeadResponses[200]>("PATCH", path, body, config);
  }

  /** Preview the erasure of a lead */
  async previewErasure(company: string, contact: string, body?: CrmPreviewLeadErasureData["body"], config?: RequestConfig): Promise<CrmPreviewLeadErasureResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/lead/erasure-preview", { "company": company, "contact": contact });
    return this._send<CrmPreviewLeadErasureResponses[200]>("POST", path, body, config);
  }

  /** Qualify a lead */
  async qualify(company: string, contact: string, body?: CrmQualifyLeadData["body"], config?: RequestConfig): Promise<CrmQualifyLeadResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/lead/qualify", { "company": company, "contact": contact });
    return this._send<CrmQualifyLeadResponses[200]>("POST", path, body, config);
  }

  /** Record a consent of a lead */
  async recordConsent(company: string, contact: string, body?: CrmRecordLeadConsentData["body"], config?: RequestConfig): Promise<CrmRecordLeadConsentResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/lead/consents", { "company": company, "contact": contact });
    return this._send<CrmRecordLeadConsentResponses[200]>("POST", path, body, config);
  }

  /** Reopen a lead */
  async reopen(company: string, contact: string, body?: CrmReopenLeadData["body"], config?: RequestConfig): Promise<CrmReopenLeadResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/lead/reopen", { "company": company, "contact": contact });
    return this._send<CrmReopenLeadResponses[200]>("POST", path, body, config);
  }
}

export class ContactsImportsResource extends BaseResource {
  /** Download contact import errors */
  async errors(company: string, id: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/contacts/imports/{id}/errors.csv", { "company": company, "id": id });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** Retrieve a contact import */
  async show(company: string, id: string, config?: RequestConfig): Promise<PublicApiV1ContactsImportsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/imports/{id}", { "company": company, "id": id });
    return this._get<PublicApiV1ContactsImportsShowResponses[200]>(path, undefined, config);
  }
}

export class ContactsResource extends BaseResource {
  readonly logo: ContactsLogoResource;
  readonly lead: ContactsLeadResource;
  readonly imports: ContactsImportsResource;

  constructor(client: HttpClient) {
    super(client);
    this.logo = new ContactsLogoResource(client);
    this.lead = new ContactsLeadResource(client);
    this.imports = new ContactsImportsResource(client);
  }

  /** Archive a contact */
  async archive(company: string, contact: string, config?: RequestConfig): Promise<PublicApiV1ContactsArchiveResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/archive", { "company": company, "contact": contact });
    return this._send<PublicApiV1ContactsArchiveResponses[200]>("POST", path, undefined, config);
  }

  /** Assign a contact role */
  assignContactRole(company: string, contact: string, role: string, config?: RequestConfig): Promise<PublicApiV1ContactsAssignContactRoleResponses[200]>;
  assignContactRole(company: string, contact: string, role: string, body?: PublicApiV1ContactsAssignContactRoleData["body"], config?: RequestConfig): Promise<PublicApiV1ContactsAssignContactRoleResponses[200]>;
  async assignContactRole(company: string, contact: string, role: string, bodyOrConfig?: PublicApiV1ContactsAssignContactRoleData["body"] | RequestConfig, config?: RequestConfig): Promise<PublicApiV1ContactsAssignContactRoleResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/roles/{role}", { "company": company, "contact": contact, "role": role });
    const args = splitQueryAndConfig(bodyOrConfig, config);
    return this._send<PublicApiV1ContactsAssignContactRoleResponses[200]>("POST", path, args.params, args.config);
  }

  /** Remove a contact role */
  async removeContactRole(company: string, contact: string, role: string, config?: RequestConfig): Promise<PublicApiV1ContactsRemoveContactRoleResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/roles/{role}", { "company": company, "contact": contact, "role": role });
    return this._send<PublicApiV1ContactsRemoveContactRoleResponses[200]>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Archive contacts in bulk */
  async bulkArchive(company: string, body?: PublicApiV1ContactsBulkArchiveData["body"], config?: RequestConfig): Promise<PublicApiV1ContactsBulkArchiveResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/bulk/archive", { "company": company });
    return this._send<PublicApiV1ContactsBulkArchiveResponses[200]>("POST", path, body, config);
  }

  /** Change contact role status in bulk */
  async bulkChangeContactRoleStatus(company: string, body?: PublicApiV1ContactsBulkChangeContactRoleStatusData["body"], config?: RequestConfig): Promise<PublicApiV1ContactsBulkChangeContactRoleStatusResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/bulk/status", { "company": company });
    return this._send<PublicApiV1ContactsBulkChangeContactRoleStatusResponses[200]>("POST", path, body, config);
  }

  /** Create contacts in bulk */
  async bulkCreate(company: string, body?: PublicApiV1ContactsBulkCreateData["body"], config?: RequestConfig): Promise<PublicApiV1ContactsBulkCreateResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/bulk-create", { "company": company });
    return this._send<PublicApiV1ContactsBulkCreateResponses[200]>("POST", path, body, config);
  }

  /** Delete contacts in bulk */
  async bulkDelete(company: string, body?: PublicApiV1ContactsBulkDeleteData["body"], config?: RequestConfig): Promise<PublicApiV1ContactsBulkDeleteResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/bulk-delete", { "company": company });
    return this._send<PublicApiV1ContactsBulkDeleteResponses[200]>("POST", path, body, config);
  }

  /** Change a contact role status */
  async changeContactRoleStatus(company: string, contact: string, role: string, body?: PublicApiV1ContactsChangeContactRoleStatusData["body"], config?: RequestConfig): Promise<PublicApiV1ContactsChangeContactRoleStatusResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/roles/{role}/status", { "company": company, "contact": contact, "role": role });
    return this._send<PublicApiV1ContactsChangeContactRoleStatusResponses[200]>("PATCH", path, body, config);
  }

  /** Create a contact */
  async create(company: string, body?: PublicApiV1ContactsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1ContactsCreateResponses[200 | 201]> {
    const path = this.buildPath("/companies/{company}/contacts", { "company": company });
    return this._send<PublicApiV1ContactsCreateResponses[200 | 201]>("POST", path, body, config);
  }

  /** List contacts */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/contacts", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Delete a contact */
  async delete(company: string, contact: string, config?: RequestConfig): Promise<PublicApiV1ContactsDeleteResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}", { "company": company, "contact": contact });
    return this._send<PublicApiV1ContactsDeleteResponses[200]>("DELETE", path, undefined, config, { idempotent: true });
  }

  /** Retrieve a contact */
  async show(company: string, contact: string, config?: RequestConfig): Promise<PublicApiV1ContactsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}", { "company": company, "contact": contact });
    return this._get<PublicApiV1ContactsShowResponses[200]>(path, undefined, config);
  }

  /** Update a contact */
  async update(company: string, contact: string, body?: PublicApiV1ContactsUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1ContactsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}", { "company": company, "contact": contact });
    return this._send<PublicApiV1ContactsUpdateResponses[200]>("PATCH", path, body, config);
  }

  /** Download the contact import template */
  async importTemplate(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1ContactsImportTemplateResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/import/template", { "company": company });
    return this._get<PublicApiV1ContactsImportTemplateResponses[200]>(path, params, config);
  }

  /** Find a contact by external ID */
  async findByExternalId(company: string, body?: PublicApiV1ContactsFindByExternalIdData["body"], config?: RequestConfig): Promise<PublicApiV1ContactsFindByExternalIdResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/find-by-external-id", { "company": company });
    return this._send<PublicApiV1ContactsFindByExternalIdResponses[200]>("POST", path, body, config);
  }

  /** Find a contact by tax ID */
  async findByTaxId(company: string, body?: PublicApiV1ContactsFindByTaxIdData["body"], config?: RequestConfig): Promise<PublicApiV1ContactsFindByTaxIdResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/find-by-tax-id", { "company": company });
    return this._send<PublicApiV1ContactsFindByTaxIdResponses[200]>("POST", path, body, config);
  }

  /** List contact activity */
  async activities(company: string, contact: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1ContactsActivitiesResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/activities", { "company": company, "contact": contact });
    return this._get<PublicApiV1ContactsActivitiesResponses[200]>(path, params, config);
  }

  /** List contact filter options */
  async options(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1ContactsOptionsResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/options", { "company": company });
    return this._get<PublicApiV1ContactsOptionsResponses[200]>(path, params, config);
  }

  /** Get contact statistics */
  stats(company: string, config?: RequestConfig): Promise<PublicApiV1ContactsStatsResponses[200]>;
  stats(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PublicApiV1ContactsStatsResponses[200]>;
  async stats(company: string, paramsOrConfig?: Record<string, unknown> | RequestConfig, config?: RequestConfig): Promise<PublicApiV1ContactsStatsResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/stats", { "company": company });
    const args = splitQueryAndConfig(paramsOrConfig, config);
    return this._get<PublicApiV1ContactsStatsResponses[200]>(path, args.params, args.config);
  }

  /** Import contacts */
  async import(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1ContactsImportResponses[200 | 202]> {
    const path = this.buildPath("/companies/{company}/contacts/import", { "company": company });
    formData = bracketListField(formData, "target_roles");
    return this._sendForm<PublicApiV1ContactsImportResponses[200 | 202]>(path, formData, config);
  }

  /** Preview a contact import */
  async previewImport(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1ContactsPreviewImportResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/import/preview", { "company": company });
    formData = bracketListField(formData, "target_roles");
    return this._sendForm<PublicApiV1ContactsPreviewImportResponses[200]>(path, formData, config);
  }

  /** Restore an archived contact */
  async restore(company: string, contact: string, config?: RequestConfig): Promise<PublicApiV1ContactsRestoreResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/restore", { "company": company, "contact": contact });
    return this._send<PublicApiV1ContactsRestoreResponses[200]>("POST", path, undefined, config);
  }

  /** Search contacts */
  async search(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/contacts/search", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Replace the bank accounts of a contact */
  async updateBankAccounts(company: string, contact: string, body?: PublicApiV1ContactsUpdateBankAccountsData["body"], config?: RequestConfig): Promise<PublicApiV1ContactsUpdateBankAccountsResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/bank-accounts", { "company": company, "contact": contact });
    return this._send<PublicApiV1ContactsUpdateBankAccountsResponses[200]>("PATCH", path, body, config);
  }

  /** Update a customer profile */
  async updateCustomerProfile(company: string, contact: string, body?: PublicApiV1ContactsUpdateCustomerProfileData["body"], config?: RequestConfig): Promise<PublicApiV1ContactsUpdateCustomerProfileResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/customer-profile", { "company": company, "contact": contact });
    return this._send<PublicApiV1ContactsUpdateCustomerProfileResponses[200]>("PATCH", path, body, config);
  }

  /** Update a supplier profile */
  async updateSupplierProfile(company: string, contact: string, body?: PublicApiV1ContactsUpdateSupplierProfileData["body"], config?: RequestConfig): Promise<PublicApiV1ContactsUpdateSupplierProfileResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/{contact}/supplier-profile", { "company": company, "contact": contact });
    return this._send<PublicApiV1ContactsUpdateSupplierProfileResponses[200]>("PATCH", path, body, config);
  }

  /** Verify a contact against the AEAT census */
  async verifyCensus(company: string, body?: PublicApiV1ContactsVerifyCensusData["body"], config?: RequestConfig): Promise<PublicApiV1ContactsVerifyCensusResponses[200]> {
    const path = this.buildPath("/companies/{company}/contacts/census-verification", { "company": company });
    return this._send<PublicApiV1ContactsVerifyCensusResponses[200]>("POST", path, body, config);
  }
}
