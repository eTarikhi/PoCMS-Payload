# Historical AI Agent & Model Provenance

> This is a historical provenance record, not a current architecture, setup, or contributor guide. Tooling, branches, and CI references below describe past development activity and may no longer exist in the repository.

This document catalogs the AI coding agents, workflow environments, and specialized model roles used across the research, architecture, implementation, security hardening, and verification phases of **PoCMS-Payload** (`eTarikhi/PoCMS-Payload`).

> **Scope & Provenance Note:** Repository commit metadata, pull-request history (`arena/*` session branches and `Co-authored-by: arena-agent` trailers), workspace ignore rules, and asset C2PA manifests record **which agent platforms and creative tools** contributed to each workstream. Because **Arena.ai Agent Mode** routes sessions across multiple frontier coding and reasoning models without embedding per-commit provider/version strings into Git history, model usage below is documented by **functional model tier and engineering role**, alongside the verified agent platforms recorded in the repository.

---

## 1. Recorded AI Agent Platforms & Tooling

| Agent / Tool                              | Evidence in Repository                                                                                                                                                                                                                                                      | Lifecycle Stage                                                                                      | Summary                                                                                                                                                                                                                  |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Arena.ai Agent Mode (`arena-agent`)**   | Session branches (`arena/33b19b08-pocms-payload`, `arena/56742d4a-pocms-payload`, `arena/3cf377f1-pocms-payload`, `arena/4d099a79-pocms-payload`), PRs `#2`, `#4`, `#5`, and `Co-authored-by: arena-agent <297053741+arena-agent@users.noreply.github.com>` commit trailers | Research, Architecture, Full-Stack Development, Security Hardening, Automated Testing, Documentation | Primary sandboxed Git-native coding agent environment. Arena.ai Agent Mode orchestrates different underlying frontier models across multi-turn repository sessions with direct CLI, test-runner, and GitHub integration. |
| **Kilo Code IDE Agent (`.kilo`)**         | Workspace ignore entries in `.gitignore` and `.npmignore` (`/.kilo`, `/.kilo/`)                                                                                                                                                                                             | Local IDE Exploration, Iterative Prototyping & Refactoring                                           | Local VS Code autonomous coding assistant used alongside repository development for interactive file navigation, local edits, and developer-in-the-loop iteration.                                                       |
| **Adobe Firefly (C2PA Media Generation)** | Embedded C2PA manifest in `public/images/favicon/favicon.svg` (`softwareAgent: Adobe Firefly`)                                                                                                                                                                              | Brand & Visual Asset Assistance                                                                      | Generative visual model used during brand/icon asset creation and compositing prior to frontend integration.                                                                                                             |

---

## 2. Multi-Model Roles Across Research, Development & Testing

Arena.ai Agent Mode employs different models across sessions and tasks depending on whether a phase requires deep architectural synthesis, high-precision TypeScript/Payload implementation, UI/UX engineering, or adversarial security and contract testing. Each model profile below describes its specific responsibilities in building PoCMS-Payload.

### 2.1 Deep-Reasoning & Systems Architecture Models

- **Primary Phase:** Research, Phase Baselines, Database & Security Design
- **Description:** High-reasoning frontier models optimized for multi-file codebase auditing, specification synthesis, threat modeling, and database/runtime architecture before code changes are made.
- **Roles in PoCMS-Payload:**
  - **GraphQL Migration & Readiness Research (`docs/graphql/*`, `docs/graphql-migration.md`):** Auditing Payload 3.90.2's internal GraphQL schema builder, request-context classification (`isGraphQL`, `payloadDataLoader`, transaction boundaries), and separating verified execution facts from unverified external telemetry.
  - **Neon & PostgreSQL Architecture (`docs/database-optimization.md`, `src/lib/postgresAdapterConfig.ts`):** Research and implementation notes for Neon database configuration, maintenance connections, backups, and schema optimization.
  - **Threat & Resource-Limit Modeling (`src/auth/graphql*.ts`):** Designing defense-in-depth protections against cyclic fragment explosions, deep selection nesting, unbounded relational/join list queries, slowloris request bodies, and credential leakage across `/api/graphql` and `/api/fgql`.

### 2.2 Full-Stack TypeScript & CMS Implementation Models

- **Primary Phase:** Core Backend, Plugin, Data-Access & Build Engineering
- **Description:** Code-specialized agentic models tuned for strict TypeScript, Next.js 16 App Router, React 19 Server Components, Drizzle/PostgreSQL internals, and Payload CMS 3.90.2 plugin development.
- **Roles in PoCMS-Payload:**
  - **Payload Collections, Globals & RBAC (`src/collections/`, `src/globals/`, `src/access/`):** Implementing role-based capabilities (`Roles`, `computePermissions` with `WeakMap` caching), version retention hooks, drafts/scheduled publishing, and resilient JWT cookie authentication (`resilientJwtStrategy`).
  - **Admin Operations Suite (`src/plugins/`):** Building self-contained operational plugins including **Database Manager** (`/admin/database` monitoring, backup, FK-ordered transactional restore, read-only SQL inspector, and Neon SDK branch/compute controls), **Mail Inbox** (`/admin/inbox` with Resend webhooks and `mail_message_bodies` cold-tier sidecar), and **Audit Logs** (`audit-logs`).
  - **Persisted Public GraphQL Surface (`src/fgql/`, `src/app/(payload)/api/fgql/`):** Implementing the 16-operation server-owned persisted query registry, union/enum response normalizer (`normalizeGraphQLUnionAliases`), credential-stripping dispatcher, and Local API fallback readers (`src/app/(frontend)/lib/payload-source.ts`).
  - **Runtime & Build Hardening (`src/instrumentation.ts`, `next.config.ts`, `patches/`):** Resolving Node 22/24 `Request` Proxy brand checks, DNS-over-HTTPS fallback (`nodeDnsFallback.ts`), `ws` server externalization, compression stream listener cleanup, and static build worker memory ceilings.

### 2.3 Frontend, Admin UI & Accessibility Models

- **Primary Phase:** UI/UX Modernization, Design-System Integration & Inspector Tooling
- **Description:** Multimodal and UI-focused coding models specializing in accessible React component primitives (`@base-ui/react`, Radix UI, Tailwind CSS v4 `acn:` scoped tokens, Bootstrap 5 frontend layouts) and Payload Admin customization.
- **Roles in PoCMS-Payload:**
  - **Portfolio Frontend & Editorial Experience (`src/app/(frontend)/`):** Building the portfolio home sections, `/articles` and `/projects` hubs, Lexical rich-text case-study blocks (Shiki `CodeBlock`, `CodeTabs`, Mermaid `Diagram`, `Metrics`, dual-mode `MediaBlock`), dynamic Open Graph card generation (`/og`), and RSS/sitemap feeds.
  - **Custom Payload Admin UI (`src/components/admin/`, `src/plugins/adminUI.ts`):** Building the custom Dashboard widgets, TanStack Table list views, `CommandMenu` (`Ctrl+K`), `Gallery` component registry (`/admin/gallery`), responsive `@container` layouts, and lazy client chunking (`next/dynamic` with SSR hydration guards).
  - **API, GraphQL & FGQL Document Inspector Tabs (`src/components/admin/views/GraphQL/`, `src/components/admin/views/FGQL/`):** Implementing live document-level **GraphQL** (depth-validated Admin queries + prefilled GraphQL Playground integration) and **FGQL** (persisted operation selector, automatic `$slug` variable binding, union/enum normalization, and cURL/payload inspectors) tabs next to Payload's native **API** tab.

### 2.4 Verification, QA & Adversarial Testing Models

- **Primary Phase:** Contract, Integration, Database & End-to-End Testing
- **Description:** Verification-oriented agentic workflows focused on deterministic test authoring, fail-closed database harnesses, regression reproduction, and WCAG accessibility validation.
- **Roles in PoCMS-Payload:**
  - **GraphQL Security & Schema Contract Suites (`pnpm test:graphql-contract`, `tests/int/graphql-*.int.spec.ts`):** Verifying schema compatibility against `schema.graphql`, route HTTP method dispatch (`405` enforcement), Admin role gating (`401`/`403`), complexity/cycle bounds, list limits, body-size caps, and persisted-query guardrails across 160+ contract assertions.
  - **Fail-Closed PostgreSQL & Neon Harnesses (`tests/integration/`, `vitest.postgres.config.mts`, `vitest.neon.config.mts`):** Enforcing disposable-database/branch guards before schema push, and proving real HTTP `POST /api/fgql` and `POST /api/graphql` behavior, credential stripping, and Local API mapper parity against live PostgreSQL instances.
  - **UI, Accessibility & Runtime Regression Suites (`tests/int/*.int.spec.ts`, `tests/e2e/*.e2e.spec.ts`):** Driving Vitest + Testing Library component suites (Admin capabilities, Database Manager, Mail Inbox, GraphQL/FGQL tabs) and Playwright + `@axe-core/playwright` end-to-end browser and WCAG AA contrast checks in CI (`.github/workflows/ci.yml`).

---

## 3. Workstream-to-Agent Mapping

| Workstream                                                                                                           | Key Branches / PRs                                        | Primary Agent Environment                 | Model Roles Engaged                                                                                              |
| -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Portfolio Frontend, Collections, Globals & Seed Pipeline                                                             | `arena/33b19b08-pocms-payload` (PR `#2`), `dev` (PR `#3`) | Arena.ai Agent Mode + Local IDE (`.kilo`) | Full-Stack CMS Implementation, Frontend/UI Engineering                                                           |
| Admin Dashboard, Scoped `acn:` UI Primitives & Navigation                                                            | `arena/56742d4a-pocms-payload` (PR `#4`), `admin-ui`      | Arena.ai Agent Mode                       | Frontend & Admin UI Engineering, Accessibility QA                                                                |
| Admin Ops Suite (`Database`, `Inbox`, `AuditLogs`, `System`, `Jobs`, `Terminal`), Editorial 2.0 & Neon Optimizations | `arena/3cf377f1-pocms-payload` (PR `#5`)                  | Arena.ai Agent Mode                       | Deep-Reasoning Architecture, Full-Stack CMS Implementation, Verification & QA                                    |
| GraphQL Security Hardening, `POST /api/fgql` Persisted Surface, Playground & Admin `GraphQL`/`FGQL` Inspector Tabs   | `arena/4d099a79-pocms-payload`                            | Arena.ai Agent Mode                       | Deep-Reasoning Security/Architecture, Full-Stack Implementation, Admin UI Engineering, Adversarial & Postgres QA |

---

## 4. Human-in-the-Loop Governance

All AI-assisted research, code generation, and automated test suites operate under repository-level engineering guardrails maintained by the project author (`@eTarikhi`):

1. **Evidence-Labeled Architecture Docs:** Readiness assessments and runbooks (`docs/graphql/*`) distinguish commands executed in-sandbox (`[VERIFIED-EXEC]`) from external infrastructure states requiring owner credentials (`[UNVERIFIED]`).
2. **Fail-Closed Database Safety:** Test harnesses (`tests/integration/neonTestHarness.ts`, `tests/int/neon-harness-guards.int.spec.ts`) refuse to run destructive schema pushes unless disposable database/branch invariants pass.
3. **Automated Gatekeeping:** Every change is validated against `pnpm generate:all`, `tsc --noEmit`, `pnpm lint`, `pnpm test:graphql-contract`, Vitest integration suites (`pnpm test:int`), and Playwright E2E/accessibility checks before merge.
