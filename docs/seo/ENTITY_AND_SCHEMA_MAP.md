# Entity and Structured Data Map

All JSON-LD comes from `components/seo/schemas.js`. Facts come from `lib/site-config.js` and `lib/data/founder.js`; edit those, not the schema code.

## Entity identifiers

| Entity | `@id` | Defined on |
| --- | --- | --- |
| Organization (Rapid Revenue) | `https://www.therapidrevenue.in/#organization` | every page (root layout) |
| Logo ImageObject | `https://www.therapidrevenue.in/#logo` | every page |
| WebSite | `https://www.therapidrevenue.in/#website` | every page |
| Person (Sujay Raj Singh) | `https://www.therapidrevenue.in/founder#person` | full entity on `/founder`; referenced (name + url + @id) as `Organization.founder` everywhere |
| ProfilePage | `https://www.therapidrevenue.in/founder#webpage` | `/founder` |
| Founder photo | `https://www.therapidrevenue.in/founder#primaryimage` | `/founder` |
| AboutPage / ContactPage | `<url>#webpage` | `/about`, `/contact` |
| Service | `https://www.therapidrevenue.in/services/<slug>#service` | each service page |
| BlogPosting | `https://www.therapidrevenue.in/blog/<slug>#article` | each article |

## Relationships

```
WebSite ──publisher──▶ Organization ──founder──▶ Person
   ▲                       ▲    ▲                  │
   │isPartOf               │    └──worksFor────────┘
ProfilePage ─mainEntity/about─▶ Person ─image─▶ #primaryimage
AboutPage / ContactPage ─about─▶ Organization
Service ─provider─▶ Organization
BlogPosting ─publisher─▶ Organization; author ─▶ Organization (default) or Person (once confirmed)
```

## Properties used

**Organization:** name, url, logo, image, description, slogan, email, telephone, address (locality Bengaluru, region Karnataka, country IN; no street address), areaServed India, contactPoint (sales), founder, knowsAbout, `sameAs` = company Instagram only, `hasOfferCatalog` (14 services).

**Person:** name, givenName, familyName, url, image, jobTitle "Co-Founder & Marketing Head", description, worksFor, alumniOf "Techno India Salt Lake", hasCredential (B.Tech in Mechanical Engineering), knowsAbout (16 areas), nationality India, `sameAs` = LinkedIn only.

**ProfilePage:** url, name, description, inLanguage, isPartOf, about, mainEntity, primaryImageOfPage, dateModified (`FOUNDER.pageUpdated`).

**BlogPosting:** headline, description, url, mainEntityOfPage, image (`/og.png`), inLanguage, isPartOf, author, publisher, datePublished/dateModified at month precision (`2025-05`, matching the visible "May 2025"), articleSection.

**FAQPage:** `/founder`, `/faq`, `/anti-rto`, `/sprint`, and the Meta Ads, Growth Consulting and CRO service pages. Each list matches visible questions and answers.

**BreadcrumbList:** every page with a breadcrumb trail (from `PageHero`, or the founder page's own trail).

## Removed or deliberately absent

| Item | Reason |
| --- | --- |
| Separate `ProfessionalService` entity, `priceRange` | Duplicated the Organization; LocalBusiness types expect a verified street address |
| `WebSite.potentialAction` SearchAction | Google retired the sitelinks search box (2024) |
| Founder's personal Instagram/X in Organization `sameAs` | Personal profiles must not represent the company |
| Founder Instagram/X in Person `sameAs` | Not re-confirmed in the 2026-11-30 brief (owner to confirm) |
| Reviews, AggregateRating, awards, Offer prices | No verifiable source; prices' tax treatment unconfirmed |
| Person as author of existing articles | Authorship not confirmed (see MANUAL_ACTIONS) |

## Validation

- Every prerendered page's JSON-LD parses as valid JSON (automated, 0 errors) and duplicates by type were checked (none).
- Google Rich Results Test and validator.schema.org need a public URL or pasted HTML. After deployment, test `/founder`, `/about`, one `/services/…` and one `/blog/…` page and record warnings here. Expected/acceptable: month-precision `datePublished` may be flagged as a recommendation.
- FAQ rich results are limited by Google to authoritative government and health sites; FAQ markup here is descriptive only. Structured data never guarantees rich results.

## Turning on founder authorship for an article

In `lib/data/blogs.js`, add `author: 'sujay-raj-singh'` to an article **only if Sujay wrote or reviewed it**. Optionally add `updated: 'Month YYYY'` when the article is materially revised. The byline, author box (photo, bio, LinkedIn) and BlogPosting `author` switch automatically.
