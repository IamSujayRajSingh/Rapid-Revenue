import { SITE } from '@/lib/site-config'

// One rule group for every crawler, including search and AI-search crawlers (Googlebot, Bingbot,
// OAI-SearchBot, PerplexityBot, Claude-SearchBot). This keeps the site's existing preference:
// nothing public was blocked before, and AI *training* crawlers are neither newly invited nor
// newly blocked. See docs/seo/MANUAL_ACTIONS_REQUIRED.md to change that policy.
// robots.txt is not access control: /api and /admin are protected by the API itself.
export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${SITE.url}/sitemap.xml`,
  }
}
