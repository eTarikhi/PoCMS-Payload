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

/**
 * Wraps Payload's active database pool / Drizzle instance as a `SqlExecutor` for zero-overhead
 * monitoring queries, falling back to a short-lived `pg.Client` if Payload's pool isn't initialized.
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
          return withDirectPostgresClient((client) => client.query<T>(text, values), { env })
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
      return withDirectPostgresClient((client) => client.query<T>(text, values), { env })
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
    } else if (pooledUrl) {
      const derivedDirect = deriveNeonDirectUrlFromPooled(pooledUrl)
      if (derivedDirect) {
        pushCandidate('Neon direct endpoint (derived from POSTGRES_URL)', derivedDirect)
      }
    }
    if (pooledUrl) {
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
 * 2. Connects via WebSocket `:443` (`@vercel/postgres` `VercelClient`, matching Payload's own
 *    `VercelPool` transport) as a seamless fallback whenever outbound TCP `:5432` (`pg.Client`) is
 *    blocked/firewalled locally or times out, and prefers WebSocket `:443` first on Neon hosts if
 *    TCP `:5432` was already observed unreachable in this process.
 * 3. Falls back across candidate URLs (e.g. stale `POSTGRES_URL_NON_POOLING` -> `POSTGRES_URL`) if
 *    an earlier candidate cannot connect.
 */
let neonTcpPortBlockedInProcess = false

export function resetDirectTransportPreferenceForTests(): void {
  neonTcpPortBlockedInProcess = false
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

  // When outbound TCP :5432 is silently dropped by a local ISP/VPN/firewall while Neon WebSocket :443
  // is available, cap the initial TCP probe so the fallback to WSS :443 completes well inside HTTP
  // request timeouts while still allowing cold Neon compute wakeups on WSS :443 the full timeout budget.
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

    const preferWsFirst =
      candidate.supportsNeonWebSocket && Boolean(resolvedWsFactory) && neonTcpPortBlockedInProcess

    let connectedClient: DirectConnectableClient | null = null
    let activeTransport: 'tcp' | 'ws' = preferWsFirst ? 'ws' : 'tcp'

    if (preferWsFirst) {
      connectedClient = await tryConnectTransport('ws')
      if (!connectedClient) {
        const lastWsErr = connectAttempts[connectAttempts.length - 1]?.error
        if (!isFatalAuthOrCatalogConnectError(lastWsErr)) {
          activeTransport = 'tcp'
          connectedClient = await tryConnectTransport('tcp')
          if (connectedClient) {
            neonTcpPortBlockedInProcess = false
          }
        }
      }
    } else {
      connectedClient = await tryConnectTransport('tcp')
      if (!connectedClient) {
        const lastTcpErr = connectAttempts[connectAttempts.length - 1]?.error
        if (shouldAttemptWebSocketFallback(lastTcpErr, candidate.supportsNeonWebSocket)) {
          activeTransport = 'ws'
          connectedClient = await tryConnectTransport('ws')
          if (connectedClient && wsClientFactory === undefined) {
            neonTcpPortBlockedInProcess = true
          }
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
