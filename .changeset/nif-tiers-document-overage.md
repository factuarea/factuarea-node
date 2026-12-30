---
"@factuarea/sdk": minor
---

Read the documents above the plan limit and the price by tier of additional tax IDs and managed accounts. The pinned contract declares 1348 operations over 1079 paths, one more than the 1347 of the previous release. None is removed or renamed. While the SDK is in `0.x`, a contract that grows is a `minor`.

**New method**

- `account.documentOverage(account)` returns, for every tax ID in the scope of the credential, the documents counted in its annual window, the limit of its plan, the ones charged above it, the price of each one and the amount still to be settled, with the totals of those tax IDs. `mode` is `billable`, `blocked` (with its `reason`) or `off`. It needs the scope `account:read`.

**Prices**

Every amount in cents is without VAT.

- `additionalNifSeats.status` and `additionalNifSeats.update` return `pricing`: the model (`flat` or `graduated`), the price tiers, the price of the next seat and the contracted seats by tier. `account.billing` returns the same object in `gestoria_seats.pricing`.
- `additionalNifSeats.preview` returns `marginal_unit_amount_cents`, `tier_breakdown`, `released_tier_breakdown`, `monthly_saving_cents` and `estimated` when the change buys or reduces seats of a billed account. `companies.seatChargePreview` returns the first two and `estimated`.
- `account.billing` returns `document_overage`: the units, the amount still to be settled, the day of the next settlement and the price of each plan in use. It is `null` when another account pays.
- `managedAccounts` returns `welcome_offer`, the welcome discount in force or `null`, in `list`, `show`, `create`, `plan.update`, `accessLevel.update` and `management.end`.
- `managedAccounts.provisioningPreview` accepts `tax_id`, to know whether that tax ID already had the welcome discount, and returns `pricing_model`, `welcome_offer`, `account_monthly_amount_cents` and `additional_nif_next_cents`.
- `managedAccounts.plan.preview` returns `pricing_model` and `welcome_offer`. `managedAccounts.imports.preview` returns `cost.pricing_model`, and its rows, like those of `managedAccounts.imports.create`, `welcome_offer`.
- `managedAccounts.plan.preview`, `managedAccounts.imports.preview` and `managedAccounts.imports.create` can answer `503` with the code `gestoria_seat_preview_unavailable` when the price cannot be calculated. In that case the import creates no account and charges nothing.
- Account webhooks accept the event `account.document_quota_threshold_crossed`.

**Changed value**

`prorated_amount_cents` of `managedAccounts.plan.preview` can be negative, a credit, when `pricing_model` is `graduated`. Its type does not change.

**Types**

No published method, type or field is removed or changes its type. `AccountDocumentOverage`, `AdditionalNifPricing` and `AdditionalNifTierBreakdownRow` are exported from the package entry point. Two additions can stop TypeScript code from compiling:

- The new response fields are always present, except those of `additionalNifSeats.preview`, so objects built by hand with the response types, such as test fixtures, need them.
- `AccountEventType` gains a value, so an exhaustive check over it may need a new branch.
