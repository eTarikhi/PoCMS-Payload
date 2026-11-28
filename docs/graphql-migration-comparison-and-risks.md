# GraphQL Migration Roadmap — Initial Plan vs. Delivered State & Remaining Risk Register

**Recorded:** 2026-11-10 (UTC)  
**Branch:** `arena/4d099a79-pocms-payload` (branched from `admin-ui` @ `9efab2f112f9e3c9016a4c7214122425b7322cd2`)  
**Implementation commit:** `9d28b452448839593afb2104f71eea3c4f04a858` (plus this roadmap document)

---

## 1. Executive Summary

At the start of this session, the repository was assessed for migrating public portfolio and CMS form content reads to Payload 3.90.2 GraphQL while strictly keeping **Media, Images, Documents, Folders, and Form Submissions on REST** and protecting Admin/privileged surfaces (`CustomCode`, Draft Preview, `Forms.emails`, Admin `/api/graphql`).

Comparing the **initial phased analysis** against the **delivered implementation** (`9efab2f..9d28b45`):

1. **Selected initial trajectory:** Do not expose raw `GRAPHQL_POST(config)` publicly; first establish a reproducible GraphQL schema & access contract baseline (Phase 0), gate `/api/graphql` behind Admin authorization with bounded request/AST/list limits (Phase 1), establish fail-closed PostgreSQL/Neon verification harnesses (Phase 2 / 2A), and only expose public GraphQL through a POST-only, server-owned persisted-query registry (`POST /api/fgql`) proven over real HTTP against PostgreSQL with authorized Local API fallbacks (`overrideAccess: false`) (Phase 3).
2. **Delivered outcome:** All 4 code and local-Postgres verification phases are implemented, tested (`157/157` GraphQL contract tests, `333/333` integration tests, `5/5` real loopback PostgreSQL HTTP + Payload 3.90.2 request-context tests, live Next.js HTTP verification), and pushed to `arena/4d099a79-pocms-payload`.
3. **Remaining owner / deployment steps:** Production telemetry & external `/api/graphql` consumer inventory on Vercel, shared/edge rate limiting (since in-app buckets are process-local), optional live Neon disposable child-branch run (`pnpm test:int:neon`), CI PostgreSQL service wiring for `test:int:postgres`, and ongoing maintenance discipline when upgrading Payload or exceeding the `100`-row persisted list cap.

---

## 2. Initial Analysis & Selected Step vs. Performed Steps

| Phase / Step                                                                 | Initial Analysis & Selected Step                                                                                                                                                                                                                                                                                                        | What Was Actually Performed                                                                                                                                                                                                                                                                                                      | Status        |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| **Selected Strategy (Initial Decision)**                                     | Reject open anonymous GraphQL queries/mutations. Migrate **only** public published content reads to a fixed persisted-query endpoint (`POST /api/fgql`) with Local API fallbacks (`overrideAccess: false`), while keeping `POST /api/graphql` Admin-only and keeping **Media/Images/Documents, Folders, and Form Submissions on REST**. | Adopted unchanged. Implemented a 16-operation read-only registry on `POST /api/fgql`, preserved `/api/media/file/:filename` and `POST /api/form-submissions` on REST, excluded `Media` and `PayloadFolders` as GraphQL data sources, and kept Draft Preview + `CustomCode` on Local API.                                         | **Completed** |
| **Phase 0 — Schema & Access Baseline**                                       | Generate deterministic `schema.graphql`, verify every public projection maps to valid SDL types/unions, and lock down anonymous vs. privileged access contracts (`PUBLISHED_OR_LEGACY_WHERE`, `Forms.emails`, `CustomCode`, `form-submissions`) before changing runtime routes.                                                         | Added `test:graphql-contract`, `graphql-schema-contract.int.spec.ts`, `graphql-access-contract.int.spec.ts`, and [phase0-graphql-schema-compatibility-baseline.md](./phase0-graphql-schema-compatibility-baseline.md). Confirmed `Mutation.createFormSubmission` existed on the raw schema and needed route isolation.           | **Completed** |
| **Phase 1 — Admin GraphQL Gate & Resource Bounds**                           | Gate `POST /api/graphql` and `GET /api/graphql-playground` with `Users.access.admin` (`hasAnyRole`), disable response caching (`no-store`), and bound body upload size/duration, lexer nesting, cyclic/DAG fragment complexity, collection/join list limits (`<= 100`), per-user request rate, and Admin GraphQL Inspector depths.      | Implemented `requireAdminPanelAuthorization.ts`, `graphqlRequestBodyLimit.ts` (`1 MiB` / `15s`), `graphqlRequestRateLimit.ts` (`120` / `60s`), `graphqlQueryNestingLimit.ts` (`1,000` delimiters), `graphqlListLimit.ts` (`<= 100`), `@payloadcms/graphql@3.90.2` pnpm patch, and validated Admin Inspector depths (`depth.ts`). | **Completed** |
| **Phase 2 & 2A — Readiness Audit & Fail-Closed DB Harnesses**                | Prove why naive mounting of `GRAPHQL_POST` at `/api/fgql` misclassifies `req.payloadAPI` as `'REST'` (`isGraphQL: false`), guard the Neon/Postgres pool config, and build fail-closed integration harnesses that never touch production/default Neon branches or silently skip.                                                         | Documented `createPayloadRequest.js` pathname classification in [phase2-readiness-assessment.md](./phase2-readiness-assessment.md); hardened `postgresAdapterConfig.ts`; added fail-closed Neon suite (`vitest.neon.config.mts`, `neonTestHarness.ts`) and loopback Postgres suite (`vitest.postgres.config.mts`).               | **Completed** |
| **Phase 3 — Public Persisted GraphQL (`POST /api/fgql`) & Reader Migration** | Implement `POST /api/fgql` with fixed operation IDs, strict `{ id, variables? }` validation, `Cookie`/`Authorization` stripping, internal pathname rewrite to `/api/graphql`, union/enum normalization, completeness checks (`docs.length === totalDocs`), and `overrideAccess: false` Local API fallbacks across frontend readers.     | Implemented `src/fgql/*`, `publicGraphQLRateLimit.ts`, `src/app/(payload)/api/fgql/route.ts`, and migrated `payload-source.ts` + `forms-cache.ts` + `mappers.ts` (`mapHeader` `id: 'header'`, `MEDIA_PUBLIC_POPULATE.media.filename`, `REDIRECT_SELECT.type`).                                                                   | **Completed** |
| **Phase 4 — Real PostgreSQL HTTP Proof & Scope Audit**                       | Prove over real TCP HTTP against PostgreSQL (zero mocks on Payload/GraphQL/Postgres) that `/api/fgql` runs with `isGraphQL: true`, `payloadAPI: 'GraphQL'`, `user: null`, DataLoader active, `transactionID: null`, zero fallbacks, deep-equal mapper/feed/redirect parity, and intact REST media delivery.                             | Executed against disposable loopback PostgreSQL 18.7 (`pnpm test:int:postgres` `5/5`) and live Next.js HTTP server (`200` on all pages/feeds/robots, `308`/`307` redirects, `200` REST `/api/media/file/:filename` binary bytes, `401` anon `/api/graphql`, `201`/`403` `/api/form-submissions`).                                | **Completed** |

---

## 3. Complete List of Changed Files (`9efab2f..HEAD`)

### 3.1 Public Persisted GraphQL Surface & Frontend Reader Migration (`837c856..9d28b45`)

- **Added:**
  - `src/app/(payload)/api/fgql/route.ts` — POST-only `/api/fgql` route (`no-store`, `1 MiB` / `15s` body guard, process-local rate limit).
  - `src/auth/publicGraphQLRateLimit.ts` — Shared process-local anonymous token bucket ignoring spoofable forwarding headers.
  - `src/fgql/persistedQueryRegistry.ts` — Fixed 16-operation read-only GraphQL registry and envelope/`slug` validator.
  - `src/fgql/executePersistedQuery.ts` — Credential stripping (`Cookie`/`Authorization`), `/api/graphql` pathname rewrite, and `GRAPHQL_POST` dispatch.
  - `src/fgql/normalize.ts` — Restores inline-fragment union aliases, `blockType` markers, and `formatName`-encoded select enum values (`front_end -> front-end`, `_301 -> 301`, `text_white -> text-white`, header presets/tones).
  - `src/fgql/response.ts` — Unwraps `{ docs, totalDocs }`, enforces `docs.length === totalDocs`, and logs fallback events.
  - `vitest.postgres.config.mts` — Loopback-only (`127.0.0.1` / `localhost`) PostgreSQL integration Vitest config (`pnpm test:int:postgres`).
  - `tests/int/persisted-graphql-surface.int.spec.ts` — Static SDL validation, AST guards (forbidding `Media`/`PayloadFolder`/`CustomCode`/`FormSubmissions` roots and `folder`/`_objectKey`/`emails` fields), normalizer, limiter, and HTTP rejection tests.
  - `tests/integration/persistedGraphqlPostgres.postgres.int.spec.ts` — Real PostgreSQL + live `node:http` integration proof (`PayloadRequest` context, JWT stripping, 16 operations, REST media binary check, zero-fallback mapper parity, `revalidateTag` hooks).
  - `docs/public-persisted-graphql.md` — Public contract, REST media boundary, and verification status.
- **Modified:**
  - `src/app/(frontend)/lib/payload-source.ts` — Persisted-GraphQL-first public readers with `overrideAccess: false` Local API fallbacks; `filename: true` in `MEDIA_PUBLIC_POPULATE.media`; `type: true` in `REDIRECT_SELECT`; Local API preserved for `{ draft: true }` and `CustomCode`.
  - `src/app/(frontend)/lib/forms-cache.ts` — `public.forms.v1` reader with `overrideAccess: false` Local API fallback (`Forms.emails` omitted).
  - `src/app/(frontend)/lib/mappers.ts` — Standardized `mapHeader` `id` to `'header'` for exact GraphQL/Local API parity.
  - `tests/int/graphql-access-contract.int.spec.ts` — Updated static source assertion for split draft vs. published fallback branches.
  - `package.json` — Added `persisted-graphql-surface.int.spec.ts` to `test:graphql-contract` and added `test:int:postgres`.
  - `docs/api.md`, `docs/phase1-graphql-security-status.md`, `docs/phase2-readiness-assessment.md` — Synchronized endpoint and historical-phase status notes.

### 3.2 Earlier Branch Commits (`9efab2f..837c856` — Admin GraphQL Gate, Bounds & Neon Harness)

- **Added:**
  - `src/auth/requireAdminPanelAuthorization.ts`
  - `src/auth/graphqlRequestBodyLimit.ts`
  - `src/auth/graphqlRequestRateLimit.ts`
  - `src/auth/graphqlQueryNestingLimit.ts`
  - `src/auth/graphqlListLimit.ts`
  - `src/components/admin/views/GraphQL/depth.ts`
  - `patches/@payloadcms__graphql@3.90.2.patch`
  - `vitest.neon.config.mts`, `tests/integration/{neonTarget.ts,neonTestHarness.ts,neonFailClosedSetup.ts,neonPayloadRequestContext.neon.int.spec.ts}`
  - `tests/int/graphql-{schema-contract,route-access,method-dispatch,request-body-limit,request-rate-limit,query-nesting-limit,complexity-cycle,list-limit,admin-depth,admin-depth-ui}.int.spec.ts`
  - `tests/int/{neon-adapter-config,neon-harness-guards}.int.spec.ts`
  - `docs/{graphql-resource-limits-and-joins,phase0-graphql-schema-compatibility-baseline,phase2a-postgres-integration,phase2a-neon-owner-runbook}.md`
- **Modified:**
  - `src/app/(payload)/api/graphql/route.ts`, `src/app/(payload)/api/graphql-playground/route.ts`
  - `src/components/admin/views/GraphQL/{index.tsx,Client.tsx,query.ts}`
  - `src/lib/postgresAdapterConfig.ts`, `src/payload.config.ts`
  - `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `docker-compose.yml`, `.env.example`, `README.md`
  - `docs/{deployment,getting-started,project-structure}.md`
  - `tests/int/dynamic-og-and-nav-a11y.int.spec.ts`

---

## 4. Remaining Steps, Risk Levels, and Potential Problems (Conflicts & Incompatibilities)

### R1. External `/api/graphql` Consumer Inventory & Deployment Cutover

- **Remaining step:** Before promoting to production on Vercel, inspect Vercel request logs / WAF telemetry for `/api/graphql` (30-day window) and verify no third-party script, webhook, or headless integration relies on unauthenticated `POST /api/graphql` or queries exceeding the new bounds (`1 MiB` body, `1,000` delimiters, `1,000` complexity, `limit <= 100`).
- **Risk level:** **High** (if unknown external consumers exist) / **Low** (if only internal Admin UI & frontend exist).
- **Potential problems & incompatibilities:**
  - **Breaking `401`/`403` incompatibility:** Any external anonymous client or roleless account calling `POST /api/graphql` (including `Mutation.createFormSubmission` over GraphQL rather than REST `/api/form-submissions`) will immediately fail with `401` or `403`.
  - **Breaking `400` validation incompatibility:** Authenticated clients sending `pagination: false` without a positive `limit <= 100`, `limit: 0` (except `count: true` joins), or `limit > 100` on `/api/graphql` will receive a GraphQL validation error.
  - **Vercel Rewrite / WAF conflict:** Custom Vercel Firewall or rewrite rules fronting `/api/graphql` or `/api/fgql` could alter pathnames, cache `no-store` responses if misconfigured, or block legitimate internal/client POSTs.

### R2. Distributed / Edge Rate Limiting for `/api/fgql` and `/api/graphql`

- **Remaining step:** Configure Vercel WAF / Edge rate limiting (or a shared Upstash/Redis token store if cross-instance quotas are required) in front of `POST /api/fgql` and `POST /api/graphql`.
- **Risk level:** **Medium–High** (for public internet exposure under traffic spikes or abuse).
- **Potential problems & incompatibilities:**
  - **Multi-instance quota multiplication:** `publicGraphQLRateLimit.ts` and `graphqlRequestRateLimit.ts` are **in-memory per Node worker / serverless isolate**. Horizontal scaling and cold starts create independent buckets (`120` burst / `60s` per isolate), so an attacker can exceed `120 req/min` globally across isolates.
  - **Shared-bucket contention on `/api/fgql`:** Because `POST /api/fgql` intentionally ignores untrusted `X-Forwarded-For` headers in-app and shares one bucket per worker, high legitimate external HTTP traffic to `/api/fgql` on a single long-lived Node container can return `429` to other external callers on that same worker. (Note: Server-side RSC readers call `executePersistedQuery` in-process and bypass the HTTP route limiter, and Next.js `unstable_cache` absorbs repeat SSR reads.)

### R3. Payload CMS Upgrade Compatibility (`@payloadcms/graphql@3.90.2` Patch & Pathname Classification)

- **Remaining step:** Keep Payload packages pinned to `3.90.2`; whenever upgrading Payload in the future, re-audit `patches/@payloadcms__graphql@3.90.2.patch` and re-run `pnpm test:graphql-contract` + `pnpm test:int:postgres`.
- **Risk level:** **Medium** (during dependency upgrades).
- **Potential problems & conflicts:**
  - **`pnpm` patch conflict:** `pnpm-workspace.yaml` applies `patches/@payloadcms__graphql@3.90.2.patch` (cycle guard, per-operation fragment complexity memoization, and join page cap). Bumping `@payloadcms/*` without updating or retiring this patch will cause `pnpm install` failure or silent patch drift.
  - **Internal pathname coupling:** `executePersistedQuery.ts` rewrites the synthetic `Request` URL pathname from `/api/fgql` to `/api/graphql` because Payload `3.90.2`'s `createPayloadRequest.js` checks `pathname === formatAdminURL({ apiRoute, path: config.routes.graphQL })`. If a future Payload major/minor changes how `isGraphQL` or `payloadAPI` is derived, `persistedGraphqlPostgres.postgres.int.spec.ts` Test 1 will catch it immediately.

### R4. New Select Enum Options & Schema Evolution Drift

- **Remaining step:** Whenever adding new hyphenated or leading-digit `select` options, new union blocks, or new fields to public collections/globals, update `src/fgql/persistedQueryRegistry.ts`, `src/fgql/normalize.ts` (`ENUM_VALUE_RESTORATIONS`), and `payload-source.ts` projections together, then run `pnpm generate:all && pnpm test:graphql-contract`.
- **Risk level:** **Medium** (ongoing maintenance).
- **Potential problems & incompatibilities:**
  - **Payload GraphQL `formatName` enum mangling:** Payload's GraphQL schema generator converts hyphens to underscores (`front-end` -> `front_end`) and prefixes leading digits (`301` -> `_301`). If a new hyphenated select value is added in CMS config without adding it to `ENUM_VALUE_RESTORATIONS` in `src/fgql/normalize.ts`, GraphQL reads will return the underscore form while Local API fallbacks return the hyphenated form, causing subtle UI/filter mismatches.
  - **Projection drift between Persisted Registry and Local API Fallback:** If a field is added to `ARTICLE_CARD_SELECT` (Local API) but omitted from `ARTICLE_CARD_FIELDS` (`persistedQueryRegistry.ts`), primary GraphQL reads will silently lack the field until a fallback occurs.

### R5. Collection Growth Beyond the `100`-Row Persisted List Ceiling

- **Remaining step:** Monitor document counts in `articles`, `projects`, `certificates`, `skills`, `forms`, and `redirects`. If published `articles` or `redirects` approach `100` rows, add cursor/page iteration to the persisted reader or introduce paginated public archive queries.
- **Risk level:** **Low–Medium** (scales with content volume).
- **Potential problems & performance behavior:**
  - **Double-fetch on >100 rows:** `PERSISTED_COLLECTION_LIST_LIMIT` is `100` (matching `graphqlListLimit.ts`). When `totalDocs > 100`, `readCompleteGraphQLList` intentionally throws a truncation error so no partial list is ever cached; the reader logs `[fgql] ... failed (... truncated); using the authorized Local API fallback` and re-queries via Local API (`pagination: false`, `overrideAccess: false`). Functional correctness is preserved, but cold cache misses will execute both the GraphQL query and the Local API fallback until paginated persisted queries are added.

### R6. Optional Owner-Side Live Neon Branch Proof & CI PostgreSQL Service Wiring

- **Remaining step:**
  1. _(Optional)_ Run `pnpm test:int:neon` against an owner-provisioned disposable Neon child branch following [phase2a-neon-owner-runbook.md](./phase2a-neon-owner-runbook.md) to complement the completed loopback PostgreSQL 18.7 proof with Neon WebSocket (`VercelPool`) driver coverage.
  2. _(Recommended before merging to `admin-ui` / `main`)_ Add a `postgres:16-alpine` service container in `.github/workflows/ci.yml` to run `POSTGRES_LOCAL_TEST_URL=postgres://postgres:postgres@127.0.0.1:5432/pocms_fgql_test pnpm test:int:postgres`.
- **Risk level:** **Low**.
- **Potential problems & conflicts:**
  - **Driver difference (`pg.Pool` vs. `VercelPool`):** `@payloadcms/db-vercel-postgres` uses `pg.Pool` on `127.0.0.1`/`localhost` and `@vercel/postgres` (`VercelPool` over WebSockets) on `.neon.tech` hosts (and on the Docker Compose service alias `postgres` unless `127.0.0.1` is used). Running `pnpm test:int:neon` against a disposable Neon branch verifies the WebSocket pool path end-to-end.
  - **Git merge conflicts toward `admin-ui` / `main`:** `origin/admin-ui` is currently at `9efab2f` (the exact base of `arena/4d099a79-pocms-payload`), so merging into `admin-ui` currently has **zero merge conflicts**. If concurrent commits land on `admin-ui` touching `src/app/(frontend)/lib/payload-source.ts`, `src/app/(frontend)/lib/mappers.ts`, `src/payload.config.ts`, `package.json`, or `pnpm-lock.yaml`, reconcile both sides and re-run `pnpm generate:all && pnpm test:graphql-contract && pnpm test:int:postgres`.
  - **Offline build font fetch:** `next build` uses `next/font/google` (`Open Sans` in `src/app/(frontend)/layout.tsx`), which requires outbound HTTPS access to `fonts.googleapis.com` at build time (standard on Vercel and online CI, but fails in air-gapped sandboxes unless self-hosted via `next/font/local`).
