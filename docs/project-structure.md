# Project structure

The repository is a Next.js App Router application with Payload configured in the same process. This tree highlights maintained source areas; generated files and less frequently used modules are not listed exhaustively.

```text
PoCMS-Payload/
├── docs/                         # User, operator, and contributor guides
├── public/                       # Static portfolio images and assets
├── scripts/
│   ├── generate.mjs              # Payload types, schema, GraphQL, and import-map generation
│   ├── generate-nav-icons.mjs    # Admin navigation icon stylesheet generation
│   ├── dns-fallback.mjs          # DNS helper used by database tooling
│   └── migrate-neon.mjs          # Migration status/create/run and optimization commands
├── src/
│   ├── app/
│   │   ├── (frontend)/           # Public portfolio pages, components, and data readers
│   │   ├── (payload)/            # Payload admin and /api routes, including GraphQL and FGQL
│   │   ├── feed.xml/             # RSS and Atom feed route
│   │   ├── og/                   # Dynamic Open Graph image route
│   │   ├── robots.ts             # robots.txt
│   │   └── sitemap.ts            # sitemap.xml
│   ├── access/                   # RBAC, role helpers, and collection hooks
│   ├── auth/                     # GraphQL and authentication request protections
│   ├── blocks/                   # Custom Lexical blocks
│   ├── collections/              # Payload collections and content models
│   ├── components/admin/         # Custom Payload admin views, fields, and widgets
│   ├── endpoints/                # Custom Payload endpoints
│   ├── fields/                   # Shared Payload field definitions
│   ├── fgql/                     # Public persisted GraphQL registry and execution helpers
│   ├── globals/                  # Site-wide Payload globals
│   ├── integrations/             # Server-side external service clients
│   ├── jobs/                     # Payload job configuration and shared job helpers
│   ├── lib/                      # Database, cache, security, and runtime helpers
│   ├── migrations/               # Tracked Payload schema migrations
│   ├── plugins/
│   │   ├── databaseManager/      # Database diagnostics, backups, restore, and provider adapters
│   │   ├── mailInbox/            # Resend inbox, webhooks, jobs, and realtime services
│   │   ├── adminUI.ts            # Admin navigation, views, and widgets
│   │   ├── auditLog.ts           # Audit logging plugin
│   │   ├── formBuilder.ts        # Forms and submission protections
│   │   └── seoAndRedirects.ts    # SEO fields and redirects
│   ├── seed/                     # Demo/reset seed and generated database snapshot helpers
│   └── payload.config.ts         # Root Payload configuration
├── tests/
│   ├── e2e/                      # Playwright browser and accessibility tests
│   ├── helpers/                  # Shared test setup
│   ├── int/                      # Vitest integration/component tests
│   └── integration/              # PostgreSQL and Neon integration harnesses
├── .env.example                  # Environment variable reference
├── package.json                  # Scripts, runtime requirements, and package-manager pin
└── next.config.ts                # Next.js and Payload integration settings
```

## Architectural boundaries

- **Public site and admin:** `(frontend)` owns public pages and their data readers. `(payload)` contains the Payload admin and API routes. The public persisted GraphQL endpoint is a restricted read surface; admin GraphQL is authenticated.
- **Database configuration:** `src/payload.config.ts` configures the Payload adapter, migrations, jobs, collections, globals, and plugins. Environment-specific pool and replica options are resolved in `src/lib/postgresAdapterConfig.ts`.
- **Frontend data access:** Public data access and cache invalidation helpers live in `src/app/(frontend)/lib/`. Keep projections and cache tags aligned when changing content models.
- **Plugin boundaries:** Database Manager and Mail Inbox each own their supporting endpoints, collections, and services under `src/plugins/`.
- **Generated artifacts:** Run `pnpm run generate:all` after changing Payload collections, globals, or admin component references. Generated output is not the source of truth; check `.gitignore` and the generation script for which outputs are committed.
- **Schema changes:** Tracked migrations live in `src/migrations/`. Follow the push-versus-migrations guidance in [Database optimization](database-optimization.md) before applying schema changes to a shared or production database.

> **Seed safety:** `pnpm run seed` clears configured content collections before inserting demo content. It is not a safe production deployment step. A generated snapshot helper under `src/seed/generated/` is separate from that command.
