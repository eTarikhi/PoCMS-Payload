# Overview

PoCMS is a full-stack portfolio and editorial Content Management System built on **Payload CMS 3.90.2** and **Next.js 16 App Router**. Its configured application adapter is `@payloadcms/db-vercel-postgres`; Neon PostgreSQL is the documented runtime. Vercel Blob is optional and enabled when configured.

## Key features

- **Payload CMS 3 + Next.js 16 App Router** in a single unified TypeScript deployment (`(frontend)` + `(payload)` route groups)
- **Editorial & Case-Study Publishing**: Drafts, scheduled publishing, version retention & pruning, custom Lexical rich-text blocks (Shiki code blocks, multi-file code tabs, callouts, KPI metrics, Mermaid-lite diagrams, resizable media), and Two-Block Media (`primaryMedia` + `detailMedia`)
- **Complete Technical SEO Suite**: Per-document SEO tabs (`2.A`), Archive Hub SEO (`2.B`), site-wide verification/social/`Person` JSON-LD (`2.C`), branded `1200×630` Dynamic Open Graph fallback cards (`GET /og`, `2.D`), `301`/`302` redirects, `/sitemap.xml`, `/robots.txt`, and `/feed.xml`
- **CMS-Managed Forms (`/contact` & `Request CV`)**: Powered by `@payloadcms/plugin-form-builder` with honeypot + rate-limiting protection
- **Self-Contained `mailInboxPlugin` (`/admin/inbox`)**: Resend inbound/outbound email, Svix HMAC webhook verification, private attachments, SSE live updates, and website form-submission threads
- **Two-Tier `databaseManagerPlugin` (`/admin/database`)**: PostgreSQL vitals, pure-TypeScript logical backups, AES-256-GCM encrypted Vercel Blob vault, transactional restores, and Neon / Supabase / Prisma Tier-2 adapters
- **Site-Wide `Codes` Global (`custom-code`)**: Governed `<head>`, CSS, after-footer, and `<body>` snippet injection with emergency env kill-switches
- **Granular RBAC & Audit Trail**: Role-based collection/global/capability permissions (`Users`, `Roles`, `AuditLogs`)
- **Local verification**: TypeScript, ESLint, Vitest integration suites, and Playwright + `@axe-core/playwright` end-to-end/accessibility tests. See [Development](development.md) for the commands; this repository currently has no checked-in GitHub Actions workflow.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16.3 (App Router, React 19, Turbopack) |
| Headless CMS | Payload CMS 3.90.2 |
| Language | TypeScript 5.7 |
| Database | PostgreSQL through `@payloadcms/db-vercel-postgres`; Neon is the documented application runtime |
| Object Storage | Vercel Blob (`@payloadcms/storage-vercel-blob`, `@vercel/blob`) with local `./media` fallback |
| Transactional & Inbound Email | Resend (`@payloadcms/email-resend` + `mailInboxPlugin` webhooks) |
| Testing | Vitest + Testing Library (`tests/int`), Playwright + `@axe-core/playwright` (`tests/e2e`) |
| Deployment | Vercel (see [Deployment](deployment.md)) |
