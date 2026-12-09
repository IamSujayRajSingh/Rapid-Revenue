import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { OFFERS, bookingUrl } from '@/lib/data/offers'

// Contextual call to action at the end of an article: the problem-specific headline, the one offer
// that fits the topic (real price from lib/data/founder.js), and the existing booking link.
// Click tracking: the global listener in components/site/analytics.js records
// `book_strategy_call_click` with cta_location "blog-offer" and the article in utm_campaign.
export default function OfferCta({ headline, offerId, slug }) {
  const offer = OFFERS[offerId]
  if (!offer?.engagement) return null
  const e = offer.engagement
  return (
    <section aria-labelledby="offer-cta-heading" data-cta-location="blog-offer" className="mt-12 rounded-2xl border border-border bg-gradient-to-br from-card to-transparent p-8">
      <h2 id="offer-cta-heading" className="text-2xl md:text-3xl font-semibold tracking-tight">{headline}</h2>
      <p className="mt-3 text-[15px] text-body leading-relaxed">{offer.pitch}</p>
      <p className="mt-3 text-[14px] text-body"><span className="font-semibold text-heading">{e.name}:</span> {e.price} ({e.cadence}). Scope is agreed on a strategy call first, so you only pay for work that fits your problem. <Link href="/founder#work-with-me" className="text-primary underline underline-offset-4">Compare all engagement options</Link>.</p>
      <a href={bookingUrl('blog', slug)} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-[14px] font-medium hover:bg-primary-hover">
        Book a D2C growth strategy call<ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  )
}
