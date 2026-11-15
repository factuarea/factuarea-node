// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmApproveKnowledgeArticleData, CrmApproveKnowledgeArticleResponses, CrmArchiveKnowledgeArticleData, CrmArchiveKnowledgeArticleResponses, CrmCreateKnowledgeArticleData, CrmCreateKnowledgeArticleResponses, CrmGetKnowledgeArticleResponses, CrmGetKnowledgeArticleVersionsResponses, CrmLinkKnowledgeArticleData, CrmLinkKnowledgeArticleResponses, CrmPublishKnowledgeArticleData, CrmPublishKnowledgeArticleResponses, CrmRecoverKnowledgeArticleApproveReceiptResponses, CrmRecoverKnowledgeArticleArchiveReceiptResponses, CrmRecoverKnowledgeArticleCreateReceiptResponses, CrmRecoverKnowledgeArticleLinkReceiptResponses, CrmRecoverKnowledgeArticlePublishReceiptResponses, CrmRecoverKnowledgeArticleSaveReceiptResponses, CrmRecoverKnowledgeArticleSubmitReceiptResponses, CrmRecoverKnowledgeArticleUnpublishReceiptResponses, CrmSaveKnowledgeArticleData, CrmSaveKnowledgeArticleResponses, CrmSearchKnowledgeArticlesResponses, CrmSubmitKnowledgeArticleData, CrmSubmitKnowledgeArticleResponses, CrmUnpublishKnowledgeArticleData, CrmUnpublishKnowledgeArticleResponses, SuggestServiceArticlesResponses } from "../generated/types.gen.js";


export class CrmKnowledgeArticlesResource extends BaseResource {
  /** Versions knowledge articles */
  async crmGetKnowledgeArticleVersions(company: string, article: string, config?: RequestConfig): Promise<CrmGetKnowledgeArticleVersionsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/{article}/versions", { "company": company, "article": article });
    return this._get<CrmGetKnowledgeArticleVersionsResponses[200]>(path, undefined, config);
  }

  /** Recover the original create receipt */
  async crmRecoverKnowledgeArticleCreateReceipt(company: string, config?: RequestConfig): Promise<CrmRecoverKnowledgeArticleCreateReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/receipts/article-create", { "company": company });
    return this._get<CrmRecoverKnowledgeArticleCreateReceiptResponses[200]>(path, undefined, config);
  }

  /** Recover the original save receipt */
  async crmRecoverKnowledgeArticleSaveReceipt(company: string, config?: RequestConfig): Promise<CrmRecoverKnowledgeArticleSaveReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/receipts/article-save", { "company": company });
    return this._get<CrmRecoverKnowledgeArticleSaveReceiptResponses[200]>(path, undefined, config);
  }

  /** Recover the original submit receipt */
  async crmRecoverKnowledgeArticleSubmitReceipt(company: string, config?: RequestConfig): Promise<CrmRecoverKnowledgeArticleSubmitReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/receipts/article-submit", { "company": company });
    return this._get<CrmRecoverKnowledgeArticleSubmitReceiptResponses[200]>(path, undefined, config);
  }

  /** Recover the original approve receipt */
  async crmRecoverKnowledgeArticleApproveReceipt(company: string, config?: RequestConfig): Promise<CrmRecoverKnowledgeArticleApproveReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/receipts/article-approve", { "company": company });
    return this._get<CrmRecoverKnowledgeArticleApproveReceiptResponses[200]>(path, undefined, config);
  }

  /** Recover the original publish receipt */
  async crmRecoverKnowledgeArticlePublishReceipt(company: string, config?: RequestConfig): Promise<CrmRecoverKnowledgeArticlePublishReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/receipts/article-publish", { "company": company });
    return this._get<CrmRecoverKnowledgeArticlePublishReceiptResponses[200]>(path, undefined, config);
  }

  /** Recover the original unpublish receipt */
  async crmRecoverKnowledgeArticleUnpublishReceipt(company: string, config?: RequestConfig): Promise<CrmRecoverKnowledgeArticleUnpublishReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/receipts/article-unpublish", { "company": company });
    return this._get<CrmRecoverKnowledgeArticleUnpublishReceiptResponses[200]>(path, undefined, config);
  }

  /** Recover the original archive receipt */
  async crmRecoverKnowledgeArticleArchiveReceipt(company: string, config?: RequestConfig): Promise<CrmRecoverKnowledgeArticleArchiveReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/receipts/article-archive", { "company": company });
    return this._get<CrmRecoverKnowledgeArticleArchiveReceiptResponses[200]>(path, undefined, config);
  }

  /** Recover the original link receipt */
  async crmRecoverKnowledgeArticleLinkReceipt(company: string, config?: RequestConfig): Promise<CrmRecoverKnowledgeArticleLinkReceiptResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/receipts/article-link", { "company": company });
    return this._get<CrmRecoverKnowledgeArticleLinkReceiptResponses[200]>(path, undefined, config);
  }

  /** Search knowledge articles */
  async crmSearchKnowledgeArticles(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmSearchKnowledgeArticlesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles", { "company": company });
    return this._get<CrmSearchKnowledgeArticlesResponses[200]>(path, params, config);
  }

  /** Create knowledge articles */
  async crmCreateKnowledgeArticle(company: string, body?: CrmCreateKnowledgeArticleData["body"], config?: RequestConfig): Promise<CrmCreateKnowledgeArticleResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles", { "company": company });
    return this._send<CrmCreateKnowledgeArticleResponses[201]>("POST", path, body, config);
  }

  /** Show knowledge articles */
  async crmGetKnowledgeArticle(company: string, article: string, config?: RequestConfig): Promise<CrmGetKnowledgeArticleResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/{article}", { "company": company, "article": article });
    return this._get<CrmGetKnowledgeArticleResponses[200]>(path, undefined, config);
  }

  /** Save knowledge articles */
  async crmSaveKnowledgeArticle(company: string, article: string, body?: CrmSaveKnowledgeArticleData["body"], config?: RequestConfig): Promise<CrmSaveKnowledgeArticleResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/{article}", { "company": company, "article": article });
    return this._send<CrmSaveKnowledgeArticleResponses[200]>("PATCH", path, body, config, { idempotent: true });
  }

  /** Suggest knowledge articles */
  async suggestServiceArticles(company: string, ticket: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<SuggestServiceArticlesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/tickets/{ticket}/suggestions", { "company": company, "ticket": ticket });
    return this._get<SuggestServiceArticlesResponses[200]>(path, params, config);
  }

  /** Submit knowledge articles */
  async crmSubmitKnowledgeArticle(company: string, article: string, body?: CrmSubmitKnowledgeArticleData["body"], config?: RequestConfig): Promise<CrmSubmitKnowledgeArticleResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/{article}/submit", { "company": company, "article": article });
    return this._send<CrmSubmitKnowledgeArticleResponses[200]>("POST", path, body, config);
  }

  /** Approve knowledge articles */
  async crmApproveKnowledgeArticle(company: string, article: string, body?: CrmApproveKnowledgeArticleData["body"], config?: RequestConfig): Promise<CrmApproveKnowledgeArticleResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/{article}/approve", { "company": company, "article": article });
    return this._send<CrmApproveKnowledgeArticleResponses[200]>("POST", path, body, config);
  }

  /** Publish knowledge articles */
  async crmPublishKnowledgeArticle(company: string, article: string, body?: CrmPublishKnowledgeArticleData["body"], config?: RequestConfig): Promise<CrmPublishKnowledgeArticleResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/{article}/publish", { "company": company, "article": article });
    return this._send<CrmPublishKnowledgeArticleResponses[200]>("POST", path, body, config);
  }

  /** Unpublish knowledge articles */
  async crmUnpublishKnowledgeArticle(company: string, article: string, body?: CrmUnpublishKnowledgeArticleData["body"], config?: RequestConfig): Promise<CrmUnpublishKnowledgeArticleResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/{article}/unpublish", { "company": company, "article": article });
    return this._send<CrmUnpublishKnowledgeArticleResponses[200]>("POST", path, body, config);
  }

  /** Archive knowledge articles */
  async crmArchiveKnowledgeArticle(company: string, article: string, body?: CrmArchiveKnowledgeArticleData["body"], config?: RequestConfig): Promise<CrmArchiveKnowledgeArticleResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/{article}/archive", { "company": company, "article": article });
    return this._send<CrmArchiveKnowledgeArticleResponses[200]>("POST", path, body, config);
  }

  /** Link knowledge articles */
  async crmLinkKnowledgeArticle(company: string, article: string, body?: CrmLinkKnowledgeArticleData["body"], config?: RequestConfig): Promise<CrmLinkKnowledgeArticleResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/knowledge/articles/{article}/link", { "company": company, "article": article });
    return this._send<CrmLinkKnowledgeArticleResponses[200]>("POST", path, body, config);
  }
}
