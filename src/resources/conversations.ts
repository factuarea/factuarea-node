// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { ArchiveConversationV1ControllerarchiveData, ArchiveConversationV1ControllerarchiveResponses, ConfigureCrmWhatsAppAccountData, ConfigureCrmWhatsAppAccountResponses, CreateCrmWhatsAppAccountData, CreateCrmWhatsAppAccountResponses, CreateMailboxConfigurationV1Data, CreateMailboxConfigurationV1Responses, GetConversationAttachmentOriginalV1ControllerattachmentsoriginalResponses, GetConversationAttachmentV1ControllerattachmentsgetResponses, GetConversationSendOriginalV1ControllerhumansendoriginalResponses, GetConversationWriteOriginalV1ControllerarchiveoriginalResponses, GetConversationWriteOriginalV1ControllerdraftsoriginalcreateResponses, GetConversationWriteOriginalV1ControllerdraftsoriginalupdateResponses, GetConversationWriteOriginalV1ControllerlinksoriginalResponses, GetCreatedCrmMailboxWriteOriginalResponses, GetCrmWhatsAppMessageOriginalResponses, GetUpdatedCrmMailboxWriteOriginalResponses, PrepareCrmWhatsAppMessageResponses, SaveConversationDraftV1ControllerdraftscreateData, SaveConversationDraftV1ControllerdraftscreateResponses, SaveConversationDraftV1ControllerdraftsupdateData, SaveConversationDraftV1ControllerdraftsupdateResponses, SendConversationMessageV1ControllerhumansendData, SendConversationMessageV1ControllerhumansendResponses, SendCrmWhatsAppMessageData, SendCrmWhatsAppMessageResponses, SetConversationLinksV1ControllerlinksupdateData, SetConversationLinksV1ControllerlinksupdateResponses, UpdateMailboxConfigurationV1Data, UpdateMailboxConfigurationV1Responses, UploadBinaryConversationAttachmentV1ControllerResponses } from "../generated/types.gen.js";


export class ConversationsResource extends BaseResource {
  /** Conversation operation */
  async archiveConversationV1Controllerarchive(company: string, conversation: string, body?: ArchiveConversationV1ControllerarchiveData["body"], config?: RequestConfig): Promise<ArchiveConversationV1ControllerarchiveResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/archive", { "company": company, "conversation": conversation });
    return this._send<ArchiveConversationV1ControllerarchiveResponses[200]>("POST", path, body, config);
  }

  /** Record current consent for a CRM WhatsApp account */
  async configureCrmWhatsAppAccount(company: string, mailbox: string, body?: ConfigureCrmWhatsAppAccountData["body"], config?: RequestConfig): Promise<ConfigureCrmWhatsAppAccountResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/mailboxes/{mailbox}/whatsapp-cloud/consent", { "company": company, "mailbox": mailbox });
    return this._send<ConfigureCrmWhatsAppAccountResponses[200]>("POST", path, body, config);
  }

  /** Create local mailbox configuration for CRM */
  async createMailboxConfigurationV1(company: string, body?: CreateMailboxConfigurationV1Data["body"], config?: RequestConfig): Promise<CreateMailboxConfigurationV1Responses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/mailboxes", { "company": company });
    return this._send<CreateMailboxConfigurationV1Responses[200]>("POST", path, body, config);
  }

  /** Create CRM WhatsApp account */
  async createCrmWhatsAppAccount(company: string, body?: CreateCrmWhatsAppAccountData["body"], config?: RequestConfig): Promise<CreateCrmWhatsAppAccountResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/accounts/whatsapp-cloud", { "company": company });
    return this._send<CreateCrmWhatsAppAccountResponses[201]>("POST", path, body, config);
  }

  /** Conversation operation */
  async getConversationAttachmentOriginalV1Controllerattachmentsoriginal(company: string, conversation: string, message: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetConversationAttachmentOriginalV1ControllerattachmentsoriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/messages/{message}/attachments/write-original", { "company": company, "conversation": conversation, "message": message });
    return this._get<GetConversationAttachmentOriginalV1ControllerattachmentsoriginalResponses[200]>(path, params, config);
  }

  /** Conversation operation */
  async getConversationAttachmentV1Controllerattachmentsget(company: string, conversation: string, attachment: string, config?: RequestConfig): Promise<GetConversationAttachmentV1ControllerattachmentsgetResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/attachments/{attachment}", { "company": company, "conversation": conversation, "attachment": attachment });
    return this._get<GetConversationAttachmentV1ControllerattachmentsgetResponses[200]>(path, undefined, config);
  }

  /** Conversation operation */
  async getConversationSendOriginalV1Controllerhumansendoriginal(company: string, conversation: string, message: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetConversationSendOriginalV1ControllerhumansendoriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/messages/{message}/send-original", { "company": company, "conversation": conversation, "message": message });
    return this._get<GetConversationSendOriginalV1ControllerhumansendoriginalResponses[200]>(path, params, config);
  }

  /** Conversation operation */
  async getConversationWriteOriginalV1Controllerdraftsoriginalcreate(company: string, conversation: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetConversationWriteOriginalV1ControllerdraftsoriginalcreateResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/drafts/write-original", { "company": company, "conversation": conversation });
    return this._get<GetConversationWriteOriginalV1ControllerdraftsoriginalcreateResponses[200]>(path, params, config);
  }

  /** Conversation operation */
  async getConversationWriteOriginalV1Controllerdraftsoriginalupdate(company: string, conversation: string, message: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetConversationWriteOriginalV1ControllerdraftsoriginalupdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/drafts/{message}/write-original", { "company": company, "conversation": conversation, "message": message });
    return this._get<GetConversationWriteOriginalV1ControllerdraftsoriginalupdateResponses[200]>(path, params, config);
  }

  /** Conversation operation */
  async getConversationWriteOriginalV1Controllerlinksoriginal(company: string, conversation: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetConversationWriteOriginalV1ControllerlinksoriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/links/write-original", { "company": company, "conversation": conversation });
    return this._get<GetConversationWriteOriginalV1ControllerlinksoriginalResponses[200]>(path, params, config);
  }

  /** Conversation operation */
  async getConversationWriteOriginalV1Controllerarchiveoriginal(company: string, conversation: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetConversationWriteOriginalV1ControllerarchiveoriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/archive/write-original", { "company": company, "conversation": conversation });
    return this._get<GetConversationWriteOriginalV1ControllerarchiveoriginalResponses[200]>(path, params, config);
  }

  /** Recover the original CRM mailbox creation */
  async getCreatedCrmMailboxWriteOriginal(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetCreatedCrmMailboxWriteOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/mailboxes/write-original", { "company": company });
    return this._get<GetCreatedCrmMailboxWriteOriginalResponses[200]>(path, params, config);
  }

  /** Recover the original CRM mailbox update */
  async getUpdatedCrmMailboxWriteOriginal(company: string, mailbox: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetUpdatedCrmMailboxWriteOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/mailboxes/{mailbox}/write-original", { "company": company, "mailbox": mailbox });
    return this._get<GetUpdatedCrmMailboxWriteOriginalResponses[200]>(path, params, config);
  }

  /** Get a CRM conversation */
  async getCrmConversation(company: string, conversation: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}", { "company": company, "conversation": conversation });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Retrieve the original human WhatsApp CRM send */
  async getCrmWhatsAppMessageOriginal(company: string, conversation: string, message: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<GetCrmWhatsAppMessageOriginalResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/messages/{message}/whatsapp-cloud/original", { "company": company, "conversation": conversation, "message": message });
    return this._get<GetCrmWhatsAppMessageOriginalResponses[200]>(path, params, config);
  }

  /** List CRM conversations */
  async listCrmConversations(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/conversation", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Read CRM WhatsApp templates and reply window */
  async listCrmWhatsAppMessageTemplates(company: string, conversation: string, message: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/messages/{message}/whatsapp-cloud/templates", { "company": company, "conversation": conversation, "message": message });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /** Prepare the human WhatsApp CRM send */
  async prepareCrmWhatsAppMessage(company: string, conversation: string, message: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<PrepareCrmWhatsAppMessageResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/messages/{message}/whatsapp-cloud/preparation", { "company": company, "conversation": conversation, "message": message });
    return this._get<PrepareCrmWhatsAppMessageResponses[200]>(path, params, config);
  }

  /** Conversation operation */
  async saveConversationDraftV1Controllerdraftscreate(company: string, conversation: string, body?: SaveConversationDraftV1ControllerdraftscreateData["body"], config?: RequestConfig): Promise<SaveConversationDraftV1ControllerdraftscreateResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/drafts", { "company": company, "conversation": conversation });
    return this._send<SaveConversationDraftV1ControllerdraftscreateResponses[200]>("POST", path, body, config);
  }

  /** Conversation operation */
  async saveConversationDraftV1Controllerdraftsupdate(company: string, conversation: string, message: string, body?: SaveConversationDraftV1ControllerdraftsupdateData["body"], config?: RequestConfig): Promise<SaveConversationDraftV1ControllerdraftsupdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/drafts/{message}", { "company": company, "conversation": conversation, "message": message });
    return this._send<SaveConversationDraftV1ControllerdraftsupdateResponses[200]>("PATCH", path, body, config, { idempotent: true });
  }

  /** Conversation operation */
  async sendConversationMessageV1Controllerhumansend(company: string, conversation: string, message: string, body?: SendConversationMessageV1ControllerhumansendData["body"], config?: RequestConfig): Promise<SendConversationMessageV1ControllerhumansendResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/messages/{message}/send", { "company": company, "conversation": conversation, "message": message });
    return this._send<SendConversationMessageV1ControllerhumansendResponses[200]>("POST", path, body, config);
  }

  /** Send the original human WhatsApp CRM message */
  async sendCrmWhatsAppMessage(company: string, conversation: string, message: string, body?: SendCrmWhatsAppMessageData["body"], config?: RequestConfig): Promise<SendCrmWhatsAppMessageResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/messages/{message}/whatsapp-cloud/send", { "company": company, "conversation": conversation, "message": message });
    return this._send<SendCrmWhatsAppMessageResponses[200]>("POST", path, body, config);
  }

  /** Conversation operation */
  async setConversationLinksV1Controllerlinksupdate(company: string, conversation: string, body?: SetConversationLinksV1ControllerlinksupdateData["body"], config?: RequestConfig): Promise<SetConversationLinksV1ControllerlinksupdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/links", { "company": company, "conversation": conversation });
    return this._send<SetConversationLinksV1ControllerlinksupdateResponses[200]>("PATCH", path, body, config, { idempotent: true });
  }

  /** Update local mailbox configuration for CRM */
  async updateMailboxConfigurationV1(company: string, mailbox: string, body?: UpdateMailboxConfigurationV1Data["body"], config?: RequestConfig): Promise<UpdateMailboxConfigurationV1Responses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/mailboxes/{mailbox}", { "company": company, "mailbox": mailbox });
    return this._send<UpdateMailboxConfigurationV1Responses[200]>("PATCH", path, body, config);
  }

  /** Conversation operation */
  async uploadBinaryConversationAttachmentV1Controller(company: string, conversation: string, formData: FormData, config?: RequestConfig): Promise<UploadBinaryConversationAttachmentV1ControllerResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/conversation/{conversation}/attachments", { "company": company, "conversation": conversation });
    return this._sendForm<UploadBinaryConversationAttachmentV1ControllerResponses[200]>(path, formData, config);
  }
}
