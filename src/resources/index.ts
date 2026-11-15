// AUTO-GENERATED. Do not edit by hand. Regenerate with `npm run generate:resources`.

import type { HttpClient } from "../core/http-client.js";
import { AbsenceBalancesResource } from "./absenceBalances.js";
import { AbsenceCalendarResource } from "./absenceCalendar.js";
import { AbsencePoliciesResource } from "./absencePolicies.js";
import { AbsenceRequestsResource } from "./absenceRequests.js";
import { AbsenceTypesResource } from "./absenceTypes.js";
import { AccountResource } from "./account.js";
import { AdditionalNifSeatsResource } from "./additionalNifSeats.js";
import { AgendaResource } from "./agenda.js";
import { AutomationResource } from "./automation.js";
import { AutomationsResource } from "./automations.js";
import { BookingResource } from "./booking.js";
import { CompaniesResource } from "./companies.js";
import { ContactsResource } from "./contacts.js";
import { ConversationsResource } from "./conversations.js";
import { CrmAccessContextResource } from "./crmAccessContext.js";
import { CrmAccessPoliciesResource } from "./crmAccessPolicies.js";
import { CrmActivitiesResource } from "./crmActivities.js";
import { CrmAssignmentPoliciesResource } from "./crmAssignmentPolicies.js";
import { CrmBottleMigrationsResource } from "./crmBottleMigrations.js";
import { CrmCaptureFormsResource } from "./crmCaptureForms.js";
import { CrmCaptureSubmissionsResource } from "./crmCaptureSubmissions.js";
import { CrmConfigurationResource } from "./crmConfiguration.js";
import { CrmConnectionsResource } from "./crmConnections.js";
import { CrmContactPeopleResource } from "./crmContactPeople.js";
import { CrmCredentialContextResource } from "./crmCredentialContext.js";
import { CrmCrmsyncResource } from "./crmCrmsync.js";
import { CrmDataGovernanceResource } from "./crmDataGovernance.js";
import { CrmDocumentsResource } from "./crmDocuments.js";
import { CrmEntityExportsResource } from "./crmEntityExports.js";
import { CrmFieldAccessPoliciesResource } from "./crmFieldAccessPolicies.js";
import { CrmForecastResource } from "./crmForecast.js";
import { CrmInsightsResource } from "./crmInsights.js";
import { CrmKnowledgeArticlesResource } from "./crmKnowledgeArticles.js";
import { CrmKnowledgeCategoriesResource } from "./crmKnowledgeCategories.js";
import { CrmLeadsResource } from "./crmLeads.js";
import { CrmMakeWebhooksResource } from "./crmMakeWebhooks.js";
import { CrmOpportunitiesResource } from "./crmOpportunities.js";
import { CrmOpportunityLineItemsResource } from "./crmOpportunityLineItems.js";
import { CrmOpportunitydocumentsResource } from "./crmOpportunitydocuments.js";
import { CrmOpportunityproposalResource } from "./crmOpportunityproposal.js";
import { CrmPipelinesResource } from "./crmPipelines.js";
import { CrmPublicHelpCenterResource } from "./crmPublicHelpCenter.js";
import { CrmSalesGoalsResource } from "./crmSalesGoals.js";
import { CrmSalesTeamsResource } from "./crmSalesTeams.js";
import { CrmSavedViewsResource } from "./crmSavedViews.js";
import { CrmServiceInsightsResource } from "./crmServiceInsights.js";
import { CrmSpreadsheetImportsResource } from "./crmSpreadsheetImports.js";
import { CrmTaskLinksResource } from "./crmTaskLinks.js";
import { CustomerServiceResource } from "./customerService.js";
import { DeliveryNotesResource } from "./deliveryNotes.js";
import { DevelopersResource } from "./developers.js";
import { EmailsResource } from "./emails.js";
import { EmployeeBatchesResource } from "./employeeBatches.js";
import { EmployeeInvitationsResource } from "./employeeInvitations.js";
import { EmployeeSeatOfferRedemptionsResource } from "./employeeSeatOfferRedemptions.js";
import { EmployeeSeatsResource } from "./employeeSeats.js";
import { EmployeesResource } from "./employees.js";
import { EventCatalogResource } from "./eventCatalog.js";
import { EventsResource } from "./events.js";
import { FaceSubmissionsResource } from "./faceSubmissions.js";
import { GestoriaResource } from "./gestoria.js";
import { GestoriaSeatOfferRedemptionsResource } from "./gestoriaSeatOfferRedemptions.js";
import { HolidaysResource } from "./holidays.js";
import { IntegrationsResource } from "./integrations.js";
import { InvoicesResource } from "./invoices.js";
import { ManagedAccountsResource } from "./managedAccounts.js";
import { MonthlyTimeRecordClosesResource } from "./monthlyTimeRecordCloses.js";
import { NotificationsResource } from "./notifications.js";
import { PacksResource } from "./packs.js";
import { PaymentMethodsResource } from "./paymentMethods.js";
import { PayoutsResource } from "./payouts.js";
import { PayrollExportFormatsResource } from "./payrollExportFormats.js";
import { PdfArtifactsResource } from "./pdfArtifacts.js";
import { PdfCommercialIdentitiesResource } from "./pdfCommercialIdentities.js";
import { PdfTemplatePreviewsResource } from "./pdfTemplatePreviews.js";
import { PdfTemplatesResource } from "./pdfTemplates.js";
import { PresenceResource } from "./presence.js";
import { PriceListsResource } from "./priceLists.js";
import { ProductsResource } from "./products.js";
import { ProformasResource } from "./proformas.js";
import { ProjectsResource } from "./projects.js";
import { PromotionsResource } from "./promotions.js";
import { PurchaseInvoicesResource } from "./purchaseInvoices.js";
import { PurchaseScanEmailsResource } from "./purchaseScanEmails.js";
import { PurchaseScansResource } from "./purchaseScans.js";
import { QuotesResource } from "./quotes.js";
import { RecurringInvoicesResource } from "./recurringInvoices.js";
import { SeriesResource } from "./series.js";
import { ServiceLevelResource } from "./serviceLevel.js";
import { ShopifyResource } from "./shopify.js";
import { StoresResource } from "./stores.js";
import { StripeAutoinvoicingResource } from "./stripeAutoinvoicing.js";
import { TaskLabelsResource } from "./taskLabels.js";
import { TaskTimersResource } from "./taskTimers.js";
import { TasksResource } from "./tasks.js";
import { TaxCatalogResource } from "./taxCatalog.js";
import { TaxReportsResource } from "./taxReports.js";
import { TaxesResource } from "./taxes.js";
import { TimeBalancesResource } from "./timeBalances.js";
import { TimeCorrectionsResource } from "./timeCorrections.js";
import { TimeEntriesResource } from "./timeEntries.js";
import { TimeTrackingSettingsResource } from "./timeTrackingSettings.js";
import { TransportDocumentsResource } from "./transportDocuments.js";
import { UsersResource } from "./users.js";
import { VerifactuResource } from "./verifactu.js";
import { WebhookEndpointsResource } from "./webhookEndpoints.js";
import { WoocommerceResource } from "./woocommerce.js";
import { WorkSchedulesResource } from "./workSchedules.js";

export { AbsenceBalancesResource } from "./absenceBalances.js";
export { AbsenceCalendarResource } from "./absenceCalendar.js";
export { AbsencePoliciesResource } from "./absencePolicies.js";
export { AbsenceRequestsResource } from "./absenceRequests.js";
export { AbsenceTypesResource } from "./absenceTypes.js";
export { AccountResource } from "./account.js";
export { AdditionalNifSeatsResource } from "./additionalNifSeats.js";
export { AgendaResource } from "./agenda.js";
export { AutomationResource } from "./automation.js";
export { AutomationsResource } from "./automations.js";
export { BookingResource } from "./booking.js";
export { CompaniesResource } from "./companies.js";
export { ContactsResource } from "./contacts.js";
export { ConversationsResource } from "./conversations.js";
export { CrmAccessContextResource } from "./crmAccessContext.js";
export { CrmAccessPoliciesResource } from "./crmAccessPolicies.js";
export { CrmActivitiesResource } from "./crmActivities.js";
export { CrmAssignmentPoliciesResource } from "./crmAssignmentPolicies.js";
export { CrmBottleMigrationsResource } from "./crmBottleMigrations.js";
export { CrmCaptureFormsResource } from "./crmCaptureForms.js";
export { CrmCaptureSubmissionsResource } from "./crmCaptureSubmissions.js";
export { CrmConfigurationResource } from "./crmConfiguration.js";
export { CrmConnectionsResource } from "./crmConnections.js";
export { CrmContactPeopleResource } from "./crmContactPeople.js";
export { CrmCredentialContextResource } from "./crmCredentialContext.js";
export { CrmCrmsyncResource } from "./crmCrmsync.js";
export { CrmDataGovernanceResource } from "./crmDataGovernance.js";
export { CrmDocumentsResource } from "./crmDocuments.js";
export { CrmEntityExportsResource } from "./crmEntityExports.js";
export { CrmFieldAccessPoliciesResource } from "./crmFieldAccessPolicies.js";
export { CrmForecastResource } from "./crmForecast.js";
export { CrmInsightsResource } from "./crmInsights.js";
export { CrmKnowledgeArticlesResource } from "./crmKnowledgeArticles.js";
export { CrmKnowledgeCategoriesResource } from "./crmKnowledgeCategories.js";
export { CrmLeadsResource } from "./crmLeads.js";
export { CrmMakeWebhooksResource } from "./crmMakeWebhooks.js";
export { CrmOpportunitiesResource } from "./crmOpportunities.js";
export { CrmOpportunityLineItemsResource } from "./crmOpportunityLineItems.js";
export { CrmOpportunitydocumentsResource } from "./crmOpportunitydocuments.js";
export { CrmOpportunityproposalResource } from "./crmOpportunityproposal.js";
export { CrmPipelinesResource } from "./crmPipelines.js";
export { CrmPublicHelpCenterResource } from "./crmPublicHelpCenter.js";
export { CrmSalesGoalsResource } from "./crmSalesGoals.js";
export { CrmSalesTeamsResource } from "./crmSalesTeams.js";
export { CrmSavedViewsResource } from "./crmSavedViews.js";
export { CrmServiceInsightsResource } from "./crmServiceInsights.js";
export { CrmSpreadsheetImportsResource } from "./crmSpreadsheetImports.js";
export { CrmTaskLinksResource } from "./crmTaskLinks.js";
export { CustomerServiceResource } from "./customerService.js";
export { DeliveryNotesResource } from "./deliveryNotes.js";
export { DevelopersResource } from "./developers.js";
export { EmailsResource } from "./emails.js";
export { EmployeeBatchesResource } from "./employeeBatches.js";
export { EmployeeInvitationsResource } from "./employeeInvitations.js";
export { EmployeeSeatOfferRedemptionsResource } from "./employeeSeatOfferRedemptions.js";
export { EmployeeSeatsResource } from "./employeeSeats.js";
export { EmployeesResource } from "./employees.js";
export { EventCatalogResource } from "./eventCatalog.js";
export { EventsResource } from "./events.js";
export { FaceSubmissionsResource } from "./faceSubmissions.js";
export { GestoriaResource } from "./gestoria.js";
export { GestoriaSeatOfferRedemptionsResource } from "./gestoriaSeatOfferRedemptions.js";
export { HolidaysResource } from "./holidays.js";
export { IntegrationsResource } from "./integrations.js";
export { InvoicesResource } from "./invoices.js";
export { ManagedAccountsResource } from "./managedAccounts.js";
export { MonthlyTimeRecordClosesResource } from "./monthlyTimeRecordCloses.js";
export { NotificationsResource } from "./notifications.js";
export { PacksResource } from "./packs.js";
export { PaymentMethodsResource } from "./paymentMethods.js";
export { PayoutsResource } from "./payouts.js";
export { PayrollExportFormatsResource } from "./payrollExportFormats.js";
export { PdfArtifactsResource } from "./pdfArtifacts.js";
export { PdfCommercialIdentitiesResource } from "./pdfCommercialIdentities.js";
export { PdfTemplatePreviewsResource } from "./pdfTemplatePreviews.js";
export { PdfTemplatesResource } from "./pdfTemplates.js";
export { PresenceResource } from "./presence.js";
export { PriceListsResource } from "./priceLists.js";
export { ProductsResource } from "./products.js";
export { ProformasResource } from "./proformas.js";
export { ProjectsResource } from "./projects.js";
export { PromotionsResource } from "./promotions.js";
export { PurchaseInvoicesResource } from "./purchaseInvoices.js";
export { PurchaseScanEmailsResource } from "./purchaseScanEmails.js";
export { PurchaseScansResource } from "./purchaseScans.js";
export { QuotesResource } from "./quotes.js";
export { RecurringInvoicesResource } from "./recurringInvoices.js";
export { SeriesResource } from "./series.js";
export { ServiceLevelResource } from "./serviceLevel.js";
export { ShopifyResource } from "./shopify.js";
export { StoresResource } from "./stores.js";
export { StripeAutoinvoicingResource } from "./stripeAutoinvoicing.js";
export { TaskLabelsResource } from "./taskLabels.js";
export { TaskTimersResource } from "./taskTimers.js";
export { TasksResource } from "./tasks.js";
export { TaxCatalogResource } from "./taxCatalog.js";
export { TaxReportsResource } from "./taxReports.js";
export { TaxesResource } from "./taxes.js";
export { TimeBalancesResource } from "./timeBalances.js";
export { TimeCorrectionsResource } from "./timeCorrections.js";
export { TimeEntriesResource } from "./timeEntries.js";
export { TimeTrackingSettingsResource } from "./timeTrackingSettings.js";
export { TransportDocumentsResource } from "./transportDocuments.js";
export { UsersResource } from "./users.js";
export { VerifactuResource } from "./verifactu.js";
export { WebhookEndpointsResource } from "./webhookEndpoints.js";
export { WoocommerceResource } from "./woocommerce.js";
export { WorkSchedulesResource } from "./workSchedules.js";

export interface ResourceNamespaces {
  absenceBalances: AbsenceBalancesResource;
  absenceCalendar: AbsenceCalendarResource;
  absencePolicies: AbsencePoliciesResource;
  absenceRequests: AbsenceRequestsResource;
  absenceTypes: AbsenceTypesResource;
  account: AccountResource;
  additionalNifSeats: AdditionalNifSeatsResource;
  agenda: AgendaResource;
  automation: AutomationResource;
  automations: AutomationsResource;
  booking: BookingResource;
  companies: CompaniesResource;
  contacts: ContactsResource;
  conversations: ConversationsResource;
  crmAccessContext: CrmAccessContextResource;
  crmAccessPolicies: CrmAccessPoliciesResource;
  crmActivities: CrmActivitiesResource;
  crmAssignmentPolicies: CrmAssignmentPoliciesResource;
  crmBottleMigrations: CrmBottleMigrationsResource;
  crmCaptureForms: CrmCaptureFormsResource;
  crmCaptureSubmissions: CrmCaptureSubmissionsResource;
  crmConfiguration: CrmConfigurationResource;
  crmConnections: CrmConnectionsResource;
  crmContactPeople: CrmContactPeopleResource;
  crmCredentialContext: CrmCredentialContextResource;
  crmCrmsync: CrmCrmsyncResource;
  crmDataGovernance: CrmDataGovernanceResource;
  crmDocuments: CrmDocumentsResource;
  crmEntityExports: CrmEntityExportsResource;
  crmFieldAccessPolicies: CrmFieldAccessPoliciesResource;
  crmForecast: CrmForecastResource;
  crmInsights: CrmInsightsResource;
  crmKnowledgeArticles: CrmKnowledgeArticlesResource;
  crmKnowledgeCategories: CrmKnowledgeCategoriesResource;
  crmLeads: CrmLeadsResource;
  crmMakeWebhooks: CrmMakeWebhooksResource;
  crmOpportunities: CrmOpportunitiesResource;
  crmOpportunityLineItems: CrmOpportunityLineItemsResource;
  crmOpportunitydocuments: CrmOpportunitydocumentsResource;
  crmOpportunityproposal: CrmOpportunityproposalResource;
  crmPipelines: CrmPipelinesResource;
  crmPublicHelpCenter: CrmPublicHelpCenterResource;
  crmSalesGoals: CrmSalesGoalsResource;
  crmSalesTeams: CrmSalesTeamsResource;
  crmSavedViews: CrmSavedViewsResource;
  crmServiceInsights: CrmServiceInsightsResource;
  crmSpreadsheetImports: CrmSpreadsheetImportsResource;
  crmTaskLinks: CrmTaskLinksResource;
  customerService: CustomerServiceResource;
  deliveryNotes: DeliveryNotesResource;
  developers: DevelopersResource;
  emails: EmailsResource;
  employeeBatches: EmployeeBatchesResource;
  employeeInvitations: EmployeeInvitationsResource;
  employeeSeatOfferRedemptions: EmployeeSeatOfferRedemptionsResource;
  employeeSeats: EmployeeSeatsResource;
  employees: EmployeesResource;
  eventCatalog: EventCatalogResource;
  events: EventsResource;
  faceSubmissions: FaceSubmissionsResource;
  gestoria: GestoriaResource;
  gestoriaSeatOfferRedemptions: GestoriaSeatOfferRedemptionsResource;
  holidays: HolidaysResource;
  integrations: IntegrationsResource;
  invoices: InvoicesResource;
  managedAccounts: ManagedAccountsResource;
  monthlyTimeRecordCloses: MonthlyTimeRecordClosesResource;
  notifications: NotificationsResource;
  packs: PacksResource;
  paymentMethods: PaymentMethodsResource;
  payouts: PayoutsResource;
  payrollExportFormats: PayrollExportFormatsResource;
  pdfArtifacts: PdfArtifactsResource;
  pdfCommercialIdentities: PdfCommercialIdentitiesResource;
  pdfTemplatePreviews: PdfTemplatePreviewsResource;
  pdfTemplates: PdfTemplatesResource;
  presence: PresenceResource;
  priceLists: PriceListsResource;
  products: ProductsResource;
  proformas: ProformasResource;
  projects: ProjectsResource;
  promotions: PromotionsResource;
  purchaseInvoices: PurchaseInvoicesResource;
  purchaseScanEmails: PurchaseScanEmailsResource;
  purchaseScans: PurchaseScansResource;
  quotes: QuotesResource;
  recurringInvoices: RecurringInvoicesResource;
  series: SeriesResource;
  serviceLevel: ServiceLevelResource;
  shopify: ShopifyResource;
  stores: StoresResource;
  stripeAutoinvoicing: StripeAutoinvoicingResource;
  taskLabels: TaskLabelsResource;
  taskTimers: TaskTimersResource;
  tasks: TasksResource;
  taxCatalog: TaxCatalogResource;
  taxReports: TaxReportsResource;
  taxes: TaxesResource;
  timeBalances: TimeBalancesResource;
  timeCorrections: TimeCorrectionsResource;
  timeEntries: TimeEntriesResource;
  timeTrackingSettings: TimeTrackingSettingsResource;
  transportDocuments: TransportDocumentsResource;
  users: UsersResource;
  verifactu: VerifactuResource;
  webhookEndpoints: WebhookEndpointsResource;
  woocommerce: WoocommerceResource;
  workSchedules: WorkSchedulesResource;
}

export function createResources(client: HttpClient): ResourceNamespaces {
  return {
    absenceBalances: new AbsenceBalancesResource(client),
    absenceCalendar: new AbsenceCalendarResource(client),
    absencePolicies: new AbsencePoliciesResource(client),
    absenceRequests: new AbsenceRequestsResource(client),
    absenceTypes: new AbsenceTypesResource(client),
    account: new AccountResource(client),
    additionalNifSeats: new AdditionalNifSeatsResource(client),
    agenda: new AgendaResource(client),
    automation: new AutomationResource(client),
    automations: new AutomationsResource(client),
    booking: new BookingResource(client),
    companies: new CompaniesResource(client),
    contacts: new ContactsResource(client),
    conversations: new ConversationsResource(client),
    crmAccessContext: new CrmAccessContextResource(client),
    crmAccessPolicies: new CrmAccessPoliciesResource(client),
    crmActivities: new CrmActivitiesResource(client),
    crmAssignmentPolicies: new CrmAssignmentPoliciesResource(client),
    crmBottleMigrations: new CrmBottleMigrationsResource(client),
    crmCaptureForms: new CrmCaptureFormsResource(client),
    crmCaptureSubmissions: new CrmCaptureSubmissionsResource(client),
    crmConfiguration: new CrmConfigurationResource(client),
    crmConnections: new CrmConnectionsResource(client),
    crmContactPeople: new CrmContactPeopleResource(client),
    crmCredentialContext: new CrmCredentialContextResource(client),
    crmCrmsync: new CrmCrmsyncResource(client),
    crmDataGovernance: new CrmDataGovernanceResource(client),
    crmDocuments: new CrmDocumentsResource(client),
    crmEntityExports: new CrmEntityExportsResource(client),
    crmFieldAccessPolicies: new CrmFieldAccessPoliciesResource(client),
    crmForecast: new CrmForecastResource(client),
    crmInsights: new CrmInsightsResource(client),
    crmKnowledgeArticles: new CrmKnowledgeArticlesResource(client),
    crmKnowledgeCategories: new CrmKnowledgeCategoriesResource(client),
    crmLeads: new CrmLeadsResource(client),
    crmMakeWebhooks: new CrmMakeWebhooksResource(client),
    crmOpportunities: new CrmOpportunitiesResource(client),
    crmOpportunityLineItems: new CrmOpportunityLineItemsResource(client),
    crmOpportunitydocuments: new CrmOpportunitydocumentsResource(client),
    crmOpportunityproposal: new CrmOpportunityproposalResource(client),
    crmPipelines: new CrmPipelinesResource(client),
    crmPublicHelpCenter: new CrmPublicHelpCenterResource(client),
    crmSalesGoals: new CrmSalesGoalsResource(client),
    crmSalesTeams: new CrmSalesTeamsResource(client),
    crmSavedViews: new CrmSavedViewsResource(client),
    crmServiceInsights: new CrmServiceInsightsResource(client),
    crmSpreadsheetImports: new CrmSpreadsheetImportsResource(client),
    crmTaskLinks: new CrmTaskLinksResource(client),
    customerService: new CustomerServiceResource(client),
    deliveryNotes: new DeliveryNotesResource(client),
    developers: new DevelopersResource(client),
    emails: new EmailsResource(client),
    employeeBatches: new EmployeeBatchesResource(client),
    employeeInvitations: new EmployeeInvitationsResource(client),
    employeeSeatOfferRedemptions: new EmployeeSeatOfferRedemptionsResource(client),
    employeeSeats: new EmployeeSeatsResource(client),
    employees: new EmployeesResource(client),
    eventCatalog: new EventCatalogResource(client),
    events: new EventsResource(client),
    faceSubmissions: new FaceSubmissionsResource(client),
    gestoria: new GestoriaResource(client),
    gestoriaSeatOfferRedemptions: new GestoriaSeatOfferRedemptionsResource(client),
    holidays: new HolidaysResource(client),
    integrations: new IntegrationsResource(client),
    invoices: new InvoicesResource(client),
    managedAccounts: new ManagedAccountsResource(client),
    monthlyTimeRecordCloses: new MonthlyTimeRecordClosesResource(client),
    notifications: new NotificationsResource(client),
    packs: new PacksResource(client),
    paymentMethods: new PaymentMethodsResource(client),
    payouts: new PayoutsResource(client),
    payrollExportFormats: new PayrollExportFormatsResource(client),
    pdfArtifacts: new PdfArtifactsResource(client),
    pdfCommercialIdentities: new PdfCommercialIdentitiesResource(client),
    pdfTemplatePreviews: new PdfTemplatePreviewsResource(client),
    pdfTemplates: new PdfTemplatesResource(client),
    presence: new PresenceResource(client),
    priceLists: new PriceListsResource(client),
    products: new ProductsResource(client),
    proformas: new ProformasResource(client),
    projects: new ProjectsResource(client),
    promotions: new PromotionsResource(client),
    purchaseInvoices: new PurchaseInvoicesResource(client),
    purchaseScanEmails: new PurchaseScanEmailsResource(client),
    purchaseScans: new PurchaseScansResource(client),
    quotes: new QuotesResource(client),
    recurringInvoices: new RecurringInvoicesResource(client),
    series: new SeriesResource(client),
    serviceLevel: new ServiceLevelResource(client),
    shopify: new ShopifyResource(client),
    stores: new StoresResource(client),
    stripeAutoinvoicing: new StripeAutoinvoicingResource(client),
    taskLabels: new TaskLabelsResource(client),
    taskTimers: new TaskTimersResource(client),
    tasks: new TasksResource(client),
    taxCatalog: new TaxCatalogResource(client),
    taxReports: new TaxReportsResource(client),
    taxes: new TaxesResource(client),
    timeBalances: new TimeBalancesResource(client),
    timeCorrections: new TimeCorrectionsResource(client),
    timeEntries: new TimeEntriesResource(client),
    timeTrackingSettings: new TimeTrackingSettingsResource(client),
    transportDocuments: new TransportDocumentsResource(client),
    users: new UsersResource(client),
    verifactu: new VerifactuResource(client),
    webhookEndpoints: new WebhookEndpointsResource(client),
    woocommerce: new WoocommerceResource(client),
    workSchedules: new WorkSchedulesResource(client),
  };
}
