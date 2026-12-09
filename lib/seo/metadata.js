import { SITE } from '@/lib/site-config'

export const DEFAULT_OG_IMAGE = { url: '/og.png', width: 1200, height: 630, alt: 'Rapid Revenue — Scale Smarter. Grow Profitably.' }

export function absoluteUrl(path = '/') {
  if (/^https?:\/\//.test(path)) return path
  return `${SITE.url}${path === '/' ? '' : path}`
}

/**
 * Builds complete page metadata: unique title and description, absolute canonical,
 * Open Graph and Twitter cards that describe *this* page (not the home page).
 *
 * @param {object} o
 * @param {string} o.title        Page title. Gets the " — Rapid Revenue" template unless absoluteTitle.
 * @param {string} o.description  Unique meta description (aim for 120–160 characters).
 * @param {string} o.path         Route path starting with "/".
 * @param {boolean} [o.absoluteTitle]  Use the title as-is (no brand suffix).
 * @param {object} [o.image]      { url, width, height, alt } for social cards.
 * @param {string} [o.type]       Open Graph type ("website", "article", "profile").
 * @param {boolean} [o.noindex]   Exclude from search results.
 * @param {object} [o.openGraph]  Extra Open Graph fields (e.g. publishedTime).
 */
export function pageMetadata({ title, description, path, absoluteTitle = false, image, type = 'website', noindex = false, openGraph = {} }) {
  const url = absoluteUrl(path)
  const fullTitle = absoluteTitle ? title : `${title} — ${SITE.name}`
  const img = image || DEFAULT_OG_IMAGE
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: { title: fullTitle, description, url, siteName: SITE.name, locale: 'en_IN', type, images: [img], ...openGraph },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [img.url] },
    ...(noindex ? { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } } : {}),
  }
}

/** Trims text to a meta-description length at a word boundary. */
export function clampDescription(text, max = 158) {
  const t = String(text).replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—–-]+$/, '')}…`
}
