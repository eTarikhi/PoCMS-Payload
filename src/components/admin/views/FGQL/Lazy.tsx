'use client'

/**
 * Client-only (`ssr: false`) dynamic chunk loader for `FGQLViewClient`, keeping bundle weight off other Admin routes
 * and preventing `@payloadcms/ui` `CheckboxField` SSR hydration mismatches.
 */

import dynamic from 'next/dynamic'
import React from 'react'

/**
 * The FGQL tab's client loads as its own chunk only when the tab opens, matching GraphQLViewLazy.
 * `ssr: false` avoids the `@payloadcms/ui` `<Form>` + `<CheckboxField>` `<input disabled>`
 * hydration mismatch across dynamic Suspense boundaries and ensures immediate `fetch('/api/fgql')`
 * execution runs purely on the client.
 */
export const FGQLViewLazy = dynamic(() => import('./Client').then((mod) => mod.FGQLViewClient), {
  ssr: false,
  loading: () => (
    <p role="status" className="acn:px-(--gutter-h) acn:text-sm acn:text-muted-foreground">
      Loading the FGQL view…
    </p>
  ),
})
