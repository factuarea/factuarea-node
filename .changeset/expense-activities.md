---
"@factuarea/sdk": minor
---

Read the economic activities of a company and set which share of the VAT of an expense is deducted. The pinned contract declares 1347 operations over 1078 paths, one more than the 1346 of the previous release. None is removed or renamed. While the SDK is in `0.x`, a contract that grows is a `minor`.

**New method**

- `companyActivities.list(company)` returns the economic activities of the company, the archived ones included, in `data` and without pagination. It needs the scope `purchase_invoices:read`. Activities are managed in the app, and the list is empty until the company says there whether it deducts the VAT of its expenses or registers a second one.

**Expenses**

- `purchaseInvoices.create` and `purchaseInvoices.update` accept `activity_id`, `is_common_expense` (an expense shared by several activities) and, on each line, `vat_deductible_percentage`: the share of its VAT that is deducted in the VAT return (Modelo 303). All three are optional.
- Every expense returns them, plus `common_vat_percentage`: the read-only percentage of a shared expense. On a line, `vat_deductible_percentage: null` means that nobody stated a share, and then `vat_deductible` decides.
- `purchaseInvoices.list` filters by `activity_id` (an id, or `none`) and `is_common_expense`.
- `create` and `update` can answer `422` with the codes `common_vat_percentage_required` and `vat_deductibility_conflict`, and with `business_rule_violation` and the subcode `invalid_expense_activity`. The SDK throws them as `ValidationError`.
- Sending back the `documented_without_invoice` or `source_document` you read is now accepted. Changing them is still rejected with `400` `parameter_unknown`.

**Corrected documentation**

`deductible_percentage` of an expense is the share that is deductible in personal income tax (IRPF, Modelo 130). Its description said that it was the share of the input VAT, which it never affected. `line_vat_deductible` in the origin of a fixed asset is `true` when any part of the VAT is deductible, and the rest is included in the amortizable value.

**Types**

`CompanyActivity` is exported from the package entry point. The new response fields are always present, so TypeScript objects built by hand with the response types, such as test fixtures, need them.
