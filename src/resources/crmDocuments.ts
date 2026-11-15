// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmArchiveCommercialDocumentData, CrmArchiveCommercialDocumentResponses, CrmDownloadCommercialDocumentResponses, CrmGetCommercialDocumentResponses, CrmGetCommercialDocumentRestoreOriginalResponses, CrmGetInvoiceConversionOriginalResponses, CrmLinkCommercialDocumentData, CrmLinkCommercialDocumentResponses, CrmListCommercialDocumentsResponses, CrmRenameCommercialDocumentData, CrmRenameCommercialDocumentResponses, CrmReplaceCommercialDocumentVersionData, CrmReplaceCommercialDocumentVersionResponses, CrmRestoreCommercialDocumentData, CrmRestoreCommercialDocumentResponses, CrmRevokeCommercialDocumentShareData, CrmRevokeCommercialDocumentShareResponses, CrmShareCommercialDocumentData, CrmShareCommercialDocumentResponses, CrmUploadCommercialDocumentData, CrmUploadCommercialDocumentResponses } from "../generated/types.gen.js";


export class CrmDocumentsResource extends BaseResource {
  /** Biblioteca privada: archive */
  async crmArchiveCommercialDocument(company: string, document: string, body?: CrmArchiveCommercialDocumentData["body"], config?: RequestConfig): Promise<CrmArchiveCommercialDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/archive", { "company": company, "document": document });
    return this._send<CrmArchiveCommercialDocumentResponses[200]>("POST", path, body, config);
  }

  /** Biblioteca privada: download */
  async crmDownloadCommercialDocument(company: string, document: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmDownloadCommercialDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/download", { "company": company, "document": document });
    return this._get<CrmDownloadCommercialDocumentResponses[200]>(path, params, config);
  }

  /** Biblioteca privada: get */
  async crmGetCommercialDocument(company: string, document: string, config?: RequestConfig): Promise<CrmGetCommercialDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}", { "company": company, "document": document });
    return this._get<CrmGetCommercialDocumentResponses[200]>(path, undefined, config);
  }

  /** Recover Invoice Original from its commercial origin */
  async crmGetInvoiceConversionOriginal(company: string, sourceType: string, source: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetInvoiceConversionOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/invoice-original/{sourceType}/{source}", { "company": company, "sourceType": sourceType, "source": source });
    return this._get<CrmGetInvoiceConversionOriginalResponses[200]>(path, params, config);
  }

  /** Retrieve the Original of the same restore attempt */
  async crmGetCommercialDocumentRestoreOriginal(company: string, document: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetCommercialDocumentRestoreOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/restore/original", { "company": company, "document": document });
    return this._get<CrmGetCommercialDocumentRestoreOriginalResponses[200]>(path, params, config);
  }

  /** Biblioteca privada: link */
  async crmLinkCommercialDocument(company: string, document: string, body?: CrmLinkCommercialDocumentData["body"], config?: RequestConfig): Promise<CrmLinkCommercialDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/links", { "company": company, "document": document });
    return this._send<CrmLinkCommercialDocumentResponses[200]>("POST", path, body, config);
  }

  /** Biblioteca privada: list */
  async crmListCommercialDocuments(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmListCommercialDocumentsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents", { "company": company });
    return this._get<CrmListCommercialDocumentsResponses[200]>(path, params, config);
  }

  /** Biblioteca privada: upload */
  async crmUploadCommercialDocument(company: string, body?: CrmUploadCommercialDocumentData["body"], config?: RequestConfig): Promise<CrmUploadCommercialDocumentResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/documents", { "company": company });
    return this._send<CrmUploadCommercialDocumentResponses[201]>("POST", path, body, config);
  }

  /** Biblioteca privada: rename */
  async crmRenameCommercialDocument(company: string, document: string, body?: CrmRenameCommercialDocumentData["body"], config?: RequestConfig): Promise<CrmRenameCommercialDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/title", { "company": company, "document": document });
    return this._send<CrmRenameCommercialDocumentResponses[200]>("POST", path, body, config);
  }

  /** Biblioteca privada: replace_version */
  async crmReplaceCommercialDocumentVersion(company: string, document: string, body?: CrmReplaceCommercialDocumentVersionData["body"], config?: RequestConfig): Promise<CrmReplaceCommercialDocumentVersionResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/versions", { "company": company, "document": document });
    return this._send<CrmReplaceCommercialDocumentVersionResponses[200]>("POST", path, body, config);
  }

  /** Biblioteca privada: restore */
  async crmRestoreCommercialDocument(company: string, document: string, body?: CrmRestoreCommercialDocumentData["body"], config?: RequestConfig): Promise<CrmRestoreCommercialDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/restore", { "company": company, "document": document });
    return this._send<CrmRestoreCommercialDocumentResponses[200]>("POST", path, body, config);
  }

  /** Biblioteca privada: revoke_share */
  async crmRevokeCommercialDocumentShare(company: string, document: string, body?: CrmRevokeCommercialDocumentShareData["body"], config?: RequestConfig): Promise<CrmRevokeCommercialDocumentShareResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/shares/revoke", { "company": company, "document": document });
    return this._send<CrmRevokeCommercialDocumentShareResponses[200]>("POST", path, body, config);
  }

  /** Biblioteca privada: share */
  async crmShareCommercialDocument(company: string, document: string, body?: CrmShareCommercialDocumentData["body"], config?: RequestConfig): Promise<CrmShareCommercialDocumentResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/documents/{document}/shares", { "company": company, "document": document });
    return this._send<CrmShareCommercialDocumentResponses[200]>("POST", path, body, config);
  }
}
