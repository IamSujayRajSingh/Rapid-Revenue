import Link from 'next/link'
import { ArrowRight, ArrowUpRight, ChevronRight, Linkedin, GraduationCap, Briefcase, Target, Layers, LineChart, Store, Brain, MessageSquareText, MousePointerClick, Rocket, Check } from 'lucide-react'
import CTASection from '@/components/site/cta-section'
import FAQ from '@/components/site/faq'
import Reveal from '@/components/site/reveal'
import SectionLabel from '@/components/site/section-label'
import FounderPhoto from '@/components/founder/founder-photo'
import { SITE } from '@/lib/site-config'
import { FOUNDER, FOUNDER_EXPERTISE, FOUNDER_FAQS, FOUNDER_READING, ENGAGEMENTS } from '@/lib/data/founder'
import { BLOGS } from '@/lib/data/blogs'
import { pageMetadata } from '@/lib/seo/metadata'
import { JsonLd, personSchema, profilePageSchema, breadcrumbSchema } from '@/components/seo/schemas'

const TITLE = 'Sujay Raj Singh | Co-Founder of Rapid Revenue & D2C Growth Strategist'
const DESCRIPTION = 'Meet Sujay Raj Singh, co-founder of Rapid Revenue and D2C growth strategist specializing in performance marketing, ecommerce profitability and Profit Engineering.'

export const metadata = pageMetadata({
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  path: FOUNDER.path,
  type: 'profile',
  image: { url: FOUNDER.image.og.src, width: FOUNDER.image.og.width, height: FOUNDER.image.og.height, alt: FOUNDER.image.alt },
  openGraph: { firstName: FOUNDER.givenName, lastName: FOUNDER.familyName },
})

const CRUMBS = [{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Meet the Founder', href: FOUNDER.path }]

const PHILOSOPHY = [
  { t: 'Advertising amplifies a business. It does not fix it.', d: 'Ads multiply whatever already exists. Strong economics get accelerated; weak economics get expensive faster.' },
  { t: 'Revenue growth is not the same as profitable growth.', d: 'A rising top line can hide shrinking contribution margin, rising acquisition costs and cash stuck in returned orders.' },
  { t: 'Scale follows unit economics, never the other way round.', d: 'Budgets should grow when the numbers per order hold up, not because a dashboard looks good for a week.' },
  { t: 'Psychology, conversion and operations are one system.', d: 'The promise made in an ad has to be kept on the product page, at checkout, at COD verification and at the doorstep.' },
  { t: 'Every marketing decision is a business decision.', d: 'Work is judged by contribution margin, cash flow and repeatable growth, not by platform metrics alone.' },
]

const PILLARS = [
  { icon: Brain, name: 'Psychology Engineering™', problem: 'Visitors hesitate, distrust the brand or abandon before buying.', role: 'Maps buyer motivations and objections so every touchpoint builds trust and reduces friction.' },
  { icon: MessageSquareText, name: 'Messaging Engineering™', problem: 'Generic positioning, unclear offers and creative that stops working quickly.', role: 'Builds positioning, offers and ad angles that make the purchase decision feel obvious.' },
  { icon: MousePointerClick, name: 'Conversion Engineering™', problem: 'Paid traffic arrives but product pages and checkout leak buyers.', role: 'Optimises funnels, product pages, checkout and post-purchase flows to turn intent into orders.' },
  { icon: LineChart, name: 'Profit Engineering™', problem: 'Revenue grows while margin, RTO and cash flow quietly get worse.', role: 'Rebuilds unit economics: contribution margin, CAC, MER, LTV and Return-to-Origin losses.' },
  { icon: Rocket, name: 'Scale Engineering™', problem: 'Raising budgets breaks efficiency and makes results unpredictable.', role: 'Scales with budget frameworks, creative velocity and forecasting once the economics hold.' },
]

const CASE_ACTIONS = ['Restructured Meta Ads campaigns', 'Improved advertising creatives', 'Introduced COD verification', 'Optimised courier allocation', 'Modified the checkout process']

const EXPERTISE_GROUPS = ['Acquisition & media', 'Conversion & customer', 'Profitability & operations', 'Strategy & scale']

export default function FounderPage() {
  const reading = FOUNDER_READING.map(slug => BLOGS.find(b => b.slug === slug)).filter(Boolean)
  return (
    <main className="bg-background text-heading min-h-screen">
      <JsonLd data={personSchema()} />
      <JsonLd data={profilePageSchema({ title: TITLE, description: DESCRIPTION })} />
      <JsonLd data={breadcrumbSchema(CRUMBS)} />

      {/* 1. Founder hero */}
      <section id="founder-hero" data-cta-location="founder-hero" className="relative pt-32 md:pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute top-0 left-1/3 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgb(var(--primary)/0.10),transparent_70%)] blur-3xl" />
          <div className="absolute inset-0 bg-grid opacity-30" />
        </div>
        <div className="max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-1.5 text-[12px] text-body flex-wrap">
              {CRUMBS.map((c, i) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden="true" />}
                  {i < CRUMBS.length - 1 ? <Link href={c.href} className="hover:text-primary transition">{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
            <div className="animate-in fade-in slide-in-from-bottom-3 duration-700 motion-reduce:animate-none">
              <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-body mb-6"><span className="h-px w-8 bg-border" />Meet the Founder</div>
              <h1 className="pb-2 text-[48px] md:text-[76px] leading-[1.06] font-semibold tracking-[-0.035em] text-gradient">{FOUNDER.name}</h1>
              <p className="mt-5 text-[13px] md:text-[14px] font-medium text-primary leading-relaxed">{FOUNDER.roleLine}</p>
              <p className="mt-8 text-[26px] md:text-[34px] leading-[1.15] font-semibold tracking-[-0.02em] text-heading">Engineering Profitable Growth for D2C Brands.</p>
              <p className="mt-5 text-[17px] md:text-[18px] text-body max-w-xl leading-relaxed">I help D2C founders move beyond vanity metrics, fix revenue leaks, improve unit economics and build businesses that can scale profitably.</p>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <a href={SITE.calendly} target="_blank" rel="noopener" className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 text-[14px] font-medium hover:bg-primary-hover transition-all glow-white">
                  Book a Strategy Call<ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </a>
                <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer me" className="group inline-flex items-center justify-center gap-2 rounded-full glass px-6 py-3.5 text-[14px] font-medium hover:bg-secondary transition-all">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />Connect on LinkedIn
                </a>
              </div>
              <p className="mt-8 text-[13px] text-body">Co-founder of <Link href="/about" className="text-heading underline decoration-border underline-offset-4 hover:text-primary">Rapid Revenue</Link>, the D2C growth and Profit Engineering™ company.</p>
            </div>
            <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
              <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-highlight/40 to-transparent blur-2xl" aria-hidden="true" />
              <figure className="relative overflow-hidden rounded-[32px] border border-border bg-card shadow-2xl shadow-heading/[0.08]">
                <FounderPhoto priority sizes="(min-width: 1152px) 470px, (min-width: 1024px) 40vw, (min-width: 520px) 460px, 92vw" className="block h-auto w-full" />
                <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl glass px-4 py-3 text-[12px]">
                  <span className="font-medium text-heading">{FOUNDER.name}</span>
                  <span className="text-body">Co-Founder · Rapid Revenue</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Professional authority and experience */}
      <section id="credentials" aria-labelledby="credentials-heading" className="py-20 px-6 border-y border-border bg-secondary/40">
        <div className="max-w-6xl mx-auto">
          <SectionLabel>At a glance</SectionLabel>
          <h2 id="credentials-heading" className="mt-4 text-[32px] md:text-[48px] leading-[1.1] pb-1 font-semibold tracking-[-0.03em] text-gradient max-w-3xl">Experience, credentials and focus.</h2>
          <dl className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: Briefcase, t: 'Current role', d: `${FOUNDER.jobTitle}, Rapid Revenue` },
              { icon: GraduationCap, t: 'Education', d: `${FOUNDER.education.degree}, ${FOUNDER.education.institution} (${FOUNDER.education.year})` },
              { icon: Layers, t: 'Methodology', d: 'Profit Engineering™, a five-pillar system for profitable D2C growth' },
              { icon: Target, t: 'Who I work with', d: 'Indian D2C brands earning roughly ₹3 lakh to ₹50 lakh a month, spending ₹1–5 lakh a month on ads' },
              { icon: Store, t: 'Categories', d: 'Fashion, apparel, skincare, beauty, supplements, healthcare and other ecommerce brands' },
              { icon: LineChart, t: 'Documented outcome', d: '60 days: RTO ≈28–29% → ≈15% and ROAS 1.5x → 3.7x (founder-reported; see the case below)', href: '#client-results' },
            ].map(({ icon: Icon, t, d, href }) => (
              <div key={t} className="rounded-2xl border border-border bg-card p-6">
                <div className="h-10 w-10 rounded-lg glass flex items-center justify-center"><Icon className="h-5 w-5 text-primary" aria-hidden="true" /></div>
                <dt className="mt-5 text-[11px] tracking-[0.2em] uppercase text-body">{t}</dt>
                <dd className="mt-2 text-[16px] leading-relaxed text-heading font-medium">{href ? <a href={href} className="hover:text-primary">{d}</a> : d}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-3xl text-[13px] leading-relaxed text-body">This page lists only facts and outcomes that can be documented, each with its measurement basis. Company-wide totals are not presented here as personal achievements.</p>
        </div>
      </section>

      {/* 3. Journey */}
      <section id="journey" aria-labelledby="journey-heading" className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div>
            <SectionLabel>My journey</SectionLabel>
            <h2 id="journey-heading" className="mt-4 text-[32px] md:text-[48px] leading-[1.1] pb-1 font-semibold tracking-[-0.03em] text-gradient">From Mechanical Engineering to D2C Growth</h2>
          </div>
          <Reveal className="space-y-6 text-[17px] text-body leading-relaxed">
            <p>I trained as a mechanical engineer, graduating with a B.Tech in Mechanical Engineering from Techno India Salt Lake in 2019. Engineering teaches you to see everything as a system: inputs, outputs, constraints and losses. When a machine underperforms, you don’t just add more fuel. You find where the energy is leaking.</p>
            <p>When I moved into digital marketing, I started where most people start: running ads. The work was judged on ROAS, cost per purchase and click-through rates, and for a while those numbers felt like the whole story.</p>
            <p>They weren’t. Working with ecommerce brands, I kept seeing founders increase ad spend, watch revenue rise, and still struggle. The real problems sat underneath the ad account: product pages that didn’t convert, high Return-to-Origin rates on cash-on-delivery orders, thin contribution margins and cash tied up in failed deliveries. A platform can report a healthy ROAS while the business behind it is losing money.</p>
            <p className="text-heading font-medium">That is why I stopped treating advertising as the starting point. Most D2C brands don’t lack traffic. They lack the business economics that make traffic profitable.</p>
            <p>Rapid Revenue was built around that idea. We look at customer psychology, positioning, creative, conversion, RTO, retention and contribution margin as one connected system, and we fix the weakest parts before we scale. Over time, that way of working became a repeatable methodology: <Link href="/framework" className="text-primary underline underline-offset-4">Profit Engineering™</Link>.</p>
          </Reveal>
        </div>
      </section>

      {/* 4. Philosophy */}
      <section id="philosophy" aria-labelledby="philosophy-heading" className="py-24 px-6 border-y border-border bg-secondary/40">
        <div className="max-w-6xl mx-auto">
          <SectionLabel>My philosophy</SectionLabel>
          <h2 id="philosophy-heading" className="mt-4 text-[32px] md:text-[48px] leading-[1.1] pb-1 font-semibold tracking-[-0.03em] text-gradient max-w-3xl">Five principles behind every engagement.</h2>
          <ol className="mt-12 grid md:grid-cols-2 gap-4">
            {PHILOSOPHY.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 0.04} className={`rounded-3xl border border-border bg-card p-8 ${i === 0 ? 'md:col-span-2 bg-gradient-to-br from-card to-secondary' : ''}`}>
                <span className="font-mono text-[12px] text-primary">0{i + 1}</span>
                <h3 className={`mt-3 font-semibold tracking-tight text-heading ${i === 0 ? 'text-[28px] md:text-[40px] leading-[1.1]' : 'text-[22px] md:text-[26px] leading-snug'}`}>{p.t}</h3>
                <p className="mt-3 text-[15px] text-body leading-relaxed max-w-2xl">{p.d}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-8 text-[14px] text-body">Read more in <Link href="/philosophy" className="text-primary underline underline-offset-4">Rapid Revenue’s philosophy</Link>.</p>
        </div>
      </section>

      {/* 5. Profit Engineering framework */}
      <section id="framework" aria-labelledby="framework-heading" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-3xl">
              <SectionLabel>The methodology</SectionLabel>
              <h2 id="framework-heading" className="mt-4 text-[32px] md:text-[48px] leading-[1.1] pb-1 font-semibold tracking-[-0.03em] text-gradient">The Profit Engineering™ Framework</h2>
              <p className="mt-5 text-[16px] text-body leading-relaxed">Profit Engineering™ is Rapid Revenue’s proprietary five-pillar methodology. It improves a brand’s underlying economics first, so advertising has something worth scaling.</p>
            </div>
            <Link href="/framework" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-primary hover:underline">Explore the full framework<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <ol className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {PILLARS.map(({ icon: Icon, name, problem, role }, i) => (
              <Reveal as="li" key={name} delay={i * 0.05} className="flex flex-col rounded-3xl border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-2xl bg-primary/10 flex items-center justify-center"><Icon className="h-5 w-5 text-primary" aria-hidden="true" /></div>
                  <span className="font-mono text-[11px] text-body">0{i + 1} / 05</span>
                </div>
                <h3 className="mt-6 text-[18px] font-semibold tracking-tight">{name}</h3>
                <p className="mt-4 text-[11px] tracking-[0.18em] uppercase text-body">Problem it solves</p>
                <p className="mt-1.5 text-[14px] text-body leading-relaxed">{problem}</p>
                <p className="mt-4 text-[11px] tracking-[0.18em] uppercase text-body">Its role</p>
                <p className="mt-1.5 text-[14px] text-heading leading-relaxed">{role}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-6 text-[14px] text-body">See how the fifth pillar works in practice: <Link href="/scale-engineering" className="text-primary underline underline-offset-4">Scale Engineering™</Link>.</p>
        </div>
      </section>

      {/* 6. Areas of expertise */}
      <section id="expertise" aria-labelledby="expertise-heading" className="py-24 px-6 border-y border-border bg-secondary/40">
        <div className="max-w-6xl mx-auto">
          <SectionLabel>Areas of expertise</SectionLabel>
          <h2 id="expertise-heading" className="mt-4 text-[32px] md:text-[48px] leading-[1.1] pb-1 font-semibold tracking-[-0.03em] text-gradient max-w-3xl">Where I spend my time.</h2>
          <div className="mt-12 grid md:grid-cols-2 gap-4">
            {EXPERTISE_GROUPS.map(group => (
              <div key={group} className="rounded-3xl border border-border bg-card p-7">
                <h3 className="text-[13px] tracking-[0.2em] uppercase text-body">{group}</h3>
                <ul className="mt-5 grid gap-2">
                  {FOUNDER_EXPERTISE.filter(e => e.group === group).map(e => (
                    <li key={e.label}>
                      <Link href={e.href} className="group flex items-center justify-between gap-3 rounded-xl border border-border px-4 py-3 text-[15px] text-heading hover:border-primary/40 hover:bg-background transition">
                        {e.label}<ArrowUpRight className="h-4 w-4 text-body group-hover:text-primary transition" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Selected client results */}
      <section id="client-results" aria-labelledby="results-heading" className="py-24 px-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <SectionLabel>Selected client results</SectionLabel>
          <h2 id="results-heading" className="mt-4 text-[32px] md:text-[48px] leading-[1.1] pb-1 font-semibold tracking-[-0.03em] text-gradient max-w-3xl">D2C Fashion Brand: a 60-day growth turnaround.</h2>
          <p className="mt-5 max-w-3xl text-[16px] text-body leading-relaxed">An anonymised D2C fashion brand came to Rapid Revenue with high Return-to-Origin rates and fluctuating ROAS. The client’s identity is withheld.</p>
          <article className="mt-12 overflow-hidden rounded-[32px] border border-border bg-card">
            <div className="grid lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-border">
              <div className="p-7 md:p-9">
                <h3 className="text-[13px] tracking-[0.2em] uppercase text-body">Starting point</h3>
                <ul className="mt-5 space-y-3 text-[15px] text-heading">
                  <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />High RTO, approximately 28–29% of shipped orders</li>
                  <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />Fluctuating ROAS, around 1.5x</li>
                </ul>
              </div>
              <div className="p-7 md:p-9">
                <h3 className="text-[13px] tracking-[0.2em] uppercase text-body">What we changed</h3>
                <ol className="mt-5 space-y-3 text-[15px] text-heading">
                  {CASE_ACTIONS.map((a, i) => <li key={a} className="flex gap-3"><span className="font-mono text-[12px] text-primary pt-0.5">0{i + 1}</span>{a}</li>)}
                </ol>
              </div>
              <div className="p-7 md:p-9 bg-primary/5">
                <h3 className="text-[13px] tracking-[0.2em] uppercase text-body">Reported result · 60 days</h3>
                <dl className="mt-5 grid grid-cols-2 gap-5">
                  <div><dt className="text-[13px] text-body">RTO rate</dt><dd className="mt-1 text-[15px] text-body line-through">≈28–29%</dd><dd className="text-[34px] font-semibold tracking-tight text-primary">≈15%</dd></div>
                  <div><dt className="text-[13px] text-body">ROAS</dt><dd className="mt-1 text-[15px] text-body line-through">1.5x</dd><dd className="text-[34px] font-semibold tracking-tight text-primary">3.7x</dd></div>
                </dl>
              </div>
            </div>
            <div className="border-t border-border p-7 md:p-9 grid md:grid-cols-[1fr_auto] gap-6 items-start">
              <div className="text-[13px] leading-relaxed text-body space-y-2">
                <p><strong className="text-heading">Measurement basis.</strong> Approximate figures reported by the founder for a 60-day period. RTO is the share of shipped orders returned to origin; ROAS is the advertising platform’s reported return on ad spend, which does not measure contribution margin.</p>
                <p><strong className="text-heading">Limitations.</strong> Not independently audited; matched original reports are pending verification. The five changes were made together, so the effect of each one has not been isolated.</p>
              </div>
              <Link href="/portfolio#featured-case" className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-[13px] font-medium hover:bg-secondary whitespace-nowrap">View the full case<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </article>
        </div>
      </section>

      {/* 8. Thought leadership */}
      <section id="insights" aria-labelledby="insights-heading" className="py-24 px-6 border-y border-border bg-secondary/40">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-3xl">
              <SectionLabel>Insights</SectionLabel>
              <h2 id="insights-heading" className="mt-4 text-[32px] md:text-[48px] leading-[1.1] pb-1 font-semibold tracking-[-0.03em] text-gradient">Thinking on profitable D2C growth.</h2>
              <p className="mt-5 text-[16px] text-body leading-relaxed">Guides from the Rapid Revenue blog on the problems I work on most: profitability, Meta Ads, contribution margin, RTO, ROAS versus MER and conversion.</p>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-primary hover:underline">Read the blog<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <ul className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reading.map((b, i) => (
              <li key={b.slug} className={i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}>
                <Link href={`/blog/${b.slug}`} className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 hover:border-primary/40 transition">
                  <span className="text-[11px] tracking-[0.15em] uppercase text-body">{b.category} · {b.readingTime}</span>
                  <h3 className="mt-3 text-[19px] font-semibold leading-snug tracking-tight text-heading">{b.title}</h3>
                  <p className="mt-3 text-[14px] text-body leading-relaxed line-clamp-3">{b.excerpt}</p>
                  <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-[13px] text-primary">Read the guide<ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. Work directly with me */}
      <section id="work-with-me" data-cta-location="founder-engagements" aria-labelledby="work-heading" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionLabel>Work directly with me</SectionLabel>
          <h2 id="work-heading" className="mt-4 text-[32px] md:text-[48px] leading-[1.1] pb-1 font-semibold tracking-[-0.03em] text-gradient max-w-3xl">Three ways to work with Rapid Revenue.</h2>
          <p className="mt-5 max-w-3xl text-[16px] text-body leading-relaxed">Choose the level of support that fits your stage. If you are not sure which is right, we will decide together on the strategy call.</p>
          <div className="mt-12 grid lg:grid-cols-3 gap-4">
            {ENGAGEMENTS.map(e => (
              <article key={e.name} className={`relative flex flex-col rounded-3xl border p-8 ${e.featured ? 'border-primary/40 bg-gradient-to-br from-card to-secondary glow-white' : 'border-border bg-card'}`}>
                {e.featured && <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-[11px] font-medium text-primary-foreground">Most comprehensive</span>}
                <h3 className="text-[22px] font-semibold tracking-tight">{e.name}</h3>
                <p className="mt-4 text-[30px] font-semibold tracking-tight text-heading">{e.price}</p>
                <p className="text-[13px] text-body">{e.cadence}</p>
                <p className="mt-5 text-[15px] text-body leading-relaxed">{e.summary}</p>
                <ul className="mt-6 space-y-2.5 text-[14px] text-heading">
                  {e.points.map(p => <li key={p} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{p}</li>)}
                </ul>
                <a href={SITE.calendly} target="_blank" rel="noopener" className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[14px] font-medium transition ${e.featured ? 'bg-primary text-primary-foreground hover:bg-primary-hover' : 'glass hover:bg-secondary'}`}>
                  Book a Strategy Call<ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
          <p className="mt-6 text-[13px] text-body">Prices in Indian rupees. Scope, deliverables and final terms are confirmed in writing before an engagement starts. See all <Link href="/services" className="text-primary underline underline-offset-4">services</Link>.</p>
        </div>
      </section>

      {/* 10. Founder FAQs */}
      <div id="faq" className="border-t border-border bg-secondary/40">
        <FAQ items={FOUNDER_FAQS} title="Questions about Sujay and Rapid Revenue" eyebrow="Founder FAQs" />
      </div>

      {/* 11. Final CTA */}
      <div data-cta-location="founder-final-cta">
        <CTASection
          title={<>Your business doesn’t need more random marketing experiments.<br /><span className="italic font-light">It needs a growth system.</span></>}
          subtitle="Let’s identify what’s limiting your growth and build a practical roadmap toward profitable scaling."
          primary="Book a Strategy Call"
        />
      </div>
    </main>
  )
}
