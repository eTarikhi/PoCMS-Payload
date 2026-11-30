/**
 * Integration tests for the Admin **FGQL** document tab: 16-operation mapping, `adminUIPlugin` registration,
 * `$slug` prefill, live `POST /api/fgql` execution, union/enum normalization, and `ssr: false` hydration safety.
 */

import React from 'react'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import type { CollectionConfig, Config, GlobalConfig, SanitizedConfig } from 'payload'
import { afterEach, describe, expect, it, vi } from 'vitest'

const documentInfoState = vi.hoisted(() => ({
  id: 42 as number | string | undefined,
  collectionSlug: 'articles' as string | undefined,
  globalSlug: undefined as string | undefined,
  initialData: { _status: 'published', slug: 'hello-world' } as Record<string, unknown>,
  isTrashed: false,
}))

const formFieldsState = vi.hoisted(() => ({
  slug: undefined as string | undefined,
}))

vi.mock('@payloadcms/ui', async () => {
  const { createElement } = await import('react')
  const Empty = () => null
  const Container = ({ children }: { children: React.ReactNode }) =>
    createElement('div', null, children)
  const CheckboxField = ({
    field,
    onChange,
  }: {
    field: { label: string; name: string }
    onChange?: () => void
  }) =>
    createElement(
      'label',
      null,
      createElement('input', {
        'aria-label': field.label,
        onChange: () => onChange?.(),
        type: 'checkbox',
      }),
      field.label,
    )
  const SelectField = ({
    field,
    onChange,
  }: {
    field: { label: string; options?: { label: string; value: string }[] }
    onChange?: (value: unknown) => void
  }) =>
    createElement(
      'label',
      null,
      field.label,
      createElement(
        'select',
        {
          'aria-label': field.label,
          onChange: (event: { target: { value: string } }) => onChange?.(event.target.value),
        },
        field.options?.map((option) =>
          createElement('option', { key: option.value, value: option.value }, option.label),
        ),
      ),
    )

  return {
    CheckboxField,
    Form: Container,
    Gutter: Container,
    SelectField,
    SetDocumentStepNav: Empty,
    useConfig: () => ({
      config: { serverURL: 'https://cms.example.test' },
      getEntityConfig: () => undefined,
    }),
    useDocumentInfo: () => documentInfoState,
    useFormFields: (selector: (args: [Record<string, { value: unknown }>]) => unknown) =>
      selector([
        formFieldsState.slug !== undefined ? { slug: { value: formFieldsState.slug } } : {},
      ]),
    useLocale: () => ({ code: 'en' }),
    useTranslation: () => ({ i18n: { language: 'en' }, t: (key: string) => key }),
  }
})

import { FGQLViewClient } from '@/components/admin/views/FGQL/Client'
import {
  getEntityFGQLOperations,
  hasEntityFGQLOperations,
} from '@/components/admin/views/FGQL/operations'
import { PERSISTED_QUERY_IDS } from '@/fgql/persistedQueryRegistry'
import { adminUIPlugin, showFGQLTab } from '@/plugins/adminUI'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  documentInfoState.id = 42
  documentInfoState.collectionSlug = 'articles'
  documentInfoState.globalSlug = undefined
  documentInfoState.initialData = { _status: 'published', slug: 'hello-world' }
  formFieldsState.slug = undefined
})

describe('Admin FGQL persisted GraphQL tab', () => {
  it('maps all 16 server-owned persisted operations across public collections and globals', () => {
    const publicGlobals = ['site-settings', 'header', 'navigation', 'footer']
    const publicCollections = [
      'articles',
      'projects',
      'forms',
      'redirects',
      'about',
      'skills',
      'experiences',
      'educations',
      'certificates',
      'services',
    ]

    for (const slug of [...publicGlobals, ...publicCollections]) {
      expect(hasEntityFGQLOperations(slug)).toBe(true)
      expect(getEntityFGQLOperations(slug).length).toBeGreaterThan(0)
    }

    const mappedOperationIds = new Set(
      [...publicGlobals, ...publicCollections].flatMap((slug) =>
        getEntityFGQLOperations(slug).map((op) => op.id),
      ),
    )
    expect([...mappedOperationIds].sort()).toEqual([...PERSISTED_QUERY_IDS].sort())

    // Restricted, upload, and write-only entities have no public FGQL surface.
    for (const excluded of [
      'custom-code',
      'media',
      'form-submissions',
      'users',
      'roles',
      'audit-logs',
      'mail-messages',
    ]) {
      expect(hasEntityFGQLOperations(excluded)).toBe(false)
      expect(getEntityFGQLOperations(excluded)).toEqual([])
    }
  })

  it('registers views.edit.fgql alongside API (400) and GraphQL (450) only on FGQL-backed entities', async () => {
    const makeCollection = (slug: string, custom?: Record<string, unknown>): CollectionConfig => ({
      slug,
      custom,
      fields: [],
    })
    const makeGlobal = (slug: string, custom?: Record<string, unknown>): GlobalConfig => ({
      slug,
      custom,
      fields: [],
    })

    const transformed: Config = await adminUIPlugin()({
      collections: [
        makeCollection('articles'),
        makeCollection('media'),
        makeCollection('projects', { fgqlTab: false }),
        makeCollection('audit-logs', { graphqlTab: false }),
      ],
      globals: [makeGlobal('site-settings'), makeGlobal('custom-code')],
    } as Parameters<ReturnType<typeof adminUIPlugin>>[0])

    const articlesEdit = transformed.collections?.find((c) => c.slug === 'articles')?.admin
      ?.components?.views?.edit as Record<
      string,
      { path?: string; tab?: { label?: string; order?: number } }
    >
    expect(articlesEdit?.graphql?.path).toBe('/graphql')
    expect(articlesEdit?.graphql?.tab?.order).toBe(450)
    expect(articlesEdit?.fgql?.path).toBe('/fgql')
    expect(articlesEdit?.fgql?.tab?.label).toBe('FGQL')
    expect(articlesEdit?.fgql?.tab?.order).toBe(475)

    // Media has GraphQL tab, but no FGQL tab since uploads are served outside `/api/fgql`.
    const mediaEdit = transformed.collections?.find((c) => c.slug === 'media')?.admin?.components
      ?.views?.edit as Record<string, unknown>
    expect(mediaEdit?.graphql).toBeDefined()
    expect(mediaEdit?.fgql).toBeUndefined()

    // Explicit opt-out via `custom.fgqlTab: false`.
    const projectsEdit = transformed.collections?.find((c) => c.slug === 'projects')?.admin
      ?.components?.views?.edit as Record<string, unknown>
    expect(projectsEdit?.graphql).toBeDefined()
    expect(projectsEdit?.fgql).toBeUndefined()

    // `site-settings` has FGQL; `custom-code` is intentionally excluded.
    const siteSettingsEdit = transformed.globals?.find((g) => g.slug === 'site-settings')?.admin
      ?.components?.views?.edit as Record<string, unknown>
    expect(siteSettingsEdit?.fgql).toBeDefined()

    const customCodeEdit = transformed.globals?.find((g) => g.slug === 'custom-code')?.admin
      ?.components?.views?.edit as Record<string, unknown>
    expect(customCodeEdit?.graphql).toBeDefined()
    expect(customCodeEdit?.fgql).toBeUndefined()

    // `showFGQLTab` respects `graphQL.disable` and `admin.hideAPIURL`.
    const baseConfig = { graphQL: { disable: false } } as unknown as SanitizedConfig
    expect(
      showFGQLTab({
        collectionConfig: { admin: {}, slug: 'articles' } as never,
        config: baseConfig,
      } as never),
    ).toBe(true)
    expect(
      showFGQLTab({
        collectionConfig: { admin: { hideAPIURL: true }, slug: 'articles' } as never,
        config: baseConfig,
      } as never),
    ).toBe(false)
    expect(
      showFGQLTab({
        collectionConfig: { admin: {}, slug: 'media' } as never,
        config: baseConfig,
      } as never),
    ).toBe(false)
  })

  it('prefills $slug from the current document, executes POST /api/fgql, and supports switching persisted operations', async () => {
    const fetchMock = vi.fn().mockImplementation(async (_url: string, init?: RequestInit) => {
      const parsed = JSON.parse(String(init?.body ?? '{}')) as {
        id: string
        variables?: { slug?: string }
      }
      return new Response(
        JSON.stringify({
          data: {
            Articles: {
              docs: [
                {
                  __typename: 'Article',
                  categories: ['front_end'],
                  id: 42,
                  slug: parsed.variables?.slug ?? 'hello-world',
                  title: 'Hello World',
                },
                {
                  id: 99,
                  slug: 'other-article',
                  title: 'Other Article',
                },
              ],
              totalDocs: 2,
            },
          },
        }),
        {
          headers: { 'Content-Type': 'application/graphql-response+json' },
          status: 200,
        },
      )
    })
    vi.stubGlobal('fetch', fetchMock)

    const operations = getEntityFGQLOperations('articles')
    render(
      React.createElement(FGQLViewClient, {
        endpoint: '/api/fgql',
        operations,
        playground: '/api/graphql-playground',
      }),
    )

    // Defaults to `public.article-detail.v1` with `$slug` prefilled from `initialData.slug`
    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1)
    })

    const [calledUrl, calledInit] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(calledUrl).toBe('/api/fgql')
    expect(calledInit.method).toBe('POST')
    expect(calledInit.credentials).toBe('omit')
    expect(JSON.parse(String(calledInit.body))).toEqual({
      id: 'public.article-detail.v1',
      variables: { slug: 'hello-world' },
    })

    await waitFor(() => {
      expect(screen.getByRole('status').textContent).toContain('200')
    })

    // `__typename` is stripped and GraphQL enum values (`front_end`) are restored (`front-end`) by default
    expect(screen.getByLabelText('FGQL response').textContent).not.toContain('__typename')
    expect(screen.getByLabelText('FGQL response').textContent).toContain('"front-end"')
    expect(screen.getByLabelText('FGQL response').textContent).toContain('"Hello World"')

    // Playground link carries the underlying server-owned GraphQL query & variables
    const playgroundLink = screen.getByRole('link', {
      name: /Open underlying query in GraphQL Playground/i,
    })
    expect(playgroundLink.getAttribute('href')).toContain('/api/graphql-playground?query=')
    expect(playgroundLink.getAttribute('href')).toContain('ArticleDetail')
    expect(playgroundLink.getAttribute('href')).toContain('hello-world')

    // Filtering to current document isolates ID 42 from multi-doc responses
    fireEvent.click(screen.getByLabelText('Filter response to this document'))
    expect(screen.getByLabelText('FGQL response').textContent).toContain(
      '"matchedInPublishedProjection": true',
    )
    expect(screen.getByLabelText('FGQL response').textContent).not.toContain('other-article')

    // Switching to `public.article-cards.v1` drops `$slug` variable and re-executes
    fireEvent.change(screen.getByRole('combobox', { name: 'Persisted operation' }), {
      target: { value: 'public.article-cards.v1' },
    })

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(2)
    })
    const [, secondInit] = fetchMock.mock.calls[1] as [string, RequestInit]
    expect(JSON.parse(String(secondInit.body))).toEqual({
      id: 'public.article-cards.v1',
    })
  })

  it('defaults to a list operation when creating a new unsaved document without a slug, and warns on draft status', async () => {
    documentInfoState.id = undefined
    documentInfoState.collectionSlug = 'projects'
    documentInfoState.initialData = { _status: 'draft' }

    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify({ data: { Projects: { docs: [] } } }), { status: 200 }),
      )
    vi.stubGlobal('fetch', fetchMock)

    render(
      React.createElement(FGQLViewClient, {
        endpoint: '/api/fgql',
        operations: getEntityFGQLOperations('projects'),
        playground: null,
      }),
    )

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1)
    })

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(JSON.parse(String(init.body))).toEqual({
      id: 'public.project-cards.v1',
    })
    expect(screen.getByRole('note').textContent).toContain('currently in draft status')
  })

  it('disables SSR on GraphQLViewLazy and FGQLViewLazy to prevent @payloadcms/ui CheckboxField hydration mismatches', async () => {
    const { renderToString } = await import('react-dom/server')
    const { GraphQLViewLazy } = await import('@/components/admin/views/GraphQL/Lazy')
    const { FGQLViewLazy } = await import('@/components/admin/views/FGQL/Lazy')

    const graphqlSSR = renderToString(
      React.createElement(GraphQLViewLazy, {
        defaultDepth: 1,
        endpoint: '/api/graphql',
        localeOptions: null,
        playground: null,
        query: {
          args: { draft: true, fallbackLocale: false, locale: false, trash: false },
          depthValidation: [{ depth: 0, errors: [], valid: true }],
          field: 'Article',
          idType: 'Int!',
          queries: ['query Article($id: Int!) { Article(id: $id) { id } }'],
          selectableDepths: [0],
        },
      }),
    )
    const fgqlSSR = renderToString(
      React.createElement(FGQLViewLazy, {
        endpoint: '/api/fgql',
        operations: getEntityFGQLOperations('articles'),
        playground: null,
      }),
    )

    // With `ssr: false`, SSR emits the loading status placeholder rather than rendering
    // `<input id="field-authenticated" disabled="">` inside a Suspense boundary.
    expect(graphqlSSR).toContain('Loading the GraphQL view')
    expect(graphqlSSR).not.toContain('field-authenticated')
    expect(fgqlSSR).toContain('Loading the FGQL view')
    expect(fgqlSSR).not.toContain('normalizeOutput')
  })
})
