import Link from 'next/link'
import { FounderHeadshot } from '@/components/founder/founder-photo'
import { FOUNDER } from '@/lib/data/founder'
import { SITE } from '@/lib/site-config'

// Authorship is shown truthfully: an article is attributed to Sujay Raj Singh only when its
// data sets author: 'sujay-raj-singh' (after he confirms he wrote or reviewed it).
// Otherwise Rapid Revenue is shown as the author/publisher.
const isFounder = author => author === FOUNDER.slug

export default function ArticleByline({ author, dateLabel, dateTime, updatedLabel, updatedDateTime, readingTime, reviewedBy }) {
  return (
    <div className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-body">
      <span>By {isFounder(author) ? <Link href={FOUNDER.path} rel="author" className="text-heading font-medium hover:text-primary">{FOUNDER.name}</Link> : <Link href="/about" className="text-heading font-medium hover:text-primary">{SITE.name}</Link>}</span>
      {reviewedBy === FOUNDER.slug && <><span aria-hidden="true">·</span><span>Reviewed by <Link href={FOUNDER.path} className="text-heading font-medium hover:text-primary">{FOUNDER.name}</Link></span></>}
      {dateLabel && <><span aria-hidden="true">·</span><span>Published <time dateTime={dateTime}>{dateLabel}</time></span></>}
      {updatedLabel && <><span aria-hidden="true">·</span><span>Updated <time dateTime={updatedDateTime}>{updatedLabel}</time></span></>}
      {readingTime && <><span aria-hidden="true">·</span><span>{readingTime}</span></>}
    </div>
  )
}

export function AuthorBox({ author }) {
  if (isFounder(author)) {
    return (
      <aside aria-label="About the author" className="mt-12 flex flex-col sm:flex-row gap-5 rounded-2xl border border-border bg-card p-6">
        <FounderHeadshot size={80} className="h-20 w-20 shrink-0 rounded-2xl object-cover" />
        <div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-body">About the author</p>
          <p className="mt-1 text-[18px] font-semibold"><Link href={FOUNDER.path} rel="author" className="hover:text-primary">{FOUNDER.name}</Link></p>
          <p className="text-[13px] text-body">{FOUNDER.jobTitle}, {SITE.name}</p>
          <p className="mt-3 text-[14px] text-body leading-relaxed">{FOUNDER.shortBio}</p>
          <div className="mt-3 flex gap-4 text-[13px]"><Link href={FOUNDER.path} className="text-primary hover:underline">Full profile</Link><a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">LinkedIn</a></div>
        </div>
      </aside>
    )
  }
  return (
    <aside aria-label="About the publisher" className="mt-12 flex flex-col sm:flex-row gap-5 rounded-2xl border border-border bg-card p-6">
      <FounderHeadshot size={64} className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
      <div>
        <p className="text-[11px] tracking-[0.2em] uppercase text-body">Published by {SITE.name}</p>
        <p className="mt-2 text-[14px] text-body leading-relaxed">{SITE.name} is a D2C growth and Profit Engineering™ company co-founded by <Link href={FOUNDER.path} className="text-primary hover:underline">{FOUNDER.name}</Link>. We help Indian ecommerce brands fix unit economics, conversion and RTO before scaling advertising. <Link href="/about" className="text-primary hover:underline">About us</Link>.</p>
      </div>
    </aside>
  )
}
