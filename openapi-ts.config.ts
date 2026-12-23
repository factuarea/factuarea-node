import { defineConfig } from "@hey-api/openapi-ts";

/**
 * Keeps the earlier name of the contact import role list in the types. The
 * contract publishes `target_roles[]`, and releases up to 0.19.0 typed the field
 * as `target_roles`, so both names stay and code written against the earlier one
 * still compiles. The resources send a `target_roles` form field under the new
 * name (`BRACKETED_LIST_FIELDS` in `scripts/build-resources.mjs`).
 */
function keepBareTargetRoles(schema: { properties?: Record<string, unknown> }): void {
  const list = schema.properties?.["target_roles[]"];
  if (!schema.properties || !list) return;
  schema.properties["target_roles"] = {
    ...(list as Record<string, unknown>),
    deprecated: true,
    description: "Earlier name of `target_roles[]`. A form field with this name is sent as `target_roles[]`.",
  };
}

/**
 * Code generation config for the Factuarea TypeScript SDK.
 *
 * The generator emits ONLY into `src/generated/` (types for the v1 operations).
 * The ergonomic wrappers in `src/resources/` are ALSO generated, by
 * `scripts/build-resources.mjs` — `npm run generate` chains the two. The
 * hand-written runtime in `src/core/` is the ONLY layer neither generator
 * touches.
 *
 * Input is the local pinned copy of the spec (`spec/openapi.json`), in the form
 * the published contract is served: JSON indented with two spaces and a final
 * newline. Its provenance (SHA256) and its operation and path counts are
 * recorded in docs/SPEC_SYNC.md, "Pinned spec".
 */
export default defineConfig({
  input: "./spec/openapi.json",
  output: {
    path: "./src/generated",
    postProcess: [],
  },
  parser: {
    patch: {
      schemas: {
        ImportBusinessContactsV1Request: keepBareTargetRoles,
        PreviewBusinessContactImportV1Request: keepBareTargetRoles,
      },
    },
  },
  plugins: [
    {
      name: "@hey-api/typescript",
      enums: false,
    },
  ],
});
