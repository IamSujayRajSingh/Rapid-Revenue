// Primary spoke: Unit Economics cluster. Primary keyword: break-even ROAS.
export default {
  slug: 'break-even-roas',
  title: 'Break-Even ROAS: The Formula Indian D2C Brands Should Actually Use',
  seoTitle: 'Break-Even ROAS Formula for D2C Brands (With RTO)',
  metaDescription: 'Break-even ROAS = 1 ÷ contribution margin before ads. How to calculate it correctly for Indian D2C with GST, COD fees and RTO, plus how to set a target ROAS.',
  keyword: 'break-even ROAS',
  secondaryKeywords: ['break even roas formula', 'break even roas calculator', 'break even roas meaning', 'meta ads roas goal', 'target roas'],
  category: 'Unit Economics & Profitability',
  cluster: 'unit-economics',
  status: 'published',
  published: '2026-12-09',
  author: 'rapid-revenue',
  reviewStatus: 'Published 2026-12-09 at the owner’s request; not yet fact-checked by the founder',
  offer: 'single-problem-fix',
  cta: 'Identify your revenue leaks',
  excerpt: 'Most break-even ROAS calculations use gross margin and forget RTO. For a COD-heavy brand that can understate the real break-even by almost half.',
  answer: 'Break-even ROAS is the ROAS at which ad spend uses up all of an order’s contribution margin, so the order makes zero profit. Break-even ROAS = 1 ÷ (contribution margin before ad spend as a share of revenue). For Indian D2C brands, calculate it on the same revenue the ad platform reports and include COD fees and RTO losses, otherwise the number will be far too low.',
  body: `## The formula

**Break-even ROAS = revenue per order ÷ contribution margin per order before ad spend**

or, as a percentage:

**Break-even ROAS = 1 ÷ contribution margin %**

If each order leaves 40% of revenue after every cost except ads, you can spend at most 40% of revenue on ads before you lose money, which is a ROAS of 1 ÷ 0.40 = 2.5x.

## Two mistakes that make break-even look easy

1. **Using gross margin.** Gross margin ignores shipping, payment fees, packaging and RTO. It produces a break-even ROAS that is far too low.
2. **Mixing revenue bases.** Ad platforms usually report the order value the customer paid, including GST and shipping charges, for every *placed* order. Your margin must be calculated against the same number, per placed order, including the cost of orders that come back as RTO.

## A worked example

> **Illustrative example (invented round numbers):** customer pays ₹1,050 including GST (illustrative 5%), so net revenue is ₹1,000. COGS ₹320; shipping and packaging ₹90; average payment/COD fee ₹25; returns allowance ₹15; RTO 20% of shipped orders, each costing ₹190.

Per placed order:

- If delivered (80%): ₹1,000 − ₹320 − ₹90 − ₹25 − ₹15 = ₹550 contribution
- If RTO (20%): −₹190
- Expected contribution before ads: 0.8 × ₹550 − 0.2 × ₹190 = **₹402**
- Revenue the ad platform reports per placed order: **₹1,050**

| Method | Margin used | Break-even ROAS |
| --- | --- | --- |
| Gross margin only | ₹680 of ₹1,000 (68%) | **1.47x** |
| All variable costs, but ignoring RTO | ₹550 of ₹1,050 (52%) | **1.91x** |
| All variable costs including RTO, on platform revenue | ₹402 of ₹1,050 (38%) | **2.61x** |

The founder using gross margin believes anything above 1.5x is profitable. The true break-even on platform ROAS is about 2.6x. An account running at 2.2x looks comfortably profitable on the first method and is losing money on every order.

If you measure ROAS on **delivered** revenue instead (see [MER vs ROAS](/blog/mer-vs-roas)), RTO is already removed from the revenue side, and you only need to include the RTO logistics cost in the margin.

## From break-even to target ROAS

Break-even is the floor, not the goal. To keep a chosen share of revenue as contribution after ads:

**Target ROAS = 1 ÷ (contribution margin % − target profit %)**

With a 38% contribution margin before ads:

| Goal | Contribution kept after ads | Target ROAS |
| --- | --- | --- |
| Break even on each order | 0% | 2.6x |
| Keep 5% of revenue | 5% | 3.0x |
| Keep 10% of revenue | 10% | 3.6x |
| Keep 15% of revenue | 15% | 4.3x |

Which goal is right depends on your fixed costs and on whether customers reorder. A brand with strong, measured repeat purchases can accept a lower target on first orders; a brand without that data should not.

## Why break-even ROAS changes over time

Recalculate whenever these move:

- **RTO rate:** a five-point rise in RTO can lift break-even noticeably (see the [RTO playbook](/blog/reduce-rto-ecommerce-india))
- **Payment mix:** more COD means more RTO and fees (see [COD vs prepaid](/blog/cod-vs-prepaid-economics))
- **Discounts and sales:** a 20% sale cuts margin and raises break-even sharply
- **AOV:** bundles that raise AOV usually lower break-even
- **Courier or packaging costs**

## Use it to judge campaigns

- Compare each campaign's ROAS (same attribution setting) with your break-even.
- Compare blended, delivered MER with the break-even on delivered revenue.
- Set one target per margin band if your catalogue has very different margins, instead of one target for every product.

For the full layer-by-layer method behind the margin number, see the [contribution margin guide](/blog/contribution-margin-guide-ecommerce), and model your own numbers with the [profit calculator](/calculator).`,
  faqs: [
    { q: 'What is the break-even ROAS formula?', a: 'Break-even ROAS = 1 ÷ contribution margin before ad spend, expressed as a share of revenue. For example, a 40% margin gives a break-even ROAS of 2.5x.' },
    { q: 'Should I use gross margin to calculate break-even ROAS?', a: 'No. Gross margin ignores shipping, payment fees, packaging, returns and RTO, so it understates the ROAS you need. Use contribution margin after all variable costs except ads.' },
    { q: 'What is a good target ROAS for Meta ads?', a: 'A target above your break-even ROAS that leaves the profit you need to cover fixed costs. Calculate it with Target ROAS = 1 ÷ (contribution margin % − target profit %), using your own margins.' },
    { q: 'How does RTO affect break-even ROAS?', a: 'Ad platforms count placed orders, but RTO orders earn nothing and cost logistics. Including RTO lowers the contribution per placed order, which raises break-even ROAS, often by a large amount for COD-heavy brands.' },
  ],
  sources: [
    { label: 'Shero Commerce: Break-even ROAS and margin', url: 'https://sherocommerce.com/blogs/insights/break-even-roas-margin', note: 'Formula and margin-band approach (US, no COD/RTO context).' },
  ],
}
