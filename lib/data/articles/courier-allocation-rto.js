// Spoke: RTO & COD cluster. Primary keyword: courier allocation.
export default {
  slug: 'courier-allocation-rto',
  title: 'Courier Allocation Rules That Reduce RTO',
  seoTitle: 'Courier Allocation for D2C: Rules That Cut RTO',
  metaDescription: 'How to build a pin-code by courier scorecard and allocation rules that route each order to the courier most likely to deliver it, not the cheapest rate card.',
  keyword: 'courier allocation',
  secondaryKeywords: ['smart courier allocation', 'best courier partner for d2c brands', 'courier rto rate'],
  category: 'RTO & COD',
  cluster: 'rto-cod',
  status: 'published',
  published: '2026-12-09',
  author: 'rapid-revenue',
  reviewStatus: 'Published 2026-12-09 at the owner’s request; not yet fact-checked by the founder',
  excerpt: 'The cheapest courier on the rate card is often the most expensive once RTO is counted. A scorecard by lane fixes that.',
  answer: 'Courier allocation means deciding which courier ships each order. To reduce RTO, score every courier on delivered rate, RTO rate and delivery time for each zone or pin-code cluster and payment type, then route orders to the courier with the lowest cost per delivered order on that lane, not the lowest shipping rate.',
  body: `## Why one courier for everything costs you

Most brands start with one courier, or let an aggregator pick the cheapest option. Courier performance varies a lot by region: a courier that is excellent in metros may be weak in a particular state or in Tier 3 towns, and the difference shows up as NDRs and [RTO](/blog/rto-meaning-ecommerce).

The goal of allocation is simple: **lowest cost per delivered order**, not lowest cost per shipment.

## Cost per delivered order

**Cost per delivered order = (shipping cost per shipment + RTO rate × extra cost per RTO) ÷ delivery rate**

> **Illustrative example (invented round numbers), one lane, COD orders:** Courier A charges ₹62 and returns 28% of parcels; Courier B charges ₹70 and returns 20%. Extra cost per RTO (return freight, handling, damage) is ₹120.

| | Courier A | Courier B |
| --- | --- | --- |
| Shipping per shipment | ₹62 | ₹70 |
| RTO rate on this lane | 28% | 20% |
| Expected RTO cost per shipment | ₹34 | ₹24 |
| Delivery rate | 72% | 80% |
| **Cost per delivered order** | **₹133** | **₹118** |

Courier B is ₹8 more expensive per shipment and ₹15 cheaper per delivered order. That calculation also ignores the ad spend wasted on each RTO, which makes B even better.

## Build a courier scorecard

Export 90 days of shipments with: courier, destination pin code, payment type, shipped date, delivered date, final status and NDR count. Then group:

1. **Choose the lane level.** Start with zones or states; move to pin-code clusters only where you have volume.
2. **Calculate per lane and courier:** shipments, delivery rate, RTO rate (COD and prepaid separately), NDR rate and average days to deliver.
3. **Apply a minimum sample.** Don't judge a courier on 15 shipments. A practical floor is around 100 shipments per lane and courier before you trust the difference; below that, keep testing.
4. **Add cost.** Use your actual rate card per weight slab.
5. **Rank by cost per delivered order.**

## Allocation rules to start with

- **Default rule:** for each lane, route to the courier with the lowest cost per delivered order.
- **COD rule:** COD orders go to the courier with the best COD delivery rate on that lane, even if it costs more (COD is where RTO concentrates).
- **High-value rule:** orders above a value threshold go to your most reliable courier.
- **Serviceability rule:** never send a pin code to a courier that lists it as out-of-delivery-area (ODA) when another courier serves it directly.
- **Test allocation:** keep 10–20% of volume on challenger couriers so you keep learning.

Most aggregators and shipping platforms let you set priority rules by pin code, payment type, weight and order value. Write the rules down before you configure them, and review monthly.

## What allocation cannot fix

Allocation will not stop fake COD orders or refusals caused by over-promising ads. Pair it with [COD order verification](/blog/cod-order-verification), a same-day [NDR workflow](/blog/ndr-management-ecommerce) and the other steps in the [RTO reduction playbook](/blog/reduce-rto-ecommerce-india).

## A note on courier rankings online

You will find "best courier for D2C" rankings with RTO ranges for each courier. Many are published by platforms that sell routing software, and the methods are rarely disclosed. Your own lane-level data beats any national ranking.`,
  faqs: [
    { q: 'Which courier has the lowest RTO in India?', a: 'It depends on the lane, the payment type and the category. A courier that performs well in one region can perform poorly in another. Compare couriers on your own shipments by zone or pin-code cluster.' },
    { q: 'Should I use a courier aggregator?', a: 'Aggregators make multi-courier allocation easier to run because one panel can route orders to several couriers by rule. The rules still need your own performance data to work well.' },
    { q: 'How often should I update allocation rules?', a: 'Review the scorecard monthly and after big changes such as festive peaks or a courier’s network change. Keep a share of volume on challengers so the data stays fresh.' },
  ],
  sources: [],
}
