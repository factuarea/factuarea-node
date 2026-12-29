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
import { AutomationsResource } from "./automations.js";
import { BankAccountsResource } from "./bankAccounts.js";
import { BankConnectionAccountsResource } from "./bankConnectionAccounts.js";
import { BankConnectionAuthorizationsResource } from "./bankConnectionAuthorizations.js";
import { BankConnectionsResource } from "./bankConnections.js";
import { BankDetectionFindingsResource } from "./bankDetectionFindings.js";
import { BankInstitutionsResource } from "./bankInstitutions.js";
import { BankInternalTransfersResource } from "./bankInternalTransfers.js";
import { BankLoansResource } from "./bankLoans.js";
import { BankPaymentsResource } from "./bankPayments.js";
import { BankPositionResource } from "./bankPosition.js";
import { BankReconciliationBatchesResource } from "./bankReconciliationBatches.js";
import { BankReconciliationsResource } from "./bankReconciliations.js";
import { BankRuleProposalsResource } from "./bankRuleProposals.js";
import { BankRulesResource } from "./bankRules.js";
import { BankSettlementGroupsResource } from "./bankSettlementGroups.js";
import { BankStatementsResource } from "./bankStatements.js";
import { BankTransactionAttachmentsResource } from "./bankTransactionAttachments.js";
import { BankTransactionsResource } from "./bankTransactions.js";
import { CarriersResource } from "./carriers.js";
import { CollectionAccountAssignmentsResource } from "./collectionAccountAssignments.js";
import { CompaniesResource } from "./companies.js";
import { CompanyActivitiesResource } from "./companyActivities.js";
import { ContactsResource } from "./contacts.js";
import { CrmResource } from "./crm.js";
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
import { FixedAssetsResource } from "./fixedAssets.js";
import { GestoriaResource } from "./gestoria.js";
import { GestoriaSeatOfferRedemptionsResource } from "./gestoriaSeatOfferRedemptions.js";
import { GoodsReceiptsResource } from "./goodsReceipts.js";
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
import { PurchaseOrdersResource } from "./purchaseOrders.js";
import { PurchaseReceiptsResource } from "./purchaseReceipts.js";
import { PurchaseReorderSuggestionsResource } from "./purchaseReorderSuggestions.js";
import { PurchaseScanEmailsResource } from "./purchaseScanEmails.js";
import { PurchaseScansResource } from "./purchaseScans.js";
import { QuotesResource } from "./quotes.js";
import { RecurringInvoicesResource } from "./recurringInvoices.js";
import { ReturnsResource } from "./returns.js";
import { SalesOrdersResource } from "./salesOrders.js";
import { SelfBilledInvoicesResource } from "./selfBilledInvoices.js";
import { SelfBillingResource } from "./selfBilling.js";
import { SelfBillingAgreementsResource } from "./selfBillingAgreements.js";
import { SelfBillingSettingsResource } from "./selfBillingSettings.js";
import { SepaBatchesResource } from "./sepaBatches.js";
import { SepaCreditorIdentifiersResource } from "./sepaCreditorIdentifiers.js";
import { SepaMandatesResource } from "./sepaMandates.js";
import { SeriesResource } from "./series.js";
import { ShopifyResource } from "./shopify.js";
import { StockAvailabilityResource } from "./stockAvailability.js";
import { StockMovementsResource } from "./stockMovements.js";
import { StockReservationsResource } from "./stockReservations.js";
import { StockTransfersResource } from "./stockTransfers.js";
import { StorefrontResource } from "./storefront.js";
import { StorefrontKeysResource } from "./storefrontKeys.js";
import { StoresResource } from "./stores.js";
import { StripeAutoinvoicingResource } from "./stripeAutoinvoicing.js";
import { TaskLabelsResource } from "./taskLabels.js";
import { TaskTimersResource } from "./taskTimers.js";
import { TasksResource } from "./tasks.js";
import { TaxCatalogResource } from "./taxCatalog.js";
import { TaxReportPaymentsResource } from "./taxReportPayments.js";
import { TaxReportsResource } from "./taxReports.js";
import { TaxesResource } from "./taxes.js";
import { TimeBalancesResource } from "./timeBalances.js";
import { TimeCorrectionsResource } from "./timeCorrections.js";
import { TimeEntriesResource } from "./timeEntries.js";
import { TimeTrackingSettingsResource } from "./timeTrackingSettings.js";
import { TransportDocumentsResource } from "./transportDocuments.js";
import { TreasuryAlertRulesResource } from "./treasuryAlertRules.js";
import { TreasuryBudgetsResource } from "./treasuryBudgets.js";
import { TreasuryDetectedRecurrencesResource } from "./treasuryDetectedRecurrences.js";
import { TreasuryForecastResource } from "./treasuryForecast.js";
import { TreasuryOverviewResource } from "./treasuryOverview.js";
import { TreasuryReportsResource } from "./treasuryReports.js";
import { TreasuryScenariosResource } from "./treasuryScenarios.js";
import { TreasuryScheduledItemsResource } from "./treasuryScheduledItems.js";
import { UsersResource } from "./users.js";
import { VatRegistersResource } from "./vatRegisters.js";
import { VerifactuResource } from "./verifactu.js";
import { WarehouseStockResource } from "./warehouseStock.js";
import { WarehousesResource } from "./warehouses.js";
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
export { AutomationsResource } from "./automations.js";
export { BankAccountsResource } from "./bankAccounts.js";
export { BankConnectionAccountsResource } from "./bankConnectionAccounts.js";
export { BankConnectionAuthorizationsResource } from "./bankConnectionAuthorizations.js";
export { BankConnectionsResource } from "./bankConnections.js";
export { BankDetectionFindingsResource } from "./bankDetectionFindings.js";
export { BankInstitutionsResource } from "./bankInstitutions.js";
export { BankInternalTransfersResource } from "./bankInternalTransfers.js";
export { BankLoansResource } from "./bankLoans.js";
export { BankPaymentsResource } from "./bankPayments.js";
export { BankPositionResource } from "./bankPosition.js";
export { BankReconciliationBatchesResource } from "./bankReconciliationBatches.js";
export { BankReconciliationsResource } from "./bankReconciliations.js";
export { BankRuleProposalsResource } from "./bankRuleProposals.js";
export { BankRulesResource } from "./bankRules.js";
export { BankSettlementGroupsResource } from "./bankSettlementGroups.js";
export { BankStatementsResource } from "./bankStatements.js";
export { BankTransactionAttachmentsResource } from "./bankTransactionAttachments.js";
export { BankTransactionsResource } from "./bankTransactions.js";
export { CarriersResource } from "./carriers.js";
export { CollectionAccountAssignmentsResource } from "./collectionAccountAssignments.js";
export { CompaniesResource } from "./companies.js";
export { CompanyActivitiesResource } from "./companyActivities.js";
export { ContactsResource } from "./contacts.js";
export { CrmResource } from "./crm.js";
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
export { FixedAssetsResource } from "./fixedAssets.js";
export { GestoriaResource } from "./gestoria.js";
export { GestoriaSeatOfferRedemptionsResource } from "./gestoriaSeatOfferRedemptions.js";
export { GoodsReceiptsResource } from "./goodsReceipts.js";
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
export { PurchaseOrdersResource } from "./purchaseOrders.js";
export { PurchaseReceiptsResource } from "./purchaseReceipts.js";
export { PurchaseReorderSuggestionsResource } from "./purchaseReorderSuggestions.js";
export { PurchaseScanEmailsResource } from "./purchaseScanEmails.js";
export { PurchaseScansResource } from "./purchaseScans.js";
export { QuotesResource } from "./quotes.js";
export { RecurringInvoicesResource } from "./recurringInvoices.js";
export { ReturnsResource } from "./returns.js";
export { SalesOrdersResource } from "./salesOrders.js";
export { SelfBilledInvoicesResource } from "./selfBilledInvoices.js";
export { SelfBillingResource } from "./selfBilling.js";
export { SelfBillingAgreementsResource } from "./selfBillingAgreements.js";
export { SelfBillingSettingsResource } from "./selfBillingSettings.js";
export { SepaBatchesResource } from "./sepaBatches.js";
export { SepaCreditorIdentifiersResource } from "./sepaCreditorIdentifiers.js";
export { SepaMandatesResource } from "./sepaMandates.js";
export { SeriesResource } from "./series.js";
export { ShopifyResource } from "./shopify.js";
export { StockAvailabilityResource } from "./stockAvailability.js";
export { StockMovementsResource } from "./stockMovements.js";
export { StockReservationsResource } from "./stockReservations.js";
export { StockTransfersResource } from "./stockTransfers.js";
export { StorefrontResource } from "./storefront.js";
export { StorefrontKeysResource } from "./storefrontKeys.js";
export { StoresResource } from "./stores.js";
export { StripeAutoinvoicingResource } from "./stripeAutoinvoicing.js";
export { TaskLabelsResource } from "./taskLabels.js";
export { TaskTimersResource } from "./taskTimers.js";
export { TasksResource } from "./tasks.js";
export { TaxCatalogResource } from "./taxCatalog.js";
export { TaxReportPaymentsResource } from "./taxReportPayments.js";
export { TaxReportsResource } from "./taxReports.js";
export { TaxesResource } from "./taxes.js";
export { TimeBalancesResource } from "./timeBalances.js";
export { TimeCorrectionsResource } from "./timeCorrections.js";
export { TimeEntriesResource } from "./timeEntries.js";
export { TimeTrackingSettingsResource } from "./timeTrackingSettings.js";
export { TransportDocumentsResource } from "./transportDocuments.js";
export { TreasuryAlertRulesResource } from "./treasuryAlertRules.js";
export { TreasuryBudgetsResource } from "./treasuryBudgets.js";
export { TreasuryDetectedRecurrencesResource } from "./treasuryDetectedRecurrences.js";
export { TreasuryForecastResource } from "./treasuryForecast.js";
export { TreasuryOverviewResource } from "./treasuryOverview.js";
export { TreasuryReportsResource } from "./treasuryReports.js";
export { TreasuryScenariosResource } from "./treasuryScenarios.js";
export { TreasuryScheduledItemsResource } from "./treasuryScheduledItems.js";
export { UsersResource } from "./users.js";
export { VatRegistersResource } from "./vatRegisters.js";
export { VerifactuResource } from "./verifactu.js";
export { WarehouseStockResource } from "./warehouseStock.js";
export { WarehousesResource } from "./warehouses.js";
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
  automations: AutomationsResource;
  bankAccounts: BankAccountsResource;
  bankConnectionAccounts: BankConnectionAccountsResource;
  bankConnectionAuthorizations: BankConnectionAuthorizationsResource;
  bankConnections: BankConnectionsResource;
  bankDetectionFindings: BankDetectionFindingsResource;
  bankInstitutions: BankInstitutionsResource;
  bankInternalTransfers: BankInternalTransfersResource;
  bankLoans: BankLoansResource;
  bankPayments: BankPaymentsResource;
  bankPosition: BankPositionResource;
  bankReconciliationBatches: BankReconciliationBatchesResource;
  bankReconciliations: BankReconciliationsResource;
  bankRuleProposals: BankRuleProposalsResource;
  bankRules: BankRulesResource;
  bankSettlementGroups: BankSettlementGroupsResource;
  bankStatements: BankStatementsResource;
  bankTransactionAttachments: BankTransactionAttachmentsResource;
  bankTransactions: BankTransactionsResource;
  carriers: CarriersResource;
  collectionAccountAssignments: CollectionAccountAssignmentsResource;
  companies: CompaniesResource;
  companyActivities: CompanyActivitiesResource;
  contacts: ContactsResource;
  crm: CrmResource;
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
  fixedAssets: FixedAssetsResource;
  gestoria: GestoriaResource;
  gestoriaSeatOfferRedemptions: GestoriaSeatOfferRedemptionsResource;
  goodsReceipts: GoodsReceiptsResource;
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
  purchaseOrders: PurchaseOrdersResource;
  purchaseReceipts: PurchaseReceiptsResource;
  purchaseReorderSuggestions: PurchaseReorderSuggestionsResource;
  purchaseScanEmails: PurchaseScanEmailsResource;
  purchaseScans: PurchaseScansResource;
  quotes: QuotesResource;
  recurringInvoices: RecurringInvoicesResource;
  returns: ReturnsResource;
  salesOrders: SalesOrdersResource;
  selfBilledInvoices: SelfBilledInvoicesResource;
  selfBilling: SelfBillingResource;
  selfBillingAgreements: SelfBillingAgreementsResource;
  selfBillingSettings: SelfBillingSettingsResource;
  sepaBatches: SepaBatchesResource;
  sepaCreditorIdentifiers: SepaCreditorIdentifiersResource;
  sepaMandates: SepaMandatesResource;
  series: SeriesResource;
  shopify: ShopifyResource;
  stockAvailability: StockAvailabilityResource;
  stockMovements: StockMovementsResource;
  stockReservations: StockReservationsResource;
  stockTransfers: StockTransfersResource;
  storefront: StorefrontResource;
  storefrontKeys: StorefrontKeysResource;
  stores: StoresResource;
  stripeAutoinvoicing: StripeAutoinvoicingResource;
  taskLabels: TaskLabelsResource;
  taskTimers: TaskTimersResource;
  tasks: TasksResource;
  taxCatalog: TaxCatalogResource;
  taxReportPayments: TaxReportPaymentsResource;
  taxReports: TaxReportsResource;
  taxes: TaxesResource;
  timeBalances: TimeBalancesResource;
  timeCorrections: TimeCorrectionsResource;
  timeEntries: TimeEntriesResource;
  timeTrackingSettings: TimeTrackingSettingsResource;
  transportDocuments: TransportDocumentsResource;
  treasuryAlertRules: TreasuryAlertRulesResource;
  treasuryBudgets: TreasuryBudgetsResource;
  treasuryDetectedRecurrences: TreasuryDetectedRecurrencesResource;
  treasuryForecast: TreasuryForecastResource;
  treasuryOverview: TreasuryOverviewResource;
  treasuryReports: TreasuryReportsResource;
  treasuryScenarios: TreasuryScenariosResource;
  treasuryScheduledItems: TreasuryScheduledItemsResource;
  users: UsersResource;
  vatRegisters: VatRegistersResource;
  verifactu: VerifactuResource;
  warehouseStock: WarehouseStockResource;
  warehouses: WarehousesResource;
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
    automations: new AutomationsResource(client),
    bankAccounts: new BankAccountsResource(client),
    bankConnectionAccounts: new BankConnectionAccountsResource(client),
    bankConnectionAuthorizations: new BankConnectionAuthorizationsResource(client),
    bankConnections: new BankConnectionsResource(client),
    bankDetectionFindings: new BankDetectionFindingsResource(client),
    bankInstitutions: new BankInstitutionsResource(client),
    bankInternalTransfers: new BankInternalTransfersResource(client),
    bankLoans: new BankLoansResource(client),
    bankPayments: new BankPaymentsResource(client),
    bankPosition: new BankPositionResource(client),
    bankReconciliationBatches: new BankReconciliationBatchesResource(client),
    bankReconciliations: new BankReconciliationsResource(client),
    bankRuleProposals: new BankRuleProposalsResource(client),
    bankRules: new BankRulesResource(client),
    bankSettlementGroups: new BankSettlementGroupsResource(client),
    bankStatements: new BankStatementsResource(client),
    bankTransactionAttachments: new BankTransactionAttachmentsResource(client),
    bankTransactions: new BankTransactionsResource(client),
    carriers: new CarriersResource(client),
    collectionAccountAssignments: new CollectionAccountAssignmentsResource(client),
    companies: new CompaniesResource(client),
    companyActivities: new CompanyActivitiesResource(client),
    contacts: new ContactsResource(client),
    crm: new CrmResource(client),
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
    fixedAssets: new FixedAssetsResource(client),
    gestoria: new GestoriaResource(client),
    gestoriaSeatOfferRedemptions: new GestoriaSeatOfferRedemptionsResource(client),
    goodsReceipts: new GoodsReceiptsResource(client),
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
    purchaseOrders: new PurchaseOrdersResource(client),
    purchaseReceipts: new PurchaseReceiptsResource(client),
    purchaseReorderSuggestions: new PurchaseReorderSuggestionsResource(client),
    purchaseScanEmails: new PurchaseScanEmailsResource(client),
    purchaseScans: new PurchaseScansResource(client),
    quotes: new QuotesResource(client),
    recurringInvoices: new RecurringInvoicesResource(client),
    returns: new ReturnsResource(client),
    salesOrders: new SalesOrdersResource(client),
    selfBilledInvoices: new SelfBilledInvoicesResource(client),
    selfBilling: new SelfBillingResource(client),
    selfBillingAgreements: new SelfBillingAgreementsResource(client),
    selfBillingSettings: new SelfBillingSettingsResource(client),
    sepaBatches: new SepaBatchesResource(client),
    sepaCreditorIdentifiers: new SepaCreditorIdentifiersResource(client),
    sepaMandates: new SepaMandatesResource(client),
    series: new SeriesResource(client),
    shopify: new ShopifyResource(client),
    stockAvailability: new StockAvailabilityResource(client),
    stockMovements: new StockMovementsResource(client),
    stockReservations: new StockReservationsResource(client),
    stockTransfers: new StockTransfersResource(client),
    storefront: new StorefrontResource(client),
    storefrontKeys: new StorefrontKeysResource(client),
    stores: new StoresResource(client),
    stripeAutoinvoicing: new StripeAutoinvoicingResource(client),
    taskLabels: new TaskLabelsResource(client),
    taskTimers: new TaskTimersResource(client),
    tasks: new TasksResource(client),
    taxCatalog: new TaxCatalogResource(client),
    taxReportPayments: new TaxReportPaymentsResource(client),
    taxReports: new TaxReportsResource(client),
    taxes: new TaxesResource(client),
    timeBalances: new TimeBalancesResource(client),
    timeCorrections: new TimeCorrectionsResource(client),
    timeEntries: new TimeEntriesResource(client),
    timeTrackingSettings: new TimeTrackingSettingsResource(client),
    transportDocuments: new TransportDocumentsResource(client),
    treasuryAlertRules: new TreasuryAlertRulesResource(client),
    treasuryBudgets: new TreasuryBudgetsResource(client),
    treasuryDetectedRecurrences: new TreasuryDetectedRecurrencesResource(client),
    treasuryForecast: new TreasuryForecastResource(client),
    treasuryOverview: new TreasuryOverviewResource(client),
    treasuryReports: new TreasuryReportsResource(client),
    treasuryScenarios: new TreasuryScenariosResource(client),
    treasuryScheduledItems: new TreasuryScheduledItemsResource(client),
    users: new UsersResource(client),
    vatRegisters: new VatRegistersResource(client),
    verifactu: new VerifactuResource(client),
    warehouseStock: new WarehouseStockResource(client),
    warehouses: new WarehousesResource(client),
    webhookEndpoints: new WebhookEndpointsResource(client),
    woocommerce: new WoocommerceResource(client),
    workSchedules: new WorkSchedulesResource(client),
  };
}
