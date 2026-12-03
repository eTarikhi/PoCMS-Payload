# PoCMS - Portfolio Content Management System

[![Payload CMS](https://img.shields.io/badge/Payload%20CMS-3.9-blue)](https://payloadcms.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-90%25-blue)](https://www.typescriptlang.org)
[![PostgreSQL](https://img.shields.io/badge/Database-Neon%20PostgreSQL-336791)](https://neon.tech)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000)](https://vercel.com)

A modern Portfolio Content Management System built with Payload 3.0 Headless CMS for managing portfolio projects, content, media, and user authentication.

PoCMS is a portfolio and editorial CMS built with Payload CMS 3 and Next.js 16. It combines a public portfolio site with a Payload admin, backed by PostgreSQL and optional Vercel Blob storage.

## Get started

For local development, use Node.js 20.9 or newer, pnpm 10.30.0 (the version pinned by this repository), and a dedicated Neon development database branch. The app's documented runtime uses Neon; local PostgreSQL is not a supported development runtime.

```bash
git clone https://github.com/eTarikhi/PoCMS-Payload.git
cd PoCMS-Payload
pnpm install --frozen-lockfile
```

Copy `.env.example` to `.env`, set `PAYLOAD_SECRET` and `POSTGRES_URL` for your dedicated development branch, then run:

```bash
pnpm run generate:all
pnpm dev
```

See [Getting started](docs/getting-started.md) for environment setup and database safety details.

## What it includes

- Portfolio pages, articles, projects, rich-text blocks, SEO metadata, redirects, feeds, and sitemaps
- Payload admin with role-based access control, audit logging, and custom operational tools
- Mail Inbox and Database Manager plugins
- REST APIs, admin-gated GraphQL, and a public persisted GraphQL read endpoint
- Vitest integration tests and Playwright end-to-end/accessibility tests

## Local URLs

| Area | URL |
| --- | --- |
| Public site | `http://localhost:3000` |
| Payload admin | `http://localhost:3000/admin` |
| Mail Inbox | `http://localhost:3000/admin/inbox` |
| Database Manager | `http://localhost:3000/admin/database` |
| Payload REST API | `http://localhost:3000/api` |
| Admin GraphQL | `http://localhost:3000/api/graphql` |
| Public persisted GraphQL | `http://localhost:3000/api/fgql` |

## Documentation

- [Documentation index](docs/README.md)
- [Overview](docs/overview.md)
- [Getting started](docs/getting-started.md)
- [Project structure](docs/project-structure.md)
- [API reference](docs/api.md)
- [Deployment](docs/deployment.md)
- [Development and troubleshooting](docs/development.md)
- [Contributing](docs/contributing.md)

## Stack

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

## Content use cases

PoCMS is designed for a wide range of portfolio and content-driven websites. Typical content types include:

- Portfolio homepage sections for hero, intro, featured work, and call-to-action
- Case studies with project summaries, timelines, results, and media galleries
- Services pages for offerings, process steps, and pricing or package descriptions
- Blog or news entries with categories, authors, tags, and featured images
- Testimonials and client feedback blocks for social proof
- About pages with credentials, experience, skills, and resume highlights
- Contact and inquiry content with location, social links, and form CTAs
- Custom collections for certifications, resources, projects, or creative assets

## License and support

See [LICENSE](LICENSE). For project questions or bug reports, use [GitHub Issues](https://github.com/eTarikhi/PoCMS-Payload/issues).
