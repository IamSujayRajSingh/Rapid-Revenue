import Link from 'next/link'
import PageHero from '@/components/site/page-hero'
import CTASection from '@/components/site/cta-section'
import { SERVICES } from '@/lib/data/services'
import { ArrowUpRight } from 'lucide-react'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata = pageMetadata({"title":"D2C Growth Services: Performance Marketing, CRO & More","path":"/services","description":"Meta Ads, Google Ads, CRO, Shopify, retention and marketplace growth for D2C brands, each engineered around unit economics, not vanity metrics."})
export default function ServicesIndex() {
  return (
    <main className="bg-background text-heading min-h-screen">
      <PageHero eyebrow="Services" title={<>A full-stack growth partner<br /><span className="italic font-light">engineered for profit.</span></>} subtitle="From performance media to CRO to retention — every capability tied back to contribution margin, not vanity metrics." breadcrumbs={[{label:'Services'}]} />
      <section className="py-16 px-6"><div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-4">{SERVICES.map(s=>(<Link key={s.slug} href={`/services/${s.slug}`} className="group rounded-2xl border border-border bg-card p-6 hover:bg-background hover:border-primary/40 transition"><div className="text-[11px] tracking-[0.2em] uppercase text-body">Service</div><h3 className="mt-3 text-[19px] font-semibold">{s.title}</h3><p className="mt-2 text-[13px] text-body leading-relaxed">{s.tagline}</p><div className="mt-4 inline-flex items-center gap-1.5 text-[12px] text-body opacity-0 group-hover:opacity-100 transition">Explore <ArrowUpRight className="h-3.5 w-3.5" /></div></Link>))}</div></section>
      <CTASection />
    </main>
  )
}
