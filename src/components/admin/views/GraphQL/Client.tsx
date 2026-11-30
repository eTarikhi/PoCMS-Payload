'use client'

/**
 * Interactive **GraphQL** document inspector client (`views.edit.graphql`): executes depth-validated Admin
 * GraphQL queries (`POST /api/graphql`), supports draft/locale/auth toggles, cURL export, and prefilled Playground links.
 */

import {
  CheckboxField,
  Form,
  Gutter,
  SelectField,
  SetDocumentStepNav,
  useConfig,
  useDocumentInfo,
  useLocale,
  useTranslation,
} from '@payloadcms/ui'
import { CheckIcon, CopyIcon } from 'lucide-react'
import React, { useEffect, useMemo, useState, useSyncExternalStore } from 'react'

import { Button } from '@/components/admin/elements/Button'
import { cn } from '@/components/admin/utilities/cn'

import { defaultSelectableDepth } from './depth'
import type { GraphQLDocumentQuery } from './query'

type Props = {
  defaultDepth: number
  endpoint: string
  localeOptions: { label: string; value: string }[] | null
  playground: string | null
  query: GraphQLDocumentQuery | null
}

type Result =
  | { state: 'loading' }
  | { state: 'done'; data: unknown; ms: number; status: number }
  | { state: 'failed'; message: string }

const noSubscription = () => () => {}

const TOKEN = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g

/** Pretty JSON with coloured tokens (keys, strings, numbers, literals); no dependencies. */
function JSONView({ label, value }: { label: string; value: unknown }) {
  const json = JSON.stringify(value, null, 2) ?? ''
  const parts: React.ReactNode[] = []
  let last = 0
  for (const match of json.matchAll(TOKEN)) {
    const index = match.index ?? 0
    if (index > last) parts.push(json.slice(last, index))
    const [token, string, colon, literal] = match
    const className = string
      ? colon
        ? 'acn:text-foreground acn:font-medium'
        : 'acn:text-success'
      : literal
        ? 'acn:text-warning'
        : 'acn:text-primary'
    parts.push(
      <span key={index} className={className}>
        {string ?? token}
      </span>,
    )
    if (colon) parts.push(colon)
    last = index + token.length
  }
  parts.push(json.slice(last))
  return (
    <pre tabIndex={0} aria-label={label} className={codeBlock}>
      {parts}
    </pre>
  )
}

const codeBlock =
  'acn:m-0 acn:max-h-[70vh] acn:overflow-auto acn:rounded-md acn:border acn:border-border acn:bg-card acn:p-3 acn:font-mono acn:text-xs acn:leading-relaxed acn:whitespace-pre acn:outline-none acn:focus-visible:ring-3 acn:focus-visible:ring-ring/50'

/** A labelled copy button (Payload's CopyToClipboard is an unnamed icon button). */
function CopyButton({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1500)
    return () => window.clearTimeout(timer)
  }, [copied])
  return (
    <Button
      type="button"
      variant="outline"
      size="xs"
      onClick={() => {
        void navigator.clipboard.writeText(value).then(() => setCopied(true))
      }}
    >
      {copied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
      {copied ? 'Copied' : label}
    </Button>
  )
}

const shellQuote = (value: string) => `'${value.replace(/'/g, `'\\''`)}'`

async function parseInspectorResponseBody(res: Response): Promise<unknown> {
  if (typeof res.text === 'function') {
    const raw = await res.text()
    const trimmed = raw.trim()
    if (!trimmed) {
      return {
        errors: [
          {
            extensions: { statusCode: res.status },
            message:
              res.status >= 400
                ? `Server returned HTTP ${res.status}${res.statusText ? ` (${res.statusText})` : ''} with an empty response body.`
                : 'Server returned an empty response body.',
          },
        ],
      }
    }
    try {
      return JSON.parse(raw) as unknown
    } catch {
      return {
        errors: [
          {
            extensions: {
              rawPreview: trimmed.slice(0, 500),
              statusCode: res.status,
            },
            message: `Server returned a non-JSON response (HTTP ${res.status}${res.statusText ? ` ${res.statusText}` : ''}).`,
          },
        ],
      }
    }
  }
  return res.json()
}

function GraphQLInspector({
  defaultDepth,
  endpoint,
  localeOptions,
  playground,
  query,
}: Props & { query: GraphQLDocumentQuery }) {
  const { id, collectionSlug, globalSlug, initialData, isTrashed } = useDocumentInfo()
  const { i18n, t } = useTranslation()
  const { code } = useLocale()
  const {
    config: { serverURL },
    getEntityConfig,
  } = useConfig()
  const collectionConfig = collectionSlug ? getEntityConfig({ collectionSlug }) : undefined
  const globalConfig = globalSlug ? getEntityConfig({ globalSlug }) : undefined

  const [draft, setDraft] = useState(false)
  const [authenticated, setAuthenticated] = useState(true)
  const [locale, setLocale] = useState(code)
  const initialDepth = defaultSelectableDepth(query.selectableDepths, defaultDepth) ?? 0
  const [depth, setDepth] = useState(initialDepth)
  const selectedDepth = query.selectableDepths.includes(depth)
    ? depth
    : (query.selectableDepths[0] ?? initialDepth)
  const unavailableDepths = query.depthValidation.filter(({ valid }) => !valid)
  // The origin is read on the client only, as Payload's API tab does, so hydration matches.
  const origin = useSyncExternalStore(
    noSubscription,
    () => serverURL || window.location.origin,
    () => serverURL || '',
  )
  const [response, setResponse] = useState<{ key: string; result: Result } | null>(null)

  const text = query.queries[selectedDepth]
  const trashed = Boolean(isTrashed ?? typeof initialData?.deletedAt === 'string')
  const hasValidDocumentId =
    id !== undefined &&
    id !== null &&
    String(id) !== '' &&
    (!(query.idType?.startsWith('Int') || query.idType?.startsWith('Float')) ||
      Number.isFinite(Number(id)))
  const missingDocumentId = Boolean(query.idType?.endsWith('!') && !hasValidDocumentId)
  const variables = useMemo(
    () => ({
      ...(query.idType && hasValidDocumentId
        ? {
            id:
              query.idType.startsWith('Int') || query.idType.startsWith('Float')
                ? Number(id)
                : String(id),
          }
        : {}),
      ...(query.args.draft ? { draft } : {}),
      ...(query.args.locale ? { locale } : {}),
      ...(query.args.trash ? { trash: trashed } : {}),
    }),
    [draft, hasValidDocumentId, id, locale, query, trashed],
  )
  const body = useMemo(() => JSON.stringify({ query: text, variables }), [text, variables])
  const variablesJson = useMemo(() => JSON.stringify(variables, null, 2), [variables])
  const playgroundHref = useMemo(() => {
    if (!playground) return null
    const params = new URLSearchParams()
    params.set('query', text)
    if (Object.keys(variables).length > 0) {
      params.set('variables', variablesJson)
    }
    return `${playground}?${params.toString()}`
  }, [playground, text, variables, variablesJson])
  const url = `${origin}${endpoint}`

  // One request per option change; a newer request aborts the older one. Until its answer
  // arrives the response shows as running (derived from the request key, no extra state).
  const requestKey = `${authenticated}|${i18n.language}|${body}`
  useEffect(() => {
    if (missingDocumentId) return
    const controller = new AbortController()
    const started = performance.now()
    fetch(endpoint, {
      body,
      credentials: authenticated ? 'include' : 'omit',
      headers: {
        Accept: 'application/graphql-response+json, application/json',
        'Accept-Language': i18n.language,
        'Content-Type': 'application/json',
      },
      method: 'POST',
      signal: controller.signal,
    })
      .then(async (res) => {
        const data = await parseInspectorResponseBody(res)
        setResponse({
          key: requestKey,
          result: {
            data,
            ms: Math.round(performance.now() - started),
            state: 'done',
            status: res.status,
          },
        })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        setResponse({
          key: requestKey,
          result: {
            message: error instanceof Error ? error.message : String(error),
            state: 'failed',
          },
        })
      })
    return () => controller.abort()
  }, [authenticated, body, endpoint, i18n.language, missingDocumentId, requestKey])
  const result: Result = missingDocumentId
    ? {
        message: 'Save this document first to run its GraphQL query by ID.',
        state: 'failed',
      }
    : response?.key === requestKey
      ? response.result
      : { state: 'loading' }

  const curl = [
    `curl ${shellQuote(url)} \\`,
    `  -H 'Accept: application/graphql-response+json, application/json' \\`,
    `  -H 'Content-Type: application/json' \\`,
    ...(authenticated ? [`  -H 'Authorization: JWT <your token>' \\`] : []),
    `  --data-raw ${shellQuote(body)}`,
  ].join('\n')
  const responseRecord =
    result.state === 'done' && result.data && typeof result.data === 'object'
      ? (result.data as { error?: unknown; errors?: unknown })
      : null
  const errors =
    result.state === 'done' &&
    (result.status >= 400 ||
      Boolean(responseRecord?.error) ||
      (Array.isArray(responseRecord?.errors) && responseRecord.errors.length > 0))

  return (
    <Gutter className="query-inspector graphql-inspector" right={false}>
      <SetDocumentStepNav
        collectionSlug={collectionSlug}
        globalLabel={globalConfig?.label}
        globalSlug={globalSlug}
        id={id}
        isTrashed={isTrashed}
        pluralLabel={collectionConfig?.labels?.plural}
        useAsTitle={collectionConfig?.admin?.useAsTitle}
        view="GraphQL"
      />
      <div className="query-inspector__configuration">
        <div className="query-inspector__api-url">
          <span className="query-inspector__label acn:flex acn:items-center acn:gap-2">
            GraphQL endpoint <CopyButton label="Copy URL" value={url} />
          </span>
          <span>
            <span className="acn:font-mono acn:text-xs acn:text-muted-foreground">POST</span> {url}
          </span>
          {playgroundHref ? (
            <a href={playgroundHref} rel="noopener noreferrer" target="_blank">
              Open GraphQL Playground<span className="acn:sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </div>
        <Form
          initialState={{
            authenticated: { initialValue: authenticated, valid: true, value: authenticated },
            depth: { initialValue: String(depth), valid: true, value: String(depth) },
            draft: { initialValue: draft, valid: true, value: draft },
            locale: { initialValue: locale, valid: true, value: locale },
          }}
        >
          <div className="query-inspector__form-fields">
            <div className="query-inspector__filter-query-checkboxes">
              {query.args.draft ? (
                <CheckboxField
                  field={{ name: 'draft', label: t('version:draft') }}
                  onChange={() => setDraft(!draft)}
                  path="draft"
                />
              ) : null}
              <CheckboxField
                field={{ name: 'authenticated', label: t('authentication:authenticated') }}
                onChange={() => setAuthenticated(!authenticated)}
                path="authenticated"
              />
            </div>
            {localeOptions && query.args.locale ? (
              <SelectField
                field={{ name: 'locale', label: t('general:locale'), options: localeOptions }}
                onChange={(value) => setLocale(String(value ?? code))}
                path="locale"
              />
            ) : null}
            <SelectField
              field={{
                name: 'depth',
                label: t('general:depth'),
                options: query.selectableDepths.map((value) => ({
                  label: String(value),
                  value: String(value),
                })),
              }}
              onChange={(value) => {
                const nextDepth = Number(value)
                if (query.selectableDepths.includes(nextDepth)) setDepth(nextDepth)
              }}
              path="depth"
            />
          </div>
        </Form>
      </div>
      {unavailableDepths.length > 0 ? (
        <div className="acn:mt-3 acn:text-sm acn:text-muted-foreground" role="note">
          <p className="acn:mb-1">
            Depths not offered below were rejected by the production GraphQL validation rules:
          </p>
          <ul className="acn:my-0 acn:pl-5">
            {unavailableDepths.map(({ depth: unavailableDepth, errors }) => (
              <li key={unavailableDepth}>
                Depth {unavailableDepth}:{' '}
                {errors.join('; ') || 'GraphQL validation rejected this query.'}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* The results column of Payload's query inspector (configuration left, results right). */}
      <div className="acn:mt-10 acn:grid acn:w-full acn:min-w-0 acn:gap-6 acn:pr-(--gutter-h) acn:pb-10 acn:2xl:grid-cols-2">
        <section aria-labelledby="graphql-query-title" className="acn:min-w-0">
          <div className="acn:mb-2 acn:flex acn:flex-wrap acn:items-center acn:justify-between acn:gap-2">
            <h2 id="graphql-query-title" className="acn:m-0 acn:text-base acn:font-semibold">
              Query
            </h2>
            <span className="acn:flex acn:items-center acn:gap-2">
              <CopyButton label="Copy query" value={text} />
              <CopyButton label="Copy as cURL" value={curl} />
            </span>
          </div>
          <p className="acn:mt-0 acn:mb-2 acn:text-sm acn:text-muted-foreground">
            Built from Payload&apos;s GraphQL schema. Depth sets how far relationships are expanded:
            at 0 they select only their id.
          </p>
          <pre
            tabIndex={0}
            aria-label="GraphQL query"
            className={cn(codeBlock, 'acn:max-h-[45vh]')}
          >
            {text}
          </pre>
          <div className="acn:mt-4 acn:mb-2 acn:flex acn:flex-wrap acn:items-center acn:justify-between acn:gap-2">
            <h3 className="acn:m-0 acn:text-sm acn:font-semibold">Variables</h3>
            <CopyButton label="Copy variables" value={variablesJson} />
          </div>
          <JSONView label="Query variables" value={variables} />
        </section>

        <section aria-labelledby="graphql-response-title" className="acn:min-w-0">
          <div className="acn:mb-2 acn:flex acn:flex-wrap acn:items-center acn:justify-between acn:gap-2">
            <h2 id="graphql-response-title" className="acn:m-0 acn:text-base acn:font-semibold">
              Response
            </h2>
            <span
              role="status"
              className={cn(
                'acn:text-sm',
                errors || result.state === 'failed'
                  ? 'acn:text-destructive'
                  : 'acn:text-muted-foreground',
              )}
            >
              {result.state === 'loading'
                ? 'Running…'
                : result.state === 'failed'
                  ? `Request failed: ${result.message}`
                  : `${result.status}${errors ? ' with errors' : ''} · ${result.ms} ms`}
            </span>
          </div>
          {result.state === 'done' ? (
            <JSONView label="GraphQL response" value={result.data} />
          ) : (
            <pre aria-hidden="true" className={cn(codeBlock, 'acn:text-muted-foreground')}>
              {result.state === 'loading' ? '…' : ''}
            </pre>
          )}
        </section>
      </div>
    </Gutter>
  )
}

export function GraphQLViewClient(props: Props) {
  if (!props.query) {
    return (
      <Gutter>
        <p className="acn:text-sm acn:text-muted-foreground">
          GraphQL is turned off for this collection or global, so there is no query to show.
        </p>
      </Gutter>
    )
  }
  if (props.query.selectableDepths.length === 0) {
    return (
      <Gutter>
        <p className="acn:text-sm acn:text-muted-foreground" role="status">
          No generated GraphQL query depth passes the production validation rules.
        </p>
        <ul className="acn:my-2 acn:pl-5">
          {props.query.depthValidation.map(({ depth, errors }) => (
            <li key={depth}>
              Depth {depth}: {errors.join('; ') || 'GraphQL validation rejected this query.'}
            </li>
          ))}
        </ul>
      </Gutter>
    )
  }
  return <GraphQLInspector {...props} query={props.query} />
}
