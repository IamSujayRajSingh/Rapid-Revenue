// Pillar: Meta Ads & ROAS cluster. Primary keyword: Meta ads ROAS dropping.
export default {
  slug: 'meta-ads-roas-dropping',
  title: 'Why Your Meta Ads ROAS Is Dropping (and How to Diagnose It)',
  seoTitle: 'Meta Ads ROAS Dropping? A Diagnosis Guide for D2C',
  metaDescription: 'Meta ROAS dropped? Diagnose it in the right order: tracking, attribution, site conversion, creative fatigue, auction costs and RTO. Built for Indian D2C brands.',
  keyword: 'Meta ads ROAS dropping',
  secondaryKeywords: ['why is my meta roas dropping', 'how to improve roas in meta ads', 'how to improve roas', 'meta ads roas reddit'],
  category: 'Meta Ads & ROAS',
  cluster: 'meta-roas',
  status: 'published',
  published: '2026-12-09',
  author: 'rapid-revenue',
  reviewStatus: 'Published 2026-12-09 at the owner’s request; not yet fact-checked by the founder',
  excerpt: 'When ROAS crashes, most founders change five things at once and learn nothing. Diagnose in this order instead.',
  answer: 'Meta ROAS usually drops for one of six reasons: broken tracking, an attribution or reporting change, a fall in website conversion rate, creative fatigue, rising auction costs (CPM), or (for COD-heavy Indian brands) more orders that never get delivered. Check them in that order, using data from Ads Manager, Shopify and your shipping panel, and change one thing at a time.',
  body: `## First: is ROAS really down?

Before you touch the account, check whether the business is actually doing worse or only the dashboard is.

| Check | Where | What it tells you |
| --- | --- | --- |
| Shopify orders and revenue for the same days | Shopify analytics | If Shopify is flat but Meta-reported purchases fell, it is likely tracking or attribution |
| Delivered revenue (after RTO) | Shipping panel | If delivered revenue fell more than placed revenue, it is RTO, not ads |
| Total ad spend ÷ total revenue (MER) | Your own sheet | If MER is stable, the platform is just crediting itself differently |

If you only look at one number, look at **MER on delivered revenue**. It is explained in [MER vs ROAS](/blog/mer-vs-roas).

## The diagnosis order

Work top to bottom. Each step either explains the drop or rules a cause out.

### 1. Tracking broke

Signs: purchases in Ads Manager fall sharply overnight while Shopify orders don't; Events Manager shows warnings; a theme, checkout app or domain change happened recently.

Fix: test a purchase end to end, check the Pixel and Conversions API connection in Events Manager, and check whether a new checkout app (common in India for COD and one-click checkout) is passing purchase events. Don't optimise anything while measurement is broken; you can't judge the result.

### 2. Attribution or reporting changed

Signs: reported ROAS drops but Shopify revenue and MER don't. Meta has changed attribution and reporting behaviour more than once, and agencies documented a visible drop in reported ROAS after a 2026 change to click attribution without a matching change in sales.

Fix: compare like with like (same attribution setting across periods), and set targets on MER and delivered revenue so a reporting change doesn't trigger panic.

### 3. Website conversion rate fell

Signs: clicks and click-through rate are steady, but purchases per click fall. Look for a site speed regression, an app that broke the product page, an out-of-stock bestseller, a price change, a new shipping fee or a broken COD option.

Fix the page before the ads. The [Shopify conversion guide](/blog/shopify-conversion-optimization) has a step-by-step funnel check.

### 4. Creative fatigue

Signs: frequency rising, click-through rate falling on your top ads over two to four weeks, cost per purchase rising on the same ads while new ads perform fine.

Fix: launch new concepts, not just new versions of the same video. The [creative testing framework](/blog/meta-ads-creative-testing) shows how much new creative a ₹1–5 lakh/month account needs.

### 5. Auction costs rose

Signs: CPM up across most campaigns at once, often during festive season (Diwali, big sale events) or when large advertisers flood your audience.

Fix: protect margin rather than chasing your old ROAS. Lower budgets on weak ad sets, keep winners, and plan creative and offers ahead of known peaks. Compare against your [break-even ROAS](/blog/break-even-roas) to know how far ROAS can fall before you are losing money.

### 6. You changed something (learning reset)

Signs: performance fell right after a big budget increase, new ad sets, audience edits or bid changes.

Fix: undo or wait. Scale in steps rather than jumps, and consolidate ad sets so each gets enough conversions to stabilise; see [account structure for small budgets](/blog/meta-ads-account-structure-small-budget) and [how to scale Meta ads](/blog/scale-meta-ads-profitably).

## The India-specific cause: RTO-inflated purchases

Meta counts a COD order as a purchase the moment it is placed. If your RTO rises from 15% to 25%, platform ROAS may not move at all while your delivered ROAS falls by more than a tenth.

The reverse also happens: if Meta starts finding more low-intent COD buyers (for example after a broad-targeting change or a "COD available" creative), reported purchases can rise while delivered orders don't.

Check RTO and cancellation rates **by campaign** before you decide a campaign is your best performer. The [RTO playbook](/blog/reduce-rto-ecommerce-india) covers how.

## A one-page triage sheet

| Question | If yes | Next step |
| --- | --- | --- |
| Shopify revenue fell less than Meta revenue? | Tracking or attribution | Steps 1–2 |
| CTR steady, conversion rate down? | Site or offer | Step 3 |
| Frequency up, CTR down on top ads? | Creative fatigue | Step 4 |
| CPM up across campaigns? | Auction pressure | Step 5 |
| Drop started the day you edited the account? | Learning reset | Step 6 |
| Placed orders steady, delivered orders down? | RTO | RTO playbook |

## What not to do

- **Change five things at once.** You will not know which change worked.
- **Turn off everything that had a bad three days.** Daily ROAS is noisy at small budgets; look at 7-day trends.
- **Chase platform ROAS while delivered revenue falls.** You can "improve ROAS" by buying more orders that never deliver.

{{case-note}}

## When to get help

If you have worked through the list and still can't explain the drop, an outside diagnosis of the account, the site and the delivery data together usually finds it faster than another week of guessing.`,
  faqs: [
    { q: 'Why did my Meta ROAS drop suddenly overnight?', a: 'A sudden overnight drop is most often tracking (a broken pixel or checkout integration), an attribution or reporting change, or a big edit that reset learning. Compare with Shopify orders for the same days before changing campaigns.' },
    { q: 'What is a good ROAS for Meta ads in India?', a: 'A good ROAS is one above your break-even ROAS, which depends on your contribution margin and RTO. Generic benchmarks are misleading because margins differ widely between categories and between COD-heavy and prepaid-heavy brands.' },
    { q: 'How long should I wait before reacting to a ROAS drop?', a: 'For small accounts, judge trends over about seven days rather than single days, unless the drop is extreme and coincides with a tracking or site issue, in which case fix the issue immediately.' },
  ],
  sources: [
    { label: 'Common Thread Collective: Why your Meta ROAS dropped overnight', url: 'https://commonthreadco.com/blogs/coachs-corner/why-your-meta-roas-dropped-overnight', note: 'Analysis of a 2026 click-attribution change (US agency sample).' },
    { label: 'Meta Business Help Center', url: 'https://www.facebook.com/business/help', note: 'Official documentation for Events Manager, attribution settings and the learning phase.' },
  ],
}
