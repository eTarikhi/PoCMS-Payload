/** UI tests for `GraphQLViewClient` depth selection, validation-failure reporting, empty-500 resilience, and `/create` guards. */

import React from 'react'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

const documentInfoState = vi.hoisted(() => ({
  id: 1 as number | string | undefined,
  collectionSlug: 'projects' as string | undefined,
  globalSlug: undefined as string | undefined,
  initialData: {},
  isTrashed: false,
}))

vi.mock('@payloadcms/ui', async () => {
  const { createElement } = await import('react')
  const Empty = () => null
  const Container = ({ children }: { children: React.ReactNode }) =>
    createElement('div', null, children)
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
          value: field.options?.[0]?.value,
        },
        field.options?.map((option) =>
          createElement('option', { key: option.value, value: option.value }, option.label),
        ),
      ),
    )

  return {
    CheckboxField: Empty,
    Form: Container,
    Gutter: Container,
    SelectField,
    SetDocumentStepNav: Empty,
    useConfig: () => ({
      config: { serverURL: 'https://cms.example.test' },
      getEntityConfig: () => undefined,
    }),
    useDocumentInfo: () => documentInfoState,
    useLocale: () => ({ code: 'en' }),
    useTranslation: () => ({ i18n: { language: 'en' }, t: (key: string) => key }),
  }
})

import { GraphQLViewClient } from '@/components/admin/views/GraphQL/Client'
import type { GraphQLDocumentQuery } from '@/components/admin/views/GraphQL/query'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  documentInfoState.id = 1
  documentInfoState.collectionSlug = 'projects'
  documentInfoState.globalSlug = undefined
})

describe('Admin GraphQL depth UI', () => {
  it('offers only production-valid depths and defaults to the nearest valid shallower query', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ json: async () => ({ data: {} }), status: 200 }),
    )
    const query: GraphQLDocumentQuery = {
      field: 'Project',
      queries: Array.from(
        { length: 6 },
        (_, depth) => `query ProjectDepth${depth} { Project { id } }`,
      ),
      selectableDepths: [0, 1, 2],
      depthValidation: Array.from({ length: 6 }, (_, depth) => ({
        depth,
        errors: depth <= 2 ? [] : ['Query rejected by production validation.'],
        valid: depth <= 2,
      })),
      args: { draft: false, fallbackLocale: false, locale: false, trash: false },
      idType: 'Int!',
    }

    render(
      React.createElement(GraphQLViewClient, {
        defaultDepth: 5,
        endpoint: '/api/graphql',
        localeOptions: null,
        playground: null,
        query,
      }),
    )

    const depthOptions = screen
      .getByRole('combobox', { name: 'general:depth' })
      .querySelectorAll('option')
    expect([...depthOptions].map(({ value }) => value)).toEqual(['0', '1', '2'])
    expect(screen.getByLabelText('GraphQL query').textContent).toContain('query ProjectDepth2')
  })

  it('shows every validation reason when no depth passes production validation', () => {
    const messages = [
      'The query exceeds the maximum complexity of 1. Actual complexity is 110',
      'Independent production rule failure.',
    ]
    const query: GraphQLDocumentQuery = {
      field: 'Article',
      queries: Array.from(
        { length: 6 },
        (_, depth) => `query ArticleDepth${depth} { Article { id } }`,
      ),
      selectableDepths: [],
      depthValidation: Array.from({ length: 6 }, (_, depth) => ({
        depth,
        errors: messages,
        valid: false,
      })),
      args: { draft: false, fallbackLocale: false, locale: false, trash: false },
      idType: 'Int!',
    }

    render(
      React.createElement(GraphQLViewClient, {
        defaultDepth: 2,
        endpoint: '/api/graphql',
        localeOptions: null,
        playground: null,
        query,
      }),
    )

    expect(screen.getByRole('status').textContent).toContain(
      'No generated GraphQL query depth passes the production validation rules.',
    )
    expect(screen.getByText(`Depth 0: ${messages.join('; ')}`)).toBeDefined()
    expect(screen.getByText(`Depth 5: ${messages.join('; ')}`)).toBeDefined()
  })

  it('renders a structured error instead of throwing JSON.parse unexpected end of data on an empty HTTP 500 response', async () => {
    documentInfoState.id = undefined
    documentInfoState.collectionSlug = undefined
    documentInfoState.globalSlug = 'site-settings'

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(null, {
          status: 500,
          statusText: 'Internal Server Error',
        }),
      ),
    )

    const query: GraphQLDocumentQuery = {
      field: 'SiteSetting',
      queries: Array.from(
        { length: 4 },
        (_, depth) => `query SiteSettingDepth${depth} { SiteSetting { siteName } }`,
      ),
      selectableDepths: [0, 1, 2, 3],
      depthValidation: Array.from({ length: 4 }, (_, depth) => ({
        depth,
        errors: [],
        valid: true,
      })),
      args: { draft: false, fallbackLocale: false, locale: false, trash: false },
    }

    render(
      React.createElement(GraphQLViewClient, {
        defaultDepth: 2,
        endpoint: '/api/graphql',
        localeOptions: null,
        playground: '/api/graphql-playground',
        query,
      }),
    )

    await waitFor(() => {
      expect(screen.getByRole('status').textContent).toContain('500 with errors')
    })
    expect(screen.getByRole('status').textContent).not.toContain('unexpected end of data')
    expect(screen.getByLabelText('GraphQL response').textContent).toContain(
      'Server returned HTTP 500 (Internal Server Error) with an empty response body.',
    )
  })

  it('skips sending an invalid $id query when viewing an unsaved collection document (/create)', async () => {
    documentInfoState.id = undefined
    documentInfoState.collectionSlug = 'projects'
    documentInfoState.globalSlug = undefined

    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const query: GraphQLDocumentQuery = {
      field: 'Project',
      queries: ['query Project($id: Int!) { Project(id: $id) { id } }'],
      selectableDepths: [0],
      depthValidation: [{ depth: 0, errors: [], valid: true }],
      args: { draft: false, fallbackLocale: false, locale: false, trash: false },
      idType: 'Int!',
    }

    render(
      React.createElement(GraphQLViewClient, {
        defaultDepth: 0,
        endpoint: '/api/graphql',
        localeOptions: null,
        playground: null,
        query,
      }),
    )

    expect(screen.getByRole('status').textContent).toContain(
      'Save this document first to run its GraphQL query by ID.',
    )
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
