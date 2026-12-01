import { Factuarea, type CrmCreateLeadRequest, type KnowledgeCategorySaveIntent, type PublicHelpCenterPublishIntent } from "@factuarea/sdk";

// Compile only; no recipe is dispatched while checking installed declarations.
export function installedCrmTypes(sdk: Factuarea): void {
  const lead: CrmCreateLeadRequest = { name: "Synthetic", estimated_value: { amount: "100.2500", currency: "EUR" } };
  const category: KnowledgeCategorySaveIntent = { taxonomy_id: "uuid", expected_taxonomy_version: 2, expected_version: null, name: "Synthetic", slug: "synthetic", parent_id: null, visibility: "internal", status: "active" };
  const center: PublicHelpCenterPublishIntent = { confirmed: true, expected_version: 0, slug: "synthetic", display_name: "Synthetic", locale: "es", article_slugs: [] };
  sdk.crm.leads.create(lead, { idempotencyKey: "persisted-original" });
  sdk.crm.knowledgeArticles.categorySave(category, { idempotencyKey: "persisted-original", humanConfirmed: true });
  sdk.crm.publicHelpCenters.publish(center, { idempotencyKey: "persisted-original" });
  // @ts-expect-error monetary values are native decimal strings
  sdk.crm.leads.create({ estimated_value: { amount: 100.25, currency: "EUR" } });
  // @ts-expect-error recovery requires the original key
  sdk.crm.knowledgeArticles.receiptSave();
  // @ts-expect-error Knowledge writes require local review
  sdk.crm.knowledgeArticles.archive("uuid", { expected_version: 7 }, { idempotencyKey: "persisted-original" });
  // @ts-expect-error category creation cannot supply an entity identity
  sdk.crm.knowledgeArticles.categorySave({ ...category, id: "uuid" }, { idempotencyKey: "persisted-original", humanConfirmed: true });
  // @ts-expect-error the administrative group does not offer anonymous content reads
  sdk.crm.publicHelpCenters.search({});
}
