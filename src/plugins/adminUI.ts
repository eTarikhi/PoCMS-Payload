/**
 * Payload plugin applying project-wide Admin UI conventions across collections and globals:
 * `TanStackListView`, `BooleanCell`, `ListSummary`, and the **GraphQL** (order 450) + **FGQL** (order 475) document tabs.
 */

import type { CollectionConfig, DocumentTabCondition, Field, GlobalConfig, Plugin } from 'payload'

import { hasEntityFGQLOperations } from '@/components/admin/views/FGQL/operations'

const LIST_VIEW = '/components/admin/views/List#TanStackListView'
const BOOLEAN_CELL = '/components/admin/fields/Checkbox/Cell#BooleanCell'
const LIST_SUMMARY = '/components/admin/views/List/ListSummary#ListSummary'
const GRAPHQL_VIEW = '/components/admin/views/GraphQL#GraphQLDocumentView'
const FGQL_VIEW = '/components/admin/views/FGQL#FGQLDocumentView'

/** Same rule as Payload's API tab (hidden by `admin.hideAPIURL`), plus GraphQL being enabled. */
export const showGraphQLTab: DocumentTabCondition = ({
  collectionConfig,
  config,
  globalConfig,
}) => {
  const entity = collectionConfig ?? globalConfig
  return (
    Boolean(entity) &&
    !config.graphQL?.disable &&
    entity?.graphQL !== false &&
    !entity?.admin?.hideAPIURL
  )
}

/**
 * Shown alongside API (400) and GraphQL (450) when GraphQL is enabled, the API URL is visible, and
 * the entity has at least one registered public persisted GraphQL operation (`POST /api/fgql`).
 */
export const showFGQLTab: DocumentTabCondition = (args) => {
  const entity = args.collectionConfig ?? args.globalConfig
  return showGraphQLTab(args) && hasEntityFGQLOperations(entity?.slug)
}

/**
 * Adds the GraphQL (order 450) and FGQL (order 475) document tabs next to Payload's API tab
 * (order 400), unless the collection or global opts out via `custom.graphqlTab === false` or
 * `custom.fgqlTab === false` (or has no persisted FGQL operations).
 */
function withDocumentInspectorTabs<T extends CollectionConfig | GlobalConfig>(
  entity: T,
): T['admin'] {
  const includeGraphQL = entity.custom?.graphqlTab !== false
  const includeFGQL =
    includeGraphQL && entity.custom?.fgqlTab !== false && hasEntityFGQLOperations(entity.slug)

  if (!includeGraphQL && !includeFGQL) return entity.admin

  const components = entity.admin?.components
  return {
    ...entity.admin,
    components: {
      ...components,
      views: {
        ...components?.views,
        edit: {
          ...components?.views?.edit,
          ...(includeGraphQL
            ? {
                graphql: {
                  Component: GRAPHQL_VIEW,
                  path: '/graphql',
                  tab: {
                    condition: showGraphQLTab,
                    href: '/graphql',
                    label: 'GraphQL',
                    order: 450,
                  },
                },
              }
            : {}),
          ...(includeFGQL
            ? {
                fgql: {
                  Component: FGQL_VIEW,
                  path: '/fgql',
                  tab: {
                    condition: showFGQLTab,
                    href: '/fgql',
                    label: 'FGQL',
                    order: 475,
                  },
                },
              }
            : {}),
        },
      },
    },
  } as T['admin']
}

/** Adds the boolean list cell to checkbox fields that have no Cell of their own (any nesting). */
function withBooleanCells(fields: Field[]): Field[] {
  return fields.map((field) => {
    if (field.type === 'checkbox') {
      if (field.admin?.components?.Cell) return field
      return {
        ...field,
        admin: { ...field.admin, components: { ...field.admin?.components, Cell: BOOLEAN_CELL } },
      }
    }
    if (field.type === 'tabs') {
      return {
        ...field,
        tabs: field.tabs.map((tab) => ({ ...tab, fields: withBooleanCells(tab.fields) })),
      }
    }
    if ('fields' in field && Array.isArray(field.fields)) {
      return { ...field, fields: withBooleanCells(field.fields) } as Field
    }
    return field
  })
}

/** Collections keep Payload's list when they opt out, define their own list view, or are orderable. */
function usesTanStackList(collection: CollectionConfig): boolean {
  if (collection.custom?.tanstackList === false) return false
  if (collection.orderable) return false
  return !collection.admin?.components?.views?.list?.Component
}

/** Adds the list summary above the table, unless the collection sets `custom: { listSummary: false }`. */
const withListSummary = (collection: CollectionConfig): CollectionConfig['admin'] => {
  if (collection.custom?.listSummary === false) return collection.admin
  const components = collection.admin?.components
  return {
    ...collection.admin,
    components: {
      ...components,
      beforeListTable: [LIST_SUMMARY, ...(components?.beforeListTable ?? [])],
    },
  }
}

/**
 * Admin UI conventions applied to every collection and global (ADR 0007), so new ones get them
 * without extra config: the TanStack list view, boolean cells, the list summary, and the GraphQL
 * + FGQL document tabs. Opt out with `custom: { tanstackList: false }`, `custom: { listSummary: false }`,
 * `custom: { graphqlTab: false }`, or `custom: { fgqlTab: false }`.
 */
export const adminUIPlugin = (): Plugin => (config) => ({
  ...config,
  globals: (config.globals ?? []).map((global) => ({
    ...global,
    admin: withDocumentInspectorTabs(global),
  })),
  collections: (config.collections ?? []).map((collection) => {
    if (collection.slug.startsWith('payload-')) return collection
    const withTab: CollectionConfig = {
      ...collection,
      admin: withDocumentInspectorTabs(collection),
    }
    const next: CollectionConfig = {
      ...withTab,
      fields: withBooleanCells(collection.fields),
      admin: withListSummary(withTab),
    }
    if (!usesTanStackList(collection)) return next
    return {
      ...next,
      admin: {
        ...next.admin,
        components: {
          ...next.admin?.components,
          views: {
            ...next.admin?.components?.views,
            list: { ...next.admin?.components?.views?.list, Component: LIST_VIEW },
          },
        },
      },
    }
  }),
})
