// @vitest-environment node

/** Tests verifying patched `@payloadcms/next` GraphQL error handling returns structured JSON errors instead of empty 500 bodies and handles polymorphic joins. */

import { createRequire } from 'node:module'
import { resolve } from 'node:path'

import { configToSchema } from '@payloadcms/graphql'
import type { GraphQL } from '@payloadcms/graphql/types'
import { GRAPHQL_POST } from '@payloadcms/next/routes'
import type {
  ExecutionArgs,
  GraphQLObjectType as GraphQLObjectTypeInstance,
  GraphQLSchema,
  ValidationRule,
} from 'graphql'
import type { Payload, SanitizedConfig } from 'payload'
import { beforeAll, describe, expect, it, vi } from 'vitest'

import { NO_PERMISSIONS } from '@/access/permissions'
import { withAdminPanelAuthorization } from '@/auth/requireAdminPanelAuthorization'
import { documentQuery } from '@/components/admin/views/GraphQL/query'
import configPromise from '@/payload.config'

const projectRequire = createRequire(resolve(process.cwd(), 'package.json'))
const payloadNextRequire = createRequire(projectRequire.resolve('@payloadcms/next/routes'))
const createHandler = payloadNextRequire('graphql-http/lib/use/fetch').createHandler as (
  options: Record<string, unknown>,
) => (request: Request) => Promise<Response>

type PayloadValidationRules = (args: ExecutionArgs) => ValidationRule[]

let applicationConfig: SanitizedConfig
let schema: GraphQLSchema
let payloadValidationRules: PayloadValidationRules

beforeAll(async () => {
  applicationConfig = (await configPromise) as SanitizedConfig
  const schemaBuild = configToSchema(applicationConfig)
  schema = schemaBuild.schema as unknown as GraphQLSchema
  payloadValidationRules = schemaBuild.validationRules as unknown as PayloadValidationRules
})

describe('GraphQL runtime resilience across Admin document tabs and /api/graphql-playground', () => {
  it('resolves PayloadFolder.documentsAndFolders polymorphic joins across SiteSetting depths 0..3 without crashing', async () => {
    const find = vi.fn(async (args: Record<string, unknown>) => {
      if (args.collection === 'payload-folders') {
        const joinOpts = (args.joins as Record<string, Record<string, unknown>> | undefined)
          ?.documentsAndFolders
        // Mirror Drizzle's `buildPolymorphicJoinQuery` behavior: `limit === 0` means unlimited,
        // and `Array.isArray(sort)` throws an error!
        if (Array.isArray(joinOpts?.sort)) {
          throw new Error('sort for polymorphic join queries cannot be an array')
        }
        const docs = [
          { relationTo: 'payload-folders', value: 2 },
          { relationTo: 'media', value: 10 },
          { relationTo: 'media', value: 11 },
        ]
        const limit = typeof joinOpts?.limit === 'number' ? joinOpts.limit : 10
        const sliced = limit === 0 ? docs : docs.slice(0, limit)
        return {
          docs: [
            {
              id: 2,
              documentsAndFolders: {
                docs: sliced,
                hasNextPage: limit > 0 && docs.length > limit,
                ...(joinOpts?.count ? { totalDocs: docs.length } : {}),
              },
            },
          ],
          totalDocs: 1,
        }
      }
      return { docs: [], totalDocs: 0 }
    })

    const count = vi.fn(async () => ({ totalDocs: 0 }))
    const payload = {
      collections: Object.fromEntries(
        applicationConfig.collections.map((collection) => [
          collection.slug,
          { config: collection },
        ]),
      ),
      config: applicationConfig,
      count,
      db: {
        defaultIDType: 'number',
        findGlobal: async () => ({
          id: 1,
          globalType: 'site-settings',
          metaDescription: 'Portfolio description',
          ogImage: 10,
          ownerName: 'Owner Name',
          siteName: 'Site Name',
          siteTitle: 'Site Title',
        }),
      },
      find,
      globals: { config: applicationConfig.globals },
      logger: { error: vi.fn(), info: vi.fn(), warn: vi.fn() },
    }

    const dataLoader = {
      load: vi.fn(async (rawKey: string) => {
        const [, collection, docId] = JSON.parse(rawKey) as [unknown, string, number]
        if (collection === 'media') {
          return {
            id: docId,
            alt: 'Profile image',
            filename: 'profile.webp',
            folder: 2,
          }
        }
        if (collection === 'payload-folders') {
          return {
            id: docId,
            folder: 2,
            folderType: ['media'],
            name: 'Brand Assets',
          }
        }
        return null
      }),
    }

    const req = {
      context: {},
      fallbackLocale: undefined,
      i18n: { language: 'en', t: (key: string) => key },
      locale: undefined,
      payload,
      payloadDataLoader: dataLoader,
      query: {},
      user: {
        collection: 'users',
        id: 1,
        permissions: { ...NO_PERMISSIONS, fullAccess: true, roles: ['Administrator'] },
      },
    }

    const siteSettingsGlobal = applicationConfig.globals.find(
      (global) => global.slug === 'site-settings',
    )!
    const built = documentQuery({
      globalConfig: siteSettingsGlobal,
      payload: { config: applicationConfig } as unknown as Payload,
    })
    expect(built?.selectableDepths).toEqual([0, 1, 2, 3])

    const httpHandler = createHandler({
      context: { headers: {}, req },
      schema,
      validationRules: (
        _req: unknown,
        args: ExecutionArgs,
        defaultRules: readonly ValidationRule[],
      ) => defaultRules.concat(payloadValidationRules(args)),
    })

    for (const depth of built!.selectableDepths) {
      const res = await httpHandler(
        new Request('https://cms.example.test/api/graphql', {
          body: JSON.stringify({ query: built!.queries[depth], variables: {} }),
          headers: { 'Content-Type': 'application/json' },
          method: 'POST',
        }),
      )
      expect(res.status, `depth ${depth} HTTP status`).toBe(200)
      const json = (await res.json()) as {
        data?: {
          SiteSetting?: {
            ogImage?: {
              folder?: {
                documentsAndFolders?: {
                  docs: Array<{ relationTo: string; value: number }>
                  hasNextPage: boolean
                  totalDocs: number | null
                }
              }
            }
            siteName?: string
          }
        }
        errors?: Array<{ message: string }>
      }
      expect(json.errors, `depth ${depth} GraphQL errors`).toBeUndefined()
      expect(json.data?.SiteSetting?.siteName).toBe('Site Name')

      if (depth >= 2) {
        expect(json.data?.SiteSetting?.ogImage?.folder?.documentsAndFolders).toEqual({
          docs: [
            { relationTo: 'payload-folders', value: 2 },
            { relationTo: 'media', value: 10 },
            { relationTo: 'media', value: 11 },
          ],
          hasNextPage: false,
          totalDocs: null,
        })
      }
    }

    // Verify count-only limit: 0 (with array sort normalization) and explicit limit capping
    const folderType = schema.getType('PayloadFolder') as unknown as GraphQLObjectTypeInstance
    const joinField = folderType.getFields().documentsAndFolders
    expect(typeof joinField?.resolve).toBe('function')

    const countOnly = (await joinField!.resolve!(
      { id: 2 },
      { count: true, limit: 0, sort: ['-updatedAt'] },
      { req: { payload, query: {} } },
      {} as never,
    )) as { docs: unknown[]; hasNextPage: boolean; totalDocs?: number }
    expect(countOnly).toEqual({ docs: [], hasNextPage: false, totalDocs: 3 })

    const capped = (await joinField!.resolve!(
      { id: 2 },
      { count: true, limit: 2 },
      { req: { payload, query: {} } },
      {} as never,
    )) as { docs: unknown[]; hasNextPage: boolean; totalDocs?: number }
    expect(capped).toEqual({
      docs: [
        { relationTo: 'payload-folders', value: 2 },
        { relationTo: 'media', value: 10 },
      ],
      hasNextPage: true,
      totalDocs: 3,
    })
  })

  it('returns valid non-null defaults when globals are uninitialized ({}) or have NULL columns in Postgres', async () => {
    const runAllGlobalsWithRow = async (
      rowBuilder: (slug: string) => Record<string, unknown>,
    ): Promise<void> => {
      const payload = {
        collections: Object.fromEntries(
          applicationConfig.collections.map((collection) => [
            collection.slug,
            { config: collection },
          ]),
        ),
        config: applicationConfig,
        count: async () => ({ totalDocs: 0 }),
        db: {
          defaultIDType: 'number',
          findGlobal: async ({ slug }: { slug: string }) => rowBuilder(slug),
        },
        find: async () => ({ docs: [], totalDocs: 0 }),
        globals: { config: applicationConfig.globals },
        logger: { error: vi.fn(), info: vi.fn(), warn: vi.fn() },
      }

      const req = {
        context: {},
        fallbackLocale: undefined,
        i18n: { language: 'en', t: (key: string) => key },
        locale: undefined,
        payload,
        payloadDataLoader: { load: async () => null },
        query: {},
        user: {
          collection: 'users',
          id: 1,
          permissions: { ...NO_PERMISSIONS, fullAccess: true, roles: ['Administrator'] },
        },
      }

      const httpHandler = createHandler({
        context: { headers: {}, req },
        schema,
        validationRules: (
          _req: unknown,
          args: ExecutionArgs,
          defaultRules: readonly ValidationRule[],
        ) => defaultRules.concat(payloadValidationRules(args)),
      })

      for (const globalConfig of applicationConfig.globals) {
        const built = documentQuery({
          globalConfig,
          payload: { config: applicationConfig } as unknown as Payload,
        })
        expect(built).not.toBeNull()
        const depth = built!.selectableDepths[built!.selectableDepths.length - 1] ?? 0
        const res = await httpHandler(
          new Request('https://cms.example.test/api/graphql', {
            body: JSON.stringify({ query: built!.queries[depth], variables: {} }),
            headers: { 'Content-Type': 'application/json' },
            method: 'POST',
          }),
        )
        expect(res.status, `${globalConfig.slug} status`).toBe(200)
        const json = (await res.json()) as {
          data?: Record<string, unknown>
          errors?: Array<{ message: string }>
        }
        expect(json.errors, `${globalConfig.slug} errors`).toBeUndefined()
        expect(json.data?.[built!.field]).toBeTruthy()
      }
    }

    // Case 1: Empty unseeded global row (`{}`)
    await runAllGlobalsWithRow(() => ({}))

    // Case 2: Existing Postgres row with explicit `null` in all required columns
    await runAllGlobalsWithRow((slug) => ({
      id: 1,
      globalType: slug,
      metaDescription: null,
      ownerName: null,
      professionTexts: null,
      siteName: null,
      siteTitle: null,
      sureName: null,
    }))
  })

  it('formats GraphQLError instances without originalError in @payloadcms/next GRAPHQL_POST instead of returning an empty-body 500', async () => {
    const customSchemaConfig = {
      admin: { user: 'users' },
      collections: [],
      cors: '*',
      csrf: [],
      debug: false,
      defaultDepth: 2,
      endpoints: [],
      globals: [],
      graphQL: {
        disable: false,
        disableIntrospectionInProduction: false,
        maxComplexity: 1000,
        mutations: (gql: typeof GraphQL) => ({
          noop: { type: gql.GraphQLString },
        }),
        queries: (gql: typeof GraphQL) => ({
          missingVarEcho: {
            args: { id: { type: new gql.GraphQLNonNull(gql.GraphQLInt) } },
            resolve: (_parent: unknown, args: { id: number }) => String(args.id),
            type: gql.GraphQLString,
          },
          throwDirectGraphQLError: {
            resolve: () => {
              // Direct GraphQLError has `originalError === undefined`!
              throw new gql.GraphQLError('Resolver rejected input', {
                extensions: { statusCode: 400 },
              })
            },
            type: gql.GraphQLString,
          },
        }),
        validationRules: () => [],
      },
      hooks: {},
      i18n: applicationConfig.i18n,
      localization: false,
      loggingLevels: applicationConfig.loggingLevels,
      routes: {
        admin: '/admin',
        api: '/api',
        graphQL: '/graphql',
        graphQLPlayground: '/graphql-playground',
      },
      upload: {},
    } as unknown as SanitizedConfig

    const globalWithCache = global as unknown as {
      _payload?: Map<string, { payload: unknown; promise: null; reload: boolean; ws: null }>
      _payload_graphql?: { graphql: unknown; promise: unknown }
    }
    if (!globalWithCache._payload) {
      globalWithCache._payload = new Map()
    }
    const previousPayloadEntry = globalWithCache._payload.get('default')
    const previousGraphqlEntry = globalWithCache._payload_graphql
      ? { ...globalWithCache._payload_graphql }
      : undefined

    globalWithCache._payload.set('default', {
      payload: {
        _initializeCrons: () => {},
        authStrategies: [],
        collections: {},
        config: customSchemaConfig,
        db: { defaultIDType: 'number' },
        logger: { error: vi.fn(), info: vi.fn(), warn: vi.fn() },
      },
      promise: null,
      reload: false,
      ws: null,
    })
    if (globalWithCache._payload_graphql) {
      globalWithCache._payload_graphql.graphql = null
      globalWithCache._payload_graphql.promise = null
    }

    try {
      const postHandler = GRAPHQL_POST(Promise.resolve(customSchemaConfig))

      // 1) Direct GraphQLError thrown in resolver (originalError === undefined)
      const directRes = await postHandler(
        new Request('https://cms.example.test/api/graphql', {
          body: JSON.stringify({ query: '{ throwDirectGraphQLError }' }),
          headers: { 'Content-Type': 'application/json' },
          method: 'POST',
        }),
      )
      expect(directRes.status).toBe(200)
      const directJson = (await directRes.json()) as {
        data?: unknown
        errors?: Array<{ extensions?: { statusCode?: number }; message: string }>
      }
      expect(directJson.errors?.[0]?.message).toBe('Resolver rejected input')
      expect(directJson.errors?.[0]?.extensions?.statusCode).toBe(400)

      // 2) Variable coercion failure (originalError === undefined in onOperation)
      const varRes = await postHandler(
        new Request('https://cms.example.test/api/graphql', {
          body: JSON.stringify({
            query: 'query BadVar($id: Int!) { missingVarEcho(id: $id) }',
            variables: {},
          }),
          headers: { 'Content-Type': 'application/json' },
          method: 'POST',
        }),
      )
      expect(varRes.status).toBe(200)
      const varJson = (await varRes.json()) as {
        errors?: Array<{ extensions?: { statusCode?: number }; message: string }>
      }
      expect(varJson.errors).toHaveLength(1)

      // 3) Malformed JSON body caught by addDataAndFileToRequest -> outer catch returns JSON 400/500
      const malformedRes = await postHandler(
        new Request('https://cms.example.test/api/graphql', {
          body: '{ invalid json',
          headers: { 'Content-Type': 'application/json' },
          method: 'POST',
        }),
      )
      expect(malformedRes.status).toBeGreaterThanOrEqual(400)
      const malformedJson = (await malformedRes.json()) as {
        errors?: Array<{ message: string }>
      }
      expect(Array.isArray(malformedJson.errors)).toBe(true)
    } finally {
      if (previousPayloadEntry) {
        globalWithCache._payload.set('default', previousPayloadEntry)
      } else {
        globalWithCache._payload.delete('default')
      }
      if (globalWithCache._payload_graphql && previousGraphqlEntry) {
        globalWithCache._payload_graphql.graphql = previousGraphqlEntry.graphql
        globalWithCache._payload_graphql.promise = previousGraphqlEntry.promise
      } else if (globalWithCache._payload_graphql) {
        globalWithCache._payload_graphql.graphql = null
        globalWithCache._payload_graphql.promise = null
      }
    }
  })

  it('returns structured JSON 503 instead of crashing with an empty body when Admin session authentication throws', async () => {
    const route = withAdminPanelAuthorization(
      async () => {
        throw new Error('Neon WebSocket connection terminated unexpectedly')
      },
      async () => Response.json({ ok: true }),
    )

    const res = await route(new Request('https://cms.example.test/api/graphql', { method: 'POST' }))
    expect(res.status).toBe(503)
    expect(res.headers.get('cache-control')).toBe('no-store')
    expect(await res.json()).toEqual({
      error: 'Authentication service is temporarily unavailable. Please retry.',
    })
  })
})
