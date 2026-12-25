# 90-Day SEO Plan (Dec 2026 – Mar 2027)

Start date: the day this branch is approved and deployed (call it **Day 0**). No ranking, traffic or lead outcome is guaranteed; targets below are *process* targets plus directional KPIs to review, not promises.

This plan replaces the 24-article list in `CONTENT_ROADMAP_90_DAYS.md` (kept for history); article ideas from it are merged into `content-roadmap.csv`.

## Before Day 0 (blocking)

| Task | Owner | Why |
| --- | --- | --- |
| Fix the Anti-RTO CTA (`/are` 404) and Sprint CTA (`lp1` NXDOMAIN) or remove those buttons | Owner | RTO content will send traffic to these pages |
| Decide on the six unverified `/case-studies/*` and home statistics (audit A1, A2) | Owner | Biggest trust risk on the domain |
| Founder fact-check of the 13 new articles (published 2026-12-09 at the owner’s request without a review); correct anything wrong and only then set `reviewedBy` | Owner | They go live, indexable, when PR 3 is merged |
| Turn on Cloudflare **Always Use HTTPS** | Owner | `http://www` returns 200 |
| Verify Search Console (Domain property) and add GA4 Measurement ID as a Cloudflare build variable | Owner | Without these nothing is measurable |
| Record baselines in `seo-reporting-template.md` | Claude/owner | Needed for every later comparison |

## Month 1 (Days 0–30): publish the core and get indexed

- **Week 1:** deploy (with approval). Submit `sitemap.xml` in Search Console; request indexing for the 5 rewritten pillars, 2 service pages and the 13 new articles (URL Inspection → Request indexing). Check `site:www.therapidrevenue.in/blog` after 7 days.
- **Week 1–2:** fact-check the 13 new articles in this order (highest-value first): break-even ROAS → Meta ROAS dropping → COD verification → Meta ads for clothing brands → RTO meaning → COD vs prepaid → CAC → creative testing → account structure → dashboard → NDR → courier allocation → Shopify checkout. They were all published on 2026-12-09 at the owner’s request.
- **Week 2:** founder adds first-hand notes where he genuinely has them (an "In practice" paragraph per pillar) and, only then, is set as author or reviewer.
- **Week 3:** fix Anti-RTO page content claims ("30–50% in 90 days" FAQ) and link it back from the RTO pillar once its CTA works.
- **Week 4:** first monthly report. Expect impressions to appear before clicks; judge indexing coverage, not traffic.
- **Off-site (legitimate only):** claim/complete Google Business Profile if the Bengaluru location is a real service location; one verified directory listing (Clutch or DesignRush); founder posts each pillar on LinkedIn with a genuine takeaway (no engagement pods, no paid links).

## Month 2 (Days 31–60): fill the clusters, start CTR work

- Write and review 6 roadmap pieces: Meta ads for skincare brands, Meta vs Shopify attribution, address/pin-code quality, WhatsApp COD confirmation templates, LTV for young brands, repeat purchase rate.
- Extend `/calculator` with an RTO-adjusted break-even ROAS mode (roadmap #27).
- GSC: for queries with impressions and position 8–20, improve the matching section (answer-first paragraph, table, FAQ) rather than writing a new page.
- For pages with position ≤ 10 and CTR below ~2%, test a new title/description (one change per page per 4 weeks; log it in `content-inventory.csv`).

## Month 3 (Days 61–90): consolidate and prove

- Publish 4–6 more roadmap pieces (cash flow, discount maths, PDP checklist, trust signals, Profit Engineering vs performance marketing, Advantage+).
- Publish the verified case study if approvals exist; link it from the RTO and ROAS pillars.
- Cannibalisation review: if `/blog/profitable-scaling-ecommerce` and `/blog/ecommerce-scaling-checklist` share queries in GSC, merge into the checklist and 301 the other (requires a redirect in `next.config.js`).
- Refresh any pillar whose facts changed (Meta attribution, courier pricing).
- 90-day review against `seo-measurement-framework.md`; reset priorities using real GSC data (replace qualitative demand estimates in `top-10-keywords.md`).

## Weekly rhythm (60–90 minutes)

1. GSC: impressions, clicks, CTR, average position for the 10 primary keywords and their URLs.
2. GA4: organic sessions to `/blog/*` and `/services/*`; `book_strategy_call_click` from organic landing pages.
3. One improvement: update one section or publish one approved article.
4. Log in `content-inventory.csv` (last meaningful update, notes).

## Directional KPIs to review at Day 90 (not guarantees)

- All approved pages indexed (target: 100% of sitemap URLs "Indexed").
- Non-zero impressions for all 10 primary keywords; at least some long-tail queries per cluster in positions 1–20.
- Organic `book_strategy_call_click` events attributed to blog/service landing pages.
- Qualified organic leads (ICP: ₹3–50L/month revenue) logged in the CRM/sheet with "organic" as source.
