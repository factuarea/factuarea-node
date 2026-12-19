---
"@factuarea/sdk": minor
---

Self-billing, purchase receipts and the VeriFactu XML. The pinned contract grows from 969 to 1022 operations over 815 paths (+53, none removed); in `0.x` a contract that grows is a `minor`.

**New resources.** Five namespaces join the client, all on the company axis, so the company is the first argument of every call:

- `selfBilledInvoices` (12 operations): invoices your company issues in the name of a supplier. `create`, `update`, `issue`, `send`, `annul`, `delete`, `acceptance` (the supplier's decision), `findByExternalId`, `list`, `show`, `pdf` and `verifactuGet`.
- `selfBillingAgreements` (8): the agreement with each supplier, with `create`, `update`, `revoke`, `list`, `show`, `pdf` and `document.upload` / `document.download` for the signed copy. `selfBillingSettings` (`show`, `update`) and `selfBilling.policeRegister` complete the flow.
- `purchaseReceipts` (11): purchases from private individuals documented without an invoice. `create`, `update`, `sign`, `issue`, `void`, `delete`, `findByExternalId`, `list`, `show`, `pdf` and `itpSummary` (the monthly ITP summary).

**Operations on existing resources.**

- `verifactu.records.xml`, `verifactu.events.xml` and `verifactu.records.xmlArchive` download the XML of a record, of an event and the signed archive of a period. `verifactu.requirementRemissions` (`create`, `preview`, `list`, `show`, `lines`) sends the signed NO VERI*FACTU records to the AEAT in response to a requirement.
- `contacts.logo` (`upload`, `search`, `accept`, `remove`) manages the logo of a contact.
- `publicLinkRegenerate` on `invoices`, `quotes`, `proformas`, `deliveryNotes` and `salesOrders` replaces the secret of an active public link: the previous URL stops opening the document at once.
- `invoices.refundsCreate` registers the refund of what was collected in excess on an invoice, and `purchaseInvoices.registerRefund` a refund from the supplier against an expense.

**Fields added to existing objects.**

- Invoices: advance invoices (`is_advance`, `advance`, and `ANTICIPO` lines with `advance_invoice_id` and `advance_invoice_number`), and `operation_regime` on create and update. `update` also accepts the correction fields of a corrective invoice.
- Payments of invoices and expenses carry `kind` (`collection` or `refund`).
- Public links carry `state` (`never_activated`, `active` or `revoked`), and quotes and pro formas `link_state`.
- Expenses carry `documented_without_invoice` and `source_document`, the self-billing document that generated them.
- VeriFactu records carry `chain_scope`, `generation_mode` and `self_billed_invoice_id`; the chain validation reports `all_chains_valid` and one entry per chain in `chains`; the configuration reports `certificate_source` and each certificate its `source`.
- Contacts carry `logo`, products accept and return `barcode`, request logs carry `source` (`api` or `mcp`) and `tool`, and NIF transfers accept `accept_offer_package_loss` and `reduce_seats_on_accept`.
- `deliveryNotes.send` no longer requires `email`.
