# Keyword-to-Page Mapping

Seed keywords from the owner's brief. **No search volume, difficulty or ranking data was available or invented.** Validate with Google Search Console (Performance → Queries) after 4–8 weeks of data.

Intent: **Nav** navigational/brand, **Info** informational, **Comm** commercial investigation, **Trans** transactional.

## Entity and brand

| URL | Primary topic | Intent | Supporting keywords | Title (2026-11-30) | Next improvement |
| --- | --- | --- | --- | --- | --- |
| `/` | Rapid Revenue brand | Nav / Comm | Rapid Revenue, D2C growth agency India, D2C marketing agency India | Rapid Revenue \| D2C Growth & Profit Engineering Company in India | Replace unverified hero stats with documented figures; consider server-rendered hero for LCP |
| `/about` | What Rapid Revenue is | Nav / Info | what is Rapid Revenue, Rapid Revenue founder | About Rapid Revenue \| D2C Growth & Profit Engineering Company | Owner to verify "hundreds of D2C brands" copy |
| `/founder` | Sujay Raj Singh | Nav | Sujay Raj Singh, Sujay Raj Singh Rapid Revenue, Rapid Revenue founder, D2C growth strategist India, D2C business consultant India, ecommerce growth consultant India, Profit Engineering specialist | Sujay Raj Singh \| Co-Founder of Rapid Revenue & D2C Growth Strategist | Add verified media, talks or LinkedIn articles as they exist |
| `/framework` | Profit Engineering | Info / Nav | Profit Engineering, Rapid Revenue Profit Engineering, Psychology/Messaging/Conversion Engineering | Profit Engineering™ Framework for Profitable D2C Growth | Worked example per pillar |
| `/scale-engineering` | Scale Engineering | Info | Scale Engineering, scaling D2C ad spend | Scale Engineering™: Scaling D2C Ad Spend Profitably | Expand thin content (5 short items) |
| `/philosophy` | Beliefs | Info | profit vs revenue | Our Philosophy: Revenue Can Lie, Profit Tells the Truth | Low priority |
| `/anti-rto` | Anti-RTO Engine | Comm / Trans | Anti-RTO Engine, RTO reduction services | Anti-RTO Engine™: Reduce Return-to-Origin (RTO) Losses | **Fix broken CTA**; verify "30–50% in 90 days" FAQ claim |

## Commercial (services)

| URL | Primary keyword | Intent | Supporting |
| --- | --- | --- | --- |
| `/services` | D2C growth services | Comm | ecommerce performance marketing agency |
| `/services/meta-ads-management` | Meta Ads agency for D2C brands | Comm | Meta ads management India; why ROAS fluctuates; ROAS vs MER (FAQ) |
| `/services/google-ads-management` | Google Ads for ecommerce | Comm | Shopping, PMax |
| `/services/performance-marketing` | ecommerce performance marketing agency | Comm | blended MER |
| `/services/ecommerce-growth-consulting` | D2C growth consulting | Comm | ecommerce profitability consulting, D2C consulting cost (FAQ) |
| `/services/conversion-rate-optimization` | ecommerce CRO agency India | Comm | Shopify conversion optimization agency |
| `/services/landing-page-optimization` | landing page optimization | Comm | – |
| `/services/shopify-development` | Shopify development agency | Comm | Shopify growth |
| `/services/retention-marketing` | ecommerce retention marketing | Comm | customer retention, LTV |
| `/services/email-marketing`, `/marketing-automation`, `/sales-funnel-development` | channel-specific | Comm | – |
| `/services/marketplace-growth`, `/amazon-growth`, `/flipkart-growth` | marketplace growth | Comm | – |
| `/industries/<category>` (7) | D2C growth for <category> brands | Comm | category problems |

**Cannibalisation watch:** `/services/performance-marketing` vs `/services/meta-ads-management` (keep the former cross-channel/MER, the latter Meta-specific). `/blog/profit-engineering-framework` vs `/framework`: the blog article should target "Profit Engineering explained / guide" and link to `/framework` as the canonical definition; consider consolidating if both rank for "profit engineering".

## Informational (blog)

| Seed keyword | Existing page | Status |
| --- | --- | --- |
| How to reduce RTO in ecommerce | `/blog/reduce-rto-ecommerce-india` | Exists |
| How to scale Meta Ads profitably | `/blog/scale-meta-ads-profitably` | Exists |
| How to calculate contribution margin | `/blog/contribution-margin-guide-ecommerce` | Exists; add a worked ₹ example table |
| ROAS vs MER | `/blog/mer-vs-roas` | Exists |
| How to improve Shopify conversion rate | `/blog/shopify-conversion-optimization` | Exists |
| How to increase ecommerce AOV | `/blog/increase-aov-ecommerce` | Exists |
| How to improve D2C profitability | `/blog/why-d2c-brands-dont-have-traffic-problem`, `/framework` | Partial |
| How to reduce ecommerce CAC | — | Gap (roadmap) |
| How to improve customer retention | — | Gap (roadmap) |
| How to scale a D2C brand in India | `/blog/ecommerce-scaling-checklist`, `/blog/profitable-scaling-ecommerce` | Partial |

## Current metadata of remaining pages

Every page's current title and description can be listed with `node scripts/seo-audit-html.cjs .` (see `SEO_MONITORING_GUIDE.md`). All indexable pages have unique values (verified 2026-11-30).
