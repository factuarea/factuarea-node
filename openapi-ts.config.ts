import { defineConfig } from "@hey-api/openapi-ts";

/**
 * Code generation config for the Factuarea TypeScript SDK.
 *
 * The generator emits ONLY into `src/generated/` (types for the v1 operations:
 * 1022 over 815 paths, measured 2026-12-19 on the pinned copy). The ergonomic
 * wrappers in `src/resources/` are ALSO generated, by `scripts/build-resources.mjs`
 * — `npm run generate` chains the two. The hand-written runtime in `src/core/`
 * is the ONLY layer neither generator touches (design D5/D6).
 *
 * Input is the local pinned copy of the spec (`spec/openapi.json`), copied
 * byte for byte from the private repo's export. Its provenance (SHA256) is
 * recorded in docs/SPEC_SYNC.md, "Pinned spec".
 */
export default defineConfig({
  input: "./spec/openapi.json",
  output: {
    path: "./src/generated",
    postProcess: [],
  },
  plugins: [
    {
      name: "@hey-api/typescript",
      enums: false,
    },
  ],
});
