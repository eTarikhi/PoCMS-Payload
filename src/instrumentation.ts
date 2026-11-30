/**
 * Next.js Node.js server startup hook (`register()`) installing DNS-over-HTTPS fallback,
 * Neon WebSocket `ErrorEvent` patches, Gzip `drain` listener fixes, and benign stream-close log filtering.
 */

export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const [{ installNodeDnsFallback }, { installCompressionDrainFix, installEarlyStreamCloseFilter }] =
      await Promise.all([
        import('./lib/nodeDnsFallback'),
        import('./lib/fixCompressionDrainListeners'),
      ])
    installNodeDnsFallback()
    installCompressionDrainFix()
    installEarlyStreamCloseFilter()
  }
}
