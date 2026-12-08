// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1TicketbaiAuthorizationRegisterResponses, PublicApiV1TicketbaiAuthorizationShowResponses, PublicApiV1TicketbaiChainValidateResponses, PublicApiV1TicketbaiConfigResponses, PublicApiV1TicketbaiRecordsCorrectableDataResponses, PublicApiV1TicketbaiRecordsCorrectionsCreateData, PublicApiV1TicketbaiRecordsCorrectionsCreateResponses, PublicApiV1TicketbaiRecordsCorrectionsListResponses, PublicApiV1TicketbaiRecordsRetryBlockedResponses, PublicApiV1TicketbaiRecordsRetryResponses, PublicApiV1TicketbaiRecordsShowResponses, PublicApiV1TicketbaiSettingsUpdateData, PublicApiV1TicketbaiSettingsUpdateResponses, PublicApiV1TicketbaiSoftwareResponses, PublicApiV1TicketbaiStatsResponses } from "../generated/types.gen.js";


export class TicketbaiRecordsCorrectionsResource extends BaseResource {
  /** Correct a TicketBAI record */
  async create(company: string, record: string, body?: PublicApiV1TicketbaiRecordsCorrectionsCreateData["body"], config?: RequestConfig): Promise<PublicApiV1TicketbaiRecordsCorrectionsCreateResponses[202]> {
    const path = this.buildPath("/companies/{company}/ticketbai/records/{record}/corrections", { "company": company, "record": record });
    return this._send<PublicApiV1TicketbaiRecordsCorrectionsCreateResponses[202]>("POST", path, body, config);
  }

  /** List the corrections of a TicketBAI record */
  async list(company: string, record: string, config?: RequestConfig): Promise<PublicApiV1TicketbaiRecordsCorrectionsListResponses[200]> {
    const path = this.buildPath("/companies/{company}/ticketbai/records/{record}/corrections", { "company": company, "record": record });
    return this._get<PublicApiV1TicketbaiRecordsCorrectionsListResponses[200]>(path, undefined, config);
  }
}

export class TicketbaiRecordsResource extends BaseResource {
  readonly corrections: TicketbaiRecordsCorrectionsResource;

  constructor(client: HttpClient) {
    super(client);
    this.corrections = new TicketbaiRecordsCorrectionsResource(client);
  }

  /** Download the XML of a TicketBAI record */
  async xml(company: string, record: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/ticketbai/records/{record}/xml", { "company": company, "record": record });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** Download the XML archive of a period */
  async xmlArchive(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/ticketbai/records/xml-archive", { "company": company });
    return this._binary(path, "GET", params, undefined, config);
  }

  /** Retrieve the correctable data of a TicketBAI record */
  async correctableData(company: string, record: string, config?: RequestConfig): Promise<PublicApiV1TicketbaiRecordsCorrectableDataResponses[200]> {
    const path = this.buildPath("/companies/{company}/ticketbai/records/{record}/correctable-data", { "company": company, "record": record });
    return this._get<PublicApiV1TicketbaiRecordsCorrectableDataResponses[200]>(path, undefined, config);
  }

  /** List TicketBAI records */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/ticketbai/records", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }

  /** Retry every blocked TicketBAI record */
  async retryBlocked(company: string, config?: RequestConfig): Promise<PublicApiV1TicketbaiRecordsRetryBlockedResponses[202]> {
    const path = this.buildPath("/companies/{company}/ticketbai/records/retry-blocked", { "company": company });
    return this._send<PublicApiV1TicketbaiRecordsRetryBlockedResponses[202]>("POST", path, undefined, config);
  }

  /** Retry a TicketBAI record */
  async retry(company: string, record: string, config?: RequestConfig): Promise<PublicApiV1TicketbaiRecordsRetryResponses[200]> {
    const path = this.buildPath("/companies/{company}/ticketbai/records/{record}/retry", { "company": company, "record": record });
    return this._send<PublicApiV1TicketbaiRecordsRetryResponses[200]>("POST", path, undefined, config);
  }

  /** Retrieve a TicketBAI record */
  async show(company: string, record: string, config?: RequestConfig): Promise<PublicApiV1TicketbaiRecordsShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/ticketbai/records/{record}", { "company": company, "record": record });
    return this._get<PublicApiV1TicketbaiRecordsShowResponses[200]>(path, undefined, config);
  }
}

export class TicketbaiAuthorizationResource extends BaseResource {
  /** Download the authorization copy */
  async file(company: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/ticketbai/authorization/file", { "company": company });
    return this._binary(path, "GET", undefined, undefined, config);
  }

  /** Retrieve the submission authorization */
  async show(company: string, config?: RequestConfig): Promise<PublicApiV1TicketbaiAuthorizationShowResponses[200]> {
    const path = this.buildPath("/companies/{company}/ticketbai/authorization", { "company": company });
    return this._get<PublicApiV1TicketbaiAuthorizationShowResponses[200]>(path, undefined, config);
  }

  /** Register a submission authorization */
  async register(company: string, formData: FormData, config?: RequestConfig): Promise<PublicApiV1TicketbaiAuthorizationRegisterResponses[201]> {
    const path = this.buildPath("/companies/{company}/ticketbai/authorization", { "company": company });
    return this._sendForm<PublicApiV1TicketbaiAuthorizationRegisterResponses[201]>(path, formData, config);
  }

  /** Revoke the submission authorization */
  async revoke(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<unknown> {
    const path = this.buildPath("/companies/{company}/ticketbai/authorization", { "company": company });
    return this._delete<unknown>(path, params, config, { idempotent: true });
  }

  /** Prepare the authorization document */
  async document(company: string, config?: RequestConfig): Promise<BinaryResponse> {
    const path = this.buildPath("/companies/{company}/ticketbai/authorization/document", { "company": company });
    return this._binary(path, "POST", undefined, undefined, config);
  }
}

export class TicketbaiSettingsResource extends BaseResource {
  /** Update TicketBAI settings */
  async update(company: string, body?: PublicApiV1TicketbaiSettingsUpdateData["body"], config?: RequestConfig): Promise<PublicApiV1TicketbaiSettingsUpdateResponses[200]> {
    const path = this.buildPath("/companies/{company}/ticketbai/settings", { "company": company });
    return this._send<PublicApiV1TicketbaiSettingsUpdateResponses[200]>("PATCH", path, body, config, { idempotent: true });
  }
}

export class TicketbaiChainResource extends BaseResource {
  /** Validate the TicketBAI chain */
  async validate(company: string, config?: RequestConfig): Promise<PublicApiV1TicketbaiChainValidateResponses[200]> {
    const path = this.buildPath("/companies/{company}/ticketbai/chain/validate", { "company": company });
    return this._send<PublicApiV1TicketbaiChainValidateResponses[200]>("POST", path, undefined, config);
  }
}

export class TicketbaiResource extends BaseResource {
  readonly records: TicketbaiRecordsResource;
  readonly authorization: TicketbaiAuthorizationResource;
  readonly settings: TicketbaiSettingsResource;
  readonly chain: TicketbaiChainResource;

  constructor(client: HttpClient) {
    super(client);
    this.records = new TicketbaiRecordsResource(client);
    this.authorization = new TicketbaiAuthorizationResource(client);
    this.settings = new TicketbaiSettingsResource(client);
    this.chain = new TicketbaiChainResource(client);
  }

  /** Retrieve TicketBAI config */
  async config(company: string, config?: RequestConfig): Promise<PublicApiV1TicketbaiConfigResponses[200]> {
    const path = this.buildPath("/companies/{company}/ticketbai/config", { "company": company });
    return this._get<PublicApiV1TicketbaiConfigResponses[200]>(path, undefined, config);
  }

  /** Retrieve the TicketBAI software data */
  async software(company: string, config?: RequestConfig): Promise<PublicApiV1TicketbaiSoftwareResponses[200]> {
    const path = this.buildPath("/companies/{company}/ticketbai/software", { "company": company });
    return this._get<PublicApiV1TicketbaiSoftwareResponses[200]>(path, undefined, config);
  }

  /** Get TicketBAI stats */
  async stats(company: string, config?: RequestConfig): Promise<PublicApiV1TicketbaiStatsResponses[200]> {
    const path = this.buildPath("/companies/{company}/ticketbai/stats", { "company": company });
    return this._get<PublicApiV1TicketbaiStatsResponses[200]>(path, undefined, config);
  }
}
