# CRM release evidence (company axis)

Closes task 3.1 of `crm-node-sdk-delivery`. Nothing is published: no `npm publish`, no release changeset.

## Source

- Base commit: `514440e2a1dee5abc241ed9272c089d7a0988bcf` (`main`, Merge pull request #40). The commit that carries this evidence is the tip of the local branch `feat/epic-crm-axis-sync` (`git log -1 feat/epic-crm-axis-sync`).
- Contract: the frozen release export of the main repo (`backend/api.json`, `CRM_RATIFIED=true`, `CRM_CAPABILITIES=all`), copied to `spec/openapi.json` indented at 2.
- Canonical digest (`canonicalize()` of `scripts/spec-sync.mjs`: no `x-codeSamples`, sorted keys, compact JSON), identical in the source and in `spec/openapi.json`:

  `fda57836698a6175dfa37d24aa0f8535e63b2ba0a1c9394f883a5ccf54c18af5`

- Operations: 736 before, 1144 after, +408 CRM, 0 removed, 0 with a changed method or path.

## Package

- `@factuarea/sdk` 0.14.0 (the `minor` changeset `.changeset/crm-company-axis.md` proposes the next version; `changeset version` is not run here).
- Tarball (`npm pack --ignore-scripts`) sha256: `c53791391271edeacdad6238a6cb6bb8f14ad7fdf203fc64e23357bab8a18a6c`.

## Install with Node 20

```
docker run --rm -v $PWD/factuarea-sdk-0.14.0.tgz:/pkg.tgz:ro node:20 sh -c \
  'mkdir /t && cd /t && npm init -y && npm install /pkg.tgz && node -e "..."'
```

Result with `node` v20.20.2: the tarball installs (0 vulnerabilities), `require("@factuarea/sdk")` exposes 34 `crm*` resources on the client, and `factuarea.crmAccessContext.crmGetCrmAccessContext("c1")` calls `GET https://x.test/v1/companies/c1/crm/access-context`.

## Recipe

1. Copy the frozen document to `spec/openapi.json` (`JSON.stringify(doc, null, 2) + "\n"`) and check the canonical digest above.
2. `npm run generate` (`openapi-ts` into `src/generated/`, then `scripts/build-resources.mjs` into `src/resources/`). Running it again produces no diff.
3. `npm run typecheck`, `npm test` (23 files, 293 tests), `npm run build`.
4. Node 20 install as above. Publishing stays pending of explicit authorization.

## Native lineages not carried

`src/crm`, `src/NativeCrm134`, `src/resources/crm-*`, `spec/crm-*`, `scripts/generate-crm*.mjs`, `scripts/generate-native-crm134.mjs`, `openapi-crm*.config.ts` and `examples/crm-native-journey140.ts` do not exist in the base and are not recreated.
