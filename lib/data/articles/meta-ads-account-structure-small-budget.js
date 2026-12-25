// Spoke: Meta Ads & ROAS cluster. Primary keyword: Meta ads account structure.
export default {
  slug: 'meta-ads-account-structure-small-budget',
  title: 'Meta Ads Account Structure for ₹1–5 Lakh Monthly Budgets',
  seoTitle: 'Meta Ads Account Structure for Small D2C Budgets',
  metaDescription: 'How to structure a Meta ads account on ₹1–5 lakh a month so ad sets get enough conversions to learn: campaign count, ad set maths and testing setup.',
  keyword: 'Meta ads account structure',
  secondaryKeywords: ['meta ads learning phase', 'meta ads stuck in learning phase', 'meta ads budget india', 'advantage plus shopping campaign'],
  category: 'Meta Ads & ROAS',
  cluster: 'meta-roas',
  status: 'published',
  published: '2026-12-09',
  author: 'rapid-revenue',
  reviewStatus: 'Published 2026-12-09 at the owner’s request; not yet fact-checked by the founder',
  cta: 'Fix your ROAS problem',
  excerpt: 'Most small accounts have too many ad sets for their budget. Here is how to work out how many you can actually afford.',
  answer: 'On a ₹1–5 lakh monthly budget, keep a Meta account simple: one scaling campaign with a small number of ad sets, one testing campaign for new creative, and optional retargeting only if it adds incremental sales. The number of ad sets you can run is limited by how many purchases each needs to stabilise, roughly your weekly purchases divided by the conversions each ad set needs to exit learning.',
  body: `## The problem with "one ad set per audience"

Many small accounts are built like large ones: separate ad sets for every interest, lookalike and age band, plus several retargeting layers. Each ad set gets a few purchases a week, never stabilises, and shows "Learning limited".

The constraint is maths, not strategy.

## How many ad sets can you afford?

Meta's delivery system learns from conversion events in each ad set. Its guidance has for a long time been about 50 optimisation events per ad set in a 7-day window to exit the learning phase, though the threshold has changed over time for some objectives. Check the current figure in Meta's Help Center.

**Ad sets you can support ≈ weekly purchases ÷ events needed per ad set**

> **Illustrative example (invented round numbers):**

| Monthly budget | Daily budget | Cost per purchase | Purchases / week | Ad sets at ~50 events/week |
| --- | --- | --- | --- | --- |
| ₹1,00,000 | ≈ ₹3,300 | ₹500 | ≈ 46 | about 1 |
| ₹2,50,000 | ≈ ₹8,200 | ₹500 | ≈ 115 | about 2 |
| ₹5,00,000 | ≈ ₹16,400 | ₹500 | ≈ 230 | about 4–5 |

If your account has ten ad sets on ₹1 lakh a month, most of them can never learn properly.

## A simple structure that works on small budgets

| Campaign | Purpose | Budget share (starting point) | Notes |
| --- | --- | --- | --- |
| Scaling (sales objective) | Spend on proven ads | 70–80% | Broad or lightly targeted; few ad sets; campaign budget on |
| Testing | Find new winning creative | 15–25% | Fixed budget per test; see [creative testing](/blog/meta-ads-creative-testing) |
| Retargeting (optional) | Recover recent visitors and cart abandoners | 0–10% | Keep only if it adds sales your scaling campaign wouldn't get anyway |

Advantage+ shopping campaigns can replace a manual scaling campaign once you have steady purchase data. They work best with plenty of creative and a catalogue with clear winners. For COD-heavy brands, watch RTO by campaign: automated campaigns optimise for placed purchases, not delivered ones.

## Rules that keep the account stable

- **Fewer, bigger ad sets.** Consolidate similar audiences.
- **Let creative do the targeting.** Different angles reach different buyers inside a broad audience.
- **Don't edit live ad sets daily.** Significant edits can restart learning.
- **Move winners, don't duplicate endlessly.** Promote proven ads from testing into the scaling campaign.
- **Exclude purchasers where it makes sense,** so prospecting money goes to new customers.

## Signs your structure is the problem

- Most ad sets show "Learning limited"
- Cost per purchase swings wildly day to day
- Your best ads have spent very little because budget is split across too many ad sets

If ROAS has already fallen, structure is only one possible cause; run through the [ROAS diagnosis guide](/blog/meta-ads-roas-dropping) before rebuilding the account. When the structure is stable and profitable, [scale it in steps](/blog/scale-meta-ads-profitably).`,
  faqs: [
    { q: 'How many ad sets should a small Meta account have?', a: 'Roughly as many as your weekly purchases can support: weekly purchases divided by the conversions each ad set needs to stabilise. On ₹1 lakh a month that is often just one or two.' },
    { q: 'What does Learning limited mean in Meta ads?', a: 'It means Meta predicts the ad set will not get enough optimisation events to exit the learning phase. Consolidating ad sets, raising the budget on fewer ad sets or optimising for a more frequent event can help.' },
    { q: 'Should small brands use Advantage+ shopping campaigns?', a: 'They can work well once the account has steady purchase data and enough creative. COD-heavy brands should check RTO and delivered revenue by campaign, because automation optimises for placed purchases.' },
  ],
  sources: [
    { label: 'Meta Business Help Center: the learning phase', url: 'https://www.facebook.com/business/help', note: 'Search “About the learning phase” for the current threshold.' },
    { label: 'Jon Loomer: Is the learning phase 10 or 50 events?', url: 'https://www.jonloomer.com/learning-phase/', note: 'Third-party history of changes to the learning-phase threshold.' },
  ],
}
