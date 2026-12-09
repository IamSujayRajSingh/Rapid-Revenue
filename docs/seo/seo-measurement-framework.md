# SEO Measurement Framework — 90 days from publication

Prepared 2026-12-09. Covers the topical-authority work on branch `seo/topical-authority`.

**Baseline status:** there is no measured baseline yet. Search Console, GA4 and any rank tracker
were not available to this project, so every metric below starts as "unavailable" until the owner
connects a source. Do not fill a cell with an estimate; leave it blank and say why.

## 1. Data sources (and what each can and cannot tell us)

| Source | Status on 2026-12-09 | Used for |
| --- | --- | --- |
| Google Search Console (Domain property `therapidrevenue.in`) | Not verified in this project (manual action) | Impressions, clicks, CTR, average position, queries, indexing status, Core Web Vitals |
| Bing Webmaster Tools | Not set up | Bing/Copilot impressions and indexing |
| GA4 | Loader exists but needs `NEXT_PUBLIC_GA_MEASUREMENT_ID` at build time; status of production ID unknown (audit F1) | Organic sessions, engaged sessions, CTA click events, landing-page conversion |
| Cloudflare Web Analytics | Optional, env-gated | Cross-check of page views without cookies |
| Calendly | Booking link carries `utm_source=therapidrevenue.in`, `utm_medium` (`blog`/`service`), `utm_campaign` (slug) | Booked calls attributed to a page |
| D1 `leads` table | Live | Form leads (no page attribution today) |
| PageSpeed Insights / CrUX | API quota blocked during audit (G1) | Core Web Vitals |
| Ahrefs / Semrush | Not connected (available in the MCP registry) | Keyword volume, difficulty, competitor visibility, backlinks |

## 2. KPIs

### Leading indicators (weeks 1–6)

| KPI | Definition | Source | Target |
| --- | --- | --- | --- |
| Indexed articles | Published `/blog/*` URLs reported "Indexed" | GSC Pages report | All published articles indexed within 4 weeks of publication |
| Impressions per cluster | Sum of impressions for URLs in a cluster | GSC Performance, page filter | Rising week on week; no target number until a baseline exists |
| Queries per article | Distinct queries with ≥ 1 impression | GSC | Rising; new queries reveal content gaps |
| Crawl health | Broken links, orphans, noindex leaks | `seo-link-check.cjs` after every build | 0 broken, 0 orphan articles |
| Technical validity | Duplicate titles/descriptions, H1 count, JSON-LD errors | `seo-audit-html.cjs`, Rich Results Test | 0 errors |

### Lagging indicators (weeks 6–13)

| KPI | Definition | Source |
| --- | --- | --- |
| Average position for the 10 primary keywords | GSC position for the exact query on its target URL | GSC (query + page filter) |
| Organic clicks to articles and service pages | Clicks from Google, by URL | GSC |
| CTR by URL | Clicks ÷ impressions; flag URLs with ≥ 500 impressions and CTR under 1% | GSC |
| Organic engaged sessions | GA4 sessions, default channel group = Organic Search | GA4 |
| CTA clicks from organic | `book_strategy_call_click` and other CTA events where session source is organic, by `cta_location` | GA4 |
| Booked calls from content | Calendly bookings with `utm_source=therapidrevenue.in` and `utm_medium=blog` or `service` | Calendly export |
| Qualified leads | Calls matching the ICP (₹3L–₹50L monthly revenue) | Founder's call notes |
| Offer mix | Calls by offer interest (₹9,999 fix / Growth Partnership / 12-week programme) | Founder's call notes |

The business outcome is qualified calls, not traffic. A page with few visits that produces calls is
working; a page with traffic and no CTA clicks needs its CTA or intent fixed.

## 3. Primary keyword tracking sheet

Record weekly from Search Console (Performance → Query contains → Page). "—" means no data yet.

| # | Keyword | Target URL | Status | Wk 0 pos | Wk 4 pos | Wk 8 pos | Wk 13 pos | Impr. (last 28 d) | Clicks (last 28 d) |
| - | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | reduce RTO | /blog/reduce-rto-ecommerce-india | Published | — | | | | | |
| 2 | Meta ads ROAS dropping | /blog/meta-ads-roas-dropping | Published | — | | | | | |
| 3 | COD verification | /blog/cod-order-verification | Published | — | | | | | |
| 4 | Meta ads for clothing brands | /blog/meta-ads-for-clothing-brands | Published | — | | | | | |
| 5 | break-even ROAS | /blog/break-even-roas | Published | — | | | | | |
| 6 | D2C unit economics | /blog/contribution-margin-guide-ecommerce | Published | — | | | | | |
| 7 | D2C growth consultant | /services/ecommerce-growth-consulting | Published | — | | | | | |
| 8 | how to scale Meta ads | /blog/scale-meta-ads-profitably | Published | — | | | | | |
| 9 | performance marketing agency for D2C brands | /services/performance-marketing | Published | — | | | | | |
| 10 | Shopify CRO | /blog/shopify-conversion-optimization | Published | — | | | | | |

Week 0 is the week the URL is deployed, not the date of this document.

## 4. Milestones (realistic, not promised)

| By | Expect | If not |
| --- | --- | --- |
| Week 2 after deploy | GSC verified, sitemap submitted by the owner, published articles discovered | Check robots, sitemap, canonical; use URL Inspection |
| Week 4 | Published articles indexed; first impressions on long-tail variants | Improve internal links to the URL; check for duplicate intent |
| Week 8 | Impressions on most primary keywords; first organic CTA clicks | Rewrite titles/descriptions for low-CTR URLs; expand answers |
| Week 13 | Movement into the top 20 for lower-competition keywords (break-even ROAS, COD verification, NDR); first attributable booked call | Re-check intent against the live SERP; add sources, examples, FAQs |

Competitive head terms (performance marketing agency, Shopify CRO) may take longer than 90 days.
These are expectations for planning, not commitments.

## 5. Attribution set-up (owner actions)

1. Verify the Domain property in Search Console and submit `https://www.therapidrevenue.in/sitemap.xml`.
2. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` as a Cloudflare build variable and redeploy (with approval); in GA4 mark
   `book_strategy_call_click` as a key event.
3. In Calendly, enable UTM tracking on the event type so bookings keep `utm_*` parameters; export
   monthly.
4. Ask "Which article or page brought you here?" in the Calendly booking questions (optional, but it
   is the most reliable signal at low volumes).

## 6. Decision rules

- **Impressions but CTR under 1% (≥ 500 impressions in 28 days):** rewrite `seoTitle` and
  `metaDescription`; do not change the URL.
- **Ranking 8–20 for the primary keyword:** add depth (a missing sub-question from "People also
  ask"), a worked example, and 2–3 internal links from strong pages.
- **Two URLs getting impressions for the same query:** consolidate (merge and 308 redirect) or
  sharpen each page's intent.
- **Traffic but no CTA clicks:** check offer fit for the cluster (`docs/seo/CLAUDE.md` §7) and the
  CTA placement.
- **No impressions after 8 weeks:** confirm indexing, then check whether the query has real demand
  (autocomplete, SERP) before investing more.

Reporting cadence and templates: `docs/seo/seo-reporting-template.md`.
