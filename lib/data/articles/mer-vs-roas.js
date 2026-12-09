// Spoke: Meta Ads & ROAS cluster (rewrite of the 2025 article). Primary keyword: MER vs ROAS.
export default {
  slug: 'mer-vs-roas',
  title: 'MER vs ROAS: Which Number Should a D2C Founder Trust?',
  seoTitle: 'MER vs ROAS (Blended ROAS) for D2C Brands in India',
  metaDescription: 'MER vs ROAS explained: platform ROAS, blended ROAS and MER on delivered revenue, with formulas and an Indian COD example showing why the numbers disagree.',
  keyword: 'MER vs ROAS',
  secondaryKeywords: ['blended roas', 'blended roas formula', 'blended roas vs roas', 'mer marketing'],
  category: 'Meta Ads & ROAS',
  cluster: 'meta-roas',
  status: 'published',
  date: 'May 2025',
  updated: '2026-12-09',
  author: 'rapid-revenue',
  reviewStatus: 'Rewritten 2026-12-09; awaiting founder fact check',
  offer: 'growth-partnership',
  cta: 'Book a D2C growth strategy call',
  excerpt: 'Platform ROAS tells you what Meta thinks it earned. MER on delivered revenue tells you what your business earned. Use both, for different decisions.',
  answer: 'ROAS is revenue a single ad platform attributes to itself divided by spend on that platform. MER (marketing efficiency ratio, also called blended ROAS) is total revenue divided by total marketing spend across all channels. Use platform ROAS to compare campaigns and creatives inside one platform; use MER, ideally on delivered revenue after RTO, to decide whether marketing is profitable.',
  body: `## The two formulas

**ROAS (platform) = revenue attributed by the platform ÷ spend on that platform**

**MER (blended ROAS) = total revenue ÷ total marketing spend**

ROAS is a channel metric. MER is a business metric. They answer different questions, so you need both.

## Why they disagree

- **Attribution overlap.** Meta, Google and your email tool can all claim the same order. Add up platform-reported revenue and it is often more than your Shopify total.
- **Attribution windows and settings.** Changing the click or view window changes reported ROAS without changing sales.
- **Organic and repeat sales.** MER includes revenue from returning customers and word of mouth that no platform claims.
- **RTO (India-specific).** Platforms count a COD purchase when it is placed. Some of those orders are never delivered.

## Use delivered revenue for MER

For a COD-heavy brand, the most honest version is:

**Delivered MER = delivered revenue ÷ total marketing spend**

> **Illustrative example (invented round numbers), one month:**

| Metric | Value |
| --- | --- |
| Meta spend | ₹3,00,000 |
| Google spend | ₹50,000 |
| Revenue Meta attributes to itself | ₹9,00,000 (ROAS 3.0x) |
| Revenue Google attributes to itself | ₹2,00,000 (ROAS 4.0x) |
| Shopify revenue (all orders placed) | ₹10,00,000 |
| Delivered revenue after 22% RTO | ₹7,80,000 |
| **Blended MER (placed)** | **2.86x** |
| **Delivered MER** | **2.23x** |

The platforms report 3.0x and 4.0x. The business earned 2.23x on delivered revenue. Whether that is profitable depends on your [break-even ROAS](/blog/break-even-roas): if it is 2.4x, this month lost money even though every dashboard looked healthy.

## Which number for which decision

| Decision | Use |
| --- | --- |
| Which creative, ad set or campaign to scale or pause | Platform ROAS / cost per purchase (same attribution setting over time) |
| Whether total marketing spend is profitable | Delivered MER vs break-even |
| How much to spend next month | Delivered MER trend and contribution margin |
| Whether a new channel adds anything | Change in total MER and new-customer revenue when you switch it on or off |

## Common mistakes

- **Setting the agency's target on platform ROAS only.** It rewards claiming credit, not growing profit.
- **Ignoring new vs returning customers.** A rising MER can hide falling acquisition if repeat revenue is growing. Track new-customer revenue separately where you can.
- **Comparing MER across months with different RTO.** Use delivered revenue so a bad RTO month doesn't look like a good marketing month.

If your platform ROAS and MER have started to diverge sharply, work through the [ROAS diagnosis guide](/blog/meta-ads-roas-dropping), and use the [contribution margin guide](/blog/contribution-margin-guide-ecommerce) to turn MER into a profit target.`,
  faqs: [
    { q: 'Is blended ROAS the same as MER?', a: 'In practice, yes. Both divide total revenue by total marketing spend across channels. Some teams use blended ROAS for paid-media spend only and MER for all marketing costs; define it once and use it consistently.' },
    { q: 'What is a good MER for a D2C brand?', a: 'A good MER is above your break-even level, which is set by your contribution margin before marketing. Calculate it from your own costs rather than using a generic benchmark.' },
    { q: 'Should I stop using platform ROAS?', a: 'No. Platform ROAS is still the best way to compare campaigns and creatives within one platform. Just don’t use it alone to judge whether marketing is profitable.' },
  ],
  sources: [],
}
