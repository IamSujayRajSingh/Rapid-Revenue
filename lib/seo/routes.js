// Registry of public, canonical, indexable routes. Used by app/sitemap.js and app/llms.txt.
// `updated` is the date the page's visible content or structured data last changed
// meaningfully (YYYY-MM-DD). Update it when you edit a page; never set it to "today" by default.
// Not listed on purpose: /portfolio (noindex pending publication approval), /library/<slug>
// (client-rendered, noindex), /admin/* (private), /api/* (not pages).
import { SERVICES } from '@/lib/data/services'
import { INDUSTRIES } from '@/lib/data/industries'
import { CASE_STUDIES } from '@/lib/data/case-studies'
import { BLOGS } from '@/lib/data/blogs'
import { FOUNDER } from '@/lib/data/founder'

const SEO_UPGRADE = '2026-11-30' // founder page, entity/schema and internal-linking work
const BLOG_UPGRADE = '2026-12-09' // topical-authority blog infrastructure and cluster listing
const EXPORT_BASELINE = '2026-11-14' // content as first committed from the builder export

export const STATIC_ROUTES = [
  { path: '/', updated: SEO_UPGRADE },
  { path: '/about', updated: SEO_UPGRADE },
  { path: FOUNDER.path, updated: FOUNDER.pageUpdated },
  { path: '/philosophy', updated: EXPORT_BASELINE },
  { path: '/framework', updated: SEO_UPGRADE },
  { path: '/scale-engineering', updated: EXPORT_BASELINE },
  { path: '/sprint', updated: SEO_UPGRADE },
  { path: '/anti-rto', updated: EXPORT_BASELINE },
  { path: '/services', updated: EXPORT_BASELINE },
  { path: '/industries', updated: EXPORT_BASELINE },
  { path: '/case-studies', updated: EXPORT_BASELINE },
  { path: '/results', updated: EXPORT_BASELINE },
  { path: '/blog', updated: BLOG_UPGRADE },
  { path: '/resources', updated: EXPORT_BASELINE },
  { path: '/library', updated: EXPORT_BASELINE },
  { path: '/calculator', updated: EXPORT_BASELINE },
  { path: '/faq', updated: EXPORT_BASELINE },
  { path: '/contact', updated: SEO_UPGRADE },
  { path: '/growth-call', updated: '2026-12-23' },
  { path: '/privacy', updated: SEO_UPGRADE },
  { path: '/terms', updated: SEO_UPGRADE },
  { path: '/cookies', updated: EXPORT_BASELINE },
]

export function indexableRoutes() {
  return [
    ...STATIC_ROUTES,
    ...SERVICES.map(s => ({ path: `/services/${s.slug}`, updated: s.updated || (s.related || s.faqs ? SEO_UPGRADE : EXPORT_BASELINE) })),
    ...INDUSTRIES.map(i => ({ path: `/industries/${i.slug}`, updated: EXPORT_BASELINE })),
    ...CASE_STUDIES.map(c => ({ path: `/case-studies/${c.slug}`, updated: EXPORT_BASELINE })),
    // Published articles only (BLOGS excludes drafts). `updated` is the last meaningful content change.
    ...BLOGS.map(b => ({ path: `/blog/${b.slug}`, updated: b.updated || b.published || SEO_UPGRADE })),
  ]
}
