---
"@factuarea/sdk": patch
---

Follow the published contract for contacts.

- The role list of `contacts.import` and `contacts.previewImport` is now named `target_roles[]`. The earlier `target_roles` name stays in the types, marked as deprecated, so existing code keeps compiling.
- Both methods send a `target_roles` form field as `target_roles[]`. Until now, repeating `target_roles` kept only its last role.
- `contacts.create` and `contacts.update` accept `allow_duplicate_tax_id`, to confirm that another contact may keep the same tax ID. The type of `contacts.bulkCreate` includes it too, but the API ignores it there.
