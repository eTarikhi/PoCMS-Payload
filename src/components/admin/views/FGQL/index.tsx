/** Server component entry (`FGQLDocumentView`) for the **FGQL** document tab registered by `adminUIPlugin`. */

import type { DocumentViewServerProps } from 'payload'
import React from 'react'

import { FGQLViewLazy } from './Lazy'
import { getEntityFGQLOperations } from './operations'

/**
 * The **FGQL** document tab (`admin.components.views.edit.fgql`, registered by `adminUIPlugin`),
 * rendered alongside Payload's **API** and **GraphQL** tabs for collections and globals backed by
 * registered public persisted GraphQL operations (`POST /api/fgql`).
 */
export function FGQLDocumentView({ initPageResult, payload }: DocumentViewServerProps) {
  const { collectionConfig, globalConfig } = initPageResult
  const entitySlug = collectionConfig?.slug ?? globalConfig?.slug
  const operations = getEntityFGQLOperations(entitySlug)
  const { graphQL, routes } = payload.config
  const playground =
    graphQL?.disablePlaygroundInProduction && process.env.NODE_ENV === 'production'
      ? null
      : `${routes.api}${routes.graphQLPlayground}`

  return (
    <FGQLViewLazy endpoint={`${routes.api}/fgql`} operations={operations} playground={playground} />
  )
}

export default FGQLDocumentView
