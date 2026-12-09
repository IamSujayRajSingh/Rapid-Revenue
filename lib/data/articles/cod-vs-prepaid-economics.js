// Spoke: RTO & COD cluster. Primary keyword: COD vs prepaid.
export default {
  slug: 'cod-vs-prepaid-economics',
  title: 'COD vs Prepaid: Should You Offer a Prepaid Discount or a COD Fee?',
  seoTitle: 'COD vs Prepaid: Prepaid Discount and COD Fee Maths',
  metaDescription: 'Does a prepaid discount pay for itself? The unit economics of COD vs prepaid orders for Indian D2C brands, with a worked break-even and the deadweight trap.',
  keyword: 'COD vs prepaid',
  secondaryKeywords: ['prepaid vs cod', 'reduce rto by prepaid discount', 'cod to prepaid', 'cod charges'],
  category: 'RTO & COD',
  cluster: 'rto-cod',
  status: 'published',
  published: '2026-12-09',
  author: 'rapid-revenue',
  reviewStatus: 'Published 2026-12-09 at the owner’s request; not yet fact-checked by the founder',
  excerpt: 'A prepaid discount can be the cheapest RTO fix you have, or a margin leak. The difference is who you offer it to.',
  answer: 'A prepaid order is usually worth far more than a COD order because prepaid RTO is much lower. A prepaid discount pays for itself when the extra delivered margin from customers who switch from COD is larger than the discount you give away to customers who would have prepaid anyway. Offer it at the moment a customer chooses COD (or in the COD confirmation message), not sitewide.',
  body: `## Why COD and prepaid orders are different businesses

A COD order and a prepaid order can contain the same product at the same price and still have very different economics:

- **RTO risk.** Published network data consistently shows COD RTO several times higher than prepaid (for example, ClickPost's FY2026 data: about 37.5% vs 5.3%). Your ratio will differ, but the gap is usually large.
- **Fees.** Couriers often charge a COD handling fee; prepaid orders carry a payment-gateway fee instead.
- **Cash timing.** COD money reaches you only after delivery and the courier's remittance cycle; prepaid money arrives within days.

So the right question is not "COD or prepaid?" It is "what is each placed order worth to me, by payment type?"

## Expected value of a placed order

> **Illustrative example (invented round numbers):** ₹800 order value; margin per delivered order before payment costs and ads ₹430; COD fee ₹30 per delivered COD order; gateway fee about 2% (₹16) per prepaid order; logistics lost per RTO ₹190; RTO rate 30% for COD and 5% for prepaid.

| | COD order | Prepaid order |
| --- | --- | --- |
| Chance of delivery | 70% | 95% |
| Margin if delivered (after payment cost) | ₹400 | ₹414 |
| Expected margin from delivery | ₹280 | ₹393 |
| Expected RTO loss | −₹57 | −₹10 |
| **Expected value per placed order** | **₹223** | **₹384** |

In this example a customer who switches from COD to prepaid is worth about ₹160 more to you. That is the budget you have for persuading them.

## The break-even prepaid discount

For a customer who *switches* because of the discount, the prepaid order is still better than COD as long as:

**Discount < (prepaid value − COD value) ÷ prepaid delivery rate**

In the example: (₹384 − ₹223) ÷ 0.95 ≈ ₹169. A ₹50 or ₹75 prepaid discount looks very safe.

But that is only half the maths.

## The deadweight trap

If you show the discount sitewide, customers who were going to prepay anyway also take it. That money is pure margin loss.

> **Illustrative example, per 100 orders:** 60 customers choose COD and 40 prepay. A ₹50 prepaid discount persuades 15 of the 60 COD customers to switch.

| | Sitewide ₹50 discount | ₹50 offered only to COD choosers |
| --- | --- | --- |
| Gain from 15 switchers (≈ ₹113 each) | +₹1,695 | +₹1,695 |
| Discount given to 40 who would have prepaid anyway | −₹1,900 | ₹0 |
| **Net effect per 100 orders** | **−₹205** | **+₹1,695** |

The same discount loses money sitewide and makes money when targeted. Where to target it:

1. **At checkout, when COD is selected:** "Pay online now and save ₹50" next to the COD option.
2. **In the COD confirmation message:** the customer is already engaged; include a payment link (see [COD order verification](/blog/cod-order-verification)).
3. **On failed delivery attempts:** offer prepaid with a reattempt (see [NDR management](/blog/ndr-management-ecommerce)).

## What about a COD fee instead?

Charging a COD fee (say ₹30–₹60) moves the economics in the same direction from the other side: COD buyers pay for some of their risk, and some switch to prepaid.

The risk is conversion. Many first-time Indian buyers use COD because they do not yet trust a new brand. A COD fee can lose those orders entirely rather than converting them to prepaid. Test it as an experiment:

- Run it on a share of traffic or for a fixed period, not as a permanent switch on day one.
- Measure **delivered orders and contribution per visitor**, not COD share. A higher prepaid share with fewer delivered orders is a loss.
- Exempt repeat customers with a good delivery history.

## Partial prepaid (a token advance)

Some brands ask COD customers for a small advance (for example ₹99) with the balance on delivery. It filters low-intent orders strongly but adds checkout friction. Treat it like a COD fee: test, then judge on delivered orders and margin.

## How to run the test

1. Baseline two to four weeks: COD share, RTO by payment type, delivered orders per 100 sessions, contribution per placed order.
2. Change one thing (targeted discount, COD fee or partial prepaid).
3. Compare the same metrics over a comparable period; watch for seasonality and sale periods.
4. Keep the change only if contribution per visitor improved.

For the full picture of how payment mix feeds into unit economics, see the [contribution margin guide](/blog/contribution-margin-guide-ecommerce), and for every other RTO lever, the [RTO reduction playbook](/blog/reduce-rto-ecommerce-india).`,
  faqs: [
    { q: 'Is prepaid always better than COD for a D2C brand?', a: 'Per order, usually yes, because prepaid RTO is much lower and cash arrives faster. But COD brings buyers who would not prepay a new brand, so removing COD can lose more delivered orders than it saves. Aim to shift the right customers to prepaid, not to eliminate COD.' },
    { q: 'How much prepaid discount should I offer?', a: 'Calculate the expected value of a COD order and a prepaid order for your brand. The gap is your maximum. Then offer the discount only where customers are choosing COD, because discounts given to customers who would have prepaid anyway are lost margin.' },
    { q: 'Do COD fees reduce RTO?', a: 'They can reduce low-intent COD orders, but they may also reduce genuine first-time orders. Judge a COD fee by delivered orders and contribution margin per visitor, not only by RTO rate.' },
  ],
  sources: [
    { label: 'ClickPost: Ecommerce RTO statistics India', url: 'https://www.clickpost.ai/blog/ecommerce-rto-statistics-india', note: 'COD vs prepaid RTO in ClickPost’s network (vendor data).' },
    { label: 'Amazon Shipping India: What is RTO', url: 'https://shipping.amazon.in/blog/what-is-rto-how-to-reduce-return-to-origin', note: 'FY25 COD vs prepaid RTO figures.' },
  ],
}
