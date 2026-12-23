// AUTO-GENERATED resource wrapper. Do not edit by hand.
// Regenerate with `npm run generate:resources`. These wrappers compose the
// hand-written core (`../core`) only — never the generated HTTP layer (D5).
//
// Method names follow backend/docs/api/sdk-method-naming.md @ 1.1.0.

import { BaseResource, type RequestConfig } from "../core/resource.js";
import type { HttpClient, BinaryResponse } from "../core/http-client.js";
import type { Page } from "../core/pagination.js";
import type { PublicApiV1BankRuleProposalsAcceptResponses, PublicApiV1BankRuleProposalsDismissResponses } from "../generated/types.gen.js";


export class BankRuleProposalsResource extends BaseResource {
  /** Accept a bank rule proposal */
  async accept(company: string, bankRuleProposal: string, config?: RequestConfig): Promise<PublicApiV1BankRuleProposalsAcceptResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-rule-proposals/{bank_rule_proposal}/accept", { "company": company, "bank_rule_proposal": bankRuleProposal });
    return this._send<PublicApiV1BankRuleProposalsAcceptResponses[200]>("POST", path, undefined, config);
  }

  /** Dismiss a bank rule proposal */
  async dismiss(company: string, bankRuleProposal: string, config?: RequestConfig): Promise<PublicApiV1BankRuleProposalsDismissResponses[200]> {
    const path = this.buildPath("/companies/{company}/bank-rule-proposals/{bank_rule_proposal}/dismiss", { "company": company, "bank_rule_proposal": bankRuleProposal });
    return this._send<PublicApiV1BankRuleProposalsDismissResponses[200]>("POST", path, undefined, config);
  }

  /** List bank rule proposals */
  async list(company: string, params?: Record<string, unknown>, config?: RequestConfig): Promise<Page<unknown>> {
    const path = this.buildPath("/companies/{company}/bank-rule-proposals", { "company": company });
    return this._paginate<unknown>(path, params, "starting_after", config);
  }
}
