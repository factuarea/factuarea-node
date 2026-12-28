---
"@factuarea/sdk": minor
---

Add the CRM resources. The pinned contract declares 1346 operations over 1077 paths, 178 more than the 1168 of the previous release. They are the CRM operations, including those of a contact with the Lead role, and the statistics of automations. None is removed or renamed. While the SDK is in `0.x`, a contract that grows is a `minor`.

Access depends on the company's plan. Leads, activities and capture forms start at Esencial. Opportunities, pipelines, forecast, insights, sales goals, sales teams, saved views and stage guides start at Profesional.

**New namespaces and methods**

- Leads: `contacts.lead` (`show`, `update`, `qualify`, `disqualify`, `reopen`, `changeStage`, `assign`, `bulkUpdate`, `history`, `stats`, `export`, `recordConsent`, `previewErasure`).
- People: `crm.contactPeople` (`list`, `show`, `create`, `update`, `archive`, `merge`, `previewMerge`, `previewNormalization`, `duplicates`, `interactions`, `options`, `setRelationships`).
- Opportunities: `crm.opportunities` (`list`, `show`, `create`, `createResult`, `update`, `move`, `moveResult`, `close`, `reopen`, `setParticipants`, `bulkUpdate`, `export`, `timeline`, `trend`, `health`, `financialSummary`), `crm.opportunities.lines` (`create`, `createResult`, `update`, `updateResult`, `replace`, `replaceResult`, `delete`, `deleteResult`, `totals`), `crm.opportunities.quotes` (`preview`, `create`, `convertToInvoice`) and `crm.opportunities.documents` (`list`, `candidates`, `link`, `unlink`).
- Pipelines: `crm.pipelines` (`list`, `show`, `create`, `update`, `archive`, `previewArchive`), `crm.pipelines.stages` (`save`, `reorder`, `archive`, `saveHealthConfiguration`), `crm.pipelines.lossReasons` (`save`) and `crm.stagePlaybooks` (`show`, `create`, `update`, `publish`).
- Follow-up: `crm.activities` (`list`, `show`, `create`, `createResult`, `update`, `transition`, `logEmail`, `stats`, `responseSla`), `crm.activities.comments` (`create`), `crm.activities.attachments` (`show`, `upload`, `delete`) and `crm.taskLinks` (`list`, `create`, `update`, `unlink`, `availability`).
- Capture: `crm.captureForms` (`list`, `show`, `save`, `prepareSave`, `saveResult`, `publish`, `reauthorize`, `rotateAccess`, `metrics`, `metricsSummary`) and `crm.captureSubmissions` (`list`, `show`, `submit`, `replay`).
- Reporting: `crm.forecast` (`show`, `series`), `crm.insights` (`funnel`, `stageFlow`, `stalledOpportunities`), `crm.insights.exports` (`create`, `show`, `download`) and `crm.salesGoals` (`list`, `create`, `update`, `archive`, `progress`, `breakdown`, `series`, `drillThrough`).
- Access: `crm.accessContext` (`show`), `crm.credentialContext` (`show`), `crm.accessPolicies` (`list`, `set`), `crm.salesTeams` (`list`, `show`, `create`, `update`, `archive`) and `crm.salesTeams.members` (`set`).
- Custom fields: `crm.configuration` (`list`, `options`, `enableContactLifecycle`), `crm.configuration.fieldDefinitions` (`save`, `archive`), `crm.configuration.fieldOptions` (`save`) and `crm.configuration.values` (`show`, `preview`, `update`, `export`).
- Data in and out: `crm.documents` (`list`, `show`, `upload`, `uploadVersion`, `download`, `rename`, `link`, `share`, `revokeShare`, `archive`, `restore`, `restoreResult`, `invoiceConversion`), `crm.imports` (`preview`, `apply`, `applyResult`, `show`, `recoveryPreview`), `crm.exports` (`request`, `show`, `download`), `crm.savedViews` (`list`, `show`, `create`, `createResult`, `update`, `updateResult`, `delete`, `deleteResult`, `records`), `crm.savedViews.exports` (`create`, `createResult`, `show`), `crm.makeWebhooks` (`prepare`, `attach`, `detach`) and `crm.makeWebhooks.deliveries` (`show`).
- Automations: `automations.stats` (`show`).

**Files**

- Returned as `BinaryResponse`: `crm.documents.download`, `crm.exports.download` and `crm.insights.exports.download`.
- Returned as `BinaryOrJsonResponse`: `crm.imports.show`, JSON by default and CSV with `report_format: "csv"` and `expected_version`.
- Sent as `FormData`: `crm.activities.attachments.upload`, `crm.documents.upload` and `crm.documents.uploadVersion`.

**Idempotency keys**

The SDK sends an `Idempotency-Key` on every write, and `idempotencyKey` replaces it. Pass your own when you may need to look up a write whose response you lost: the `*Result` methods read it without repeating it. A spreadsheet import is applied with the key of its preview.

**Types**

The resource and request-body types of these operations are exported from the package entry point. Paginated listings yield `unknown` items, which those types describe.

**Activity duration**

`crm.activities.create` and `crm.activities.update` accept `duration_minutes` for calls, meetings and notes, and every activity returns it. It is `null` on tasks and emails.

**Listings**

Some CRM listings nest the page inside `data`. `page.data`, `hasMore`, `nextCursor` and iteration work as on any other listing, and `page.body` is the whole response, typed. `crm.salesGoals.list` and `crm.salesGoals.drillThrough` take `filters` as an object, sent as bracketed keys such as `filters[status]`.

**Existing operations**

No published method loses or newly requires a parameter. `contacts.assignContactRole` now accepts an optional body and `contacts.stats` optional query parameters, and both keep their previous call shape. Some types change with the contract:

- Unions gain values: webhook and event types, automation actions, agenda item types, task link types and contact filters. Exhaustive checks over them may need a new branch.
- `outstanding_principal` and `over_limit` of a bank loan, and `url` of a task upload link, can now be `null`.
- `name` of `CreateBusinessContactV1Request` is optional. A contact that only has the Lead role can be created from an email or a phone number, and takes its name from it.
- The body of `taxReports.generate130` accepts `cifra_negocios_referencia_centimos`, the net turnover that sets the rate of the instalment from 2027 on.
- The `type` of `SendTestEventRequest` no longer lists `mandate.activated`, `mandate.cancelled` nor `mandate.expired`.
