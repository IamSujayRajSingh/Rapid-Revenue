// Spoke: RTO & COD cluster. Primary keyword: RTO meaning in ecommerce.
export default {
  slug: 'rto-meaning-ecommerce',
  title: 'What Is RTO in Ecommerce? Meaning, RTO Rate and True Cost',
  seoTitle: 'RTO Meaning in Ecommerce: Rate, Charges and True Cost',
  metaDescription: 'RTO in ecommerce means Return to Origin: a shipped order that comes back undelivered. How to calculate RTO rate, what RTO charges include and real cost.',
  keyword: 'RTO meaning in ecommerce',
  secondaryKeywords: ['rto in ecommerce', 'rto full form ecommerce', 'average rto in ecommerce', 'rto charges in ecommerce', 'rto vs ndr'],
  category: 'RTO & COD',
  cluster: 'rto-cod',
  status: 'published',
  published: '2026-12-09',
  author: 'rapid-revenue',
  reviewStatus: 'Published 2026-12-09 at the owner’s request; not yet fact-checked by the founder',
  excerpt: 'RTO, NDR, RTO rate and RTO charges explained in plain terms, with a worksheet to calculate what each returned parcel costs your brand.',
  answer: 'RTO stands for Return to Origin. In ecommerce it is an order that was shipped but could not be delivered (because the customer refused it, was unreachable, or the address was wrong), so the courier returns it to the seller. RTO rate is RTO orders divided by shipped orders, usually tracked separately for COD and prepaid orders.',
  body: `## RTO meaning in ecommerce

RTO (Return to Origin) is a parcel that went out for delivery and came back to your warehouse without being delivered. In India it is most common with cash-on-delivery (COD) orders, because the customer has not paid anything yet and can simply refuse the parcel.

RTO is different from a customer return:

| Term | What happened | Who pays what |
| --- | --- | --- |
| RTO (Return to Origin) | Parcel never delivered; returned to seller | Seller usually pays forward and return shipping; no revenue |
| NDR (Non-Delivery Report) | A delivery attempt failed; parcel still with courier | Recoverable if acted on quickly; otherwise becomes RTO |
| Customer return (RVP / reverse pickup) | Delivered, paid for, then returned by customer | Refund plus reverse pickup cost |
| DTO (Delivered to Origin) | A courier status meaning the RTO parcel reached your warehouse | – |
| Cancellation before dispatch | Order cancelled before shipping | Little or no logistics cost |

An NDR is the warning sign; an RTO is the loss. The fastest RTO reductions often come from acting on NDRs: see [NDR management](/blog/ndr-management-ecommerce).

## How to calculate RTO rate

**RTO rate = RTO orders ÷ shipped orders × 100**

Use shipped orders, not placed orders, so cancellations before dispatch do not distort the rate. Then split it:

- by payment type (COD vs prepaid)
- by courier and by zone or pin-code cluster
- by product or category
- by marketing campaign or traffic source

A blended rate is useful for a board slide. The splits are where you find the fix.

## What is the average RTO rate in Indian ecommerce?

There is no official national RTO figure, and published numbers come from companies' own networks or filings:

- Amazon Shipping's FY25 analysis reports about 26% RTO on COD orders and under 2% on prepaid.
- ClickPost's FY2026 network data shows about 37.5% for COD and 5.3% for prepaid, and reports fashion and apparel at roughly 21–32% on COD.
- ClickPost also cites Meesho's FY25 prospectus at 22.3% for COD and 2.7% for prepaid.

These differ because each network has a different mix of categories, regions and sellers. Use them to understand the gap between COD and prepaid, not as a target. Your own trend is the benchmark that matters.

## What RTO charges include

When a courier or aggregator bills you for an RTO, the invoice typically includes:

- **Forward shipping** for the original attempt (already paid when you shipped)
- **RTO (return) freight**, often charged at or near the forward rate
- **COD handling fee** on some rate cards, even though nothing was collected (check your contract)

Your true cost is higher than the invoice, because it also includes costs the courier never bills:

## A worksheet for the true cost of one RTO

| Cost line | Your number | Illustrative example |
| --- | --- | --- |
| Forward shipping | | ₹70 |
| Return shipping | | ₹70 |
| Packaging (usually not reusable) | | ₹20 |
| Warehouse handling and quality check | | ₹15 |
| Damaged or unsellable stock (share of COGS) | | ₹15 |
| **Logistics cost per RTO** | | **₹190** |
| Ad spend that acquired the order (your CAC) | | ₹250 |
| **Total cash lost per RTO** | | **₹440** |

The illustrative figures are invented round numbers. Replace them with yours. Two further costs are real but harder to price: inventory locked in transit for one to three weeks, and courier performance penalties or lower priority if your RTO stays high.

## Why RTO also distorts your marketing numbers

Ad platforms record a purchase when the order is placed. If 20% of those orders come back, your real return on ad spend is roughly 20% lower than the dashboard shows. That gap is one of the most common reasons founders feel their [Meta ROAS is dropping](/blog/meta-ads-roas-dropping) or that "ads are working but the bank balance isn't". The fix is to measure delivered revenue: see [MER vs ROAS](/blog/mer-vs-roas).

## What to do next

If your RTO is a problem, work through the [RTO reduction playbook](/blog/reduce-rto-ecommerce-india). It shows how to split RTO by cause and fix the biggest one first.`,
  faqs: [
    { q: 'What is the full form of RTO in ecommerce?', a: 'Return to Origin. It is a shipped order that could not be delivered and is returned to the seller.' },
    { q: 'What is the difference between RTO and NDR?', a: 'An NDR (Non-Delivery Report) is raised when a delivery attempt fails; the parcel can still be delivered if the issue is fixed. An RTO is what happens when attempts are exhausted or the order is refused and the parcel goes back to the seller.' },
    { q: 'Is RTO the same as a customer return?', a: 'No. A return happens after delivery and payment; the customer sends the product back for a refund. An RTO is never delivered, so the seller receives no payment at all.' },
    { q: 'Who pays RTO charges?', a: 'In most D2C setups the seller pays both the forward and the return shipping, as per the courier or aggregator rate card. Check your contract for COD fees on returned parcels.' },
  ],
  sources: [
    { label: 'Amazon Shipping India: What is RTO', url: 'https://shipping.amazon.in/blog/what-is-rto-how-to-reduce-return-to-origin', note: 'FY25 COD vs prepaid RTO figures.' },
    { label: 'ClickPost: Ecommerce RTO statistics India', url: 'https://www.clickpost.ai/blog/ecommerce-rto-statistics-india', note: 'FY2026 network data; notes that India has no official national RTO rate.' },
  ],
}
