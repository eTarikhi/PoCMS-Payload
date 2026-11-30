/**
 * `Media` upload collection (`slug: 'media'`).
 *
 * Configures Payload's upload pipeline (`sharp` focal-point cropping, WebP conversion, responsive
 * `imageSizes`, hierarchical `folders: true`, soft-delete `trash: true`, and query presets) alongside
 * automatic LQIP base64 `blurDataURL` generation (`mediaBlurBeforeChange` / `mediaBlurAfterChange`) and
 * frontend cache invalidation hooks.
 *
 * Storage & delivery contract:
 * - Binary files are served via Payload's REST upload route (`/api/media/file/:filename`) or `@payloadcms/storage-vercel-blob`
 *   when `BLOB_READ_WRITE_TOKEN` is set (with `alwaysInsertFields: true` keeping schemas identical across environments).
 * - When public GraphQL queries populate `Media` relations, `filename` must remain readable alongside `url`/`sizes`
 *   because Payload's built-in `afterRead` upload hook derives `url` and `sizes.<name>.url` from `filename`.
 *
 * @see https://payloadcms.com/docs/upload/overview
 */

import type { CollectionConfig } from 'payload'

import { contentAccess, hiddenWithout } from '@/access/roles'
import { mediaBlurAfterChange, mediaBlurBeforeChange } from '@/lib/mediaBlur'

import { portfolioAfterChange, portfolioAfterDelete } from '../app/(frontend)/lib/hooks'

export const Media: CollectionConfig = {
  slug: 'media',
  folders: true,
  enableQueryPresets: true,
  hooks: {
    beforeChange: [mediaBlurBeforeChange],
    afterChange: [mediaBlurAfterChange, portfolioAfterChange],
    afterDelete: [portfolioAfterDelete],
  },
  admin: {
    hidden: hiddenWithout('media'),
    group: 'Content',
    description:
      'Images and files used across the site. Supports folders, focal-point cropping, WebP variants, and blur placeholders.',
    defaultColumns: ['filename', 'alt', 'mimeType', 'filesize', 'updatedAt'],
  },
  // Deleting moves documents to the trash (restorable); deleting for good needs the Full level.
  trash: true,
  // Levels from the user's roles (ADR 0011): public read, edit and trash, full to delete for good.
  access: contentAccess('media'),
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'blurDataURL',
      type: 'text',
      admin: {
        readOnly: true,
        position: 'sidebar',
        description:
          'Auto-generated tiny WebP base64 blur placeholder for smooth Next.js image loading.',
      },
    },
    // Merged into Payload's built-in upload field of the same name: only the list cell changes.
    {
      name: 'filesize',
      type: 'number',
      // Without a label here, the merged field would get the generated label "Filesize".
      label: ({ t }) => t('upload:fileSize'),
      admin: { components: { Cell: '/components/admin/fields/FileSize/Cell#FileSizeCell' } },
    },
  ],
  upload: {
    focalPoint: true,
    crop: true,
    formatOptions: {
      format: 'webp',
      options: { quality: 84 },
    },
    imageSizes: [
      {
        name: 'thumbnail',
        width: 400,
        height: 300,
        position: 'centre',
        withoutEnlargement: true,
        formatOptions: {
          format: 'webp',
          options: { quality: 80 },
        },
        admin: {
          disableGroupBy: true,
          disableListColumn: true,
          disableListFilter: true,
        },
      },
      {
        name: 'card',
        width: 800,
        height: 520,
        position: 'centre',
        withoutEnlargement: true,
        formatOptions: {
          format: 'webp',
          options: { quality: 82 },
        },
        admin: {
          disableGroupBy: true,
          disableListColumn: true,
          disableListFilter: true,
        },
      },
      {
        name: 'content',
        width: 1080,
        withoutEnlargement: true,
        formatOptions: {
          format: 'webp',
          options: { quality: 84 },
        },
        admin: {
          disableGroupBy: true,
          disableListColumn: true,
          disableListFilter: true,
        },
      },
      {
        name: 'hero',
        width: 1600,
        withoutEnlargement: true,
        formatOptions: {
          format: 'webp',
          options: { quality: 85 },
        },
        admin: {
          disableGroupBy: true,
          disableListColumn: true,
          disableListFilter: true,
        },
      },
      {
        name: 'og',
        width: 1200,
        height: 630,
        position: 'centre',
        withoutEnlargement: true,
        formatOptions: {
          format: 'webp',
          options: { quality: 85 },
        },
        admin: {
          disableGroupBy: true,
          disableListColumn: true,
          disableListFilter: true,
        },
      },
    ],
    // Files uploaded before the size existed have no thumbnail: fall back to card or original.
    adminThumbnail: ({ doc }) => {
      const sizes = doc.sizes as
        | {
            thumbnail?: { url?: string | null }
            card?: { url?: string | null }
          }
        | undefined
      return (
        sizes?.thumbnail?.url || sizes?.card?.url || (typeof doc.url === 'string' ? doc.url : null)
      )
    },
  },
}
