// Pillar: Unit Economics & Profitability cluster (rewrite). Primary keyword: D2C unit economics.
export default {
  slug: 'contribution-margin-guide-ecommerce',
  title: 'D2C Unit Economics: Contribution Margin (CM1, CM2, CM3) With Rupee Examples',
  seoTitle: 'D2C Unit Economics: CM1, CM2, CM3 With ₹ Examples',
  metaDescription: 'D2C unit economics explained: how to calculate CM1, CM2 and CM3 per order, with a COD vs prepaid rupee example and the decision each layer should drive.',
  keyword: 'D2C unit economics',
  secondaryKeywords: ['contribution margin ecommerce', 'cm1 cm2 cm3 contribution margin', 'unit economics d2c', 'contribution margin vs gross margin'],
  category: 'Unit Economics & Profitability',
  cluster: 'unit-economics',
  status: 'published',
  date: 'May 2025',
  updated: '2026-12-09',
  author: 'rapid-revenue',
  reviewStatus: 'Rewritten 2026-12-09; awaiting founder fact check',
  excerpt: 'Revenue tells you how big the brand is. Contribution margin tells you whether each order is worth having. Here is how to calculate it properly, layer by layer.',
  answer: 'D2C unit economics is what one order earns after every cost that scales with that order. The usual layers are CM1 (net revenue minus product cost), CM2 (CM1 minus shipping, packaging, payment fees, RTO and returns) and CM3 (CM2 minus the marketing cost to acquire the order). If CM3 is not comfortably positive, more sales will not make the business profitable.',
  body: `## Gross margin is not enough

Gross margin only subtracts product cost. For an Indian D2C brand that misses most of the cost of actually getting an order to a customer: shipping both ways on returned parcels, COD fees, payment-gateway fees, packaging and the ad spend that bought the order.

Contribution margin adds those back in, layer by layer, so you can see exactly where an order stops making money.

## One definition, used consistently

Different sources define CM1, CM2 and CM3 differently (some put marketing in CM2, some in CM1). The labels matter less than using one definition every month. This is the one we use:

| Layer | Formula | What it tells you |
| --- | --- | --- |
| Net revenue | Price paid − GST − discounts | What you actually earn from the sale |
| **CM1** | Net revenue − cost of goods (COGS) | Is the product priced and sourced well? |
| **CM2** | CM1 − shipping − packaging − payment/COD fees − RTO cost − returns and exchanges | Can you deliver an order profitably? |
| **CM3** | CM2 − marketing cost per order (CAC) | Does an acquired order make money? |
| Operating profit | Total CM3 − fixed costs (team, rent, tools) | Is the business profitable at this volume? |

Calculate all of it **per delivered order**: RTO orders produce no revenue, so their cost has to be carried by the orders that do deliver.

## A worked example: COD vs prepaid

> **Illustrative example (invented round numbers):** a product sold at ₹1,050 including GST (illustrative 5%; use your product's actual rate), so net revenue is ₹1,000. COGS ₹320. Shipping ₹70, packaging ₹20, returns and exchanges allowance ₹15. Each RTO costs ₹190 in logistics. Ad spend works out at ₹300 per placed order. RTO is 30% on COD and 5% on prepaid.

| Per delivered order | COD order | Prepaid order |
| --- | --- | --- |
| Net revenue | ₹1,000 | ₹1,000 |
| COGS | −₹320 | −₹320 |
| **CM1** | **₹680 (68%)** | **₹680 (68%)** |
| Shipping and packaging | −₹90 | −₹90 |
| Payment cost (COD fee / gateway fee) | −₹30 | −₹21 |
| RTO cost carried per delivered order | −₹81 | −₹10 |
| Returns and exchanges allowance | −₹15 | −₹15 |
| **CM2** | **₹464 (46%)** | **₹544 (54%)** |
| Ad spend per delivered order | −₹429 | −₹316 |
| **CM3** | **₹35 (3.5%)** | **₹228 (23%)** |

How the RTO and ad lines are worked out: with 30% RTO, 100 shipped COD orders produce 70 deliveries, so the 30 returns (₹5,700) are spread over 70 orders (≈ ₹81 each), and ₹300 of ad spend per placed order becomes about ₹429 per delivered order.

Same product, same price, same CM1. The COD order barely breaks even after marketing; the prepaid order makes six times as much. This is why payment mix and RTO belong in the profit conversation, not just the logistics one. See [COD vs prepaid economics](/blog/cod-vs-prepaid-economics) and the [RTO playbook](/blog/reduce-rto-ecommerce-india).

## What each layer should make you do

| If this is weak | Look at | Typical actions |
| --- | --- | --- |
| CM1 | Pricing, sourcing, discounting | Renegotiate COGS, reprice, cut blanket discounts, push higher-margin SKUs |
| CM2 | Logistics, payment mix, RTO, returns | COD verification, courier allocation, prepaid nudges, packaging costs, shipping thresholds |
| CM3 | CAC, conversion rate, AOV | Creative, landing page and checkout conversion, bundles; see [how to reduce CAC](/blog/reduce-customer-acquisition-cost-d2c) |
| Operating profit | Fixed costs vs total CM3 | Grow volume only once CM3 is healthy; control fixed costs |

## From contribution margin to an ad target

CM2 tells you how much of each rupee of revenue is available to pay for marketing. That gives you a hard ceiling on what you can pay for an order, and therefore your **break-even ROAS**: the ROAS at which CM3 is exactly zero. The full method, including how RTO changes the target, is in the [break-even ROAS guide](/blog/break-even-roas).

## What about repeat customers?

The example treats every order as a new customer. If customers reorder, the first order can be worth acquiring at a lower or even negative CM3, because later orders come with little or no ad cost. Only count on this once you have measured repeat rates by monthly cohort; hoped-for LTV is the most common way founders justify unprofitable acquisition.

## How often to calculate it

- **Monthly:** full CM1–CM3 by payment type and top SKUs
- **Weekly:** the leading indicators that move it (RTO, CAC, AOV, conversion rate): see the [weekly profit dashboard](/blog/d2c-metrics-dashboard)
- **Before any big decision:** a price change, a sale, a new channel or a budget increase

The [profit calculator](/calculator) can help you model the numbers.`,
  faqs: [
    { q: 'What is the difference between contribution margin and gross margin?', a: 'Gross margin subtracts only product cost from revenue. Contribution margin also subtracts the variable costs of fulfilling and acquiring each order, such as shipping, payment fees, RTO, returns and marketing, so it shows what an order really contributes.' },
    { q: 'What is CM1, CM2 and CM3 in D2C?', a: 'In the definition used here, CM1 is net revenue minus product cost, CM2 subtracts fulfilment, payment, RTO and returns costs, and CM3 subtracts the marketing cost of acquiring the order. Sources define the layers slightly differently, so state your definition and use it consistently.' },
    { q: 'What is a healthy contribution margin for a D2C brand?', a: 'It depends on category and stage. The practical test is whether CM3 stays positive at the CAC you need to grow, with enough total CM3 to cover fixed costs. Generic percentage benchmarks are less useful than your own trend.' },
    { q: 'Should contribution margin include GST?', a: 'No. Calculate it on net revenue after GST, because GST collected is passed to the government. Be careful to use the same revenue basis when comparing with ad-platform ROAS, which often reports order value including taxes.' },
  ],
  sources: [
    { label: 'eChai Ventures: What is contribution margin for a D2C brand', url: 'https://echai.ventures/d2c/d2c-unit-economics/what-is-contribution-margin-d2c', note: 'Indian founder-community explainer; note that definitions of each layer vary between sources.' },
  ],
}
