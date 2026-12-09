import Link from 'next/link'
import PageHero from '@/components/site/page-hero'
import ArticleByline, { AuthorBox } from '@/components/blog/author'
import ArticleBody, { headingsOf, slugify } from '@/components/blog/article-body'
import OfferCta from '@/components/blog/offer-cta'
import { ALL_BLOGS, BLOGS, getBlog, isPublished } from '@/lib/data/blogs'
import { getCluster } from '@/lib/data/clusters'
import { notFound } from 'next/navigation'
import { SITE } from '@/lib/site-config'
import { articleSchema, faqSchema, JsonLd } from '@/components/seo/schemas'
import { pageMetadata } from '@/lib/seo/metadata'
import { articlePublished, formatDate } from '@/lib/seo/dates'

// Every article in lib/data/articles is generated, drafts included (drafts are noindex and show a
// visible notice so the owner can review them at their real URL before publishing).
export async function generateStaticParams() { return ALL_BLOGS.map(b => ({ slug: b.slug })) }

export async function generateMetadata({ params }) {
  const p = await params; const b = getBlog(p.slug); if (!b) return {}
  const published = articlePublished(b)
  const authorUrl = b.author === 'sujay-raj-singh' ? `${SITE.url}/founder` : `${SITE.url}/about`
  return pageMetadata({
    title: b.seoTitle,
    absoluteTitle: true,
    description: b.metaDescription,
    path: `/blog/${b.slug}`,
    type: 'article',
    noindex: b.status !== 'published',
    image: { url: '/og.png', width: 1200, height: 630, alt: b.title },
    openGraph: {
      ...(published ? { publishedTime: published } : {}),
      ...(b.updated ? { modifiedTime: b.updated } : {}),
      section: getCluster(b.cluster)?.name || b.category,
      authors: [authorUrl],
    },
  })
}

export default async function BlogPost({ params }) {
  const p = await params; const b = getBlog(p.slug); if (!b) return notFound()
  const draft = b.status !== 'published'
  const cluster = getCluster(b.cluster)
  const published = articlePublished(b)
  const isPillar = cluster?.pillar === b.slug
  const pillar = cluster?.pillar && !isPillar ? getBlog(cluster.pillar) : null
  const pillarLinkable = pillar && (draft || isPublished(pillar.slug))
  const spokes = isPillar ? (draft ? ALL_BLOGS : BLOGS).filter(x => x.cluster === b.cluster && x.slug !== b.slug) : []
  const related = [...BLOGS.filter(x => x.slug !== b.slug && x.cluster === b.cluster && x.slug !== cluster?.pillar), ...BLOGS.filter(x => x.slug !== b.slug && x.cluster !== b.cluster)].slice(0, 3)
  const headings = [...headingsOf(b.body), ...(b.faqs.length ? ['Frequently asked questions'] : []), ...(b.sources.length ? ['Sources and further reading'] : [])]
  const article = articleSchema({
    headline: b.title, description: b.metaDescription, slug: b.slug, category: cluster?.name || b.category,
    datePublished: published, dateModified: b.updated || published, author: b.author,
    wordCount: b.wordCount, keywords: [b.keyword, ...(b.secondaryKeywords || [])],
  })

  return (
    <main className="bg-background text-heading min-h-screen">
      {!draft && <JsonLd data={article} />}
      {!draft && b.faqs.length > 0 && <JsonLd data={faqSchema(b.faqs)} />}
      <PageHero eyebrow={`${cluster?.name || b.category} · ${b.readingTime}`} title={b.title} subtitle={b.excerpt} breadcrumbs={[{ label: 'Blog', href: '/blog' }, { label: b.title }]} />
      <article className="px-6 py-12"><div className="max-w-3xl mx-auto">
        {draft && (
          <div role="note" className="mb-8 rounded-2xl border border-amber-500/50 bg-amber-500/10 p-5 text-[14px] text-heading">
            <strong>Draft awaiting factual review.</strong> This article is not published: it is excluded from search engines (noindex), the sitemap and the blog listing. Review status: {b.reviewStatus || 'not reviewed'}.
          </div>
        )}
        <ArticleByline
          author={b.author}
          reviewedBy={b.reviewedBy}
          dateLabel={b.published ? formatDate(b.published) : b.date}
          dateTime={published}
          updatedLabel={b.updated ? formatDate(b.updated) : undefined}
          updatedDateTime={b.updated}
          readingTime={b.readingTime}
        />

        {b.answer && (
          <div className="mb-10 rounded-2xl border border-primary/30 bg-card p-6">
            <h2 className="text-[11px] tracking-[0.2em] uppercase text-body">The short answer</h2>
            <p className="mt-2 text-[16px] text-heading leading-relaxed">{b.answer}</p>
          </div>
        )}

        {headings.length > 2 && (
          <nav aria-labelledby="toc-heading" className="rounded-2xl border border-border bg-card p-6 mb-10">
            <h2 id="toc-heading" className="text-[11px] tracking-[0.2em] uppercase text-body mb-3">Table of contents</h2>
            <ol className="list-decimal pl-5 space-y-1.5 text-[14px] text-body">{headings.map(t => (<li key={t}><a href={`#${slugify(t)}`} className="hover:text-primary">{t}</a></li>))}</ol>
          </nav>
        )}

        <ArticleBody body={b.body} draft={draft} />

        {b.faqs.length > 0 && (
          <section aria-labelledby={slugify('Frequently asked questions')}>
            <h2 id={slugify('Frequently asked questions')} className="scroll-mt-28 text-3xl md:text-4xl font-semibold tracking-tight text-gradient mt-14 mb-4">Frequently asked questions</h2>
            {b.faqs.map(f => (
              <div key={f.q} className="mt-6">
                <h3 className="text-lg md:text-xl font-semibold text-heading">{f.q}</h3>
                <p className="mt-2 text-[16px] text-body leading-relaxed">{f.a}</p>
              </div>
            ))}
          </section>
        )}

        {b.sources.length > 0 && (
          <section aria-labelledby={slugify('Sources and further reading')} className="mt-14">
            <h2 id={slugify('Sources and further reading')} className="scroll-mt-28 text-2xl font-semibold tracking-tight text-heading mb-3">Sources and further reading</h2>
            <ul className="list-disc pl-6 space-y-2 text-[14px] text-body">
              {b.sources.map(s => (<li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="text-primary underline underline-offset-4">{s.label}</a>{s.note ? ` — ${s.note}` : ''}</li>))}
            </ul>
          </section>
        )}

        <p className="mt-10 text-[13px] text-body leading-relaxed border-t border-border pt-6">
          <span className="font-semibold text-heading">How to read this article:</span> examples marked “illustrative” use round, invented numbers to show a method; they are not client data. Figures from other organisations are linked in the sources with their caveats. Statements of approach are Rapid Revenue’s opinion, based on how we work under the <Link href="/framework" className="text-primary underline underline-offset-4">Profit Engineering™ framework</Link>.
        </p>

        {pillarLinkable && (
          <aside className="mt-10 rounded-2xl border border-border bg-card p-6 text-[15px] text-body">
            <span className="font-semibold text-heading">Part of the {cluster.name} guide.</span> Start with the pillar article: <Link href={`/blog/${pillar.slug}`} className="text-primary underline underline-offset-4">{pillar.title}</Link>.
          </aside>
        )}
        {spokes.length > 0 && (
          <aside className="mt-10 rounded-2xl border border-border bg-card p-6">
            <h2 className="text-[11px] tracking-[0.2em] uppercase text-body mb-3">More in {cluster.name}</h2>
            <ul className="space-y-2 text-[15px]">{spokes.map(s => (<li key={s.slug}><Link href={`/blog/${s.slug}`} className="text-primary hover:underline">{s.title}</Link></li>))}</ul>
          </aside>
        )}
        {cluster?.service && (
          <p className="mt-6 text-[15px] text-body">Want this handled for you? See <Link href={cluster.service.href} className="text-primary underline underline-offset-4">{cluster.service.label}</Link> or read about co-founder <Link href="/founder" className="text-primary underline underline-offset-4">Sujay Raj Singh</Link>.</p>
        )}

        <OfferCta headline={b.cta || cluster?.cta || 'Book a D2C growth strategy call'} offerId={b.offer || cluster?.offer || 'single-problem-fix'} slug={b.slug} />
        <AuthorBox author={b.author} />
      </div></article>
      {related.length > 0 && (
        <section className="py-16 px-6"><div className="max-w-4xl mx-auto"><h2 className="text-[11px] tracking-[0.25em] uppercase text-heading mb-4">Related articles</h2><div className="grid md:grid-cols-3 gap-3">{related.map(r => (<Link key={r.slug} href={`/blog/${r.slug}`} className="rounded-xl border border-border bg-card p-5 hover:border-primary/40"><div className="text-[11px] uppercase tracking-[0.15em] text-body">{getCluster(r.cluster)?.name || r.category}</div><div className="mt-2 text-[15px] font-semibold text-heading line-clamp-3">{r.title}</div></Link>))}</div></div></section>
      )}
    </main>
  )
}
