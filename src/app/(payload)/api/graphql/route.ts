/**
 * Authenticated Admin GraphQL HTTP endpoint (`POST /api/graphql`).
 *
 * Extends Payload's `GRAPHQL_POST(config)` and `REST_OPTIONS(config)` route handlers (`@payloadcms/next/routes`)
 * with layered defense-in-depth middleware ordered from cheapest to most expensive:
 * 1. `withPayloadAdminPanelAuthorization` — verifies a signed-in user passing `Users.access.admin` (`401`/`403`)
 *    and sets `Cache-Control: no-store` before reading the request body.
 * 2. `withGraphQLRequestRateLimit` — enforces per-principal token-bucket rate limits (`429` + `Retry-After`).
 * 3. `withGraphQLRequestBodyLimit` — enforces the 1 MiB streaming byte ceiling (`413`) and 15s body-read deadline (`408`).
 * 4. `withGraphQLQueryNestingLimit` — rejects pathologically nested `{ ... }` documents pre-parse (`400`).
 * 5. `withStructuredGraphQLErrorFallback(GRAPHQL_POST(config))` — delegates to Payload's GraphQL schema/validation
 *    pipeline while guaranteeing non-empty JSON error envelopes on `405`/`415`/`5xx` responses (preserving `406`).
 *
 * Public anonymous frontend reads do **not** hit this route; they use the fixed persisted-query surface
 * at `POST /api/fgql` (`src/app/(payload)/api/fgql/route.ts`).
 *
 * @see https://payloadcms.com/docs/graphql/overview
 */

import { withGraphQLQueryNestingLimit } from '@/auth/graphqlQueryNestingLimit'
import { withGraphQLRequestBodyLimit } from '@/auth/graphqlRequestBodyLimit'
import { createGraphQLRequestRateLimiter } from '@/auth/graphqlRequestRateLimit'
import { withPayloadAdminPanelAuthorization } from '@/auth/requireAdminPanelAuthorization'

import config from '@payload-config'
import { GRAPHQL_POST, REST_OPTIONS } from '@payloadcms/next/routes'

export const runtime = 'nodejs'

// One token-bucket store per loaded Node route module; authorization passes the user identity only
// after the existing Admin-role gate succeeds. Rate checks therefore precede all body reads.
const withGraphQLRequestRateLimit = createGraphQLRequestRateLimiter()

const EMPTY_BODY_GRAPHQL_MESSAGES: Record<number, string> = {
  405: 'GraphQL route only accepts POST requests.',
  415: 'Unsupported Content-Type header. Expected application/json.',
  500: 'Something went wrong while executing the GraphQL request.',
}

const clonePlainHeaders = (source: Headers): Headers => {
  const headers = new Headers()
  source.forEach((value, key) => {
    headers.append(key, value)
  })
  return headers
}

const withStructuredGraphQLErrorFallback = (
  handler: (request: Request) => Promise<Response>,
): ((request: Request) => Promise<Response>) => {
  return async (request) => {
    try {
      const response = await handler(request)
      // Preserve GraphQL over HTTP `406 Not Acceptable` empty responses and any non-2xx response
      // that already carries a body, while turning 0-byte 405/415/5xx responses from `graphql-http`
      // into valid GraphQL JSON so `res.json()` callers never fail with `unexpected end of data`.
      if (response.status >= 400 && response.status !== 406) {
        const clonedText = await response.clone().text()
        if (clonedText.length === 0) {
          const headers = clonePlainHeaders(response.headers)
          headers.set('Content-Type', 'application/json; charset=utf-8')
          const message =
            EMPTY_BODY_GRAPHQL_MESSAGES[response.status] ??
            `GraphQL request failed with HTTP ${response.status}.`
          return new Response(
            JSON.stringify({
              errors: [
                {
                  extensions: { statusCode: response.status },
                  message,
                },
              ],
            }),
            {
              headers,
              status: response.status,
              statusText: response.statusText,
            },
          )
        }
      }
      return response
    } catch {
      return Response.json(
        {
          errors: [
            {
              extensions: { statusCode: 500 },
              message: EMPTY_BODY_GRAPHQL_MESSAGES[500],
            },
          ],
        },
        { status: 500 },
      )
    }
  }
}

export const POST = withPayloadAdminPanelAuthorization(
  config,
  withGraphQLRequestRateLimit(
    config,
    withGraphQLRequestBodyLimit(
      config,
      withGraphQLQueryNestingLimit(
        config,
        withStructuredGraphQLErrorFallback(GRAPHQL_POST(config)),
      ),
    ),
  ),
  { passAuthenticatedUser: true },
)

const addNoStoreHeader = (response: Response): Response => {
  const headers = clonePlainHeaders(response.headers)
  headers.set('Cache-Control', 'no-store')

  return new Response(response.body, {
    headers,
    status: response.status,
    statusText: response.statusText,
  })
}

// Keep Payload's CORS preflight behavior unchanged while preventing intermediary caching.
const payloadOptions = REST_OPTIONS(config)
export const OPTIONS: typeof payloadOptions = async (...args) =>
  addNoStoreHeader(await payloadOptions(...args))

// Make unsupported standard App Router methods explicit so their 405 responses also disable
// caching instead of being synthesized by Next.js without route-level response headers.
const methodNotAllowed = (): Response =>
  new Response(null, {
    headers: { 'Cache-Control': 'no-store' },
    status: 405,
  })

export const GET = methodNotAllowed
export const HEAD = methodNotAllowed
export const PUT = methodNotAllowed
export const PATCH = methodNotAllowed
export const DELETE = methodNotAllowed
