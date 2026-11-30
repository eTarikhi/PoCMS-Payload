'use client'

/**
 * Interactive **FGQL** document inspector client (`views.edit.fgql`): lets editors pick any registered
 * persisted operation for the current entity, prefill `$slug`, run `POST /api/fgql`, normalize union/enum output,
 * filter to the active document, and copy payloads/cURL or open GraphQL Playground.
 */

import {
  CheckboxField,
  Form,
  Gutter,
  SelectField,
  SetDocumentStepNav,
  useConfig,
  useDocumentInfo,
  useFormFields,
  useLocale,
  useTranslation,
} from '@payloadcms/ui'
import { CheckIcon, CopyIcon, RefreshCwIcon } from 'lucide-react'
import React, { useEffect, useMemo, useState, useSyncExternalStore } from 'react'

import { Badge } from '@/components/admin/elements/Badge'
import { Button } from '@/components/admin/elements/Button'
import { Input } from '@/components/admin/elements/Input'
import { cn } from '@/components/admin/utilities/cn'
import { normalizeGraphQLUnionAliases } from '@/fgql/normalize'
import { validatePersistedSlug } from '@/fgql/persistedQueryRegistry'

import type { FGQLOperationDescriptor } from './operations'

type Props = {
  endpoint: string
  operations: FGQLOperationDescriptor[]
  playground: string | null
}

type Result =
  | { state: 'loading' }
  | { state: 'done'; data: unknown; ms: number; status: number }
  | { state: 'failed'; message: string }

const noSubscription = () => () => {}

const TOKEN = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g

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

async function parseFGQLResponseBody(res: Response): Promise<unknown> {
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

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value && typeof value === 'object' && !Array.isArray(value))

function extractCurrentDocumentMatch(
  payloadBody: unknown,
  targetField: string | undefined,
  docId: number | string | undefined,
  slug: string,
): unknown {
  if (!isRecord(payloadBody) || !isRecord(payloadBody.data) || !targetField) return payloadBody
  const section = payloadBody.data[targetField]
  if (!isRecord(section) || !Array.isArray(section.docs)) return payloadBody

  const matched = section.docs.find((item) => {
    if (!isRecord(item)) return false
    if (docId !== undefined && docId !== null && String(item.id) === String(docId)) return true
    if (slug && typeof item.slug === 'string' && item.slug === slug) return true
    return false
  })

  return {
    matchedDocument: matched ?? null,
    matchedInPublishedProjection: Boolean(matched),
    operationField: targetField,
    totalDocsInProjection:
      typeof section.totalDocs === 'number' ? section.totalDocs : section.docs.length,
  }
}

function FGQLInspector({
  endpoint,
  operations,
  playground,
}: Props & { operations: [FGQLOperationDescriptor, ...FGQLOperationDescriptor[]] }) {
  const { id, collectionSlug, globalSlug, initialData, isTrashed } = useDocumentInfo()
  const { i18n } = useTranslation()
  const { code: localeCode } = useLocale()
  const {
    config: { serverURL },
    getEntityConfig,
  } = useConfig()

  const liveSlugField = useFormFields(([fields]) => fields?.slug?.value)
  const collectionConfig = collectionSlug ? getEntityConfig({ collectionSlug }) : undefined
  const globalConfig = globalSlug ? getEntityConfig({ globalSlug }) : undefined

  const initialDocSlug =
    typeof liveSlugField === 'string' && liveSlugField.trim()
      ? liveSlugField.trim()
      : typeof initialData?.slug === 'string' && initialData.slug.trim()
        ? initialData.slug.trim()
        : ''
  const documentStatus = typeof initialData?._status === 'string' ? initialData._status : undefined

  const hasSlugCapableDoc = initialDocSlug.length > 0
  const preferredDefaultOp = useMemo(() => {
    if (collectionSlug && !hasSlugCapableDoc) {
      return operations.find((op) => op.variableSpec === 'none') ?? operations[0]
    }
    return operations[0]
  }, [collectionSlug, hasSlugCapableDoc, operations])

  const [selectedOperationId, setSelectedOperationId] = useState<string>(preferredDefaultOp.id)
  const selectedOperation =
    operations.find((op) => op.id === selectedOperationId) ?? preferredDefaultOp

  const [slugOverride, setSlugOverride] = useState<string | null>(null)
  const effectiveSlug = (slugOverride !== null ? slugOverride : initialDocSlug).trim()

  const [normalizeOutput, setNormalizeOutput] = useState(true)
  const [focusCurrentDoc, setFocusCurrentDoc] = useState(false)
  const [runNonce, setRunNonce] = useState(0)

  const origin = useSyncExternalStore(
    noSubscription,
    () => serverURL || window.location.origin,
    () => serverURL || '',
  )
  const [response, setResponse] = useState<{ key: string; result: Result } | null>(null)

  const requiresSlug = selectedOperation.variableSpec === 'slug'
  const validatedSlug = requiresSlug ? validatePersistedSlug(effectiveSlug) : null
  const invalidSlugReason =
    requiresSlug && !validatedSlug
      ? effectiveSlug.length === 0
        ? 'Enter a document slug (or save this document with a slug) to execute this detail operation.'
        : 'Slug must be 1–200 printable characters without leading or trailing spaces.'
      : null

  const envelope = useMemo(
    () => ({
      id: selectedOperation.id,
      ...(requiresSlug && validatedSlug ? { variables: { slug: validatedSlug } } : {}),
    }),
    [requiresSlug, selectedOperation.id, validatedSlug],
  )
  const envelopeJson = useMemo(() => JSON.stringify(envelope, null, 2), [envelope])
  const body = useMemo(() => JSON.stringify(envelope), [envelope])
  const url = `${origin}${endpoint}`

  const playgroundHref = useMemo(() => {
    if (!playground) return null
    const params = new URLSearchParams()
    params.set('query', selectedOperation.query)
    if (requiresSlug && validatedSlug) {
      params.set('variables', JSON.stringify({ slug: validatedSlug }, null, 2))
    }
    return `${playground}?${params.toString()}`
  }, [playground, requiresSlug, selectedOperation.query, validatedSlug])

  const requestKey = `${i18n.language}|${localeCode}|${body}|${runNonce}`
  useEffect(() => {
    if (invalidSlugReason) return
    const controller = new AbortController()
    const started = performance.now()
    fetch(endpoint, {
      body,
      // `/api/fgql` is the anonymous public persisted-query surface and strips cookies server-side;
      // omitting credentials matches real public frontend requests.
      credentials: 'omit',
      headers: {
        Accept: 'application/graphql-response+json, application/json',
        'Accept-Language': i18n.language,
        'Content-Type': 'application/json',
      },
      method: 'POST',
      signal: controller.signal,
    })
      .then(async (res) => {
        const data = await parseFGQLResponseBody(res)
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
  }, [body, endpoint, i18n.language, invalidSlugReason, requestKey])

  const result: Result = useMemo(
    () =>
      invalidSlugReason
        ? { message: invalidSlugReason, state: 'failed' }
        : response?.key === requestKey
          ? response.result
          : { state: 'loading' },
    [invalidSlugReason, requestKey, response],
  )

  const canFocusCurrentDoc =
    Boolean(collectionSlug) &&
    selectedOperation.scope !== 'global' &&
    (id !== undefined || effectiveSlug.length > 0)

  const displayedData = useMemo(() => {
    if (result.state !== 'done') return null
    const base = normalizeOutput ? normalizeGraphQLUnionAliases(result.data) : result.data
    if (focusCurrentDoc && canFocusCurrentDoc) {
      return extractCurrentDocumentMatch(base, selectedOperation.targetField, id, effectiveSlug)
    }
    return base
  }, [
    canFocusCurrentDoc,
    effectiveSlug,
    focusCurrentDoc,
    id,
    normalizeOutput,
    result,
    selectedOperation.targetField,
  ])

  const curl = [
    `curl ${shellQuote(url)} \\`,
    `  -H 'Accept: application/graphql-response+json, application/json' \\`,
    `  -H 'Content-Type: application/json' \\`,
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
    <Gutter className="query-inspector fgql-inspector" right={false}>
      <SetDocumentStepNav
        collectionSlug={collectionSlug}
        globalLabel={globalConfig?.label}
        globalSlug={globalSlug}
        id={id}
        isTrashed={isTrashed}
        pluralLabel={collectionConfig?.labels?.plural}
        useAsTitle={collectionConfig?.admin?.useAsTitle}
        view="FGQL"
      />
      <div className="query-inspector__configuration">
        <div className="query-inspector__api-url">
          <span className="query-inspector__label acn:flex acn:flex-wrap acn:items-center acn:gap-2">
            Persisted GraphQL endpoint (FGQL)
            <Badge variant="outline">Public · Read-only</Badge>
            <CopyButton label="Copy URL" value={url} />
            <Button
              type="button"
              variant="outline"
              size="xs"
              disabled={Boolean(invalidSlugReason)}
              onClick={() => setRunNonce((value) => value + 1)}
            >
              <RefreshCwIcon aria-hidden />
              Re-run
            </Button>
          </span>
          <span>
            <span className="acn:font-mono acn:text-xs acn:text-muted-foreground">POST</span> {url}
          </span>
          {playgroundHref ? (
            <a href={playgroundHref} rel="noopener noreferrer" target="_blank">
              Open underlying query in GraphQL Playground
              <span className="acn:sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </div>

        <Form
          initialState={{
            focusCurrentDoc: {
              initialValue: focusCurrentDoc,
              valid: true,
              value: focusCurrentDoc,
            },
            normalizeOutput: {
              initialValue: normalizeOutput,
              valid: true,
              value: normalizeOutput,
            },
            operation: {
              initialValue: selectedOperation.id,
              valid: true,
              value: selectedOperation.id,
            },
          }}
        >
          <div className="query-inspector__form-fields">
            <div className="query-inspector__filter-query-checkboxes">
              <CheckboxField
                field={{
                  name: 'normalizeOutput',
                  label: 'Normalize union aliases & enums',
                }}
                onChange={() => setNormalizeOutput((prev) => !prev)}
                path="normalizeOutput"
              />
              {canFocusCurrentDoc ? (
                <CheckboxField
                  field={{
                    name: 'focusCurrentDoc',
                    label: 'Filter response to this document',
                  }}
                  onChange={() => setFocusCurrentDoc((prev) => !prev)}
                  path="focusCurrentDoc"
                />
              ) : null}
            </div>
            <SelectField
              field={{
                name: 'operation',
                label: 'Persisted operation',
                options: operations.map((op) => ({
                  label: `${op.label} (${op.id})`,
                  value: op.id,
                })),
              }}
              onChange={(value) => {
                if (typeof value === 'string' && value) {
                  setSelectedOperationId(value)
                }
              }}
              path="operation"
            />
          </div>
        </Form>

        {requiresSlug ? (
          <div className="acn:mt-3 acn:max-w-md">
            <label
              htmlFor="fgql-slug-input"
              className="acn:mb-1 acn:block acn:text-xs acn:font-medium acn:text-muted-foreground"
            >
              Variable: <code className="acn:font-mono">slug</code> (String!)
            </label>
            <div className="acn:flex acn:items-center acn:gap-2">
              <Input
                id="fgql-slug-input"
                type="text"
                value={effectiveSlug}
                placeholder="e.g. my-published-slug"
                onChange={(event) => setSlugOverride(event.target.value)}
              />
              {slugOverride !== null && slugOverride !== initialDocSlug ? (
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => setSlugOverride(null)}
                >
                  Reset
                </Button>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>

      <div className="acn:mt-3 acn:space-y-1 acn:text-sm acn:text-muted-foreground" role="note">
        <p className="acn:m-0">{selectedOperation.description}</p>
        {documentStatus && documentStatus !== 'published' ? (
          <p className="acn:m-0 acn:text-warning">
            Note: This document is currently in <strong>{documentStatus}</strong> status. Public{' '}
            <code className="acn:font-mono">/api/fgql</code> operations strip session cookies and
            return published content only.
          </p>
        ) : null}
      </div>

      <div className="acn:mt-10 acn:grid acn:w-full acn:min-w-0 acn:gap-6 acn:pr-(--gutter-h) acn:pb-10 acn:2xl:grid-cols-2">
        <section aria-labelledby="fgql-envelope-title" className="acn:min-w-0">
          <div className="acn:mb-2 acn:flex acn:flex-wrap acn:items-center acn:justify-between acn:gap-2">
            <h2 id="fgql-envelope-title" className="acn:m-0 acn:text-base acn:font-semibold">
              Persisted request payload
            </h2>
            <span className="acn:flex acn:flex-wrap acn:items-center acn:gap-2">
              <CopyButton label="Copy ID" value={selectedOperation.id} />
              <CopyButton label="Copy payload" value={envelopeJson} />
              <CopyButton label="Copy as cURL" value={curl} />
            </span>
          </div>
          <p className="acn:mt-0 acn:mb-2 acn:text-sm acn:text-muted-foreground">
            Clients send only the registered operation ID (and validated{' '}
            <code className="acn:font-mono">slug</code> variable for detail reads) to{' '}
            <code className="acn:font-mono">POST {endpoint}</code>. Arbitrary GraphQL query strings,
            cookies, and mutations are rejected.
          </p>
          <JSONView label="FGQL request payload" value={envelope} />

          <div className="acn:mt-5 acn:mb-2 acn:flex acn:flex-wrap acn:items-center acn:justify-between acn:gap-2">
            <h3 className="acn:m-0 acn:text-sm acn:font-semibold">
              Server-owned GraphQL document ({selectedOperation.operationName})
            </h3>
            <CopyButton label="Copy GraphQL query" value={selectedOperation.query} />
          </div>
          <pre
            tabIndex={0}
            aria-label="Persisted GraphQL query"
            className={cn(codeBlock, 'acn:max-h-[42vh]')}
          >
            {selectedOperation.query}
          </pre>
        </section>

        <section aria-labelledby="fgql-response-title" className="acn:min-w-0">
          <div className="acn:mb-2 acn:flex acn:flex-wrap acn:items-center acn:justify-between acn:gap-2">
            <h2 id="fgql-response-title" className="acn:m-0 acn:text-base acn:font-semibold">
              Response
            </h2>
            <span className="acn:flex acn:items-center acn:gap-2">
              {result.state === 'done' ? (
                <CopyButton
                  label="Copy response"
                  value={JSON.stringify(displayedData, null, 2) ?? ''}
                />
              ) : null}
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
            </span>
          </div>
          {result.state === 'done' ? (
            <JSONView label="FGQL response" value={displayedData} />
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

export function FGQLViewClient(props: Props) {
  const [first, ...rest] = props.operations
  if (!first) {
    return (
      <Gutter>
        <p className="acn:text-sm acn:text-muted-foreground" role="status">
          No persisted GraphQL (FGQL) operations are registered for this collection or global.
          Restricted, binary/upload, and write-only entities stay on Admin GraphQL or REST.
        </p>
      </Gutter>
    )
  }
  return <FGQLInspector {...props} operations={[first, ...rest]} />
}
