// Centralised JSON-LD. Entities share stable @id values so search engines can connect
// Rapid Revenue (Organization), the website, the founder (Person) and individual pages.
// See docs/seo/ENTITY_AND_SCHEMA_MAP.md before adding properties: only describe visible,
// verifiable facts. No reviews, ratings, awards or unverified statistics.
import { SITE } from '@/lib/site-config'
import { SERVICES } from '@/lib/data/services'
import { FOUNDER, FOUNDER_KNOWS_ABOUT } from '@/lib/data/founder'
import { absoluteUrl } from '@/lib/seo/metadata'

export const IDS = {
  organization: `${SITE.url}/#organization`,
  website: `${SITE.url}/#website`,
  logo: `${SITE.url}/#logo`,
  person: `${SITE.url}${FOUNDER.path}#person`,
}

const personRef = { '@type': 'Person', '@id': IDS.person, name: FOUNDER.name, url: absoluteUrl(FOUNDER.path) }
const orgRef = { '@id': IDS.organization }

export const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': IDS.organization,
  name: SITE.name,
  url: `${SITE.url}/`,
  logo: { '@type': 'ImageObject', '@id': IDS.logo, url: `${SITE.url}/logo.png`, contentUrl: `${SITE.url}/logo.png`, width: 500, height: 500, caption: SITE.name },
  image: { '@id': IDS.logo },
  description: SITE.description,
  slogan: 'Scale Smarter. Grow Profitably.',
  email: SITE.email,
  telephone: SITE.phone,
  // Locality as shown on the contact page; street address intentionally omitted until verified.
  address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' },
  areaServed: { '@type': 'Country', name: 'India' },
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, telephone: SITE.phone, areaServed: 'IN', url: absoluteUrl('/contact') },
  founder: personRef,
  knowsAbout: ['D2C growth', 'Performance marketing', 'Ecommerce profitability', 'Conversion rate optimization', 'Return-to-Origin (RTO) reduction', 'Contribution margin', 'Profit Engineering'],
  sameAs: Object.values(SITE.social),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'D2C growth services',
    itemListElement: SERVICES.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, url: absoluteUrl(`/services/${s.slug}`) } })),
  },
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': IDS.website,
  name: SITE.name,
  url: `${SITE.url}/`,
  description: SITE.description,
  inLanguage: 'en-IN',
  publisher: orgRef,
}

/** Full Person entity. Render only on the founder profile page; elsewhere reference IDS.person. */
export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': IDS.person,
    name: FOUNDER.name,
    givenName: FOUNDER.givenName,
    familyName: FOUNDER.familyName,
    url: absoluteUrl(FOUNDER.path),
    image: { '@id': `${absoluteUrl(FOUNDER.path)}#primaryimage` },
    jobTitle: FOUNDER.jobTitle,
    description: FOUNDER.description,
    worksFor: orgRef,
    alumniOf: { '@type': 'CollegeOrUniversity', name: FOUNDER.education.institution },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: FOUNDER.education.degree,
      recognizedBy: { '@type': 'CollegeOrUniversity', name: FOUNDER.education.institution },
    },
    knowsAbout: FOUNDER_KNOWS_ABOUT,
    nationality: { '@type': 'Country', name: 'India' },
    sameAs: FOUNDER.sameAs,
  }
}

/** ProfilePage wrapper for the founder page (Google ProfilePage guidelines). */
export function profilePageSchema({ title, description }) {
  const url = absoluteUrl(FOUNDER.path)
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': IDS.website },
    about: { '@id': IDS.person },
    mainEntity: { '@id': IDS.person },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      '@id': `${url}#primaryimage`,
      url: absoluteUrl(FOUNDER.image.src),
      contentUrl: absoluteUrl(FOUNDER.image.src),
      width: FOUNDER.image.width,
      height: FOUNDER.image.height,
      caption: FOUNDER.image.alt,
    },
    dateModified: FOUNDER.pageUpdated,
  }
}

/** Generic WebPage-family schema (AboutPage, ContactPage, CollectionPage, WebPage). */
export function webPageSchema({ type = 'WebPage', path, name, description, about }) {
  const url = absoluteUrl(path)
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': IDS.website },
    ...(about ? { about } : {}),
  }
}

export function serviceSchema(s) {
  const url = absoluteUrl(`/services/${s.slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: s.title,
    serviceType: s.title,
    description: s.overview,
    url,
    provider: orgRef,
    areaServed: { '@type': 'Country', name: 'India' },
    audience: { '@type': 'BusinessAudience', audienceType: 'D2C and ecommerce brands' },
  }
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: typeof it.label === 'string' ? it.label : String(it.label),
      ...(it.href ? { item: absoluteUrl(it.href) } : {}),
    })),
  }
}

export function faqSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(it => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  }
}

/**
 * BlogPosting. `author` is the Organization unless the article's data sets
 * author: 'sujay-raj-singh' (only after the founder confirms he wrote or reviewed it).
 */
export function articleSchema({ headline, description, slug, category, datePublished, dateModified, author, wordCount, keywords }) {
  const url = absoluteUrl(`/blog/${slug}`)
  const byFounder = author === FOUNDER.slug
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline,
    description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: absoluteUrl('/og.png'),
    inLanguage: 'en-IN',
    isPartOf: { '@id': IDS.website },
    author: byFounder ? personRef : { '@type': 'Organization', '@id': IDS.organization, name: SITE.name, url: `${SITE.url}/` },
    publisher: orgRef,
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    articleSection: category,
    ...(wordCount ? { wordCount } : {}),
    ...(keywords?.length ? { keywords: keywords.filter(Boolean).join(', ') } : {}),
  }
}

export function JsonLd({ data }) {
  if (!data) return null
  // Escape "<" so a value can never close the script element.
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: json }} />
}
