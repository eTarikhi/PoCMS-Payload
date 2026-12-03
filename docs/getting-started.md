# Getting started

## Prerequisites

- **Node.js 20.9 or newer.** Next.js 16 requires Node.js `>=20.9.0`; the repository pins Next.js 16.3.8.
- **pnpm 10.30.0** (pinned in `package.json`; use Corepack to honor the pin).
- A **Neon PostgreSQL project** with a dedicated development branch and pooled endpoint. Local development runs the app on your machine but still connects to Neon; local/Docker PostgreSQL is not a supported runtime.

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/eTarikhi/PoCMS-Payload.git
   cd PoCMS-Payload
   ```

2. Install dependencies:

   ```bash
   corepack enable
   pnpm install --frozen-lockfile
   ```

3. Copy the documented environment template:

   ```bash
   cp .env.example .env
   ```

4. Generate a secure `PAYLOAD_SECRET` and set `POSTGRES_URL` in `.env` to the pooled connection URL for your dedicated Neon development branch:

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

   Keep the URL in the untracked `.env` file. Local development may push schema changes. Use a dedicated development branch and never point `pnpm dev` at a production or shared application database.

5. Generate Payload TypeScript types, import map, Drizzle schema, GraphQL schema, and nav icons:
   ```bash
   pnpm run generate:all
   ```

## Core Environment Variables

Every supported variable is documented with purpose, type, format, and examples in [`.env.example`](../.env.example). Minimal local configuration:

```dotenv
NODE_ENV=development
NEXT_PUBLIC_SITE_URL=http://localhost:3000
PAYLOAD_SECRET= # replace with a random secret
POSTGRES_URL= # set to the pooled URL for your dedicated Neon development branch

# Optional integrations; leave empty if unused:
BLOB_READ_WRITE_TOKEN=
RESEND_API_KEY=
RESEND_WEBHOOK_SECRET=
```

The configured application runtime uses Neon. Do not substitute `localhost` or a Docker service name for the database URL. Keep `.env` out of Git.

## Seed Initial Content & Start Development Server

```bash
# Optional, destructive reset: clears configured content collections before inserting demo content.
# Do not run against a database whose existing content you need to keep.
pnpm run seed

# Start Next.js + Payload dev server
pnpm dev
```

Open:

- Public portfolio: `http://localhost:3000`
- Payload Admin UI: `http://localhost:3000/admin`
- REST API: `http://localhost:3000/api`
- Admin GraphQL API (signed-in user with an Admin-panel role): `http://localhost:3000/api/graphql`

## Key Scripts (`package.json`)

| Command | Description |
| --- | --- |
| `pnpm dev` | Start Next.js + Payload in development mode |
| `pnpm run generate:all` | Generate Payload types, admin import map, DB schema, GraphQL schema, and nav icons |
| `pnpm run seed` | Destructive demo reset: clears configured content collections, then inserts portfolio content and forms |
| `pnpm lint` | Run ESLint across the repository |
| `pnpm run test:int` | Run the Vitest integration and component suite |
| `pnpm run test:int:postgres` | Run PostgreSQL-backed integration tests against a configured disposable database                          |
| `pnpm run test:int:neon` | Run Neon-backed integration tests against a configured disposable Neon target |
| `pnpm run test:e2e` | Run Playwright end-to-end and accessibility tests |
| `pnpm test` | Run the package aggregate verification script |
| `pnpm run build` | Build the optimized production bundle |

`pnpm run seed` is a demo/reset operation, not a production migration or a non-destructive upsert. The generated snapshot helper under `src/seed/generated/` is a separate Database Manager output and is not invoked by this command.

## Schema changes

Use an isolated Neon branch for development. The development server can use Payload's schema-push behavior; production schema changes should use tracked migrations under `src/migrations/` and the `pnpm db:migrate:create`, `pnpm db:migrate:status`, and `pnpm db:migrate` commands. Do not mix schema push and migration execution against the same database. Back up shared or production data before applying a migration. See [Database optimization](database-optimization.md) for operational details.
