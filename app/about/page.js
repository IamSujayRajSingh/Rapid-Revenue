import PageHero from '@/components/site/page-hero'
import CTASection from '@/components/site/cta-section'
import Link from 'next/link'
import { Award, Rocket, Users, Target } from 'lucide-react'
import { pageMetadata } from '@/lib/seo/metadata'
import FounderIntro from '@/components/founder/founder-intro'
import { JsonLd, webPageSchema, IDS } from '@/components/seo/schemas'

export const metadata = pageMetadata({"title":"About Rapid Revenue | D2C Growth & Profit Engineering Company","absoluteTitle":true,"path":"/about","description":"Rapid Revenue is a D2C growth and Profit Engineering™ company helping Indian ecommerce brands fix unit economics, conversion and RTO before scaling advertising."})
export default function AboutPage() {
  const values = [{icon:Target,t:'Business-first',d:'We optimize the business behind advertising — not the ad account.'},{icon:Rocket,t:'Systems, not hacks',d:'Every engagement produces frameworks, SOPs and dashboards you keep forever.'},{icon:Users,t:'Founder-partner',d:'We operate as an extension of your leadership team — not a vendor.'},{icon:Award,t:'Truth over vanity',d:'Contribution margin, MER, LTV. If it doesn\'t show in the P&L, it doesn\'t count.'}]
  return (
    <main className="bg-background text-heading min-h-screen">
      <JsonLd data={webPageSchema({ type: 'AboutPage', path: '/about', name: 'About Rapid Revenue', description: metadata.description, about: { '@id': IDS.organization } })} />
      <PageHero eyebrow="About Rapid Revenue" title={<>We don't sell advertising.<br /><span className="italic font-light">We engineer businesses.</span></>} subtitle="Rapid Revenue is India's leading Profit Engineering company. We work exclusively with D2C brands ready to scale profitably — not vanity-scale into losses." breadcrumbs={[{label:'About'}]} />
      <section aria-labelledby="what-is-rr" className="pt-4 pb-4 px-6"><div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-card p-7"><h2 id="what-is-rr" className="text-[20px] font-semibold text-heading">What is Rapid Revenue?</h2><p className="mt-3 text-[15px] text-body leading-relaxed">Rapid Revenue is an Indian D2C growth and Profit Engineering™ company. It helps ecommerce founders build profitable, scalable brands by improving unit economics, conversion, RTO and retention before scaling advertising. It was co-founded by <Link href="/founder" className="text-primary underline underline-offset-4">Sujay Raj Singh</Link>.</p></div>
        <div className="rounded-2xl border border-border bg-card p-7"><h2 className="text-[20px] font-semibold text-heading">How is it different from a marketing agency?</h2><p className="mt-3 text-[15px] text-body leading-relaxed">Traditional agencies optimise advertising metrics such as ROAS and CPM. Rapid Revenue judges work by business outcomes: contribution margin, MER, RTO and cash flow. It fixes the business behind the ads first, using its <Link href="/framework" className="text-primary underline underline-offset-4">Profit Engineering™ framework</Link>.</p></div>
      </div></section>
      <section className="py-20 px-6"><div className="max-w-4xl mx-auto space-y-8 text-[17px] text-body leading-relaxed">
        <p>We started Rapid Revenue after watching hundreds of D2C brands burn capital on advertising while ignoring the business behind it. Ad platforms don't fix broken businesses — they amplify them. Amplified brokenness scales losses.</p>
        <p>So we built something different. A firm that starts with unit economics, ends with scaling, and treats performance marketing as one lever — not the whole engine.</p>
        <p>Our mission is simple: help ambitious founders build businesses that are ready to scale before they spend another rupee on advertising. Our vision is to become India's most trusted Profit Engineering partner — the firm founders call when they're serious about growing profitably.</p>
      </div></section>
      <section className="py-20 px-6"><div className="max-w-6xl mx-auto"><h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-gradient mb-12">What we stand for</h2><div className="grid md:grid-cols-2 gap-4">{values.map((v,i)=>{const Icon=v.icon;return(<div key={i} className="rounded-2xl border border-border bg-card p-8"><div className="h-10 w-10 rounded-lg glass flex items-center justify-center"><Icon className="h-5 w-5" /></div><h3 className="mt-5 text-xl font-semibold">{v.t}</h3><p className="mt-2 text-[15px] text-body">{v.d}</p></div>)})}</div></div></section>
      <FounderIntro />
      <CTASection />
    </main>
  )
}
