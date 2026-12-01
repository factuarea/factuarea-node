import { Factuarea, type CrmCreateLeadRequest } from "@factuarea/sdk";

// Compile only against the installed require declarations (.d.cts).
export function installedCjsTypes(sdk: Factuarea): void {
  const lead: CrmCreateLeadRequest = { name: "Synthetic", estimated_value: { amount: "100.2500", currency: "EUR" } };
  sdk.crm.leads.create(lead, { idempotencyKey: "persisted-original" });
  sdk.crm.knowledgeArticles.receiptArchive({ idempotencyKey: "persisted-original" });
  // @ts-expect-error receipt recovery requires the original key
  sdk.crm.knowledgeArticles.receiptArchive();
  // @ts-expect-error publication requires the native literal confirmation
  sdk.crm.publicHelpCenters.unpublish("uuid", { confirmed: false, expected_version: 7 }, { idempotencyKey: "persisted-original" });
}
