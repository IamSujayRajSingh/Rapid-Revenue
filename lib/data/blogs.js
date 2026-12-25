// Blog registry. Each article is a plain object in lib/data/articles/ (see docs/seo/CLAUDE.md for
// the field reference and publishing checklist).
//
// status: 'published' → indexable, listed, in the sitemap and llms.txt, linkable from other pages.
// status: 'draft'     → page is still generated for review but is noindex, shows a visible draft
//                       notice, and is excluded from listings, the sitemap, llms.txt and related
//                       links. Links to it from published pages render as plain text until it is
//                       published, so publishing activates its internal links automatically.
import { LEGACY_ARTICLES } from '@/lib/data/articles/legacy'
import { CLUSTERS } from '@/lib/data/clusters'
import reduceRto from '@/lib/data/articles/reduce-rto-ecommerce-india'
import codVerification from '@/lib/data/articles/cod-order-verification'
import rtoMeaning from '@/lib/data/articles/rto-meaning-ecommerce'
import codVsPrepaid from '@/lib/data/articles/cod-vs-prepaid-economics'
import ndr from '@/lib/data/articles/ndr-management-ecommerce'
import courier from '@/lib/data/articles/courier-allocation-rto'
import roasDropping from '@/lib/data/articles/meta-ads-roas-dropping'
import scaleMeta from '@/lib/data/articles/scale-meta-ads-profitably'
import clothing from '@/lib/data/articles/meta-ads-for-clothing-brands'
import merVsRoas from '@/lib/data/articles/mer-vs-roas'
import creativeTesting from '@/lib/data/articles/meta-ads-creative-testing'
import accountStructure from '@/lib/data/articles/meta-ads-account-structure-small-budget'
import contributionMargin from '@/lib/data/articles/contribution-margin-guide-ecommerce'
import breakEvenRoas from '@/lib/data/articles/break-even-roas'
import cac from '@/lib/data/articles/reduce-customer-acquisition-cost-d2c'
import dashboard from '@/lib/data/articles/d2c-metrics-dashboard'
import shopifyCro from '@/lib/data/articles/shopify-conversion-optimization'
import checkout from '@/lib/data/articles/shopify-checkout-optimization-india'

const WORDS_PER_MINUTE = 200

function countWords(text) {
  return String(text).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[#>*|`-]/g, ' ').split(/\s+/).filter(Boolean).length
}

function prepare(a) {
  const faqWords = (a.faqs || []).reduce((n, f) => n + countWords(`${f.q} ${f.a}`), 0)
  const wordCount = countWords(a.body) + faqWords
  return {
    status: 'published',
    author: 'rapid-revenue',
    sources: [],
    faqs: [],
    ...a,
    wordCount,
    readingMinutes: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)),
    readingTime: `${Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE))} min read`,
  }
}

export const ALL_BLOGS = [
  reduceRto, roasDropping, contributionMargin, shopifyCro,
  codVerification, breakEvenRoas, clothing, scaleMeta, merVsRoas,
  rtoMeaning, codVsPrepaid, ndr, courier,
  creativeTesting, accountStructure, cac, dashboard, checkout,
  ...LEGACY_ARTICLES,
].map(prepare)

/** Published articles only: use this everywhere except the article route itself. */
export const BLOGS = ALL_BLOGS.filter(b => b.status === 'published')

/** Any article, including drafts (for the article route and draft previews). */
export const getBlog = slug => ALL_BLOGS.find(b => b.slug === slug)
export const isPublished = slug => BLOGS.some(b => b.slug === slug)

/** Clusters with their published articles, pillar first. Empty clusters are omitted. */
export function blogsByCluster() {
  return CLUSTERS.map(c => ({
    ...c,
    articles: BLOGS.filter(b => b.cluster === c.id).sort((x, y) => (y.slug === c.pillar) - (x.slug === c.pillar)),
  })).filter(c => c.articles.length > 0)
}
