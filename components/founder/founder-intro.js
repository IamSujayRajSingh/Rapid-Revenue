import Link from 'next/link'
import { ArrowRight, Linkedin } from 'lucide-react'
import FounderPhoto from '@/components/founder/founder-photo'
import SectionLabel from '@/components/site/section-label'
import { FOUNDER } from '@/lib/data/founder'

// Compact founder introduction reused on the home and About pages. Links to /founder.
export default function FounderIntro({ headingLevel = 'h2', className = '' }) {
  const Heading = headingLevel
  return (
    <section id="founder" data-cta-location="founder-intro" aria-labelledby="founder-intro-heading" className={`relative py-24 px-6 ${className}`}>
      <div className="max-w-6xl mx-auto grid md:grid-cols-[0.75fr_1.25fr] gap-10 md:gap-16 items-center">
        <div className="relative mx-auto w-full max-w-[340px]">
          <div className="absolute -inset-3 rounded-[32px] bg-gradient-to-br from-highlight/40 to-transparent blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[28px] border border-border bg-card shadow-xl shadow-heading/[0.06]">
            <FounderPhoto sizes="(min-width: 768px) 340px, 86vw" className="block h-auto w-full" />
          </div>
        </div>
        <div>
          <SectionLabel>Meet the founder</SectionLabel>
          <Heading id="founder-intro-heading" className="mt-4 text-[32px] md:text-[48px] leading-[1.1] pb-1 font-semibold tracking-[-0.03em] text-gradient">{FOUNDER.name}</Heading>
          <p className="mt-3 text-[14px] font-medium text-primary">{FOUNDER.jobTitle}, Rapid Revenue</p>
          <p className="mt-6 text-[17px] text-body leading-relaxed max-w-2xl">A mechanical engineer turned D2C growth strategist, Sujay co-founded Rapid Revenue on one idea: advertising amplifies a business, it doesn’t fix it. He helps founders repair unit economics, conversion and RTO first, so ad spend can scale profitably.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href={FOUNDER.path} className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 text-[14px] font-medium hover:bg-primary-hover transition-all">Read Sujay’s story<ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" /></Link>
            <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full glass px-6 py-3.5 text-[14px] font-medium hover:bg-secondary transition-all"><Linkedin className="h-4 w-4" aria-hidden="true" />Connect on LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  )
}
