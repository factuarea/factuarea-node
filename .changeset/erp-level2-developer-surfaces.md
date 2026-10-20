---
"@factuarea/sdk": minor
---

Regenerate the SDK from the current v1 contract, which now declares 851 operations over 687 paths (21 operations added, none removed), and add the ERP import, link and proposal families.

**Imports.** `warehouses`, `salesOrders` and `purchaseOrders` gain `previewImport`, `import`, `importTemplate` and an `imports` namespace with `show` and the download of the per-row outcome file. The new `warehouseStock` resource covers the same flow for opening stock per warehouse. The template and the per-row outcome file of an import come back as a `BinaryResponse`, like the other downloads.

**Delivery-note origin and proposals.** A transport control document (DeCA) names the origin warehouse of each shipment (`shipments[].origin_warehouse_id`), and `transportDocuments.create` can propose a draft from shipments and from stock transfers (`stock_transfer_ids`, `shipments[].stock_transfer_id`). The response carries `warnings`, `source_type` and `stock_transfer_id`.

**Task links.** `tasks.linked` accepts 14 `entity_type` values, so a task can be linked to the ERP documents (`sales_order`, `purchase_order`, `return_order`, `goods_receipt` and `stock_transfer`, next to the existing document and contact types).

**Events and the scanner.** The `purchase_order.overdue` event is part of the webhook and event catalog. The purchase scanner works with purchase orders: `fields.order_reference` and `fields.purchase_order_id` on the review, `order_matching` on the scan, and `purchase_order_id` on the conversion.

**Stock movements and the other additions of this contract.**

- `stockMovements.list(company, ...)` lists the movements of the whole company, filtered by `occurred_at[gte]`, `occurred_at[lte]` and the cursor.
- Delivery-note packages carry their `contents`, and carriers accept a `tax_id` and an `address`.
- Products expose a default warehouse (`default_warehouse_id`), and stock availability reports `in_transit_quantity` per warehouse.
- Stock transfers accept transit and location fields, including `lines[].destination_location_id` when receiving.
- Sales orders return `editable_sections` and `related_documents`, and invoices, quotes and pro formas show the sales order they come from.
- Matching a purchase invoice can link several invoices to an order, and a goods receipt records the rejected quantity of a line.

The pinned request version `2026-11-01` adds the value `paused` to the status of a store. `DEFAULT_FACTUAREA_VERSION` stays at `2026-06-01`; set `factuareaVersion: "2026-11-01"` to read it.
