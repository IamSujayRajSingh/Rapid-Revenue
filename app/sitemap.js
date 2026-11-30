import { indexableRoutes } from '@/lib/seo/routes'
import { absoluteUrl } from '@/lib/seo/metadata'

// Generated at build time from the route registry (lib/seo/routes.js), so it only lists
// canonical, indexable pages on the preferred www host, each with a real last-modified date.
export default function sitemap() {
  return indexableRoutes().map(r => ({ url: absoluteUrl(r.path), lastModified: r.updated }))
}
