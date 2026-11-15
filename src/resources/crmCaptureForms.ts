// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { CrmGetCaptureFormResponses, CrmGetCaptureMetricsResponses, CrmGetOriginalCaptureFormSaveResponses, CrmGetServiceFormReferencesResponses, CrmPrepareCaptureFormSaveResponses, CrmPublishCaptureFormData, CrmPublishCaptureFormResponses, CrmReauthorizeCaptureFormData, CrmReauthorizeCaptureFormResponses, CrmReauthorizeMetaCaptureData, CrmReauthorizeMetaCaptureResponses, CrmRotateCaptureAccessData, CrmRotateCaptureAccessResponses, CrmSaveCaptureFormData, CrmSaveCaptureFormResponses } from "../generated/types.gen.js";


export class CrmCaptureFormsResource extends BaseResource {
  /** Get Capture Form */
  async crmGetCaptureForm(company: string, form: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetCaptureFormResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/{form}", { "company": company, "form": form });
    return this._get<CrmGetCaptureFormResponses[200]>(path, params, config);
  }

  /** Get Capture Metrics */
  async crmGetCaptureMetrics(company: string, form: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetCaptureMetricsResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/{form}/metrics", { "company": company, "form": form });
    return this._get<CrmGetCaptureMetricsResponses[200]>(path, params, config);
  }

  /**
   * Get Original Capture Form Save
   * Declared headers (X-Crm-Save-Attempt) go in `config.headers`.
   */
  async crmGetOriginalCaptureFormSave(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmGetOriginalCaptureFormSaveResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/save-original", { "company": company });
    return this._get<CrmGetOriginalCaptureFormSaveResponses[200]>(path, params, config);
  }

  /** List current WebToTicket form references */
  async crmGetServiceFormReferences(company: string, config?: RequestConfig): Promise<CrmGetServiceFormReferencesResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/service-form-references", { "company": company });
    return this._get<CrmGetServiceFormReferencesResponses[200]>(path, undefined, config);
  }

  /** List Capture Forms */
  async crmListCaptureForms(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms", { "company": company });
    return this._paginate<unknown>(path, params, "cursor", config);
  }

  /**
   * Save Capture Form
   * Declared headers (X-Crm-Save-Attempt) go in `config.headers`.
   */
  async crmSaveCaptureForm(company: string, body?: CrmSaveCaptureFormData["body"], config?: RequestConfig): Promise<CrmSaveCaptureFormResponses[201]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms", { "company": company });
    return this._send<CrmSaveCaptureFormResponses[201]>("POST", path, body, config);
  }

  /** Prepare Capture Form Save */
  async crmPrepareCaptureFormSave(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<CrmPrepareCaptureFormSaveResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/save-attempt", { "company": company });
    return this._get<CrmPrepareCaptureFormSaveResponses[200]>(path, params, config);
  }

  /** Publish Capture Form */
  async crmPublishCaptureForm(company: string, form: string, body?: CrmPublishCaptureFormData["body"], config?: RequestConfig): Promise<CrmPublishCaptureFormResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/{form}/publish", { "company": company, "form": form });
    return this._send<CrmPublishCaptureFormResponses[200]>("POST", path, body, config);
  }

  /** Reauthorize Capture Form */
  async crmReauthorizeCaptureForm(company: string, form: string, body?: CrmReauthorizeCaptureFormData["body"], config?: RequestConfig): Promise<CrmReauthorizeCaptureFormResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/{form}/reauthorize", { "company": company, "form": form });
    return this._send<CrmReauthorizeCaptureFormResponses[200]>("POST", path, body, config);
  }

  /** Reauthorize an exact Meta capture publication */
  async crmReauthorizeMetaCapture(company: string, connection: string, form: string, body?: CrmReauthorizeMetaCaptureData["body"], config?: RequestConfig): Promise<CrmReauthorizeMetaCaptureResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/connections/{connection}/capture-forms/{form}/meta-reauthorizations", { "company": company, "connection": connection, "form": form });
    return this._send<CrmReauthorizeMetaCaptureResponses[200]>("POST", path, body, config);
  }

  /** Rotate Capture Access */
  async crmRotateCaptureAccess(company: string, form: string, body?: CrmRotateCaptureAccessData["body"], config?: RequestConfig): Promise<CrmRotateCaptureAccessResponses[200]> {
    const path = this.buildPath("/companies/{company}/crm/capture/forms/{form}/rotate", { "company": company, "form": form });
    return this._send<CrmRotateCaptureAccessResponses[200]>("POST", path, body, config);
  }
}
