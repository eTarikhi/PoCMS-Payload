# Historical GraphQL Migration — Architecture, Data Transfer Schema, and Risk Register

**Recorded:** 2026-11-10 (UTC)  
**Branch:** `arena/4d099a79-pocms-payload` (branched from `admin-ui` @ `9efab2f112f9e3c9016a4c7214122425b7322cd2`)  
**Implementation commits:** `9d28b45` (persisted GraphQL surface & PostgreSQL HTTP proof), `6ebadd9` (Next.js static worker memory & build optimization)

> This is a dated implementation record, not the current project status or deployment runbook. The public persisted endpoint remains part of the application, but owner actions, CI references, branches, and risk statuses below describe the recorded 2026-11-10 snapshot. For the maintained endpoint contract, use [the API reference](./api.md) and [current persisted GraphQL status](./graphql/public-persisted-graphql.md).

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Initial Analysis & Selected Step vs. Performed Steps](#2-initial-analysis--selected-step-vs-performed-steps)
3. [Data Transfer & Structural Schema](#3-data-transfer--structural-schema)
   - [3.1 End-to-End Request & Data Transfer Topology](#31-end-to-end-request--data-transfer-topology)
   - [3.2 Endpoint, Protocol & Data-Source Boundary Matrix](#32-endpoint-protocol--data-source-boundary-matrix)
   - [3.3 Internal Persisted-Query Execution & Normalization Pipeline](#33-internal-persisted-query-execution--normalization-pipeline)
   - [3.4 Module & File Structure Schema](#34-module--file-structure-schema)
4. [Public Persisted GraphQL Surface — Contract & Verification Status](#4-public-persisted-graphql-surface--contract--verification-status)
   - [4.1 Public Contract (`POST /api/fgql`)](#41-public-contract-post-apifgql)
   - [4.2 Media, Images, Documents, and Folders Boundary (REST Preserved)](#42-media-images-documents-and-folders-boundary-rest-preserved)
   - [4.3 Request Handling and Limits](#43-request-handling-and-limits)
   - [4.4 Verification Completed](#44-verification-completed)
5. [Complete List of Changed Files (`9efab2f..HEAD`)](#5-complete-list-of-changed-files-9efab2fhead)
6. [Remaining Steps, Risk Levels, and Potential Problems (Conflicts & Incompatibilities)](#6-remaining-steps-risk-levels-and-potential-problems-conflicts--incompatibilities)
7. [Phase Archive (`docs/graphql/`)](#7-phase-archive-docsgraphql)

---

## 1. Executive Summary

At the start of this session, the repository was assessed for migrating public portfolio and CMS form content reads to Payload 3.90.2 GraphQL while strictly keeping **Media, Images, Documents, Folders, and Form Submissions on REST** and protecting Admin/privileged surfaces (`CustomCode`, Draft Preview, `Forms.emails`, Admin `/api/graphql`).

Comparing the **initial phased analysis** against the **delivered implementation** (`9efab2f..6ebadd9`):

1. **Selected initial trajectory:** Do not expose raw `GRAPHQL_POST(config)` publicly; first establish a reproducible GraphQL schema & access contract baseline (Phase 0), gate `/api/graphql` behind Admin authorization with bounded request/AST/list limits (Phase 1), establish fail-closed PostgreSQL/Neon verification harnesses (Phase 2 / 2A), and only expose public GraphQL through a POST-only, server-owned persisted-query registry (`POST /api/fgql`) proven over real HTTP against PostgreSQL with authorized Local API fallbacks (`overrideAccess: false`) (Phase 3 / 4).
2. **Delivered outcome:** All code, build-worker optimizations, and local-Postgres verification phases are implemented, tested (`157/157` GraphQL contract tests, `333/333` integration tests, `5/5` real loopback PostgreSQL HTTP + Payload 3.90.2 request-context tests, live Next.js HTTP verification, and production `pnpm build` verification), and pushed to `arena/4d099a79-pocms-payload`.
3. **Remaining owner / deployment steps:** Production telemetry & external `/api/graphql` consumer inventory on Vercel, shared/edge rate limiting (since in-app buckets are process-local), optional live Neon disposable child-branch run (`pnpm test:int:neon`), CI PostgreSQL service wiring for `test:int:postgres`, and ongoing maintenance discipline when upgrading Payload or exceeding the `100`-row persisted list cap.

---

## 2. Initial Analysis & Selected Step vs. Performed Steps

| Phase / Step                                                                 | Initial Analysis & Selected Step                                                                                                                                                                                                                                                                                                        | What Was Actually Performed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Status        |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| **Selected Strategy (Initial Decision)**                                     | Reject open anonymous GraphQL queries/mutations. Migrate **only** public published content reads to a fixed persisted-query endpoint (`POST /api/fgql`) with Local API fallbacks (`overrideAccess: false`), while keeping `POST /api/graphql` Admin-only and keeping **Media/Images/Documents, Folders, and Form Submissions on REST**. | Adopted unchanged. Implemented a 16-operation read-only registry on `POST /api/fgql`, preserved `/api/media/file/:filename` and `POST /api/form-submissions` on REST, excluded `Media` and `PayloadFolders` as GraphQL data sources, and kept Draft Preview + `CustomCode` on Local API.                                                                                                                                                                                                                                    | **Completed** |
| **Phase 0 — Schema & Access Baseline**                                       | Generate deterministic `schema.graphql`, verify every public projection maps to valid SDL types/unions, and lock down anonymous vs. privileged access contracts (`PUBLISHED_OR_LEGACY_WHERE`, `Forms.emails`, `CustomCode`, `form-submissions`) before changing runtime routes.                                                         | Added `test:graphql-contract`, `graphql-schema-contract.int.spec.ts`, `graphql-access-contract.int.spec.ts`, and [graphql/phase0-graphql-schema-compatibility-baseline.md](./graphql/phase0-graphql-schema-compatibility-baseline.md). Confirmed `Mutation.createFormSubmission` existed on the raw schema and needed route isolation.                                                                                                                                                                                      | **Completed** |
| **Phase 1 — Admin GraphQL Gate & Resource Bounds**                           | Gate `POST /api/graphql` and `GET /api/graphql-playground` with `Users.access.admin` (`hasAnyRole`), disable response caching (`no-store`), and bound body upload size/duration, lexer nesting, cyclic/DAG fragment complexity, collection/join list limits (`<= 100`), per-user request rate, and Admin GraphQL Inspector depths.      | Implemented `requireAdminPanelAuthorization.ts`, `graphqlRequestBodyLimit.ts` (`1 MiB` / `15s`), `graphqlRequestRateLimit.ts` (`120` / `60s`), `graphqlQueryNestingLimit.ts` (`1,000` delimiters), `graphqlListLimit.ts` (`<= 100`), `@payloadcms/graphql@3.90.2` pnpm patch, and validated Admin Inspector depths (`depth.ts`). Recorded in [graphql/phase1-graphql-security-status.md](./graphql/phase1-graphql-security-status.md).                                                                                      | **Completed** |
| **Phase 2 & 2A — Readiness Audit & Fail-Closed DB Harnesses**                | Prove why naive mounting of `GRAPHQL_POST` at `/api/fgql` misclassifies `req.payloadAPI` as `'REST'` (`isGraphQL: false`), guard the Neon/Postgres pool config, and build fail-closed integration harnesses that never touch production/default Neon branches or silently skip.                                                         | Documented `createPayloadRequest.js` pathname classification in [graphql/phase2-readiness-assessment.md](./graphql/phase2-readiness-assessment.md); hardened `postgresAdapterConfig.ts`; added fail-closed Neon suite (`vitest.neon.config.mts`, `neonTestHarness.ts`) and loopback Postgres suite (`vitest.postgres.config.mts`), documented in [graphql/phase2a-postgres-integration.md](./graphql/phase2a-postgres-integration.md) and [graphql/phase2a-neon-owner-runbook.md](./graphql/phase2a-neon-owner-runbook.md). | **Completed** |
| **Phase 3 — Public Persisted GraphQL (`POST /api/fgql`) & Reader Migration** | Implement `POST /api/fgql` with fixed operation IDs, strict `{ id, variables? }` validation, `Cookie`/`Authorization` stripping, internal pathname rewrite to `/api/graphql`, union/enum normalization, completeness checks (`docs.length === totalDocs`), and `overrideAccess: false` Local API fallbacks across frontend readers.     | Implemented `src/fgql/*`, `publicGraphQLRateLimit.ts`, `src/app/(payload)/api/fgql/route.ts`, and migrated `payload-source.ts` + `forms-cache.ts` + `mappers.ts` (`mapHeader` `id: 'header'`, `MEDIA_PUBLIC_POPULATE.media.filename`, `REDIRECT_SELECT.type`).                                                                                                                                                                                                                                                              | **Completed** |
| **Phase 4 — Real PostgreSQL HTTP Proof & Build Hardening**                   | Prove over real TCP HTTP against PostgreSQL (zero mocks on Payload/GraphQL/Postgres) that `/api/fgql` runs with `isGraphQL: true`, `payloadAPI: 'GraphQL'`, `user: null`, DataLoader active, `transactionID: null`, zero fallbacks, deep-equal mapper/feed/redirect parity, and intact REST media delivery.                             | Executed against disposable loopback PostgreSQL 18.7 (`pnpm test:int:postgres` `5/5`) and live Next.js HTTP server; hardened `next.config.ts` (`enablePrerenderSourceMaps: false`, `serverExternalPackages`, `staticGenerationMaxConcurrency: 4`) so production `pnpm build` completes cleanly within Next.js's ~2 GB isolated static worker cap.                                                                                                                                                                           | **Completed** |

---

## 3. Data Transfer & Structural Schema

This section maps the exact runtime data-transfer flows, protocol boundaries, request-context transformations, and repository module structure established by the migration analysis and delivered architecture.

### 3.1 End-to-End Request & Data Transfer Topology

```text
┌───────────────────────────────────────────────────────────────────────────────────────────────┐
│                                  EXTERNAL CLIENTS & CALLERS                                   │
├─────────────────────────────┬─────────────────────────────────┬───────────────────────────────┤
│   Public Visitor Browser    │  Next.js RSC / SSR / SSG Build  │  Signed-In Admin UI Browser   │
│  (/, /articles, /projects,  │ (cache.ts, forms-cache.ts,      │  (/admin, GraphQL Inspector,  │
│   /contact, /feed.xml, etc.)│  feed-cache.ts, sitemap.ts)     │   Live Preview, Media Mgr)    │
└──────┬──────────────┬───────┴────────────────┬────────────────┴───────┬───────────────┬───────┘
       │              │                        │                        │               │
       │ (A) Binary   │ (B) Form POST          │ (C) Public Content     │ (D) Admin GQL │ (E) Admin REST
       │ Images/Docs  │ & Optional /api/fgql   │ In-Process Dispatch    │ (Session JWT) │ & Media Uploads
       ▼              ▼                        ▼                        ▼               ▼
┌──────────────┐ ┌─────────────────────┐ ┌───────────────────────────┐ ┌──────────────┐ ┌───────────────┐
│ REST & Static│ │ REST Form Endpoint  │ │ Persisted GraphQL Surface │ │ Admin GQL    │ │ Payload REST  │
│ File Routes  │ │ POST                │ │ • HTTP: POST /api/fgql    │ │ POST         │ │ /api/[...slug]│
│              │ │ /api/form-          │ │   - Cache-Control:no-store│ │ /api/graphql │ │ /api/draft    │
│ GET /api/    │ │   submissions       │ │   - Process token bucket  │ │ GET /api/    │ │ /api/media-   │
│ media/file/  │ │ (honeypot + IP      │ │   - 1 MiB / 15s body cap  │ │  graphql-    │ │   frame       │
│  :filename   │ │  rate limit; no     │ │ • SSR: executePersisted-  │ │  playground  │ │ /api/public-  │
│ GET /images/*│ │  GraphQL mutation)  │ │   Query(id, variables)    │ │              │ │   images      │
│ Vercel Blob  │ └──────────┬──────────┘ └─────────────┬─────────────┘ └──────┬───────┘ └───────┬───────┘
└──────┬───────┘            │                          │                      │                 │
       │                    │                          │ 1. Validate fixed ID │ 1. Auth gate    │
       │                    │                          │    & { slug } bounds │  (hasAnyRole)   │
       │                    │                          │ 2. Strip Cookie &    │ 2. User bucket  │
       │                    │                          │    Authorization     │  (120 / 60s)    │
       │                    │                          │ 3. Rewrite URL path  │ 3. 1 MiB / 15s  │
       │                    │                          │    -> /api/graphql   │ 4. <=1000       │
       │                    │                          │                      │    delimiters   │
       │                    │                          ▼                      ▼                 │
       │                    │            ┌────────────────────────────────────────────┐         │
       │                    │            │   Payload 3.90.2 GRAPHQL_POST(config)      │         │
       │                    │            │ • createPayloadRequest -> isGraphQL: true  │         │
       │                    │            │   payloadAPI: 'GraphQL'                    │         │
       │                    │            │ • Validation: NoProductionIntrospection,   │         │
       │                    │            │   complexity <= 1000 (DAG/cycle patched),  │         │
       │                    │            │   graphqlListLimit <= 100                  │         │
       │                    │            │ • DataLoader active, read tx: null         │         │
       │                    │            └─────────────────────┬──────────────────────┘         │
       │                    │                                  │                                │
       │                    │       ┌──────────────────────────┴───────────┐                    │
       │                    │       │ If truncated (totalDocs > 100)       │                    │
       │                    │       │ or transport/GraphQL error:          │                    │
       │                    │       ▼                                      │                    │
       │                    │ ┌───────────────────────────────────┐        │                    │
       │                    │ │ Authorized Local API Fallback     │        │                    │
       │                    │ │ payload.find / payload.findGlobal │        │                    │
       │                    │ │ (overrideAccess: false)           │        │                    │
       │                    │ │ + Draft Preview ({ draft: true }) │        │                    │
       │                    │ │ + CustomCode (server-only)        │        │                    │
       │                    │ └─────────────────┬─────────────────┘        │                    │
       │                    │                   │                          │                    │
       ▼                    ▼                   ▼                          ▼                    ▼
┌───────────────────┐ ┌─────────────────────────────────────────────────────────────────────────────────┐
│ Blob / Local Disk │ │   PostgreSQL / Neon (`@payloadcms/db-vercel-postgres` + Drizzle)                │
│ Binary Storage    │ │   • Loopback (`127.0.0.1` / `localhost`): `pg.Pool`                             │
│ (WebP variants,   │ │   • Remote Neon (`*.neon.tech`): `VercelPool` (`max: 4`, `idle: 5s`)            │
│  PDFs, uploads)   │ │   • Enforces `PUBLISHED_OR_LEGACY_WHERE`, RBAC, & field-level access            │
└───────────────────┘ └─────────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Endpoint, Protocol & Data-Source Boundary Matrix

| Surface / Domain                         | Active Transport                                                                                                             | Auth & Credential Posture                                                                                  | Allowed Operations / Entities                                                                                                                                                                                                       | Explicitly Excluded / Blocked                                                                                                                                                                                                             | Caching & Fallback Layer                                                                                          |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Public Published Content Reads**       | **Persisted GraphQL** (`POST /api/fgql` & in-process `executePersistedQuery`)                                                | Anonymous forced (`Cookie` and `Authorization` stripped; `req.user === null`)                              | 16 fixed read queries: `SiteSetting`, `Navigation`, `Header`, `Footer`, `ProjectsSection`, `About`, `Experiences`, `Educations`, `Certificates`, `Services`, `Skills`, `Articles`, `Projects`, `Forms` (public fields), `Redirects` | Arbitrary `query` text, mutations, introspection, batching, URL params, drafts, `CustomCode`, `Forms.emails`, `FormSubmissions`, `Media` root, `PayloadFolders` root, `folder`, `_objectKey`                                              | HTTP `Cache-Control: no-store`; SSR wrapped in `unstable_cache` tags + `overrideAccess: false` Local API fallback |
| **Media, Images & Documents**            | **REST / Static ONLY** (`GET /api/media/file/:filename`, `/images/*`, Vercel Blob, `/api/media-frame`, `/api/public-images`) | Public read on published file URLs; authenticated editor gate on `/api/media-frame` & `/api/public-images` | Binary image/document bytes, WebP responsive variants (`thumbnail`, `card`, `content`, `hero`, `og`), static portfolio assets                                                                                                       | **Never transferred as binary/files over GraphQL**; `Media` is never queried as a top-level public GraphQL collection (only relational URL/dimension metadata is projected so `afterRead` computes REST `/api/media/file/:filename` URLs) | Immutable/CDN HTTP caching & `next/image` WebP optimization                                                       |
| **Folder Hierarchy (`payload-folders`)** | **Payload REST / Local API ONLY** (`/api/[...slug]` & Admin UI)                                                              | Signed-in user (`Boolean(req.user)`)                                                                       | Admin Media folder browsing & organization (`Media.folders = true`)                                                                                                                                                                 | **Never exposed in `POST /api/fgql`** (`PayloadFolder`/`PayloadFolders` roots and `Media.folder` field forbidden by AST contract test)                                                                                                    | Unchanged Payload Admin behavior                                                                                  |
| **Public Form Submissions**              | **REST ONLY** (`POST /api/form-submissions`)                                                                                 | Anonymous POST with honeypot + IP rate limit; `GET` requires role permission (`403` anon)                  | Creating visitor Contact / Request-CV submissions & triggering Resend / Mail Inbox bridge hooks                                                                                                                                     | **Blocked on GraphQL**: `Mutation.createFormSubmission` is unreachable on `/api/fgql` (queries-only allowlist) and gated behind Admin auth on `/api/graphql`                                                                              | Uncached transactional write                                                                                      |
| **Draft Preview & `CustomCode`**         | **Payload Local API ONLY** (`payload.find` / `payload.findGlobal`)                                                           | `/api/draft` verifies preview secret + signed-in editor role (`draftMode()`); `CustomCode` server-only     | Unpublished `Articles` / `Projects` (`draft: true`) and global head/body script injection                                                                                                                                           | Never registered in `persistedQueryRegistry.ts`; never written into public `unstable_cache`                                                                                                                                               | Dynamic request-scoped rendering (`no-store`)                                                                     |
| **Admin GraphQL & Inspector**            | **Authenticated GraphQL** (`POST /api/graphql`, `GET /api/graphql-playground`)                                               | `requireAdminPanelAuthorization` (`Users.access.admin` / `hasAnyRole`); `401` anon, `403` roleless         | Authenticated Admin schema inspection & bounded queries (`<= 1 MiB`, `<= 15s`, `<= 1,000` delimiters, `<= 1,000` complexity, `limit <= 100`, `120 req/min/user`)                                                                    | Unauthenticated requests, roleless users, unbounded pagination (`pagination: false` without `limit <= 100`), cyclic fragment bombs, production introspection                                                                              | `Cache-Control: no-store`                                                                                         |

### 3.3 Internal Persisted-Query Execution & Normalization Pipeline

```text
Caller Input:
  • HTTP Client  ──► POST /api/fgql  Body: { "id": "public.article-detail.v1", "variables": { "slug": "..." } }
  • SSR Reader   ──► executePersistedQuery("public.article-detail.v1", { slug })
         │
         ▼
[Stage 1 — Transport & Envelope Guard] (route.ts + persistedQueryRegistry.ts)
  • Method must be POST (else 405 Allow: POST)
  • URL query string must be empty (else 400)
  • Content-Type must be application/json (else 415)
  • Body stream <= 1 MiB & <= 15s deadline (else 413 / 408)
  • Envelope keys strictly subset of { id, variables }; batch arrays & raw `query` rejected (400)
  • `id` must match one of 16 PERSISTED_QUERY_IDS (else 404)
  • `variables` allowed only when variableSpec === 'slug' (1..200 chars, no control chars; else 400)
         │
         ▼
[Stage 2 — Credential Stripping & Pathname Rewrite] (executePersistedQuery.ts)
  • Builds clean Headers retaining ONLY `Accept`, `Content-Type`, `Origin`, `Accept-Language`
    (strips `Cookie` and `Authorization` so signed-in editors cannot leak draft data into public reads)
  • Rewrites synthetic Request URL pathname from `/api/fgql` ──► `/api/graphql`
    (required because Payload 3.90.2 `createPayloadRequest` sets `isGraphQL = true` &
     `payloadAPI = 'GraphQL'` only when `pathname === formatAdminURL({ apiRoute, path: config.routes.graphQL })`)
         │
         ▼
[Stage 3 — Payload 3.90.2 GraphQL Execution] (@payloadcms/next GRAPHQL_POST)
  • Executes server-owned SDL query with `req.user = null`, DataLoader enabled, `req.transactionID = null`
  • Applies collection/field access (`PUBLISHED_OR_LEGACY_WHERE` on Articles/Projects; `Forms.emails` hidden)
  • Populates `Media` metadata including `filename` so Payload's upload `afterRead` hook computes
    REST URLs (`/api/media/file/<filename>`) on `url` and `sizes.<variant>.url`
         │
         ▼
[Stage 4 — Completeness Check & Shape Normalization] (response.ts + normalize.ts)
  • Verifies HTTP 200, empty `errors`, and `docs.length === totalDocs` (throws if `totalDocs > 100`
    so truncated lists are never cached)
  • Normalizes GraphQL union & enum divergences back to Local API shape:
      - Union field aliases: `Text_defaultValue` / `Select_defaultValue` ──► `defaultValue`
      - Block discriminators: `__typename: 'CodeBlock'` ──► `blockType: 'code'` (`callout`, `mediaBlock`, form fields)
      - `formatName` enums: `front_end` ──► `front-end`, `text_white` ──► `text-white`, `_301` ──► `301`, etc.
         │
         ├──► Success: Frontend mappers (`mappers.ts`) produce output deep-equal to Local API
         │
         └──► Any Error / Truncation: Logs `logPersistedQueryFallback` and runs `payload.find` /
              `payload.findGlobal` with `overrideAccess: false` (preserving identical security & shape)
```

### 3.4 Module & File Structure Schema

```text
PoCMS-Payload/
├── schema.graphql                                  # Committed SDL artifact (`pnpm generate:all`)
├── patches/
│   └── @payloadcms__graphql@3.90.2.patch           # Cycle guard, per-op complexity memoization, join limit cap
├── src/
│   ├── app/
│   │   ├── (payload)/api/
│   │   │   ├── fgql/route.ts                       # Public POST-only persisted GraphQL HTTP endpoint
│   │   │   ├── graphql/route.ts                    # Admin-gated POST /api/graphql (auth + rate + body + nesting)
│   │   │   ├── graphql-playground/route.ts         # Admin-gated GET /api/graphql-playground
│   │   │   └── [...slug]/route.ts                  # Unchanged Payload REST API (`/api/media/file/*`, `/api/form-submissions`, etc.)
│   │   └── (frontend)/lib/
│   │       ├── payload-source.ts                   # Persisted-GraphQL-first public readers + `overrideAccess: false` fallbacks
│   │       ├── forms-cache.ts                      # `public.forms.v1` reader + `overrideAccess: false` fallback
│   │       ├── cache.ts / feed-cache.ts            # Next.js `unstable_cache` boundaries & tag wiring (unchanged keys/tags)
│   │       └── mappers.ts                          # Shared DTO mappers consuming normalized GraphQL / Local API docs
│   ├── auth/
│   │   ├── requireAdminPanelAuthorization.ts       # `Users.access.admin` (`hasAnyRole`) gate for `/api/graphql*`
│   │   ├── graphqlRequestBodyLimit.ts              # Streaming 1 MiB byte cap + 15s deadline
│   │   ├── graphqlRequestRateLimit.ts              # Per-user process-local token bucket (`120 / 60s`) for `/api/graphql`
│   │   ├── publicGraphQLRateLimit.ts               # Shared anonymous process-local token bucket for `/api/fgql`
│   │   ├── graphqlQueryNestingLimit.ts             # Iterative `1,000`-delimiter preflight lexer
│   │   └── graphqlListLimit.ts                     # AST validation rule capping collection & join lists at `<= 100`
│   ├── fgql/
│   │   ├── persistedQueryRegistry.ts               # 16 read-only operations + strict `{ id, variables? }` validator
│   │   ├── executePersistedQuery.ts                # Header sanitization + `/api/graphql` pathname rewrite + dispatch
│   │   ├── normalize.ts                            # Union alias, `blockType`, and `formatName` enum restoration
│   │   └── response.ts                             # `{ docs, totalDocs }` completeness guard + fallback logger
│   └── components/admin/views/GraphQL/
│       └── depth.ts                                # Admin GraphQL Inspector safe depth bounds
├── docs/
│   ├── graphql-migration.md                        # Canonical consolidated migration architecture, contract & risk doc (this file)
│   └── graphql/                                    # Phase-by-phase historical audit, runbook, resource-limit & status archive
│       ├── graphql-resource-limits-and-joins.md
│       ├── phase0-graphql-schema-compatibility-baseline.md
│       ├── phase1-graphql-security-status.md
│       ├── phase2-readiness-assessment.md
│       ├── phase2a-neon-owner-runbook.md
│       ├── phase2a-postgres-integration.md
│       └── public-persisted-graphql.md
└── tests/
    ├── int/                                        # Fast schema, AST, access, security & normalizer contract suites
    └── integration/                                # Real loopback PostgreSQL (`vitest.postgres.config.mts`) & fail-closed Neon suites
```

---

## 4. Public Persisted GraphQL Surface — Contract & Verification Status

**Status: loopback PostgreSQL HTTP & Payload 3.90.2 integration gate verified; shared cross-instance rate limiting remains process-local unless enforced at the edge.** The repository includes an anonymous `POST /api/fgql` route, a fixed 16-operation server-owned read registry for public content, and frontend readers that dispatch those documents through Payload's GraphQL POST handler with authorized Local API fallbacks (`overrideAccess: false`).

### 4.1 Public Contract (`POST /api/fgql`)

`POST /api/fgql` accepts JSON with only an operation id and, for two detail reads, variables:

```json
{ "id": "public.article-detail.v1", "variables": { "slug": "example" } }
```

The 16 registered ids are:

- `public.site-settings.v1`
- `public.navigation.v1`
- `public.header.v1`
- `public.footer.v1`
- `public.projects-section.v1`
- `public.home-profile.v1`
- `public.article-cards.v1`
- `public.project-cards.v1`
- `public.article-detail.v1`
- `public.project-detail.v1`
- `public.article-slugs.v1`
- `public.project-slugs.v1`
- `public.article-feed.v1`
- `public.project-feed.v1`
- `public.forms.v1`
- `public.redirects.v1`

All collection roots, fields, filters, sorting, limits, draft behavior, and operation text are server-owned. Only article/project detail operations accept variables, exactly `{ slug }`, with a string length of 1–200 characters and no control characters. The route rejects arbitrary query text, unknown JSON keys, URL query parameters, batch arrays, non-JSON content, and unsupported methods. Operations are queries only; mutations, introspection, `CustomCode`, form notification recipients (`Forms.emails`), and form submissions are not in the registry. Form submission remains on the existing `POST /api/form-submissions` REST route.

Multi-row collection operations have a fixed server-side limit of 100; the `About` singleton and detail reads use fixed limits of 1. Server-side readers check `docs.length` against `totalDocs` before treating a list as complete; if a result is truncated or fails, they log the fallback via `logPersistedQueryFallback` and run the authorized Local API projection (`overrideAccess: false`), logging `logPersistedQueryFallbackFailure` if the fallback also fails. The response normalizer restores aliased union fields (`Text_defaultValue`), `blockType` markers, and Payload's `formatName`-encoded select enum option values (`front_end -> front-end`, `text_white -> text-white`, `_301 -> 301`) so raw documents and frontend mappers match Local API reads. Draft detail/preview reads and the privileged `CustomCode` read remain Local API paths, so public Next.js caches cannot contain unpublished drafts or restricted data. Cache keys and tags are unchanged.

### 4.2 Media, Images, Documents, and Folders Boundary (REST Preserved)

- **No binary or document retrieval over GraphQL:** Images, documents, and uploaded files are **not** served, downloaded, or streamed through GraphQL. All binary/file delivery remains on Payload's existing REST upload endpoint (`GET /api/media/file/:filename`), Vercel Blob URLs when configured, and static `/images/*` assets, alongside existing editor media endpoints (`GET /api/media-frame`, `GET /api/public-images`).
- **Folder and Media excluded as GraphQL data sources:** `Media` and `PayloadFolders` are not exposed as top-level queries in the persisted registry, `folder` / `_objectKey` fields are never selected, and `src/collections/Media.ts` (`folders: true`, upload sizes, WebP options, RBAC) and folder configurations are completely unchanged.
- **Why relational `Media` subselections include `filename`:** Where public content documents (`SiteSetting`, `Header`, `About`, `Certificate`, `Article`, `Project`) reference an uploaded `Media` relation, the subselection includes `filename` strictly as metadata alongside `url`, `alt`, `width`, `height`, `mimeType`, `blurDataURL`, `focalX`, `focalY`, and `sizes`. In Payload 3.90.2 (`payload/dist/uploads/getBaseFields.js` -> `generateFilePathOrURL`), `Media.url` and `Media.sizes.<variant>.url` are computed in `afterRead` from `data.filename || originalDoc.filename` (`'/api/media/file/' + encodeURIComponent(filename)`). Selecting `filename` in both the GraphQL subselection and `MEDIA_PUBLIC_POPULATE` is strictly required so Payload's `afterRead` hook preserves the existing REST file URLs rather than returning `url: null`.

### 4.3 Request Handling and Limits

The public route is POST-only, returns `Cache-Control: no-store`, and applies the existing 1 MiB GraphQL actual-byte body cap and 15-second body-read deadline plus an anonymous process-local token bucket. That bucket is global per loaded route module/worker, not per-client and not a distributed/global cross-instance rate limiter; serverless cold starts and multiple Node workers maintain independent buckets unless paired with edge/gateway rate limiting. The request dispatcher retains only `Origin` and `Accept-Language`, deliberately strips cookies and `Authorization`, and rewrites the internal `Request` pathname to Payload's configured `/api/graphql` pathname before calling `GRAPHQL_POST` so Payload's pathname-based GraphQL classification runs cleanly.

The existing Admin-gated `POST /api/graphql`, `GET /api/graphql-playground`, and Admin REST catch-all (`/api/[...slug]`) routes remain unchanged; Admin GraphQL continues to require an authenticated user accepted by `Users.access.admin`.

### 4.4 Verification Completed

#### 1. Static schema, contract, and unit checks

- `pnpm test:graphql-contract` (157 tests across 10 files) and full `pnpm test:int` (333 tests across 35 files) covering schema validity against `schema.graphql`, single-query registry enforcement, exclusion of `Media`/`PayloadFolder`/`CustomCode`/`FormSubmissions` root queries and `folder`/`emails` fields, variable/slug bounds, union & enum normalization, response-envelope completeness, process-local anonymous rate limiting, Admin GraphQL route/access/resource-limit contracts, and all frontend/CMS suites.
- `pnpm generate:all`, `tsc --noEmit`, ESLint, Prettier check, and full `pnpm build` (including `DOCKER_BUILD=true` standalone output) completed cleanly.

#### 2. Real loopback PostgreSQL HTTP & Payload 3.90.2 integration proof (`pnpm test:int:postgres`)

Executed against an isolated disposable PostgreSQL 18.7 database on `127.0.0.1` via `POSTGRES_LOCAL_TEST_URL` (`tests/integration/persistedGraphqlPostgres.postgres.int.spec.ts`, no Neon or production database touched, zero mocks on Payload's GraphQL handler or PostgreSQL adapter) and cross-checked against a live Next.js HTTP server:

1. **Request context & credential stripping**: Instrumentation on `payload.authStrategies` and `Articles.config.access.read` during real HTTP `POST /api/fgql` calls carrying a valid signed Administrator `Cookie` and `Authorization: JWT ...` confirmed `isGraphQL === true`, `req.payloadAPI === 'GraphQL'`, `req.pathname === '/api/graphql'`, `req.user === null`, `Cookie`/`Authorization` absent on the internal request, `Origin` and `Accept-Language` preserved, `req.payloadDataLoader.load` populated, and `req.transactionID === null` on read operations.
2. **Access, restricted-surface isolation & REST media boundary**: All 16 registered operations succeeded over HTTP with `200` and `Cache-Control: no-store`. Synthetic unpublished `Articles` and `Projects` drafts were excluded from list, slug, feed, and detail responses; `Forms.emails` was absent from `public.forms.v1`; `CustomCode` private markup and `form-submissions` were unreachable through `/api/fgql`; populated `Media` relations preserved `/api/media/file/<filename>` URLs while actual image bytes continued to be served via REST `GET /api/media/file/<filename>`.
3. **Zero-fallback parity with Local API**: Every frontend reader (`getPortfolioContent`, `getSiteChromeContent`, `getPublishedArticlesList`, `getPublishedProjectsList`, `fetchPublishedArticleSlugs`, `fetchPublishedProjectSlugs`, `fetchArticleBySlug`, `fetchProjectBySlug`, `fetchPublishedForms`, `fetchRedirects`, `fetchFeedSourceDocs`) matched the authorized Local API mappers, 301/302 redirects, sitemap entries, and RSS XML with spies asserting zero calls to `logPersistedQueryFallback` or `logPersistedQueryFallbackFailure`. Draft preview (`{ draft: true }`) continued to resolve unpublished drafts via Local API.
4. **HTTP guardrails**: Arbitrary `query` strings, mutations, introspection (`__schema`), batch arrays, URL query parameters, invalid/overlong `slug` variables, unknown operation IDs (`404`), non-JSON media types (`415`), non-POST methods (`405`), and >1 MiB bodies (`413`) were rejected over HTTP with `Cache-Control: no-store`.
5. **Coexistence & cache hooks**: Anonymous `POST /api/graphql` returned `401`, authenticated Admin `POST /api/graphql` returned `200` (including draft queries), anonymous `POST /api/form-submissions` returned `201` while `GET /api/form-submissions/:id` returned `403`, and real PostgreSQL `Articles` / `Footer` mutations emitted the expected scoped Next.js `revalidateTag` tags while skipping pure draft autosaves.

---

## 5. Complete List of Changed Files (`9efab2f..HEAD`)

### 5.1 Public Persisted GraphQL Surface, Frontend Reader Migration & Build Optimization (`837c856..HEAD`)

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
  - `docs/graphql-migration.md` & `docs/graphql/public-persisted-graphql.md` — Architecture, data transfer schema, public contract, REST media boundary, verification status, and risk register.
- **Modified:**
  - `src/app/(frontend)/lib/payload-source.ts` — Persisted-GraphQL-first public readers with `overrideAccess: false` Local API fallbacks; `filename: true` in `MEDIA_PUBLIC_POPULATE.media`; `type: true` in `REDIRECT_SELECT`; Local API preserved for `{ draft: true }` and `CustomCode`.
  - `src/app/(frontend)/lib/forms-cache.ts` — `public.forms.v1` reader with `overrideAccess: false` Local API fallback (`Forms.emails` omitted).
  - `src/app/(frontend)/lib/mappers.ts` — Standardized `mapHeader` `id` to `'header'` for exact GraphQL/Local API parity.
  - `src/app/(frontend)/lib/shiki.ts` — Cached Shiki highlighter on `globalThis.__pocmsShikiHighlighter` across server route chunks.
  - `next.config.ts` — Added `enablePrerenderSourceMaps: false`, externalized server-only Payload/DB/GraphQL/Blob/Shiki packages (`serverExternalPackages`), and bounded `experimental.staticGenerationMaxConcurrency: 4` to prevent ~2 GB static-worker OOMs during `next build`.
  - `scripts/generate.mjs` — Direct Node execution of `payload/bin.js` and `@payloadcms/graphql/bin.js` without `shell: true` (resolving Windows `DEP0190`).
  - `tests/int/graphql-access-contract.int.spec.ts` — Updated static source assertion for split draft vs. published fallback branches.
  - `package.json` — Added `persisted-graphql-surface.int.spec.ts` to `test:graphql-contract`, added `test:int:postgres`, and aligned `build:compile` / `build:generate` `NODE_OPTIONS`.
  - `docs/README.md`, `docs/api.md`, `docs/graphql/phase1-graphql-security-status.md`, `docs/graphql/phase2-readiness-assessment.md` — Synchronized endpoint links and `docs/graphql/` paths.

### 5.2 Earlier Branch Commits (`9efab2f..837c856` — Admin GraphQL Gate, Bounds & Neon Harness)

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
  - `docs/graphql/{graphql-resource-limits-and-joins,phase0-graphql-schema-compatibility-baseline,phase1-graphql-security-status,phase2-readiness-assessment,phase2a-postgres-integration,phase2a-neon-owner-runbook}.md`
- **Modified:**
  - `src/app/(payload)/api/graphql/route.ts`, `src/app/(payload)/api/graphql-playground/route.ts`
  - `src/components/admin/views/GraphQL/{index.tsx,Client.tsx,query.ts}`
  - `src/lib/postgresAdapterConfig.ts`, `src/payload.config.ts`
  - `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `docker-compose.yml`, `.env.example`, `README.md`
  - `docs/{deployment,getting-started,project-structure}.md`
  - `tests/int/dynamic-og-and-nav-a11y.int.spec.ts`

---

## 6. Remaining Steps, Risk Levels, and Potential Problems (Conflicts & Incompatibilities)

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
  1. _(Optional)_ Run `pnpm test:int:neon` against an owner-provisioned disposable Neon child branch following [graphql/phase2a-neon-owner-runbook.md](./graphql/phase2a-neon-owner-runbook.md) to complement the completed loopback PostgreSQL 18.7 proof with Neon WebSocket (`VercelPool`) driver coverage.
  2. _(Recommended before merging to `admin-ui` / `main`)_ Add a `postgres:16-alpine` service container in `.github/workflows/ci.yml` to run `POSTGRES_LOCAL_TEST_URL=postgres://postgres:postgres@127.0.0.1:5432/pocms_fgql_test pnpm test:int:postgres`.
- **Risk level:** **Low**.
- **Potential problems & conflicts:**
  - **Driver difference (`pg.Pool` vs. `VercelPool`):** `@payloadcms/db-vercel-postgres` uses `pg.Pool` on `127.0.0.1`/`localhost` and `@vercel/postgres` (`VercelPool` over WebSockets) on `.neon.tech` hosts (and on the Docker Compose service alias `postgres` unless `127.0.0.1` is used). Running `pnpm test:int:neon` against a disposable Neon branch verifies the WebSocket pool path end-to-end.
  - **Git merge conflicts toward `admin-ui` / `main`:** `origin/admin-ui` is currently at `9efab2f` (the exact base of `arena/4d099a79-pocms-payload`), so merging into `admin-ui` currently has **zero merge conflicts**. If concurrent commits land on `admin-ui` touching `src/app/(frontend)/lib/payload-source.ts`, `src/app/(frontend)/lib/mappers.ts`, `src/payload.config.ts`, `package.json`, or `pnpm-lock.yaml`, reconcile both sides and re-run `pnpm generate:all && pnpm test:graphql-contract && pnpm test:int:postgres`.
  - **Offline build font fetch:** `next build` uses `next/font/google` (`Open Sans` in `src/app/(frontend)/layout.tsx`), which requires outbound HTTPS access to `fonts.googleapis.com` at build time (standard on Vercel and online CI, but fails in air-gapped sandboxes unless self-hosted via `next/font/local`).

---

## 7. Phase Archive (`docs/graphql/`)

Detailed phase-by-phase baselines, security status reports, resource-limit/join rules, readiness audits, and database runbooks are organized under [`docs/graphql/`](./graphql/):

- [GraphQL Result Limits & Join Audit](./graphql/graphql-resource-limits-and-joins.md)
- [Phase 0 — GraphQL Schema & Access Compatibility Baseline](./graphql/phase0-graphql-schema-compatibility-baseline.md)
- [Phase 1 — Admin GraphQL Security & HTTP Method Status](./graphql/phase1-graphql-security-status.md)
- [Phase 2 — Persisted GraphQL Readiness Assessment](./graphql/phase2-readiness-assessment.md)
- [Phase 2A.1 — Neon Disposable-Branch Safety & Integration Validation](./graphql/phase2a-postgres-integration.md)
- [Phase 2A.2 — Owner-Side Neon Validation Runbook](./graphql/phase2a-neon-owner-runbook.md)
- [Public Persisted GraphQL Surface — Standalone Status Reference](./graphql/public-persisted-graphql.md)
