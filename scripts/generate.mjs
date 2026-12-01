/**
 * Runs Payload's code generators with a production-shaped configuration.
 *
 * The Vercel Blob storage plugin adds fields (media._objectKey) only when BLOB_READ_WRITE_TOKEN is
 * set, so generating without a token (the normal local setup) produced different types, Drizzle
 * schema and GraphQL schema than production. This wrapper supplies a placeholder token in the
 * documented format when none is set; generators never call the Blob API. `typescript.autoGenerate`
 * is off in payload.config.ts, so these committed files change only through this script (CI checks
 * that they are up to date).
 *
 *   node scripts/generate.mjs types importmap db-schema graphql
 */
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const payloadBin = path.join(repoRoot, 'node_modules', 'payload', 'bin.js')
const payloadGraphqlBin = path.join(repoRoot, 'node_modules', '@payloadcms', 'graphql', 'bin.js')

const GENERATORS = {
  types: [payloadBin, ['generate:types']],
  importmap: [payloadBin, ['generate:importmap']],
  'db-schema': [payloadBin, ['generate:db-schema']],
  graphql: [payloadGraphqlBin, ['generate:schema']],
}

const env = {
  ...process.env,
  BLOB_READ_WRITE_TOKEN:
    process.env.BLOB_READ_WRITE_TOKEN || 'vercel_blob_rw_codegen0_placeholder0',
  PAYLOAD_SECRET: process.env.PAYLOAD_SECRET || 'codegen-placeholder-secret',
  NODE_OPTIONS: [process.env.NODE_OPTIONS, '--no-deprecation'].filter(Boolean).join(' '),
  PAYLOAD_CONFIG_PATH: process.env.PAYLOAD_CONFIG_PATH || 'src/payload.config.ts',
}

const requested = process.argv.slice(2)
if (requested.length === 0 || requested.some((name) => !(name in GENERATORS))) {
  console.error(`Usage: node scripts/generate.mjs <${Object.keys(GENERATORS).join('|')}>...`)
  process.exit(1)
}

for (const name of requested) {
  const [scriptPath, args] = GENERATORS[name]
  const result = spawnSync(process.execPath, [scriptPath, ...args], { env, stdio: 'inherit' })
  if (result.status !== 0) process.exit(result.status ?? 1)
}
