# Website SEO Audit — therapidrevenue.in

- **Audit date:** 2026-12-09
- **Scope:** repository branch `seo/topical-authority` (created from `codex/portfolio-page` at `fc6f479`, which equals production `main` plus one report-only commit) and read-only GET requests to `https://www.therapidrevenue.in`.
- **Previous audit:** `docs/seo/SEO_AUDIT.md` (2026-11-30). Its fixes are live (www canonical host, per-page metadata, entity schema, founder page). This audit re-checks those items and focuses on what blocks **organic growth**: content depth, keyword targeting, topical authority, trust and conversion.
- **Priority scale:** P0 (blocks trust, indexing or conversion), P1 (high impact on rankings/leads), P2 (medium), P3 (low).

## 1. Data sources and their limits

| Source | Status | Notes |
| --- | --- | --- |
| Repository source and `yarn build:next` output | Used | Build passed (49.7 s). HTML audited with `scripts/seo-audit-html.cjs` and the new `scripts/seo-link-check.cjs`. |
| Live site (curl) | Used | Status codes, robots.txt, sitemap, redirects, live HTML. |
| Google Search Console | **Not available** | No connector or credentials in this environment. No impression, click, CTR or ranking data was used. Section 6 lists the exact reports to pull. |
| GA4 | **Not available** | The site ships an env-gated GA4 loader (`components/site/analytics.js`); whether a Measurement ID is set in production is unknown. |
| PageSpeed Insights / CrUX | **Blocked** | The unauthenticated API returned HTTP 429 (daily quota exhausted) for all four pages tested on 2026-12-09. No Core Web Vitals numbers are reported here; see 3.7. |
| Ahrefs / Semrush / Ubersuggest | **Not connected** | Connectors exist in the MCP registry but are not connected. No backlink, volume or difficulty data was used. |

## 2. Site inventory (built 2026-12-09)

- 61 prerendered HTML pages; 58 indexable; sitemap lists 58 URLs (live sitemap also 58).
- Framework: Next.js 15.5 App Router, statically prerendered, deployed to Cloudflare Workers via OpenNext. All article text is in the initial HTML (crawlable without JavaScript).
- Blog: `/blog` + 10 articles in `lib/data/blogs.js`, rendered by `app/blog/[slug]/page.js`. All 10 dated "May 2025", none attributed to the founder, no external sources, no in-body links.
- Money pages: 14 `/services/*`, 7 `/industries/*`, `/framework`, `/anti-rto`, `/sprint`, `/contact`, `/founder`. Booking = Calendly link (HTTP 200 on 2026-12-09).

## 3. Findings

### 3.1 Trust, facts and E-E-A-T

| # | Pri | Issue | Evidence | Recommended solution | Expected impact |
| --- | --- | --- | --- | --- | --- |
| A1 | P0 | **Six indexed case studies contain builder-generated, unverified figures** (e.g. "₹1.2Cr → ₹5.5Cr per month", "RTO cut from 38% to 19%", "LTV up 3.2x"). They conflict with the documented evidence base, in which the only featured case is anonymised and founder-reported. | `lib/data/case-studies.js`; titles in built HTML; `PORTFOLIO_APPROVAL_CHECKLIST.md` | Owner decision: verify each with source reports and client permission, or set them to `noindex` and remove them from navigation and the sitemap until verified. **Not changed in this branch** (business claim). New content does not link to them. | Removes the largest E-E-A-T and "helpful content" risk on the domain; avoids misleading prospects. |
| A2 | P0 | **Unverified headline statistics still live on the home page**: "120+ Brands Scaled", "₹150Cr+ Ad Spend", "₹500Cr+ Revenue Influenced", "India's Leading" badge. | `app/page.js:27,40`; live HTML contains "120+" and "₹150Cr+" | Replace with verifiable facts or remove. Flagged on 2026-11-30, still open. **Not changed** (owner decision). | Trust; avoids claims that contradict the founder profile. |
| A3 | P1 | **Existing blog articles made unsupported experience claims**: "after working with 100+ Indian D2C brands", "scale from ₹1L/day to ₹10L/day", "cut RTO from 35% to under 15%", category benchmark tables with no source. | `lib/data/blogs.js` lines 29, 89, 199, 250 | **Fixed in this branch**: claims removed or reworded; benchmarks now cite sources or are labelled as illustrative. | Aligns with Google's helpful-content and gen-AI content guidance. |
| A4 | P1 | Articles have no external references and no visible distinction between facts, estimates and opinions. | All 10 articles | **Fixed for rewritten/new articles**: "Sources" section, labelled illustrative examples, review status. | E-E-A-T; AI-answer citation likelihood. |
| A5 | P2 | All articles show "Published May 2025". The articles were part of the builder export first committed 2026-11-14; the true first-publication date is unknown. | `git log`, `lib/data/blogs.js` | Keep the stated date (owner to confirm); add `updated` dates when content materially changes (done for rewrites). | Accurate `datePublished`/`dateModified`. |
| A6 | P1 | **Offer and audience inconsistencies**: `/faq` says "Retainers start at 6 months" and "brands doing ₹1L–₹5Cr+/month"; founder page and services say three-month minimum and ₹3L–₹50L/month; service pages say "Founders scaling from ₹1Cr to ₹10Cr+/month" (consulting) and "past ₹50L/month" (performance marketing). | `app/faq/page.js:11-14`; `lib/data/services.js` | **Fixed** on the two target service pages (now match owner-verified offers in `lib/data/founder.js`). `/faq` flagged for owner (see 7). | Qualified leads; consistent entity facts for AI answers. |
| A7 | P1 | **Featured case (brief calls it "Atavia")** exists only as an anonymised, founder-reported case on the noindexed `/portfolio`: "Client identity withheld", "Source: founder recollection… Not independently audited", client permission box unchecked. | `app/portfolio/page.js:55-69`; `PORTFOLIO_APPROVAL_CHECKLIST.md` | New content refers to it only through a gated component that renders nothing until `CASE_STUDY_APPROVED` is set (see `lib/data/proof.js`). The client is never named. | Prevents publishing an unapproved client name or unverified figures. |

### 3.2 Broken conversion paths

| # | Pri | Issue | Evidence | Solution | Impact |
| --- | --- | --- | --- | --- | --- |
| B1 | P0 | `/anti-rto` primary CTA "Get Anti-RTO Engine" → `https://therapidrevenue.in/are` → 308 → `https://www.therapidrevenue.in/are` → **404**. | curl 2026-12-09 | Owner to supply the real destination. New RTO content routes readers to the strategy call / Single Problem Fix instead. | Recovers lost leads from RTO traffic (the topic with the strongest ICP fit). |
| B2 | P0 | `/sprint` CTA → `lp1.therapidrevenue.in` does not resolve. | DNS lookup 2026-12-09 | Same as B1. New content does not link to `/sprint`. | — |
| B3 | P2 | Blog CTAs were generic ("Want us to engineer this?") and not mapped to offers. | `app/blog/[slug]/page.js` | **Fixed**: per-article offer mapping (Single Problem Fix / Growth Partnership / 12-Week Program) with booking link and tracked `data-cta-location`. | Higher CTR from article to call. |

### 3.3 Content, keyword targeting and cannibalisation

| # | Pri | Issue | Evidence | Solution | Impact |
| --- | --- | --- | --- | --- | --- |
| C1 | P1 | **No content for the highest-fit founder problems**: COD verification, break-even ROAS, Meta ROAS drops, NDR, courier allocation, COD vs prepaid, Meta for clothing brands. | Keyword research (`keyword-research.csv`) | 13 new articles written (drafts awaiting review) + roadmap. | New non-branded entry points. |
| C2 | P1 | Existing articles are thin for their intent (≈600–1,200 words, few worked numbers, no internal links in the body). | `lib/data/blogs.js` | 5 target articles rewritten as pillars with worked ₹ examples. | Ranking feasibility for the 10 primary keywords. |
| C3 | P2 | **Cannibalisation risk:** `/framework`, `/blog/profit-engineering-framework` and `/blog/why-d2c-brands-dont-have-traffic-problem` all target "profit engineering". `/blog/profitable-scaling-ecommerce` and `/blog/ecommerce-scaling-checklist` overlap on "scaling". | Titles/keywords in `lib/data/blogs.js` | `/framework` is the canonical target for the brand term; the two blog posts keep distinct intents (see `topical-authority-map.md`). Consider merging `profitable-scaling-ecommerce` into the checklist after GSC data (90-day plan, month 3). | Clear signals per query. |
| C4 | P2 | Service pages are thin (≈150 words of builder copy) and their template title "X for D2C Brands" does not contain the target query. | `app/services/[slug]/page.js` | Added optional `seoTitle`, `seoDescription`, `intro`, `problems` and FAQ fields; rewrote the two target service pages. Others unchanged. | Commercial rankings for the two agency/consultant keywords. |
| C5 | P3 | Blog categories are not linkable and contain 10 labels for 10 posts (several empty). | `/blog` | Blog listing now groups posts by topic cluster with anchors and search. Empty categories are not shown. | UX; topical signals. |

### 3.4 On-page and structured data

| # | Pri | Issue | Evidence | Solution | Impact |
| --- | --- | --- | --- | --- | --- |
| D1 | P2 | 24 indexable pages have titles over 60 characters (truncation risk), e.g. case studies (79–97 chars), `/framework` (71), `/founder` (69). | `seo-audit-html.cjs` output | Rewritten/new articles use ≤60-character titles. Others listed for owner review (low priority; truncation is cosmetic). | CTR. |
| D2 | P2 | `BlogPosting` had no `image` specific to the article, no `wordCount`, no `about`/`keywords`, and `reviewedBy` was impossible to express. | `components/seo/schemas.js` | Added `wordCount`, `keywords`, `timeRequired`; `author` remains the Organization unless the founder is confirmed. | Richer, accurate article entities. |
| D3 | P3 | Blog body renderer could not output links or tables, so articles had zero contextual internal links. | `renderBody` in `app/blog/[slug]/page.js` | Reusable `components/blog/article-body.js` with links, tables, callouts; server-rendered. | Internal linking; featured-snippet tables. |

### 3.5 Technical crawl and indexability

| # | Pri | Issue | Evidence | Solution | Impact |
| --- | --- | --- | --- | --- | --- |
| E1 | P1 | `http://www.therapidrevenue.in/` returns **200** (no HTTPS redirect). Canonicals point to https, so the risk is duplicate crawling, not indexing. | `curl -I` 2026-12-09 | Manual: Cloudflare → SSL/TLS → Edge Certificates → **Always Use HTTPS** = On. Still open from 2026-11-30. | Clean host signals. |
| E2 | — | Apex → www 308 works; robots.txt allows all and lists the www sitemap; `/portfolio` is `noindex, nofollow`; unknown URLs 404. | curl | No action. | — |
| E3 | P3 | Indexable pages with no in-body inbound links: `/contact`, `/results`, `/library`, `/privacy`, `/terms`, `/cookies` (all linked from the global nav/footer, so not true orphans). | `seo-link-check.cjs` | New articles link to `/contact` alternatives (booking). No change needed for legal pages. | — |
| E4 | P2 | `/results` is indexable but described as "Placeholder charts for illustration". | `app/results/page.js` | Owner: noindex or replace with verified data. Flagged. | Trust. |
| E5 | — | 0 broken internal links, 0 duplicate titles/descriptions, exactly one H1 on every indexable page, 0 JSON-LD parse errors. | build-time scripts | — | — |

### 3.6 Analytics and conversion tracking

| # | Pri | Issue | Evidence | Solution | Impact |
| --- | --- | --- | --- | --- | --- |
| F1 | P1 | No GA4/GTM/Cloudflare beacon was visible in the live HTML on 2026-11-30; the loader only activates when `NEXT_PUBLIC_GA_MEASUREMENT_ID` / `NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN` are set at build time. Organic leads cannot be attributed today. | `components/site/analytics.js`; previous audit | Manual: create GA4 property, set the build variable in Cloudflare, mark `book_strategy_call_click` as a key event; verify GSC. See `seo-measurement-framework.md`. | Makes every other KPI measurable. |
| F2 | P2 | A booking-link click is tracked, a completed Calendly booking is not. | `lib/analytics.js` | Manual: Calendly → UTM/`invitee` routing or Calendly webhook to GA4 (requires a paid Calendly tier for webhooks). Documented. | True organic CPL. |

### 3.7 Performance and mobile

| # | Pri | Issue | Evidence | Solution | Impact |
| --- | --- | --- | --- | --- | --- |
| G1 | P2 | Core Web Vitals could not be measured (PSI quota). Known risk from 2026-11-30: home hero text starts at `opacity: 0` until framer-motion hydrates, delaying LCP on `/`. Blog pages are server components with no client animation in the article body. | `app/page.js`; previous audit #22 | Run PSI manually (pagespeed.web.dev) for `/`, one article and one service page; record in the weekly report. Consider CSS-only hero animation (design change, owner approval). | LCP on the home page. |
| G2 | — | HTML sizes on 2026-12-09: home 96 KB, `/blog` 83 KB, RTO article 78 KB, founder 219 KB. Mobile layout of the blog template uses single-column `max-w-3xl` article width. | curl | Verified new templates at 375 px (see FIX_REPORT). | — |

## 4. What is already strong

- Clean technical base: static HTML, one canonical host, real sitemap `lastmod` dates, entity-linked JSON-LD (Organization, WebSite, Person/ProfilePage, Service, BlogPosting, BreadcrumbList, FAQPage).
- A credible founder page with verifiable credentials and no inflated claims.
- A clear, differentiated positioning (Profit Engineering™, contribution margin over ROAS) that few Indian agency competitors express in content.

## 5. Changes made in this branch (summary)

See `FIX_REPORT.md` (2026-12-09 section) for files and commands. In short: blog infrastructure (reusable body renderer, draft/review workflow, offer-mapped CTAs, cluster-grouped listing with search, reading time, sources), 13 new articles as **drafts** (noindex, excluded from sitemap), 5 rewritten pillar articles, unverified blog claims removed, two service pages rewritten, link-check script.

## 6. Search Console checks to run as soon as access exists

1. Performance → Search results, last 16 months, Country = India: export Queries and Pages.
2. Filter queries containing `rto`, `roas`, `cod`, `margin`, `shopify`, `meta`, `d2c`; list rows with impressions ≥ 50 and position 8–30 ("striking distance").
3. Rows with position ≤ 10 and CTR < 2%: rewrite titles/descriptions first.
4. Pages → Indexing: confirm all 58 sitemap URLs are indexed; inspect any "Crawled – currently not indexed".
5. Record baselines in `seo-reporting-template.md` as soon as Search Console is verified (the 13 new articles were published on 2026-12-09).

## 7. Owner decisions required

1. Case studies (A1) and home statistics (A2): verify or withdraw.
2. `/faq` engagement length (6 months vs 3-month minimum) and audience band (A6).
3. Anti-RTO and Sprint destinations (B1, B2).
4. Featured case: client permission, whether the client may be named, and matched reports (A7).
5. Fact-check each of the 13 new articles, published on 2026-12-09 at the owner’s request without a review (see `content-inventory.csv`); confirm whether Sujay Raj Singh wrote or reviewed any of them before he is shown as author or reviewer.
6. Offer names: the brief says "Performance Marketing and Growth Retainer" and "12-week D2C Growth Consultation Program"; the site says "Done-for-You Growth Partnership" and "12-Week Founder Consultation Program". The site names were kept.
