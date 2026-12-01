'use client'

/**
 * Client wrapper subscribing to `@payloadcms/live-preview-react` `useLivePreview` so edits in
 * the Payload Admin iframe update the rendered `ArticleLayout` in real time.
 */

import { useLivePreview } from '@payloadcms/live-preview-react'
import type { ReactNode } from 'react'

import { mapArticleDetail } from '@/app/(frontend)/lib/article-mappers'
import type { ArticleDetailHeaderConfig, ArticleItem } from '@/app/(frontend)/lib/types'
import type { Article } from '@/payload-types'

import type { ArticleFooterNavLabels } from './ArticleFooterNav'
import { ArticleLayout } from './ArticleLayout'

/**
 * Inside the admin's Live Preview iframe: renders the article from the editor's unsaved form state
 * (Payload posts it on load and on every change). Until the first message arrives, and whenever
 * the draft has no page yet (empty body), the server-rendered article stays on screen.
 */
type ArticleLivePreviewProps = {
  /** The saved article's id: Payload resolves the draft's relations (cover image) for it. */
  id: number
  labels?: ArticleFooterNavLabels
  headerConfig?: ArticleDetailHeaderConfig
  ownerName?: string
  featuredBadgeLabel?: string
  relatedArticles?: ArticleItem[]
  fallback: ReactNode
}

export default function ArticleLivePreview({
  id,
  labels,
  headerConfig,
  ownerName,
  featuredBadgeLabel,
  relatedArticles,
  fallback,
}: ArticleLivePreviewProps) {
  const { data, isLoading } = useLivePreview<Partial<Article>>({
    initialData: { id },
    serverURL: window.location.origin,
    depth: 1,
  })
  const article = !isLoading && data.title ? mapArticleDetail(data as Article) : null
  return article ? (
    <ArticleLayout
      article={article}
      labels={labels}
      headerConfig={headerConfig}
      ownerName={ownerName}
      featuredBadgeLabel={featuredBadgeLabel}
      relatedArticles={relatedArticles}
    />
  ) : (
    fallback
  )
}
