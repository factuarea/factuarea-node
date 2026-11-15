---
"@factuarea/sdk": minor
---

CRM on the company axis. The pinned contract grows from 736 to 1144 operations (+408, none removed or moved): the whole CRM surface (contact people, leads, opportunities, pipelines, activities, capture forms, knowledge articles, forecast, saved views, sales goals and teams, data governance, CRM sync, conversations, customer service, service level and automation, among others), generated from the single release export with `npm run generate`.

- Every CRM method lives under `/v1/companies/{company}/crm/…`, so the company identifier is the first argument, as in the rest of the SDK. Resources are properties of the client: `factuarea.crmContactPeople.crmContactPeopleCreate(company, body)`, `factuarea.crmAccessContext.crmGetCrmAccessContext(company)`.
- Breaking for anyone who called the CRM through the old `/v1/crm/…` paths (company resolved from the credential): those paths no longer exist in the contract. Pass the company explicitly and migrate to the generated resources. Migration notes: https://docs.factuarea.com/changelog/crm-company-axis
- A module that is not released or not enabled, and a plan that does not include the CRM, answer with the contract's `403` (`feature_not_available_in_plan`, `module_not_available_in_sandbox`) or `404` (`resource_not_found` with subcode `unreleased` or `unratified`), raised as `AuthenticationError` and `NotFoundError`.
- Generator: path parameters named like a JavaScript reserved word (`{export}`) are emitted as `exportId`, a nested group that shares its name with an operation of the same class gets the `Group` suffix (`crmCrmsync.issues.exportGroup.download(...)` next to `crmCrmsync.issues.export(...)`), and every `…Data` and `…Responses` type is imported whatever the prefix of its `operationId`.
