import PageHero from '@/components/site/page-hero'
import CTASection from '@/components/site/cta-section'
import Link from 'next/link'
import { Brain, MessageSquareText, MousePointerClick, LineChart, Rocket, ArrowRight } from 'lucide-react'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata = pageMetadata({"title":"Profit Engineering™ Framework for Profitable D2C Growth","path":"/framework","description":"Profit Engineering™ is Rapid Revenue’s five-pillar framework (Psychology, Messaging, Conversion, Profit and Scale) for scaling D2C brands profitably."})
const PILLARS = [
  {n:'01',icon:Brain,title:'Psychology Engineering™',tag:'The Mind',desc:'We decode buyer psychology to reduce friction and engineer trust at every touchpoint.',items:['Buyer psychology mapping','Objection removal','Trust architecture','Behavioral triggers','Cognitive fluency']},
  {n:'02',icon:MessageSquareText,title:'Messaging Engineering™',tag:'The Voice',desc:'Positioning, offers and copy that make buying feel obvious.',items:['Positioning frameworks','Direct-response copy','Creative strategy','Ad angles & hooks','Offer architecture']},
  {n:'03',icon:MousePointerClick,title:'Conversion Engineering™',tag:'The Path',desc:'Every click, scroll and tap engineered to convert.',items:['Funnel design','LP optimization','Checkout rebuild','Upsell architecture','Post-purchase flows']},
  {n:'04',icon:LineChart,title:'Profit Engineering™',tag:'The Truth',desc:'Revenue can lie. Profit tells the truth. We rebuild unit economics.',items:['Contribution margin','CAC · MER · LTV','Cash flow modeling','RTO reduction','Retention economics']},
  {n:'05',icon:Rocket,title:'Scale Engineering™',tag:'The Engine',desc:'Only after the business is profitable do we scale.',items:['Scaling systems','Budget frameworks','Creative velocity','Forecasting','Automation']},
]

export default function FrameworkPage() {
  return (
    <main className="bg-background text-heading min-h-screen">
      <PageHero eyebrow="Our Signature Methodology" title={<>Profit Engineering<sup className="text-3xl md:text-5xl align-super">™</sup></>} subtitle="A proprietary five-pillar framework we deploy to engineer businesses before we scale advertising. Not tactics. Not templates. A system." breadcrumbs={[{label:'Framework'}]} />
      <section aria-labelledby="what-is-pe" className="px-6 pb-4"><div className="max-w-6xl mx-auto rounded-3xl border border-border bg-card p-8 md:p-10">
        <h2 id="what-is-pe" className="text-2xl md:text-3xl font-semibold tracking-tight text-heading">What is Profit Engineering?</h2>
        <p className="mt-4 text-[16px] text-body leading-relaxed max-w-4xl"><strong className="text-heading">Profit Engineering™ is Rapid Revenue’s proprietary methodology for making a D2C brand profitable per order before its advertising is scaled.</strong> It works through five connected pillars: Psychology, Messaging, Conversion, Profit and Scale Engineering™. Instead of judging growth by platform ROAS, it measures contribution margin, MER, customer acquisition cost, RTO and cash flow, then scales spend only when those numbers hold. The methodology grew out of the approach of Rapid Revenue co-founder <Link href="/founder" className="text-primary underline underline-offset-4">Sujay Raj Singh</Link>.</p>
      </div></section>
      <section className="py-20 px-6"><div className="max-w-6xl mx-auto space-y-6">{PILLARS.map((p)=>{const Icon=p.icon;return(<div key={p.n} className="rounded-3xl border border-border bg-card p-8 md:p-10 grid md:grid-cols-[auto_1fr] gap-8 items-start"><div className="flex md:flex-col items-start gap-4"><div className="h-16 w-16 rounded-2xl glass flex items-center justify-center"><Icon className="h-7 w-7" strokeWidth={1.5} /></div><div className="text-[11px] tracking-[0.25em] uppercase text-body font-mono">{p.n} / 05</div></div><div><div className="text-[11px] tracking-[0.25em] uppercase text-body">{p.tag}</div><h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-gradient">{p.title}</h2><p className="mt-3 text-[16px] text-body leading-relaxed">{p.desc}</p><ul className="mt-5 grid grid-cols-2 md:grid-cols-3 gap-2">{p.items.map((it,j)=>(<li key={j} className="rounded-lg border border-border px-3 py-2 text-[12px] text-body">{it}</li>))}</ul></div></div>)})}</div>
        <div className="max-w-6xl mx-auto mt-14 text-center"><Link href="/scale-engineering" className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-[13px]">See Scale Engineering™ deep-dive <ArrowRight className="h-4 w-4" /></Link></div>
      </section>
      <section aria-labelledby="pe-questions" className="py-16 px-6"><div className="max-w-6xl mx-auto">
        <h2 id="pe-questions" className="text-3xl md:text-5xl font-semibold tracking-tight text-gradient">Putting the framework to work</h2>
        <div className="mt-10 grid md:grid-cols-2 gap-4">
          <div className="rounded-3xl border border-border bg-card p-8">
            <h3 className="text-xl md:text-2xl font-semibold">How can a D2C brand improve profitability without increasing ad spend?</h3>
            <p className="mt-3 text-[15px] text-body leading-relaxed">Fix what each existing order earns before buying more orders. The usual levers are:</p>
            <ol className="mt-4 list-decimal pl-5 space-y-2 text-[15px] text-body">
              <li><strong className="text-heading">Reduce RTO</strong> with COD verification, address checks, prepaid nudges and better courier allocation.</li>
              <li><strong className="text-heading">Lift conversion rate</strong> on product pages and checkout, so the same traffic produces more orders.</li>
              <li><strong className="text-heading">Raise average order value</strong> with bundles, thresholds and upsells rather than discounts.</li>
              <li><strong className="text-heading">Improve contribution margin</strong> by reviewing pricing, shipping, packaging and payment costs.</li>
              <li><strong className="text-heading">Grow repeat purchases</strong> through retention flows, so acquisition cost is recovered over more orders.</li>
            </ol>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8">
            <h3 className="text-xl md:text-2xl font-semibold">When is a D2C business ready to scale?</h3>
            <p className="mt-3 text-[15px] text-body leading-relaxed">A brand is ready to scale advertising when more spend is likely to add profit, not just revenue. Check that:</p>
            <ul className="mt-4 space-y-2 text-[15px] text-body list-disc pl-5">
              <li>Contribution margin per order stays positive after marketing cost at your target CAC.</li>
              <li>RTO is under control and measured by channel, pin code and payment method.</li>
              <li>Conversion rate and AOV are stable across weeks, not one good spike.</li>
              <li>You have enough new creative to keep performance steady as budgets rise.</li>
              <li>Cash flow and inventory can support higher order volumes.</li>
            </ul>
            <p className="mt-4 text-[14px] text-body">Use the <Link href="/blog/ecommerce-scaling-checklist" className="text-primary underline underline-offset-4">ecommerce scaling checklist</Link> and the <Link href="/calculator" className="text-primary underline underline-offset-4">profit calculator</Link> to test your numbers.</p>
          </div>
        </div>
      </div></section>
      <CTASection />
    </main>
  )
}
