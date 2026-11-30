/**
 * Connection manager for Database Manager: resolves pooled vs. unpooled Neon endpoints, connects over
 * Neon WebSocket `:443` or direct TCP, drains idle pool locks before restores, and reuses Payload pool sessions.
 */

import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'

import { sql } from '@payloadcms/db-vercel-postgres'
import pg from 'pg'
import type { Payload } from 'payload'

import { installNodeDnsFallback } from '@/lib/nodeDnsFallback'
import { resolvePayloadPoolClient } from '@/lib/payloadSql'

import { parsePostgresDiagnostics, type ConnectionDiagnostics } from '../shared'

export type SqlQueryResult<T = Record<string, unknown>> = {
  rows: T[]
  rowCount?: number | null
}

export interface SqlExecutor {
  query<T extends Record<string, unknown> = Record<string, unknown>>(
    text: string,
    values?: unknown[],
  ): Promise<SqlQueryResult<T>>
}

const SAFE_SQL_IDENTIFIER = /^[A-Za-z_][A-Za-z0-9_$]*$/

/**
 * Validates and double-quotes a PostgreSQL identifier (`schema`, `table`, `column`, `sequence`).
 * Rejects control characters or NUL bytes so dynamic DDL/maintenance statements (`VACUUM`, `REINDEX`,
 * `TRUNCATE`, `INSERT`) are immune to SQL injection.
 */
export function quoteIdent(identifier: string): string {
  if (!identifier || identifier.includes('\0') || identifier.length > 128) {
    throw new Error(`Unsafe SQL identifier: "${identifier}"`)
  }
  if (!SAFE_SQL_IDENTIFIER.test(identifier)) {
    // Allow Payload hyphenated internal names if any exist, escaping embedded double quotes.
    if (!/^[A-Za-z0-9_$-]+$/.test(identifier)) {
      throw new Error(`Invalid characters in SQL identifier: "${identifier}"`)
    }
  }
  return `"${identifier.replace(/"/g, '""')}"`
}

export function resolvePostgresUrls(env: NodeJS.ProcessEnv = process.env): {
  pooledUrl: string
  unpooledUrl: string
  diagnostics: ConnectionDiagnostics
} {
  const pooledUrl = env.POSTGRES_URL?.trim() ?? ''
  const unpooledUrl = (env.POSTGRES_URL_NON_POOLING ?? env.DATABASE_URL_UNPOOLED)?.trim() ?? ''
  const diagnostics = parsePostgresDiagnostics(pooledUrl, unpooledUrl)
  return { pooledUrl, unpooledUrl, diagnostics }
}

export interface CheckedOutPoolSession {
  query<R extends Record<string, unknown> = Record<string, unknown>>(
    text: string,
    values?: unknown[],
  ): Promise<{ rows?: R[]; rowCount?: number | null }>
  release(destroyOrErr?: boolean | Error): void
  on?(event: 'error', listener: (err: Error) => void): unknown
  removeListener?(event: 'error', listener: (err: Error) => void): unknown
}

type ConnectablePoolLike = {
  query: (
    text: string,
    values?: unknown[],
  ) => Promise<{ rows?: unknown[]; rowCount?: number | null }>
  connect?: () => Promise<CheckedOutPoolSession>
}

/**
 * Checks out a single dedicated session (`PoolClient` / `VercelPoolClient`) from Payload's active
 * database pool (`db.pool` or `db.drizzle.$client`) and guarantees `release()` in `finally`.
 *
 * Unlike `pool.query(...)` (which dispatches every call onto a potentially different pooled client),
 * `withPayloadPoolSession` pins all statements (`BEGIN READ ONLY` -> `SET LOCAL` -> `SELECT` ->
 * `ROLLBACK`, or `BEGIN` -> `TRUNCATE` -> `INSERT` -> `COMMIT`) onto the exact same session over
 * Payload's already-proven WebSocket `:443` / pool transport without opening a raw TCP `:5432` socket.
 */
export async function withPayloadPoolSession<T>(
  payload: Payload | null | undefined,
  fn: (executor: SqlExecutor) => Promise<T>,
): Promise<{ usedPoolSession: true; value: T } | { usedPoolSession: false }> {
  const pool = resolvePayloadPoolClient(payload) as ConnectablePoolLike | null
  if (!pool || typeof pool.connect !== 'function') {
    return { usedPoolSession: false }
  }

  const client = await pool.connect()
  let sessionErrored = false
  const onSessionError = () => {
    sessionErrored = true
  }
  client.on?.('error', onSessionError)

  try {
    const executor: SqlExecutor = {
      async query<R extends Record<string, unknown> = Record<string, unknown>>(
        text: string,
        values?: unknown[],
      ): Promise<SqlQueryResult<R>> {
        const res = await client.query<R>(text, values)
        return {
          rows: (res?.rows ?? []) as R[],
          rowCount: res?.rowCount ?? null,
        }
      },
    }
    const value = await fn(executor)
    return { usedPoolSession: true, value }
  } catch (err) {
    sessionErrored = true
    throw err
  } finally {
    client.removeListener?.('error', onSessionError)
    try {
      client.release(sessionErrored)
    } catch {
      // Ignore double-release if underlying driver already destroyed the client
    }
  }
}

type IdlePoolInspector = {
  idleCount?: number
  totalCount?: number
  waitingCount?: number
  _idle?: Array<{
    client?: {
      end?: () => unknown
    }
    timeoutId?: ReturnType<typeof setTimeout>
  }>
  _remove?: (client: unknown) => void
}

/**
 * Evicts idle connections currently held by Payload's in-process `VercelPool` / `pg.Pool` (both on
 * primary and read-replica pools when configured) without closing the pool itself (`pool.end()`
 * would permanently break the running app).
 *
 * Why this is critical during local `pnpm dev` / `pnpm start`:
 * Open pooled sessions that previously queried `articles`, `media`, `users`, etc. or hold a lingering
 * transaction snapshot can block `TRUNCATE TABLE ... CASCADE`, `ALTER TABLE ... ADD CONSTRAINT`, or
 * `DROP TABLE` inside `executeLogicalRestore` / `apply-neon-optimizations` until `query_timeout`
 * expires. Draining idle pool clients releases backend catalog/table locks immediately while allowing
 * subsequent requests to open fresh pooled connections seamlessly.
 */
export async function drainIdlePayloadPoolClients(payload?: Payload | null): Promise<number> {
  if (!payload?.db) return 0
  const db = payload.db as {
    pool?: IdlePoolInspector
    primaryDrizzle?: { $client?: IdlePoolInspector }
    drizzle?: {
      $client?: IdlePoolInspector
      $primary?: { $client?: IdlePoolInspector }
    }
  }

  const uniquePools = new Set<IdlePoolInspector>()
  for (const candidate of [
    db.pool,
    db.primaryDrizzle?.$client,
    db.drizzle?.$primary?.$client,
    db.drizzle?.$client,
  ]) {
    if (candidate && typeof candidate === 'object') {
      uniquePools.add(candidate)
    }
  }

  let evicted = 0
  for (const pool of uniquePools) {
    if (Array.isArray(pool._idle) && typeof pool._remove === 'function' && pool._idle.length > 0) {
      for (const item of [...pool._idle]) {
        if (item?.client) {
          try {
            pool._remove(item.client)
            evicted += 1
          } catch {
            // Non-fatal
          }
        }
      }
    }
  }
  return evicted
}

/**
 * Terminates other idle-in-transaction or conflicting lock-holding backends owned by the current role
 * on the current database (`pg_terminate_backend`), excluding `pg_backend_pid()`. Safe on Neon
 * `neondb_owner` without `SUPERUSER` because PostgreSQL allows roles to signal their own backends.
 */
export async function terminateConflictingDatabaseBackends(executor: SqlExecutor): Promise<number> {
  try {
    const res = await executor.query<{ terminated_count: number | string }>(`
      WITH targets AS (
        SELECT a.pid
        FROM pg_stat_activity a
        WHERE a.datname = current_database()
          AND a.pid <> pg_backend_pid()
          AND a.usename = current_user
          AND (
            a.state LIKE 'idle in transaction%'
            OR EXISTS (
              SELECT 1
              FROM pg_locks blocker
              JOIN pg_locks waiter
                ON blocker.locktype = waiter.locktype
               AND blocker.database IS NOT DISTINCT FROM waiter.database
               AND blocker.relation IS NOT DISTINCT FROM waiter.relation
              WHERE blocker.pid = a.pid
                AND blocker.granted
                AND NOT waiter.granted
            )
          )
      )
      SELECT COUNT(*) FILTER (WHERE pg_terminate_backend(pid))::int AS terminated_count
      FROM targets
    `)
    return Number(res.rows[0]?.terminated_count ?? 0)
  } catch {
    return 0
  }
}

/**
 * Wraps Payload's active database pool / Drizzle instance as a `SqlExecutor` for zero-overhead
 * monitoring queries, falling back to `withDirectPostgresClient` (which prefers WebSocket `:443` on
 * Neon hosts) if Payload's pool isn't initialized.
 */
export function createPayloadSqlExecutor(
  payload: Payload,
  env: NodeJS.ProcessEnv = process.env,
): SqlExecutor | null {
  const resolvedPool = resolvePayloadPoolClient(payload)
  if (resolvedPool) {
    return {
      async query<T extends Record<string, unknown> = Record<string, unknown>>(
        text: string,
        values?: unknown[],
      ): Promise<SqlQueryResult<T>> {
        const res = await resolvedPool.query(text, values)
        return {
          rows: (res?.rows ?? []) as T[],
          rowCount: res?.rowCount ?? null,
        }
      },
    }
  }

  const dbRecord = (payload?.db ?? {}) as {
    drizzle?: {
      execute?: (query: unknown) => Promise<{ rows?: unknown[]; rowCount?: number | null }>
    }
  }

  if (typeof dbRecord.drizzle?.execute === 'function') {
    const drizzle = dbRecord.drizzle
    return {
      async query<T extends Record<string, unknown> = Record<string, unknown>>(
        text: string,
        values?: unknown[],
      ): Promise<SqlQueryResult<T>> {
        if (values && values.length > 0) {
          return withDirectPostgresClient((client) => client.query<T>(text, values), {
            env,
            preferUnpooled: false,
          })
        }
        const res = await drizzle.execute!(sql.raw(text))
        return {
          rows: (res?.rows ?? []) as T[],
          rowCount: res?.rowCount ?? null,
        }
      },
    }
  }

  const { pooledUrl, unpooledUrl } = resolvePostgresUrls(env)
  if (!pooledUrl && !unpooledUrl) return null

  return {
    async query<T extends Record<string, unknown> = Record<string, unknown>>(
      text: string,
      values?: unknown[],
    ): Promise<SqlQueryResult<T>> {
      return withDirectPostgresClient((client) => client.query<T>(text, values), {
        env,
        preferUnpooled: false,
      })
    },
  }
}

export type DirectClientContext = {
  usedUnpooledConnection: boolean
  diagnostics: ConnectionDiagnostics
  transport?: 'tcp' | 'ws'
}

export type DirectClientConfig = {
  connectionString: string
  connectionTimeoutMillis: number
  query_timeout: number
  statement_timeout?: number
}

export interface DirectConnectableClient {
  connect(): Promise<unknown>
  query<R extends Record<string, unknown> = Record<string, unknown>>(
    text: string,
    values?: unknown[],
  ): Promise<{ rows?: R[]; rowCount?: number | null }>
  end(): Promise<unknown>
  on?(event: 'error', listener: (err: Error) => void): unknown
}

export type DirectClientFactory = (config: DirectClientConfig) => DirectConnectableClient

const LEGACY_SSL_MODES = new Set(['prefer', 'require', 'verify-ca'])

/**
 * Normalizes `sslmode=prefer|require|verify-ca` -> `sslmode=verify-full` unless `uselibpqcompat`
 * is explicitly set, silencing `pg-connection-string` v2.x->v3.0 deprecation warnings while
 * enforcing full TLS certificate verification on TCP connections.
 */
export function normalizeDirectPostgresUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim()
  if (!trimmed) return ''
  try {
    const parsed = new URL(trimmed)
    const sslMode = parsed.searchParams.get('sslmode')?.toLowerCase()
    if (sslMode && LEGACY_SSL_MODES.has(sslMode) && !parsed.searchParams.has('uselibpqcompat')) {
      parsed.searchParams.set('sslmode', 'verify-full')
      return parsed.toString()
    }
    return trimmed
  } catch {
    return trimmed
  }
}

export function deriveNeonDirectUrlFromPooled(rawUrl: string): string | null {
  const trimmed = rawUrl.trim()
  if (!trimmed) return null
  try {
    const parsed = new URL(trimmed)
    const host = parsed.hostname.toLowerCase()
    const isNeonLike = host.endsWith('.neon.tech') || host.endsWith('.vercel-storage.com')
    if (!isNeonLike || !host.includes('-pooler.')) {
      return null
    }
    parsed.hostname = parsed.hostname.replace(/-pooler\./i, '.')
    if (parsed.searchParams.get('pgbouncer') === 'true') {
      parsed.searchParams.delete('pgbouncer')
    }
    return normalizeDirectPostgresUrl(parsed.toString())
  } catch {
    return null
  }
}

function parseDirectHostInfo(rawUrl: string): {
  host: string
  pooled: boolean
  supportsNeonWebSocket: boolean
} {
  try {
    const parsed = new URL(rawUrl)
    const host = parsed.hostname.toLowerCase()
    const pooled =
      host.includes('-pooler.') ||
      host.includes('.pooler.supabase.com') ||
      parsed.port === '6543' ||
      parsed.searchParams.get('pgbouncer') === 'true'
    const supportsNeonWebSocket =
      host.endsWith('.neon.tech') || host.endsWith('.vercel-storage.com')
    return { host, pooled, supportsNeonWebSocket }
  } catch {
    return {
      host: '',
      pooled:
        rawUrl.includes('-pooler.') ||
        rawUrl.includes('.pooler.supabase.com') ||
        rawUrl.includes('pgbouncer=true'),
      supportsNeonWebSocket: false,
    }
  }
}

function resolveDirectConnectTimeoutMs(env: NodeJS.ProcessEnv, explicitTimeoutMs?: number): number {
  if (
    typeof explicitTimeoutMs === 'number' &&
    Number.isFinite(explicitTimeoutMs) &&
    explicitTimeoutMs > 0
  ) {
    return Math.min(120_000, Math.max(100, Math.trunc(explicitTimeoutMs)))
  }
  const raw = env.POSTGRES_POOL_CONNECTION_TIMEOUT_MS?.trim() ?? ''
  if (raw) {
    const parsed = Number.parseInt(raw, 10)
    if (Number.isFinite(parsed) && parsed > 0) {
      return Math.min(120_000, Math.max(1_000, parsed))
    }
  }
  return 30_000
}

function loadVercelClientConstructor(): DirectClientFactory | null {
  try {
    const dbPkgJsonPath = fs.realpathSync(
      path.join(process.cwd(), 'node_modules', '@payloadcms', 'db-vercel-postgres', 'package.json'),
    )
    const adapterRequire = createRequire(dbPkgJsonPath)
    const { VercelClient } = adapterRequire('@vercel/postgres') as {
      VercelClient?: new (cfg: DirectClientConfig) => DirectConnectableClient
    }
    if (typeof VercelClient !== 'function') return null
    return (cfg) => new VercelClient(cfg)
  } catch {
    return null
  }
}

function extractTransportErrorDetails(err: unknown): { code: string; message: string } {
  if (!err || typeof err !== 'object') {
    return { code: '', message: String(err) }
  }
  const rec = err as Record<string, unknown>
  const inner =
    (rec.error as Record<string, unknown> | undefined) ??
    (rec.cause as Record<string, unknown> | undefined)
  const code = String(rec.code ?? inner?.code ?? '')
  const message =
    (typeof rec.message === 'string' && rec.message) ||
    (typeof inner?.message === 'string' && inner.message) ||
    String(err)
  return { code, message }
}

function isFatalAuthOrCatalogConnectError(err: unknown): boolean {
  const { code } = extractTransportErrorDetails(err)
  // PostgreSQL authentication (`28*`) or missing database (`3D000`) errors will fail identically on any transport on the same URL.
  return code === '28P01' || code === '28000' || code === '3D000'
}

function shouldAttemptWebSocketFallback(err: unknown, supportsNeonWebSocket: boolean): boolean {
  if (!supportsNeonWebSocket) return false
  const { code } = extractTransportErrorDetails(err)
  if (code === 'ENOTFOUND' || code === 'EAI_AGAIN' || isFatalAuthOrCatalogConnectError(err)) {
    return false
  }
  return true
}

export type DirectClientRunner = <T>(
  fn: (executor: SqlExecutor, context: DirectClientContext) => Promise<T>,
  options?: {
    env?: NodeJS.ProcessEnv
    preferUnpooled?: boolean
    statementTimeoutMs?: number
    connectionTimeoutMillis?: number
    /** Test-only injection seams for deterministic TCP / WebSocket transport verification. */
    tcpClientFactory?: DirectClientFactory
    wsClientFactory?: DirectClientFactory | null
  },
) => Promise<T>

type CandidateDirectEndpoint = {
  label: string
  url: string
  host: string
  unpooled: boolean
  supportsNeonWebSocket: boolean
}

function buildDirectCandidates(
  pooledUrl: string,
  unpooledUrl: string,
  preferUnpooled: boolean,
): CandidateDirectEndpoint[] {
  const candidates: CandidateDirectEndpoint[] = []
  const seen = new Set<string>()

  const pushCandidate = (label: string, raw: string) => {
    const normalized = normalizeDirectPostgresUrl(raw)
    if (!normalized || seen.has(normalized)) return
    seen.add(normalized)
    const info = parseDirectHostInfo(normalized)
    candidates.push({
      label,
      url: normalized,
      host: info.host,
      unpooled: !info.pooled,
      supportsNeonWebSocket: info.supportsNeonWebSocket,
    })
  }

  if (preferUnpooled) {
    if (unpooledUrl) {
      pushCandidate('POSTGRES_URL_NON_POOLING', unpooledUrl)
    }
    if (pooledUrl) {
      const derivedDirect = deriveNeonDirectUrlFromPooled(pooledUrl)
      if (derivedDirect) {
        pushCandidate('Neon direct endpoint (derived from POSTGRES_URL)', derivedDirect)
      }
      pushCandidate('POSTGRES_URL', pooledUrl)
    }
  } else {
    if (pooledUrl) {
      pushCandidate('POSTGRES_URL', pooledUrl)
    }
    if (unpooledUrl) {
      pushCandidate('POSTGRES_URL_NON_POOLING', unpooledUrl)
    }
  }

  return candidates
}

/**
 * Opens a dedicated single-session PostgreSQL client preferring an unpooled direct endpoint
 * (`POSTGRES_URL_NON_POOLING` / `DATABASE_URL_UNPOOLED`, or Neon's direct compute hostname derived
 * from `-pooler.`) so maintenance commands (`VACUUM`, `REINDEX`), online DDL (`CONCURRENTLY`),
 * advisory locks, and multi-statement transactional restores bypass PgBouncer transaction-mode
 * restrictions whenever possible.
 *
 * Resilient local & serverless transport strategy:
 * 1. Ensures IPv4-first DNS + `1.1.1.1` / DoH fallback and Node 20–24 `ws` `ErrorEvent` patches are active.
 * 2. On Neon / Vercel Postgres hosts (`*.neon.tech`, `*.vercel-storage.com`), connects via WebSocket
 *    `:443` (`@vercel/postgres` `VercelClient`) **first** — matching Payload's own `VercelPool`
 *    transport so outbound TCP `:5432` firewalls/VPNs never trigger `timeout expired` — and falls
 *    back to raw TCP `:5432` (`pg.Client`) if WebSocket `:443` is unavailable or fails.
 * 3. Falls back across candidate URLs (e.g. stale `POSTGRES_URL_NON_POOLING` -> derived direct
 *    endpoint -> `POSTGRES_URL`) if an earlier candidate cannot connect.
 */
export function resetDirectTransportPreferenceForTests(): void {
  // Retained as a no-op helper for test compatibility; Neon hosts deterministically prefer WSS :443 first.
}

export const withDirectPostgresClient: DirectClientRunner = async (fn, options = {}) => {
  const {
    env = process.env,
    preferUnpooled = true,
    statementTimeoutMs = 55_000,
    connectionTimeoutMillis,
    tcpClientFactory = (cfg) => new pg.Client(cfg),
    wsClientFactory,
  } = options

  installNodeDnsFallback()

  const { pooledUrl, unpooledUrl, diagnostics } = resolvePostgresUrls(env)
  const candidates = buildDirectCandidates(pooledUrl, unpooledUrl, preferUnpooled)
  if (candidates.length === 0) {
    throw new Error('POSTGRES_URL is not configured.')
  }

  const resolvedConnectTimeoutMs = resolveDirectConnectTimeoutMs(env, connectionTimeoutMillis)
  const resolvedWsFactory =
    wsClientFactory !== undefined ? wsClientFactory : loadVercelClientConstructor()

  // Cap TCP fallback probes on Neon hosts when WebSocket :443 already ran so multi-candidate
  // failover completes well inside HTTP request timeouts.
  const tcpProbeTimeoutMs = resolvedWsFactory
    ? Math.min(resolvedConnectTimeoutMs, 10_000)
    : resolvedConnectTimeoutMs

  const connectAttempts: Array<{ label: string; transport: 'tcp' | 'ws'; error: unknown }> = []

  for (const candidate of candidates) {
    const baseClientConfig = (timeoutMs: number): DirectClientConfig => ({
      connectionString: candidate.url,
      connectionTimeoutMillis: timeoutMs,
      query_timeout: statementTimeoutMs,
      // PgBouncer transaction poolers (`-pooler.`) reject `options=-c statement_timeout=...` in the
      // PostgreSQL startup packet unless allowlisted in `ignore_startup_parameters`. Only send
      // startup `statement_timeout` on direct/unpooled connections, while enforcing `query_timeout`
      // client-side in both modes.
      ...(candidate.unpooled ? { statement_timeout: statementTimeoutMs } : {}),
    })

    const tryConnectTransport = async (
      transport: 'tcp' | 'ws',
    ): Promise<DirectConnectableClient | null> => {
      if (transport === 'ws') {
        if (!candidate.supportsNeonWebSocket || !resolvedWsFactory) return null
        const wsClient = resolvedWsFactory(baseClientConfig(resolvedConnectTimeoutMs))
        wsClient.on?.('error', () => undefined)
        try {
          await wsClient.connect()
          return wsClient
        } catch (wsErr) {
          await wsClient.end().catch(() => undefined)
          connectAttempts.push({ label: candidate.label, transport: 'ws', error: wsErr })
          return null
        }
      }

      const timeoutMs = candidate.supportsNeonWebSocket
        ? tcpProbeTimeoutMs
        : resolvedConnectTimeoutMs
      const tcpClient = tcpClientFactory(baseClientConfig(timeoutMs))
      tcpClient.on?.('error', () => undefined)
      try {
        await tcpClient.connect()
        return tcpClient
      } catch (tcpErr) {
        await tcpClient.end().catch(() => undefined)
        connectAttempts.push({ label: candidate.label, transport: 'tcp', error: tcpErr })
        return null
      }
    }

    // On Neon / Vercel Postgres hosts, always prefer WebSocket :443 first (matching Payload's
    // `@payloadcms/db-vercel-postgres` `VercelPool` transport) unless a custom `tcpClientFactory`
    // was explicitly injected without `wsClientFactory` in unit tests.
    const preferWsFirst =
      candidate.supportsNeonWebSocket &&
      Boolean(resolvedWsFactory) &&
      (wsClientFactory !== undefined || options.tcpClientFactory === undefined)

    let connectedClient: DirectConnectableClient | null = null
    let activeTransport: 'tcp' | 'ws' = preferWsFirst ? 'ws' : 'tcp'

    if (preferWsFirst) {
      connectedClient = await tryConnectTransport('ws')
      if (!connectedClient) {
        const lastWsErr = connectAttempts[connectAttempts.length - 1]?.error
        const { code } = extractTransportErrorDetails(lastWsErr)
        if (
          code !== 'ENOTFOUND' &&
          code !== 'EAI_AGAIN' &&
          !isFatalAuthOrCatalogConnectError(lastWsErr)
        ) {
          activeTransport = 'tcp'
          connectedClient = await tryConnectTransport('tcp')
        }
      }
    } else {
      connectedClient = await tryConnectTransport('tcp')
      if (!connectedClient) {
        const lastTcpErr = connectAttempts[connectAttempts.length - 1]?.error
        if (shouldAttemptWebSocketFallback(lastTcpErr, candidate.supportsNeonWebSocket)) {
          activeTransport = 'ws'
          connectedClient = await tryConnectTransport('ws')
        }
      }
    }

    if (!connectedClient) {
      continue
    }

    // Connection succeeded! Any error thrown inside `fn(...)` is a SQL/application error and must
    // propagate directly without re-running non-idempotent statements on another URL.
    try {
      const executor: SqlExecutor = {
        async query<R extends Record<string, unknown> = Record<string, unknown>>(
          text: string,
          values?: unknown[],
        ): Promise<SqlQueryResult<R>> {
          const res = await connectedClient!.query<R>(text, values)
          return {
            rows: (res.rows ?? []) as R[],
            rowCount: res.rowCount ?? null,
          }
        },
      }
      return await fn(executor, {
        usedUnpooledConnection: candidate.unpooled,
        diagnostics,
        transport: activeTransport,
      })
    } finally {
      await connectedClient.end().catch(() => undefined)
    }
  }

  const primaryAttempt = connectAttempts[connectAttempts.length - 1] ?? connectAttempts[0]
  const details = connectAttempts
    .map((item) => {
      const { code, message } = extractTransportErrorDetails(item.error)
      return `${item.label} [${item.transport.toUpperCase()}]${code ? ` (${code})` : ''}: ${message}`
    })
    .join('; ')

  const finalError = new Error(
    connectAttempts.length > 1
      ? `Unable to establish direct PostgreSQL maintenance connection (${details})`
      : extractTransportErrorDetails(primaryAttempt?.error).message ||
          'Unable to establish direct PostgreSQL maintenance connection.',
  )
  if (primaryAttempt?.error instanceof Error) {
    finalError.cause = primaryAttempt.error
  }
  throw finalError
}
