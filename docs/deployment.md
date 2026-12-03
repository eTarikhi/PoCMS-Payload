# Deployment

## Vercel Deployment (Recommended)

1. Push your branch to GitHub and import the repository in Vercel.
2. Provision **Neon PostgreSQL** and **Vercel Blob** stores (via Vercel Marketplace or standalone).
3. Configure the required production environment variables in Vercel Project Settings (see [`.env.example`](../.env.example) for full details and optional integrations):
   - `PAYLOAD_SECRET` — at least 16 characters (64-char hex recommended; validated fail-fast in production)
   - `POSTGRES_URL` — pooled PostgreSQL connection URI
   - `POSTGRES_URL_NON_POOLING` — direct unpooled PostgreSQL URI (recommended for database maintenance & Mail SSE `LISTEN/NOTIFY`)
   - `NEXT_PUBLIC_SITE_URL` — canonical `https://` origin without trailing slash (e.g., `https://vtarikhi.com`)
   - `BLOB_READ_WRITE_TOKEN` — Vercel Blob read/write token (`vercel_blob_rw_<store_id>_<token>`)
4. Optional production integrations:
   - **Email & Mail Inbox**: `RESEND_API_KEY`, `RESEND_WEBHOOK_SECRET` (webhook target: `POST https://<your-domain>/api/webhooks/resend`), `CONTACT_NOTIFICATION_EMAIL`
   - **Scheduled Jobs**: `CRON_SECRET`
   - **Neon pool and read replicas** (see [Database optimization](database-optimization.md)): `POSTGRES_POOL_MAX`, `POSTGRES_POOL_IDLE_TIMEOUT_MS`, `POSTGRES_READ_REPLICA_URLS`, `PAYLOAD_SKIP_ON_INIT_CHECKS`
   - **Database Tier-2 & Encrypted Vault**: `NEON_API_KEY`, `DATABASE_BACKUP_SECRET`, `DATABASE_BLOB_READ_WRITE_TOKEN`
   - **Admin Dashboard Widgets**: `VERCEL_TOKEN`, `VERCEL_PROJECT_ID`, `VERCEL_TEAM_ID`, `GOOGLE_API_KEY`, `GITHUB_REPOSITORY`, `GITHUB_TOKEN`
5. Confirm the deployment uses the intended production database branch and deploy.

This repository currently documents Vercel as its deployment target. Dockerfiles, Compose configuration, and a checked-in GitHub Actions workflow are not present.

## Production Checklist

- [ ] `PAYLOAD_SECRET` is a unique 32-byte (64-hex-character) random secret
- [ ] `NEXT_PUBLIC_SITE_URL` matches the live HTTPS domain (no trailing slash)
- [ ] `POSTGRES_URL` (pooled) and `POSTGRES_URL_NON_POOLING` (direct) are configured
- [ ] Review and apply pending tracked Payload migrations to the intended production database using `pnpm db:migrate`; take a backup first and do not mix schema push with migration execution on the same database
- [ ] Run `pnpm db:optimize` only when the required maintenance/backfill work is intended; configure the direct connection URL where required
- [ ] `BLOB_READ_WRITE_TOKEN` is set for persistent media and private mail attachments
- [ ] `RESEND_API_KEY` and `RESEND_WEBHOOK_SECRET` are set if inbound/outbound mail is enabled
- [ ] Run the repository's local typecheck, lint, integration, and end-to-end checks before deploying (see [Development](development.md))
