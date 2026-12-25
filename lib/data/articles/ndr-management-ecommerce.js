// Spoke: RTO & COD cluster. Primary keyword: NDR management.
export default {
  slug: 'ndr-management-ecommerce',
  title: 'NDR Management: Recover Failed Deliveries Before They Become RTO',
  seoTitle: 'NDR Management in Ecommerce: A Day-by-Day Playbook',
  metaDescription: 'NDR meaning in ecommerce, why failed deliveries turn into RTO, and a day-by-day NDR management workflow for Indian D2C brands, with what to measure.',
  keyword: 'NDR management',
  secondaryKeywords: ['ndr meaning in ecommerce', 'ndr in logistics', 'failed delivery attempt'],
  category: 'RTO & COD',
  cluster: 'rto-cod',
  status: 'published',
  published: '2026-12-09',
  author: 'rapid-revenue',
  reviewStatus: 'Published 2026-12-09 at the owner’s request; not yet fact-checked by the founder',
  excerpt: 'Every NDR is an RTO that has not happened yet. A simple same-day workflow recovers a meaningful share of them.',
  answer: 'An NDR (Non-Delivery Report) is raised when a courier’s delivery attempt fails. NDR management means contacting the customer the same day, fixing the reason (wrong address, customer unavailable, phone switched off, refused), and sending the courier a reattempt instruction before the next attempt, so the parcel is delivered instead of returned as RTO.',
  body: `## NDR meaning in ecommerce

When a delivery attempt fails, the courier raises a Non-Delivery Report (NDR) with a reason code. The parcel is still with the courier and can still be delivered. If nobody acts, the courier makes its remaining attempts (typically two or three in total, depending on the courier and your settings) and then returns the parcel to you as an [RTO](/blog/rto-meaning-ecommerce).

That makes the NDR the last cheap moment to save the order: shipping is already paid, the customer is already acquired, and the parcel is already in their city.

## Why NDRs turn into RTO

| NDR reason (typical courier wording) | What is often really happening | What fixes it |
| --- | --- | --- |
| Customer not available / door locked | Customer at work; no delivery-time information | Confirm a time window; reattempt on a better day |
| Customer not reachable / phone switched off | Wrong or alternate number; agent did not call | Collect an alternate number; message on WhatsApp |
| Address incomplete or incorrect | Missing house number or landmark | Get the corrected address and push it to the courier |
| Customer refused | Changed mind, did not order, or cash not ready (COD) | Understand why; offer prepaid or a new date; accept the RTO if intent is gone |
| Out of delivery area / ODA | Pin code poorly served by this courier | Courier allocation rules (see below) |
| Rescheduled by customer | Genuine request | Make sure the reattempt date is recorded with the courier |

Some NDR reasons are recorded inaccurately by delivery agents. If customers say "nobody came" for a large share of "customer not available" NDRs, raise it with the courier and factor it into [courier allocation](/blog/courier-allocation-rto).

## A day-by-day NDR workflow

| When | Action | Owner |
| --- | --- | --- |
| Within 2 hours of the NDR | Automated WhatsApp/SMS: "We tried to deliver your order. Choose: reattempt tomorrow / update address / pay online and reattempt / cancel" | Automation |
| Same day | Call customers who did not respond, prioritising high-value and COD orders | Support team |
| Same day | Push the customer's choice to the courier panel as a reattempt instruction with the corrected address, phone or date | Ops |
| Before the next attempt | Escalate fake or disputed attempts to the courier's account manager | Ops |
| After final attempt | Mark as RTO; tag the true reason in your sheet for monthly review | Ops |

Speed matters more than sophistication. An NDR handled the same day has a much better chance than one handled after the courier's next attempt.

## Scripts that work

Keep messages short and give the customer a choice:

- **Reattempt:** "Hi [name], our delivery partner couldn't reach you today for your [brand] order. When should we try again? Reply 1 for tomorrow, 2 for the day after, 3 to update the address."
- **COD and refused:** "If you'd prefer, you can pay online now and we'll reattempt delivery tomorrow." (This is also the best moment for a [targeted prepaid offer](/blog/cod-vs-prepaid-economics).)

Use approved templates and only message customers about their own order.

## What to measure

- **NDR rate** = orders with at least one NDR ÷ shipped orders
- **NDR recovery rate** = NDR orders eventually delivered ÷ NDR orders
- **Time to first action** after an NDR is raised
- Recovery by NDR reason and by courier

Review weekly. If one courier or one reason dominates, the fix is upstream: address capture at checkout, [COD verification](/blog/cod-order-verification) before dispatch, or a different courier for that lane.

## How much does this matter?

It depends on your NDR rate and how many NDRs you currently ignore. A simple way to size it:

**Monthly RTO avoidable ≈ NDR orders × (target recovery rate − current recovery rate)**

Multiply by your [true cost per RTO](/blog/rto-meaning-ecommerce) to see what a better workflow is worth before you spend money on a tool. Then return to the [RTO reduction playbook](/blog/reduce-rto-ecommerce-india) for the other levers.`,
  faqs: [
    { q: 'What does NDR mean in ecommerce?', a: 'NDR stands for Non-Delivery Report. Couriers raise it when a delivery attempt fails, along with a reason such as customer not available, address incorrect or refused.' },
    { q: 'How many delivery attempts do couriers make before RTO?', a: 'It varies by courier and by the settings in your shipping panel; two or three attempts is common. Check your courier contract and act on the first NDR rather than waiting for the last attempt.' },
    { q: 'Can NDR management be automated?', a: 'The first contact (WhatsApp or SMS with options) and pushing reattempt instructions can be automated through most shipping platforms. Calls for unresponsive high-value orders and courier escalations still need people.' },
  ],
  sources: [
    { label: 'Amazon Shipping India: reducing RTO', url: 'https://shipping.amazon.in/blog/what-is-rto-how-to-reduce-return-to-origin', note: 'Recommends acting on non-delivery reports quickly.' },
  ],
}
