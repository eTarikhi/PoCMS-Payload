'use client'

/** Client-only (`ssr: false`) dynamic chunk loader for `GraphQLViewClient`. */

import dynamic from 'next/dynamic'
import React from 'react'

/**
 * The GraphQL tab's client loads as its own chunk, only when the tab opens: Payload's admin is one
 * route, so a static import would ship it with every admin page.
 *
 * `ssr: false` is required because the view mounts `@payloadcms/ui`'s `<Form>` + `<CheckboxField>`:
 * `CheckboxInput` renders `disabled={!isHydrated}` (`true`) during SSR, whereas Next 16's dynamic
 * Suspense boundary resolves on the client after the parent `<Form>`'s `isMounted` state has
 * already flipped `InitializingContext` to `false`, causing a React hydration mismatch on
 * `<input disabled>` if SSR is enabled.
 */
export const GraphQLViewLazy = dynamic(
  () => import('./Client').then((mod) => mod.GraphQLViewClient),
  {
    ssr: false,
    loading: () => (
      <p role="status" className="acn:px-(--gutter-h) acn:text-sm acn:text-muted-foreground">
        Loading the GraphQL view…
      </p>
    ),
  },
)
