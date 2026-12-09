import Link from 'next/link'
import PageHero from '@/components/site/page-hero'
import CTASection from '@/components/site/cta-section'
import { SERVICES, getService } from '@/lib/data/services'
import { Check, ArrowRight } from 'lucide-react'
import { SITE } from '@/lib/site-config'
import { notFound } from 'next/navigation'
import FAQ from '@/components/site/faq'
import { BLOGS } from '@/lib/data/blogs'
import { pageMetadata, clampDescription } from '@/lib/seo/metadata'
import { JsonLd, serviceSchema } from '@/components/seo/schemas'
import { ENGAGEMENTS } from '@/lib/data/founder'
import { bookingUrl } from '@/lib/data/offers'

export async function generateStaticParams() { return SERVICES.map(s => ({ slug: s.slug })) }
export async function generateMetadata({ params }) {
  const p = await params; const s = getService(p.slug); if (!s) return {}
  // Optional seoTitle/seoDescription (set on rewritten pages) override the builder-era template.
  return pageMetadata({ title: s.seoTitle || `${s.title} for D2C Brands`, path: `/services/${s.slug}`, description: s.seoDescription || clampDescription(`${s.tagline} ${s.overview}`) })
}

export default async function ServicePage({ params }) {
  const p = await params; const s = getService(p.slug); if (!s) return notFound()
  const sections = [{t:'Overview',c:<div className="space-y-4 text-[16px] text-body leading-relaxed"><p>{s.overview}</p>{(s.intro || []).map((para,i)=>(<p key={i}>{para}</p>))}</div>},...(s.problems?.length ? [{t:'Problems this solves',c:<ul className="space-y-2 list-disc pl-5 text-[15px] text-body">{s.problems.map((b,i)=>(<li key={i}>{b}</li>))}</ul>}] : []),{t:'Benefits',c:<ul className="space-y-2">{s.benefits.map((b,i)=>(<li key={i} className="flex items-start gap-3 text-[15px] text-body"><Check className="h-4 w-4 text-emerald-700 mt-1" />{b}</li>))}</ul>},{t:'Process',c:<ol className="space-y-3">{s.process.map((b,i)=>(<li key={i} className="flex items-start gap-3 text-[15px] text-body"><span className="font-mono text-body flex-shrink-0">0{i+1}</span>{b}</li>))}</ol>},{t:'Deliverables',c:<ul className="space-y-2">{s.deliverables.map((b,i)=>(<li key={i} className="flex items-start gap-3 text-[15px] text-body"><Check className="h-4 w-4 text-emerald-700 mt-1" />{b}</li>))}</ul>},{t:'Ideal client',c:<p className="text-[15px] text-body">{s.ideal}</p>}]
  return (
    <main className="bg-background text-heading min-h-screen">
      <JsonLd data={serviceSchema(s)} />
      <PageHero eyebrow={`Service`} title={s.title} subtitle={s.tagline} breadcrumbs={[{label:'Services',href:'/services'},{label:s.title}]} />
      <section className="py-16 px-6"><div className="max-w-4xl mx-auto space-y-4">{sections.map((sec,i)=>(<div key={i} className="rounded-2xl border border-border bg-card p-8"><h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-gradient mb-4">{sec.t}</h2>{sec.c}</div>))}
        {s.engagements?.length > 0 && (<div className="rounded-2xl border border-border bg-card p-8" data-cta-location="service-engagements"><h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-gradient mb-4">Ways to work with us</h2><div className={s.engagements.length === 2 ? "grid md:grid-cols-2 gap-3" : "grid md:grid-cols-3 gap-3"}>{s.engagements.map(n => ENGAGEMENTS.find(e => e.name === n)).filter(Boolean).map(e => (<div key={e.name} className="rounded-xl border border-border p-5"><div className="text-[15px] font-semibold text-heading">{e.name}</div><div className="mt-1 text-[14px] text-heading">{e.price} <span className="text-body">· {e.cadence}</span></div><p className="mt-2 text-[13px] text-body leading-relaxed">{e.summary}</p></div>))}</div><p className="mt-4 text-[13px] text-body">Prices as published by Rapid Revenue; scope is agreed on a strategy call. <Link href="/founder#work-with-me" className="text-primary underline underline-offset-4">Compare engagement options</Link>.</p></div>)}
        <div className="rounded-2xl border border-border bg-gradient-to-br from-card to-transparent p-8 text-center"><h3 className="text-2xl font-semibold">Ready to engineer profitable growth?</h3><a href={s.engagements ? bookingUrl('service', s.slug) : SITE.calendly} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-[14px] font-medium">Book Strategy Call<ArrowRight className="h-4 w-4" /></a></div>
      </div></section>
      {s.faqs?.length > 0 && <FAQ items={s.faqs} title={`${s.title}: common questions`} />}
      {(() => { const reads = (s.related || []).map(slug => BLOGS.find(b => b.slug === slug)).filter(Boolean); return reads.length > 0 && (
        <section className="pb-12 px-6"><div className="max-w-4xl mx-auto"><h2 className="text-[11px] tracking-[0.25em] uppercase text-heading mb-4">Related guides</h2><div className="grid md:grid-cols-3 gap-3">{reads.map(r=>(<Link key={r.slug} href={`/blog/${r.slug}`} className="rounded-xl border border-border bg-card p-4 hover:border-primary/40"><div className="text-[11px] uppercase tracking-[0.15em] text-body">{r.category}</div><div className="mt-1.5 text-[14px] font-semibold line-clamp-2">{r.title}</div></Link>))}</div>
        <p className="mt-6 text-[14px] text-body">Every service is delivered through the <Link href="/framework" className="text-primary underline underline-offset-4">Profit Engineering™ framework</Link>, developed at Rapid Revenue under co-founder <Link href="/founder" className="text-primary underline underline-offset-4">Sujay Raj Singh</Link>.</p></div></section>) })()}
      <section className="pb-20 px-6"><div className="max-w-4xl mx-auto"><h2 className="text-[11px] tracking-[0.25em] uppercase text-heading mb-4">Related services</h2><div className="grid md:grid-cols-3 gap-3">{SERVICES.filter(x=>x.slug!==s.slug).slice(0,3).map(x=>(<Link key={x.slug} href={`/services/${x.slug}`} className="rounded-xl border border-border bg-card p-4 hover:border-primary/40"><div className="text-[14px] font-semibold">{x.title}</div><div className="text-[12px] text-body mt-1 line-clamp-2">{x.tagline}</div></Link>))}</div></div></section>
      <CTASection />
    </main>
  )
}
