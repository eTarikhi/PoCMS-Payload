/**
 * Payload GraphQL Playground route (`GET /api/graphql-playground`).
 *
 * Wraps Payload's built-in `GRAPHQL_PLAYGROUND_GET(config)` handler (`@payloadcms/next/routes`) with:
 * 1. **Admin Panel authorization (`withPayloadAdminPanelAuthorization`)**: restricts Playground access
 *    to authenticated users accepted by `Users.access.admin` and attaches `Cache-Control: no-store`.
 *    (In `production`, `graphQL.disablePlaygroundInProduction: true` in `payload.config.ts` also disables it.)
 * 2. **HTML bootstrap & deep-link enhancement (`enhancePlaygroundHtmlResponse`)**: pre-populates query tabs
 *    from `?query=...&variables=...` links opened in the Admin **GraphQL** / **FGQL** document tabs and
 *    repairs stale `graphql-playground` `localStorage` workspace endpoints/credentials in the browser.
 *
 * Security & dispatch invariant:
 * - Export **only** `GET` from this route module (`tests/int/graphql-method-dispatch.int.spec.ts` enforces
 *   `['GET']` so `POST` requests cannot execute GraphQL operations through the Playground URL).
 *
 * @see https://payloadcms.com/docs/graphql/overview
 */

import { withPayloadAdminPanelAuthorization } from '@/auth/requireAdminPanelAuthorization'

import config from '@payload-config'
import '@payloadcms/next/css'
import { GRAPHQL_PLAYGROUND_GET } from '@payloadcms/next/routes'
import type { SanitizedConfig } from 'payload'
import { formatAdminURL } from 'payload/shared'

const resolveGraphQLEndpointPath = (resolvedConfig?: SanitizedConfig | null): string => {
  const apiRoute = resolvedConfig?.routes?.api || '/api'
  const graphQLRoute = resolvedConfig?.routes?.graphQL || '/graphql'
  return formatAdminURL({
    apiRoute,
    path: graphQLRoute as `/${string}`,
  })
}

/**
 * `graphql-playground-react` persists tab endpoints and settings in `localStorage['graphql-playground']`
 * and falls back to `/graphql` (404) or `window.location.pathname` (`/api/graphql-playground`, 405 on POST)
 * when creating new tabs (`+`) or restoring stale workspaces, which causes Playground to attempt
 * `JSON.parse` on Next.js's 404/405 responses (`unexpected character at line 1 column 1`).
 *
 * Injecting a bootstrap script before Playground initializes repairs stale `localStorage` session
 * endpoints/credentials, supports `?query=...&variables=...` deep-links from the Admin GraphQL tab,
 * and rewrites misdirected same-origin POSTs (`/graphql` or `/api/graphql-playground`) to `/api/graphql`.
 */
const buildPlaygroundBootstrapScript = (endpoint: string): string => {
  const serializedEndpoint = JSON.stringify(endpoint)
  return `<script type="text/javascript">(function(){try{var ep=${serializedEndpoint};var storageKey="graphql-playground";var isWrongEndpoint=function(val){if(typeof val!=="string"||!val.trim())return true;try{var u=new URL(val,window.location.origin);if(u.origin!==window.location.origin)return false;return u.pathname==="/graphql"||u.pathname==="/api/graphql-playground"||u.pathname===window.location.pathname;}catch(_e){return val==="/graphql"||val==="/api/graphql-playground";}};var raw=window.localStorage&&window.localStorage.getItem(storageKey);if(raw){var state=JSON.parse(raw);var dirty=false;if(state&&typeof state==="object"){if(isWrongEndpoint(state.selectedWorkspace)){delete state.selectedWorkspace;dirty=true;}if(state.workspaces&&typeof state.workspaces==="object"){Object.keys(state.workspaces).forEach(function(wk){var ws=state.workspaces[wk];if(!ws||typeof ws!=="object")return;if(typeof ws.settings==="string"&&ws.settings.indexOf('"request.credentials"')!==-1&&ws.settings.indexOf('"omit"')!==-1){ws.settings=ws.settings.replace(/"request\\.credentials"\\s*:\\s*"omit"/g,'"request.credentials": "include"');dirty=true;}var sessions=ws.session&&ws.session.sessions;if(sessions&&typeof sessions==="object"){Object.keys(sessions).forEach(function(sk){var s=sessions[sk];if(s&&typeof s==="object"&&isWrongEndpoint(s.endpoint)){s.endpoint=ep;dirty=true;}});}});}}if(dirty){window.localStorage.setItem(storageKey,JSON.stringify(state));}}var origFetch=window.fetch;if(typeof origFetch==="function"){window.fetch=function(input,init){var nextInput=input;var nextInit=init;try{var method=(init&&init.method||(input&&typeof input==="object"&&input.method)||"GET").toUpperCase();var rawUrl=typeof input==="string"?input:input instanceof URL?input.href:input&&typeof input.url==="string"?input.url:"";if(method==="POST"&&rawUrl){var resolved=new URL(rawUrl,window.location.origin);if(resolved.origin===window.location.origin&&(resolved.pathname==="/graphql"||resolved.pathname==="/api/graphql-playground"||resolved.pathname===window.location.pathname)){resolved.pathname=ep;resolved.search="";if(typeof input==="string"||input instanceof URL){nextInput=resolved.toString();}}}if(method==="POST"){var baseInit=nextInit&&typeof nextInit==="object"?Object.assign({},nextInit):{};if(!baseInit.credentials||baseInit.credentials==="omit"||baseInit.credentials==="same-origin"){baseInit.credentials="include";}var hdrs=new Headers(baseInit.headers||(input instanceof Request?input.headers:undefined));if(!hdrs.has("Accept")||hdrs.get("Accept")==="*/*"){hdrs.set("Accept","application/graphql-response+json, application/json");}baseInit.headers=hdrs;nextInit=baseInit;}}catch(_e){}return origFetch.call(this,nextInput,nextInit);};}}catch(_err){}})();</script>`
}

const enhancePlaygroundHtmlResponse = (
  handler: (request: Request) => Promise<Response>,
): ((request: Request) => Promise<Response>) => {
  return async (request) => {
    const response = await handler(request)
    const contentType = response.headers.get('content-type') || ''
    if (response.status !== 200 || !contentType.toLowerCase().includes('text/html')) {
      return response
    }

    const html = await response.text()
    if (!html.includes('playground-config')) {
      const headers = new Headers()
      response.headers.forEach((value, key) => headers.append(key, value))
      return new Response(html, {
        headers,
        status: response.status,
        statusText: response.statusText,
      })
    }

    let requestUrl: URL | null = null
    try {
      requestUrl = new URL(request.url)
    } catch {
      requestUrl = null
    }
    const queryParam = requestUrl?.searchParams.get('query')?.trim() || ''
    const variablesParam = requestUrl?.searchParams.get('variables')?.trim() || ''

    const resolvedConfig = await Promise.resolve(config).catch(() => null)
    const endpoint = resolveGraphQLEndpointPath(resolvedConfig)
    let updatedHtml = html
    if (queryParam) {
      updatedHtml = updatedHtml.replace(
        /(<div id="playground-config">)([\s\S]*?)(<\/div>)/,
        (_full, open: string, rawJson: string, close: string) => {
          try {
            const parsed = JSON.parse(rawJson) as Record<string, unknown>
            parsed.tabs = [
              {
                endpoint,
                name: 'Admin Query',
                query: queryParam,
                ...(variablesParam ? { variables: variablesParam } : {}),
              },
            ]
            return `${open}${JSON.stringify(parsed).replace(/</g, '\\u003c')}${close}`
          } catch {
            return `${open}${rawJson}${close}`
          }
        },
      )
    }

    const bootstrapScript = buildPlaygroundBootstrapScript(endpoint)
    const enhancedHtml = updatedHtml.includes('<head>')
      ? updatedHtml.replace('<head>', `<head>${bootstrapScript}`)
      : `${bootstrapScript}${updatedHtml}`

    const headers = new Headers()
    response.headers.forEach((value, key) => headers.append(key, value))
    return new Response(enhancedHtml, {
      headers,
      status: response.status,
      statusText: response.statusText,
    })
  }
}

export const GET = withPayloadAdminPanelAuthorization(
  config,
  enhancePlaygroundHtmlResponse(GRAPHQL_PLAYGROUND_GET(config)),
)
