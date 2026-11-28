import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

import {
  installCompressionDrainFix,
  installEarlyStreamCloseFilter,
} from './src/lib/fixCompressionDrainListeners'
import { SECURITY_HEADERS } from './src/lib/security'

installCompressionDrainFix()
installEarlyStreamCloseFilter()

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  // Disable `--enable-source-maps` and source-map parsing inside Next.js prerender workers.
  // Next.js spawns static build workers with `isolatedMemory: true` (stripping `--max-old-space-size`
  // from `NODE_OPTIONS` and capping each worker at V8's default ~2 GB heap). Parsing multi-megabyte
  // server chunk `.js.map` files during route inspection/prerendering retains hundreds of MB per
  // chunk in `node:module` and Next.js `SourceMapConsumer` caches, causing worker OOM crashes.
  enablePrerenderSourceMaps: false,
  // Keep server-only Payload, database, GraphQL, Blob, and syntax-highlighting packages external
  // during production builds (matching `withPayload`'s development externals; plugins that import
  // `.scss` for admin client components remain bundled). This prevents Turbopack from duplicating
  // Payload + Drizzle + pg/Neon + Shiki across server route chunks and ensures `global._payload`
  // and `global._payload_graphql` singletons are shared across routes within each worker.
  serverExternalPackages: [
    'ws',
    'payload',
    '@payloadcms/db-postgres',
    '@payloadcms/db-vercel-postgres',
    '@payloadcms/email-nodemailer',
    '@payloadcms/email-resend',
    '@payloadcms/graphql',
    '@payloadcms/plugin-redirects',
    '@payloadcms/translations',
    '@neon/sdk',
    '@vercel/blob',
    'pg',
    'shiki',
  ],
  experimental: {
    // Bound concurrent static route renders inside each ~2 GB isolated build worker so database
    // connection pools, Payload queries, and RSC payloads do not spike simultaneously.
    staticGenerationMaxConcurrency: 4,
  },
  // Enable `.next/standalone` bundle when building container images (`DOCKER_BUILD=true` in Dockerfile).
  ...(process.env.DOCKER_BUILD === 'true' ? { output: 'standalone' as const } : {}),
  // Skip redundant zlib gzip compression on local dev bundles/HMR streams while keeping it in `next start`.
  compress: process.env.NODE_ENV !== 'development',
  // Dev-only indicator: bottom right, so it doesn't cover the admin sidebar's account controls.
  devIndicators: { position: 'bottom-right' },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [...SECURITY_HEADERS],
      },
    ]
  },
  images: {
    formats: ['image/webp'],
    deviceSizes: [640, 768, 1080, 1200, 1600],
    imageSizes: [256, 400, 520, 800],
    dangerouslyAllowLocalIP: process.env.NODE_ENV === 'development',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
      },
    ],
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
      {
        pathname: '/api/media-frame',
      },
      {
        pathname: '/og',
      },
      {
        // Static assets from public/images (vTarikhi portfolio). Without this entry,
        // next/image rejects them once localPatterns is set (see migration analysis F-02).
        pathname: '/images/**',
      },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
  // Extra dev origins (comma-separated hostnames, wildcards allowed), e.g. a tunnel or a cloud IDE
  // preview host: DEV_ALLOWED_ORIGINS="*.example.dev". Development only; ignored by `next build`.
  allowedDevOrigins: [
    '127.0.0.1',
    'localhost',
    'http://127.0.0.1:3000',
    'http://localhost:3000',
    ...(process.env.DEV_ALLOWED_ORIGINS?.split(',')
      .map((origin) => origin.trim())
      .filter(Boolean) ?? []),
  ],
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
