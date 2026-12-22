import { Poppins } from 'next/font/google'
import Link from 'next/link'
import { Check, X } from 'lucide-react'
import Logo from '@/components/site/logo'
import FounderPhoto from '@/components/founder/founder-photo'
import SpendCheck from '@/components/growth-call/spend-check'
import Booking from '@/components/growth-call/booking'
import PixelConsent from '@/components/growth-call/pixel-consent'
import MobileCta from '@/components/growth-call/mobile-cta'
import s from '@/components/growth-call/growth-call.module.css'
import { SITE } from '@/lib/site-config'
import { pageMetadata } from '@/lib/seo/metadata'

// Landing page for Meta lead-generation ads. Type and colours follow the ad creatives.
// noindex: it is for paid traffic and should not compete with the service pages in search.
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], display: 'swap' })

export const metadata = pageMetadata({
  title: 'Book Your Free Strategy Call',
  path: '/growth-call',
  description: 'Spending on ads without getting enough customers? Book a free 1:1 call and find out where your ad money is leaking and what to fix first.',
  noindex: true,
})

const CTA = 'Book your free strategy call'

const PROBLEMS = [
  { pain: 'The ads spend every day. The sales don’t come.', check: 'We follow one click from ad to payment and find the step where buyers drop out.' },
  { pain: 'You get leads, but they don’t pick up or can’t pay.', check: 'We look at who the ad attracts and what your form asks before a lead reaches you.' },
  { pain: 'One good week, then silence.', check: 'We check whether you depend on a single ad or audience, and what is ready to replace it.' },
  { pain: 'Your agency sends reports. You wanted customers.', check: 'We put spend next to customers won. Reach and clicks come second.' },
  { pain: 'Without referrals, next month looks empty.', check: 'We work out what you can afford to pay for a customer, then build ads around that number.' },
  { pain: 'You’re running the ads yourself, after everything else.', check: 'We take over the planning, creative, setup and daily management.' },
]

const STEPS = [
  { title: 'Audit your ad spend', body: 'We go through your account, creatives, landing page and tracking to see what is working and what is only costing you.' },
  { title: 'Build the system', body: 'Offer angle, audience research, ad copy, creative direction and conversion tracking, planned together.' },
  { title: 'Launch the campaigns', body: 'New Meta and Google campaigns go live, with several messages tested against each other.' },
  { title: 'Cut, keep and scale', body: 'Budget moves away from ads that only get clicks and towards ads that bring paying customers.' },
]

const BY_DAY_30 = [
  'Campaigns live and managed for you',
  'Tracking that ties ad spend to leads and sales',
  'Your real cost per lead and cost per customer',
  'A clear call on what to stop, fix and scale',
]

const INCLUDED = [
  'Campaign strategy',
  'Audience research',
  'Ad copywriting',
  'Creative strategy',
  'Meta Ads management',
  'Google Ads management',
  'Conversion tracking',
  'Ongoing optimisation',
  'Funnel recommendations',
  'Performance reporting',
]

const FIT = [
  'You already sell a product or service that people pay for',
  'You can take on more customers right now',
  'You have a budget set aside for ads, separate from our fee',
]

const NOT_FIT = [
  'You’re still testing whether anyone wants the offer',
  'You need a guaranteed number of sales by a fixed date',
  'You have no budget for the ads themselves',
]

const TAKEAWAYS = [
  'Where your ad money is most likely leaking',
  'What to fix first, and what can wait',
  'Whether paid ads make sense for you right now',
]

const FAQS = [
  { q: 'Is the call really free?', a: 'Yes. You don’t pay for the call, and you don’t have to hire us afterwards. If we think we can help, we’ll explain how and what it costs.' },
  { q: 'What should I bring?', a: 'Rough numbers for the last three months: revenue, ad spend and average sale value. If you’ve run ads before, keep your ad account open so we can look at it together.' },
  { q: 'I’ve already been let down by an agency. Why would this be different?', a: 'Ask us the question you wish you’d asked them: how will I know this is working? We agree on the number that matters to your business, such as cost per customer, and report against it.' },
  { q: 'How fast will I see results?', a: 'The first 30 days are for auditing, building, launching and learning from real data. How quickly sales follow depends on your offer, price, budget and how fast you follow up on leads. We won’t promise you a number before seeing yours.' },
  { q: 'Does the monthly fee include the ad budget?', a: 'No. Our management fee and your ad budget are separate. We’ll go through both on the call, including a sensible starting budget.' },
  { q: 'I’ve never run ads before. Can I still book?', a: 'Yes, if you already have paying customers and room for more. We’ll talk through whether ads are the right next step.' },
]

function CtaButton({ location, className = '' }) {
  return (
    <span data-cta-location={location}>
      <a href="#book" data-track="book_cta_click" className={`${s.button} ${className}`}>{CTA}</a>
    </span>
  )
}

export default function GrowthCallPage() {
  return (
    <main className={`${poppins.className} ${s.page}`}>
      <link rel="preconnect" href="https://calendly.com" />
      <link rel="preconnect" href="https://assets.calendly.com" crossOrigin="anonymous" />
      <header className={s.bar}>
        <div className={s.wrap}>
          <Logo className={`h-10 ${s.logo}`} />
          <span data-cta-location="growth-call-header">
            <a href="#book" data-track="book_cta_click" className={s.barLink}>Book a call</a>
          </span>
        </div>
      </header>

      <section className={s.hero}>
        <div className={`${s.wrap} ${s.heroGrid}`}>
          <div>
            <p className={s.audience}>For e-commerce founders, consultants, agencies and B2B owners</p>
            <h1>Stop <em>burning money</em> on ads that don’t bring customers</h1>
            <p className={s.lead}>
              We plan, build and run your Meta and Google Ads around one number: what it costs you to win a paying customer.
              Start with a free 1:1 call and find out what to fix in the next 30 days.
            </p>
            <div data-hides-mobile-cta>
              <CtaButton location="growth-call-hero" />
            </div>
            <p className={s.small}>Free 1:1 call with {SITE.founder}. Up to 45 minutes. No obligation to hire us.</p>
          </div>
          <SpendCheck />
        </div>
      </section>

      <section className={s.light}>
        <div className={s.wrap}>
          <h2>Which one is costing you the most?</h2>
          <p className={s.intro}>More budget won’t fix any of these. It only makes the leak bigger.</p>
          <ul className={s.problems}>
            {PROBLEMS.map(p => (
              <li key={p.pain}>
                <h3>{p.pain}</h3>
                <p>{p.check}</p>
              </li>
            ))}
          </ul>
          <CtaButton location="growth-call-problems" className={s.onLight} />
        </div>
      </section>

      <section className={s.dark}>
        <div className={s.wrap}>
          <h2>From guessing to knowing <em>in 30 days</em></h2>
          <div className={s.plan}>
            <ol className={s.steps}>
              {STEPS.map(step => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
            <div className={s.day30}>
              <h3>By day 30, you have</h3>
              <ul className={s.ticks}>
                {BY_DAY_30.map(t => <li key={t}><Check aria-hidden="true" />{t}</li>)}
              </ul>
              <p>We don’t guarantee a sales figure. Results depend on your offer, price and budget.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={s.light}>
        <div className={`${s.wrap} ${s.offer}`}>
          <div>
            <h2>You run the business. We run the ads.</h2>
            <ul className={`${s.ticks} ${s.included}`}>
              {INCLUDED.map(t => <li key={t}><Check aria-hidden="true" />{t}</li>)}
            </ul>
          </div>
          <div className={s.price}>
            <p>Monthly management</p>
            <p className={s.amount}>A plan that fits your business</p>
            <p>We’ll go through the options with you on the call. Your ad budget is separate.</p>
            <CtaButton location="growth-call-price" />
          </div>
        </div>
      </section>

      <section className={s.fitSection}>
        <div className={`${s.wrap} ${s.fit}`}>
          <div>
            <h2>Book the call if</h2>
            <ul className={s.ticks}>
              {FIT.map(t => <li key={t}><Check aria-hidden="true" />{t}</li>)}
            </ul>
          </div>
          <div>
            <h2>Hold off if</h2>
            <ul className={`${s.ticks} ${s.crosses}`}>
              {NOT_FIT.map(t => <li key={t}><X aria-hidden="true" />{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className={s.light}>
        <div className={`${s.wrap} ${s.founder}`}>
          <FounderPhoto sizes="(min-width: 900px) 380px, 88vw" className={s.photo} />
          <div>
            <h2>You’ll talk to the person who leads the work</h2>
            <p className={s.stat}><strong>$70 million+</strong> in advertising spend managed</p>
            <p>
              {SITE.founder} is the co-founder of Rapid Revenue. An engineer by training, Sujay treats advertising as a system:
              find the weakest step, fix it, measure again.
            </p>
            <p>On your call, that means looking at your numbers with you, then telling you plainly what to do first.</p>
          </div>
        </div>
      </section>

      <section id="book" className={s.book} data-hides-mobile-cta>
        <div className={s.wrap}>
          <div className={s.bookIntro}>
            <div>
              <h2>Pick a time. Find the leak.</h2>
              <p>Choose a slot below for your free 1:1 strategy call.</p>
            </div>
            <div>
              <h3>You’ll leave knowing</h3>
              <ul className={s.ticks}>
                {TAKEAWAYS.map(t => <li key={t}><Check aria-hidden="true" />{t}</li>)}
              </ul>
            </div>
          </div>
          <Booking />
        </div>
      </section>

      <section className={s.light}>
        <div className={`${s.wrap} ${s.faq}`}>
          <h2>Before you book</h2>
          <div>
            {FAQS.map(f => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className={s.footer}>
        <div className={s.wrap}>
          <p>© {new Date().getFullYear()} {SITE.name}. {SITE.addressLine}</p>
          <p>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms</Link>
          </p>
          <p>This site is not part of or endorsed by Meta or Google. Results vary by business and are not guaranteed.</p>
        </div>
      </footer>

      <MobileCta label={CTA} />
      <PixelConsent />
    </main>
  )
}
