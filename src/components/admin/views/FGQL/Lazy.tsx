'use client'

import dynamic from 'next/dynamic'
import React from 'react'

/**
 * The FGQL tab's client loads as its own chunk only when the tab opens, matching GraphQLViewLazy.
 */
export const FGQLViewLazy = dynamic(() => import('./Client').then((mod) => mod.FGQLViewClient), {
  loading: () => (
    <p role="status" className="acn:px-(--gutter-h) acn:text-sm acn:text-muted-foreground">
      Loading the FGQL view…
    </p>
  ),
})
