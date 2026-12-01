/**
 * Maps collection and global slugs to all 16 server-owned operations in `PERSISTED_QUERY_REGISTRY`,
 * exposing human-readable descriptions, formatted GraphQL source, variable specs, and target projection keys.
 */

import {
  PERSISTED_QUERY_REGISTRY,
  type PersistedQueryEntry,
  type PersistedQueryId,
  type PersistedQueryVariableSpec,
} from '@/fgql/persistedQueryRegistry'

export type FGQLOperationDescriptor = {
  readonly description: string
  readonly id: PersistedQueryId
  readonly label: string
  readonly operationName: string
  readonly query: string
  readonly scope: 'collection-detail' | 'collection-list' | 'composite' | 'global'
  readonly targetField?: string
  readonly variableSpec: PersistedQueryVariableSpec
}

type OperationSpec = {
  readonly description: string
  readonly id: PersistedQueryId
  readonly label: string
  readonly scope: FGQLOperationDescriptor['scope']
  readonly targetField?: string
}

const ENTITY_FGQL_SPECS: Readonly<Record<string, readonly OperationSpec[]>> = {
  // Globals
  'site-settings': [
    {
      description:
        'Full public Site Settings global read (identity, SEO, Open Graph, Schema.org Person JSON-LD, and section labels).',
      id: 'public.site-settings.v1',
      label: 'Site settings (full)',
      scope: 'global',
      targetField: 'SiteSetting',
    },
    {
      description:
        'Focused slice reading only SiteSetting.projectsSection headings and case-study labels.',
      id: 'public.projects-section.v1',
      label: 'Projects section labels',
      scope: 'global',
      targetField: 'SiteSetting',
    },
  ],
  header: [
    {
      description:
        'Unified Header Studio global read: Home Hero, /articles & /projects archive headers, and detail reading headers.',
      id: 'public.header.v1',
      label: 'Header Studio',
      scope: 'global',
      targetField: 'Header',
    },
  ],
  navigation: [
    {
      description: 'Top navigation bar brand link, skip-to-content label, and ordered nav items.',
      id: 'public.navigation.v1',
      label: 'Navigation bar',
      scope: 'global',
      targetField: 'Navigation',
    },
  ],
  footer: [
    {
      description:
        'Footer social links, roles summary, external profiles, contact items, hiring CTA, and copyright.',
      id: 'public.footer.v1',
      label: 'Footer global',
      scope: 'global',
      targetField: 'Footer',
    },
  ],

  // Collections
  articles: [
    {
      description:
        'Published article detail read by $slug (including depth-2 Lexical content, gallery items, and SEO metadata).',
      id: 'public.article-detail.v1',
      label: 'Article detail (by slug)',
      scope: 'collection-detail',
      targetField: 'Articles',
    },
    {
      description:
        'Published article cards list (up to 100 rows sorted by -publishedAt) for the home page and /articles hub.',
      id: 'public.article-cards.v1',
      label: 'Article cards list',
      scope: 'collection-list',
      targetField: 'Articles',
    },
    {
      description:
        'Published article slugs projection used for static route generation and link resolution.',
      id: 'public.article-slugs.v1',
      label: 'Article slugs index',
      scope: 'collection-list',
      targetField: 'Articles',
    },
    {
      description:
        'Published articles feed projection used by RSS (/feed.xml) and sitemap (/sitemap.xml) builders.',
      id: 'public.article-feed.v1',
      label: 'Article RSS & sitemap feed',
      scope: 'collection-list',
      targetField: 'Articles',
    },
  ],
  projects: [
    {
      description:
        'Published project case-study detail read by $slug (including depth-2 Lexical content, relatedSkills, gallery, and SEO metadata).',
      id: 'public.project-detail.v1',
      label: 'Project detail (by slug)',
      scope: 'collection-detail',
      targetField: 'Projects',
    },
    {
      description:
        'Published project cards list (up to 100 rows sorted by _order) for the home page and /projects showcase.',
      id: 'public.project-cards.v1',
      label: 'Project cards list',
      scope: 'collection-list',
      targetField: 'Projects',
    },
    {
      description:
        'Published project slugs projection used for static route generation and case-study existence checks.',
      id: 'public.project-slugs.v1',
      label: 'Project slugs index',
      scope: 'collection-list',
      targetField: 'Projects',
    },
    {
      description:
        'Published projects feed projection used by sitemap (/sitemap.xml) and feed readers.',
      id: 'public.project-feed.v1',
      label: 'Project sitemap & feed',
      scope: 'collection-list',
      targetField: 'Projects',
    },
  ],
  forms: [
    {
      description:
        'Public CMS forms configuration read (fields, confirmation, redirect) with notification recipient emails excluded.',
      id: 'public.forms.v1',
      label: 'Public forms registry',
      scope: 'collection-list',
      targetField: 'Forms',
    },
  ],
  redirects: [
    {
      description:
        'Public 301/302 URL redirects table with polymorphic Article and Project destination references.',
      id: 'public.redirects.v1',
      label: 'URL redirects list',
      scope: 'collection-list',
      targetField: 'Redirects',
    },
  ],
  about: [
    {
      description:
        'Composite home-page profile query bundling Abouts, Skills, Experiences, Educations, Certificates, and Services.',
      id: 'public.home-profile.v1',
      label: 'Home profile bundle (Abouts)',
      scope: 'composite',
      targetField: 'Abouts',
    },
  ],
  skills: [
    {
      description:
        'Composite home-page profile query bundling Skills (ordered by _order) alongside Abouts, Experiences, Educations, Certificates, and Services.',
      id: 'public.home-profile.v1',
      label: 'Home profile bundle (Skills)',
      scope: 'composite',
      targetField: 'Skills',
    },
  ],
  experiences: [
    {
      description:
        'Composite home-page profile query bundling Experiences (ordered by _order) alongside Abouts, Skills, Educations, Certificates, and Services.',
      id: 'public.home-profile.v1',
      label: 'Home profile bundle (Experiences)',
      scope: 'composite',
      targetField: 'Experiences',
    },
  ],
  educations: [
    {
      description:
        'Composite home-page profile query bundling Educations (ordered by _order) alongside Abouts, Skills, Experiences, Certificates, and Services.',
      id: 'public.home-profile.v1',
      label: 'Home profile bundle (Educations)',
      scope: 'composite',
      targetField: 'Educations',
    },
  ],
  certificates: [
    {
      description:
        'Composite home-page profile query bundling Certificates (sorted by issuedAt) alongside Abouts, Skills, Experiences, Educations, and Services.',
      id: 'public.home-profile.v1',
      label: 'Home profile bundle (Certificates)',
      scope: 'composite',
      targetField: 'Certificates',
    },
  ],
  services: [
    {
      description:
        'Composite home-page profile query bundling Services (ordered by _order) alongside Abouts, Skills, Experiences, Educations, and Certificates.',
      id: 'public.home-profile.v1',
      label: 'Home profile bundle (Services)',
      scope: 'composite',
      targetField: 'Services',
    },
  ],
}

const formatPersistedQuery = (rawQuery: string): string => {
  const lines = rawQuery.replace(/\r\n/g, '\n').trim().split('\n')
  if (lines.length <= 1) return rawQuery.trim()
  const indents = lines
    .slice(1)
    .filter((line) => line.trim().length > 0)
    .map((line) => /^(\s*)/.exec(line)?.[1]?.length ?? 0)
  const minIndent = indents.length > 0 ? Math.min(...indents) : 0
  // Keep 2-space base indentation inside `query Name { ... }` while stripping template-literal padding
  const trimCount = Math.max(0, minIndent - 2)
  return [
    lines[0]!.trim(),
    ...lines.slice(1).map((line) => {
      if (line.trim().length === 0) return ''
      if (line.trim() === '}' && line.startsWith(' '.repeat(trimCount))) {
        return line.slice(Math.min(line.search(/\S/), trimCount + 2))
      }
      return line.startsWith(' '.repeat(trimCount)) ? line.slice(trimCount) : line
    }),
  ]
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

const toDescriptor = (spec: OperationSpec): FGQLOperationDescriptor => {
  const entry: PersistedQueryEntry = PERSISTED_QUERY_REGISTRY[spec.id]
  return {
    description: spec.description,
    id: entry.id,
    label: spec.label,
    operationName: entry.operationName,
    query: formatPersistedQuery(entry.query),
    scope: spec.scope,
    targetField: spec.targetField,
    variableSpec: entry.variableSpec,
  }
}

/** Whether a collection or global slug has registered persisted GraphQL (`FGQL`) operations. */
export function hasEntityFGQLOperations(slug: string | null | undefined): boolean {
  if (!slug) return false
  const specs = ENTITY_FGQL_SPECS[slug]
  return Array.isArray(specs) && specs.length > 0
}

/** Returns the persisted GraphQL (`FGQL`) operations associated with a collection or global slug. */
export function getEntityFGQLOperations(
  slug: string | null | undefined,
): FGQLOperationDescriptor[] {
  if (!slug) return []
  const specs = ENTITY_FGQL_SPECS[slug]
  if (!specs || specs.length === 0) return []
  return specs.map(toDescriptor)
}
