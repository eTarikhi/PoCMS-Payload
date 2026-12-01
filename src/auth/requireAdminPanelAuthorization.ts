/**
 * Route-level authorization wrapper for `/api/graphql` and `/api/graphql-playground` that enforces
 * `Users.access.admin` role checks, sets `Cache-Control: no-store`, and rejects unauthenticated callers.
 */

import { getPayload, type SanitizedConfig } from 'payload'

import { hasAnyRole } from '@/access/permissions'

type RouteHandler = (request: Request, authenticatedUser?: unknown) => Promise<Response>
type RequestAuthenticator = (request: Request) => Promise<unknown>
type AdminAuthorizationOptions = { passAuthenticatedUser?: boolean }

const authorizationError = (status: 401 | 403 | 503, message: string): Response =>
  Response.json({ error: message }, { status, headers: { 'Cache-Control': 'no-store' } })

const clonePlainHeaders = (source: Headers): Headers => {
  const headers = new Headers()
  source.forEach((value, key) => {
    headers.append(key, value)
  })
  return headers
}

/** Prevent role-scoped GraphQL and Admin UI responses from being reused by HTTP caches. */
const withoutCaching = (response: Response): Response => {
  const headers = clonePlainHeaders(response.headers)
  headers.set('Cache-Control', 'no-store')

  return new Response(response.body, {
    headers,
    status: response.status,
    statusText: response.statusText,
  })
}

/**
 * Wrap a route with the same role-presence policy used by `Users.access.admin`.
 * Keeping the policy check separate makes the allow/deny behavior testable without a database.
 */
export function withAdminPanelAuthorization(
  authenticate: RequestAuthenticator,
  handler: RouteHandler,
  options: AdminAuthorizationOptions = {},
): RouteHandler {
  return async (request) => {
    let user: unknown
    try {
      user = await authenticate(request)
    } catch {
      return authorizationError(
        503,
        'Authentication service is temporarily unavailable. Please retry.',
      )
    }

    if (!user) {
      return authorizationError(401, 'Authentication required.')
    }

    if (!hasAnyRole(user)) {
      return authorizationError(403, 'Admin access required.')
    }

    try {
      return withoutCaching(
        await (options.passAuthenticatedUser ? handler(request, user) : handler(request)),
      )
    } catch (error) {
      return Response.json(
        {
          errors: [
            {
              extensions: { statusCode: 500 },
              message:
                process.env.NODE_ENV === 'development' && error instanceof Error
                  ? error.message
                  : 'Something went wrong while executing the GraphQL request.',
            },
          ],
        },
        {
          headers: { 'Cache-Control': 'no-store' },
          status: 500,
        },
      )
    }
  }
}

/** Authenticate the request through Payload before delegating to a Payload route handler. */
export function withPayloadAdminPanelAuthorization(
  config: Promise<SanitizedConfig> | SanitizedConfig,
  handler: RouteHandler,
  options: AdminAuthorizationOptions = {},
): RouteHandler {
  return withAdminPanelAuthorization(
    async (request) => {
      const payload = await getPayload({ config })
      const { user } = await payload.auth({ headers: request.headers })
      return user
    },
    handler,
    options,
  )
}
