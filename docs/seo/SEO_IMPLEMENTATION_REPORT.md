# SEO / AEO / GEO Implementation Report (2026-11-30)

Branch: `codex/portfolio-page` (local, uncommitted). Nothing was pushed or deployed.

## New files

| File | Purpose |
| --- | --- |
| `lib/data/founder.js` | Single source of truth for founder facts, expertise, reading list, engagements and FAQs |
| `lib/seo/metadata.js` | `pageMetadata()` (title, description, canonical, OG, Twitter per page), `absoluteUrl()`, `clampDescription()` |
| `lib/seo/routes.js` | Registry of indexable routes with real last-modified dates (feeds sitemap) |
| `lib/seo/dates.js` | Month-precision ISO dates for blog posts |
| `lib/analytics.js` | Consent-neutral `track()` helper and link classifier |
| `components/site/analytics.js` | Delegated CTA click tracking; optional GA4 / Cloudflare beacon (env-gated) |
| `components/site/reveal.js` | Reduced-motion-aware scroll reveal |
| `components/founder/founder-photo.js` | Responsive AVIF/WebP `<picture>` + headshot |
| `components/founder/founder-intro.js` | Founder introduction used on home and About |
| `components/blog/author.js` | Byline + author/publisher box (truthful attribution) |
| `app/llms.txt/route.js` | Static `/llms.txt` generated from site data |
| `app/contact/layout.js`, `app/results/layout.js`, `app/calculator/layout.js`, `app/library/layout.js`, `app/library/[slug]/layout.js`, `app/admin/layout.js` | Metadata for client-rendered routes; noindex for admin and resource detail |
| `public/images/founder/*` | 9 founder image files (see below) |
| `public/og.png` | Default 1200×630 social image (was missing) |
| `docs/seo/*` | This documentation set (8 required files + `EDITORIAL_POLICY_DRAFT.md`, unpublished) |
| `scripts/seo-audit-html.cjs`, `scripts/seo-smoke.cjs` | Repeatable HTML audit and local Worker smoke test |

## Modified files

`app/layout.js`, `app/page.js`, `app/founder/page.js` (rewritten), `app/about/page.js`, `app/framework/page.js`, `app/blog/[slug]/page.js` (rewritten), `app/services/[slug]/page.js`, `app/industries/[slug]/page.js`, `app/case-studies/[slug]/page.js`, `app/sitemap.js`, `app/robots.js`, `app/contact/page.js`, `app/sprint/page.js`, `app/privacy/page.js`, `app/terms/page.js`, metadata line in `app/{philosophy,scale-engineering,anti-rto,faq,resources,blog,services,industries,case-studies,cookies}/page.js`, `components/seo/schemas.js` (rewritten), `components/site/faq.js` (rewritten), `components/site/footer.js`, `components/portfolio/evidence-gallery.js` (one `data-track` attribute), `lib/site-config.js`, `lib/data/services.js` (FAQs and related guides), `next.config.js`, `public/_headers`, `.env.example`.

## Founder page (`/founder`)

Canonical `https://www.therapidrevenue.in/founder`. Title "Sujay Raj Singh | Co-Founder of Rapid Revenue & D2C Growth Strategist" (the suggested "Founder of" was changed to "Co-Founder" to match the verified designation). Sections:

1. Hero: two columns, breadcrumb, H1, role line, headline, CTAs (Calendly, LinkedIn), photo as LCP image (`fetchpriority=high`, eager, intrinsic size).
2. At a glance: role, education, methodology, ideal client, categories, documented outcome. Company-wide totals deliberately omitted.
3. Journey, first person, using only owner-supplied facts (no employers, dates beyond 2019, or anecdotes).
4. Philosophy: five principles, no attributed quotations.
5. Profit Engineering™: five pillar cards (problem + role), links to `/framework` and `/scale-engineering`.
6. Expertise: 16 areas in 4 groups, each linking to a relevant service, framework page or guide.
7. Client result: anonymised fashion brand, 60 days, RTO ≈28–29% → ≈15%, ROAS 1.5x → 3.7x, with measurement basis and limitations; links to `/portfolio#featured-case`.
8. Insights: 7 prioritised articles from `lib/data/blogs.js` + blog link (not attributed to the founder).
9. Work with me: ₹9,999 Single Problem Fix; Done-for-You from ₹35,000/month (₹50,000 with creative, or 10% of ad spend, whichever higher, 3-month minimum); ₹1,20,000 12-week program.
10. Founder FAQs (8), all answers in HTML, FAQPage JSON-LD.
11. Final CTA.

## Founder image

Source: the owner-supplied photo (1122×1402 WebP; no EXIF/XMP/IPTC present; ICC dropped on export). Generated with the project's existing `sharp`, no AI alteration, full-frame 4:5 crop (1 px trim):

| File | Size |
| --- | --- |
| `sujay-raj-singh-rapid-revenue.webp` / `.avif` (1120×1400) | 58.5 KB / 43.0 KB |
| `-720.webp` / `-720.avif` | 33.1 KB / 24.3 KB |
| `-480.webp` / `-480.avif` | 20.4 KB / 14.7 KB |
| `-headshot-160.webp` / `-headshot-320.webp` (square face crop) | 4.4 KB / 11.5 KB |
| `sujay-raj-singh-og.jpg` (1200×630 social card) | 58.7 KB |

No other personal images were added.

## Technical SEO

- Preferred host `https://www.therapidrevenue.in` everywhere (canonicals, OG, sitemap, robots, schema).
- `next.config.js`: apex → www permanent redirect (308) preserving path and query. Verified locally with a `Host` header.
- Every indexable page: unique title and description, absolute self-canonical, page-specific `og:url`/title/description/image, Twitter card, `lang="en-IN"`. Verified: 0 duplicate titles/descriptions, 1 H1 per page.
- Home title: "Rapid Revenue | D2C Growth & Profit Engineering Company in India" (superlative removed). Blog titles use the article SEO title alone (no brand suffix) to stay near 60 characters.
- Obsolete `meta keywords` removed.
- Sitemap: 58 canonical URLs, real `lastmod`, excludes `/portfolio` (noindex), admin, API, resource detail pages.
- robots.txt: unchanged policy (allow all, disallow `/api/`), www sitemap.
- `/library/<slug>` noindex,follow (client-rendered); `/admin/*` noindex,nofollow.
- Privacy/Terms visible `\'` typos fixed.

## Structured data

See `ENTITY_AND_SCHEMA_MAP.md`. Organization + WebSite (every page), Person + ProfilePage (founder), AboutPage, ContactPage, Service (14), BlogPosting (10), BreadcrumbList, FAQPage (where visible FAQs exist). All JSON-LD parsed without errors in every prerendered page.

## AEO

Direct-answer content placed once, on the most relevant page:

| Question | Page |
| --- | --- |
| What is Rapid Revenue? / How is it different from agencies? | `/about` |
| Who is Sujay Raj Singh? Who founded Rapid Revenue? Background, who he works with, 1:1 consulting, booking | `/founder` FAQs |
| What is Profit Engineering? / Profitability without more ad spend / When is a brand ready to scale? | `/framework` |
| Why does ROAS fluctuate? / ROAS vs MER / Scaling Meta Ads profitably | `/services/meta-ads-management` |
| How much does D2C growth consulting cost? / What does a D2C growth agency do? | `/services/ecommerce-growth-consulting` |
| How to improve Shopify conversion rate | `/services/conversion-rate-optimization` |
| How to reduce RTO / contribution margin | existing guides (linked from founder expertise, framework) |

FAQ accordions now ship every answer in the HTML.

## GEO

- Consistent entity statements: "Rapid Revenue is a D2C growth and Profit Engineering™ company", "co-founded by Sujay Raj Singh", "Profit Engineering™ is Rapid Revenue's proprietary methodology" on About, founder, framework, footer, author boxes, schema and `llms.txt`.
- Company vs personal profiles separated (`SITE.social` vs `SITE.founderSocial`); `rel="me"` on the founder's LinkedIn link.
- `/llms.txt` (experimental) generated from site data; no claims beyond the site.
- No crawler policy changes (search and AI crawlers already allowed; training access unchanged).

## Internal linking

Founder page linked from: nav (About ▸ Meet the Founder), home founder intro, About founder intro, footer (Company column and "Co-founded by"), framework definition, service pages with related guides, sprint "Meet your coach", blog publisher box. Founder page links out to framework, scale engineering, philosophy, 9 service/guide targets, portfolio case, blog and booking.

## Measurement (events)

`book_strategy_call_click`, `linkedin_profile_click`, `whatsapp_click`, `phone_click`, `email_click`, `social_profile_click`, `portfolio_evidence_open`, `generate_lead` (contact form success; no personal data), each with `page_path` and `cta_location`. These are sent only when GA4 or a GTM dataLayer is configured. A click on a booking button is **not** a completed booking.

## Performance (lab, not field data)

| Metric | Before (live `/founder`) | After (local Worker `/founder`) |
| --- | --- | --- |
| Font bytes | 48 KB (1 unused Inter woff2 preloaded) | 0 KB |
| CLS | 0 | 0 |
| LCP element | (no image) | founder photo, AVIF 720w, 24 KB |
| LCP (unthrottled, local `wrangler dev`) | not captured | 1.64 s |
| JS transferred | 156 KB | 189 KB (adds the FAQ/reveal client code; page is richer) |

The local LCP is measured against `wrangler dev` on this PC and is not a production or field number. Lighthouse was not run (not installed; no package downloads were made). Check field data in Search Console Core Web Vitals and PageSpeed Insights after deployment.

## Tests

| Check | Result |
| --- | --- |
| `yarn build:next` | Passed, 67/67 static pages |
| `yarn build` (OpenNext Cloudflare) | Passed, Worker built (`.open-next/worker.js`) |
| HTML audit of prerendered pages | 0 duplicate titles/descriptions, 1 H1 on every indexable page, 0 JSON-LD parse errors, self-canonical on www |
| Local Worker smoke test (`wrangler dev --local`) | **252 passed, 0 failed**: all 58 sitemap URLs 200 + canonical + indexable + one H1; robots, sitemap, llms.txt; images (MIME, cache headers); founder schema/OG/content; noindex on portfolio/admin/library detail; 404; `/founder/` 308; `/api/health` 200 |
| Apex redirect | `Host: therapidrevenue.in` → 308 `https://www.therapidrevenue.in/founder?utm_source=x` |
| Browser | Founder page desktop (1024 px) and mobile (375 px): no console errors, no horizontal overflow, photo loads as AVIF with high priority; blog TOC anchors resolve; click events recorded with location |

There are no lint, typecheck or unit-test scripts in this repository.
