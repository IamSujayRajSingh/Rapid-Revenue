# Topical Authority Map

Updated 2026-12-09. One primary keyword = one URL. Clusters are grouped by the founder's problem, not by marketing channel, because that is how the ICP searches ("my ROAS dropped", "RTO is killing margin") and how Rapid Revenue sells (Profit Engineering™ pillars).

```
                                 /framework  (Profit Engineering™ — brand/entity hub)
                                      │
     ┌──────────────────┬─────────────┼───────────────────┬────────────────────┐
     ▼                  ▼             ▼                   ▼                    ▼
  C1 RTO & COD     C2 Meta Ads     C3 Unit economics   C4 Conversion       C5 Commercial
  (Profit Eng.)    & ROAS          & profitability     & Shopify           (services, founder)
                   (Scale Eng.)    (Profit Eng.)       (Conversion Eng.)
```

Status key: **LIVE** = existing URL (rewritten here if marked), **NEW** = written in this branch and published on 2026-12-09 at the owner’s request (not yet fact-checked by the founder), **ROADMAP** = planned.

## C1 — RTO & COD (pillar: `/blog/reduce-rto-ecommerce-india`)

Framework pillar: Profit Engineering™ (with Conversion Engineering™ for checkout). Offer: **Single Problem Fix (₹9,999)** → escalate to Growth Partnership when RTO is one of several leaks.

| Page | Role | Primary keyword | Status |
| --- | --- | --- | --- |
| `/blog/reduce-rto-ecommerce-india` | **Pillar** | how to reduce RTO in ecommerce | LIVE, rewritten |
| `/blog/cod-order-verification` | Primary spoke | COD verification | NEW |
| `/blog/rto-meaning-ecommerce` | Spoke (definitions, rates, cost) | RTO meaning in ecommerce / average RTO rate | NEW |
| `/blog/cod-vs-prepaid-economics` | Spoke | COD vs prepaid / reduce RTO by prepaid discount | NEW |
| `/blog/ndr-management-ecommerce` | Spoke | NDR management | NEW |
| `/blog/courier-allocation-rto` | Spoke | courier allocation | NEW |
| `/anti-rto` | Product page (CTA broken — fix first) | Anti-RTO Engine | LIVE |
| Pin-code serviceability and address quality | Spoke | address verification ecommerce | ROADMAP |
| WhatsApp order-confirmation scripts (template) | Resource | cod confirmation message template | ROADMAP |
| RTO cost calculator | Tool (extend `/calculator`) | rto cost calculator | ROADMAP |

## C2 — Meta Ads & ROAS (pillar: `/blog/meta-ads-roas-dropping`)

Framework pillars: Messaging + Scale Engineering™. Offer: **Single Problem Fix** for a diagnosis; **Growth Partnership** for ongoing management.

| Page | Role | Primary keyword | Status |
| --- | --- | --- | --- |
| `/blog/meta-ads-roas-dropping` | **Pillar** | Meta ads ROAS dropping | NEW |
| `/blog/scale-meta-ads-profitably` | Primary spoke | how to scale Meta ads | LIVE, rewritten |
| `/blog/meta-ads-for-clothing-brands` | Primary spoke (category) | Meta ads for clothing brands | NEW |
| `/blog/mer-vs-roas` | Spoke | MER vs ROAS / blended ROAS | LIVE, rewritten |
| `/blog/meta-ads-creative-testing` | Spoke | Meta ads creative testing / creative fatigue | NEW |
| `/blog/meta-ads-account-structure-small-budget` | Spoke | Meta ads account structure | NEW |
| `/services/meta-ads-management` | Commercial | Meta ads agency for ecommerce | LIVE |
| Meta ads for skincare brands | Spoke (category) | meta ads skincare | ROADMAP |
| Attribution settings and Meta vs Shopify numbers | Spoke | meta ads vs shopify sales mismatch | ROADMAP |
| Advantage+ shopping for small Indian brands | Spoke | advantage plus shopping campaign | ROADMAP |
| Meta Pixel + Conversions API on Shopify | Spoke | meta conversions api shopify | ROADMAP |

## C3 — Unit economics & profitability (pillar: `/blog/contribution-margin-guide-ecommerce`)

Framework pillar: Profit Engineering™. Offer: **12-Week Founder Consultation Program** for strategic founders; Single Problem Fix for a one-off margin audit.

| Page | Role | Primary keyword | Status |
| --- | --- | --- | --- |
| `/blog/contribution-margin-guide-ecommerce` | **Pillar** | D2C unit economics (CM1/CM2/CM3) | LIVE, rewritten |
| `/blog/break-even-roas` | Primary spoke | break-even ROAS | NEW |
| `/blog/reduce-customer-acquisition-cost-d2c` | Spoke | how to reduce CAC (D2C) | NEW |
| `/blog/d2c-metrics-dashboard` | Spoke | D2C weekly metrics dashboard | NEW |
| `/blog/why-d2c-brands-dont-have-traffic-problem` | Spoke | D2C profitability | LIVE (claims fixed) |
| `/blog/profitable-scaling-ecommerce` | Spoke | profitable scaling | LIVE (merge candidate) |
| `/blog/ecommerce-scaling-checklist` | Spoke | how to scale D2C brands | LIVE |
| `/calculator` | Tool | ecommerce profitability calculator | LIVE |
| LTV for a young D2C brand | Spoke | ltv cac ratio for ecommerce | ROADMAP |
| D2C cash flow and working capital | Spoke | d2c cash flow | ROADMAP |
| Discounts vs margin (sale maths) | Spoke | discount strategy d2c | ROADMAP |

## C4 — Conversion & Shopify (pillar: `/blog/shopify-conversion-optimization`)

Framework pillars: Psychology + Conversion Engineering™. Offer: **Single Problem Fix**; commercial queries → `/services/conversion-rate-optimization`.

| Page | Role | Primary keyword | Status |
| --- | --- | --- | --- |
| `/blog/shopify-conversion-optimization` | **Pillar** | Shopify conversion rate optimization | LIVE, rewritten |
| `/blog/shopify-checkout-optimization-india` | Spoke | Shopify checkout optimization India | NEW |
| `/blog/increase-aov-ecommerce` | Spoke | increase AOV ecommerce | LIVE |
| Product page checklist for Indian shoppers | Spoke | product page optimization | ROADMAP |
| Trust signals for an unknown Indian brand | Spoke | build trust ecommerce india | ROADMAP |
| Repeat purchase rate for D2C | Spoke (retention) | repeat purchase rate | ROADMAP |

## C5 — Commercial and entity pages

| Page | Primary keyword | Status |
| --- | --- | --- |
| `/services/performance-marketing` | performance marketing agency for D2C brands | LIVE, rewritten |
| `/services/ecommerce-growth-consulting` | D2C growth consultant | LIVE, rewritten |
| `/framework` | Profit Engineering | LIVE (canonical for the brand term) |
| `/blog/profit-engineering-framework` | "Profit Engineering explained" (long-form) | LIVE — must link to `/framework`; do not re-optimise for the head term |
| `/founder` | Sujay Raj Singh | LIVE |

## Linking rules (enforced by `lib/data/clusters.js` and the article template)

1. Every spoke links to its pillar in the body **and** via the automatic "Part of the … guide" box.
2. Every pillar lists all *published* spokes (automatic) and links to at least one commercial page.
3. Each article ends with exactly one offer CTA matched to its cluster (`lib/data/offers.js`).
4. Draft pages are never linked from published pages: the body renderer turns links to drafts into plain text until the draft is published, so publishing a draft activates its inbound links automatically.
5. Anchor text describes the destination ("COD verification flow", "break-even ROAS"), never "click here"; avoid repeating the same exact-match anchor more than once per page.
6. Case studies under `/case-studies/*` are not linked from new content until verified (audit A1).
