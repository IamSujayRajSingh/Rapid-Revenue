import Link from 'next/link'
import PageHero from '@/components/site/page-hero'
import ArticleByline, { AuthorBox } from '@/components/blog/author'
import { BLOGS, getBlog } from '@/lib/data/blogs'
import { SITE } from '@/lib/site-config'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { articleSchema, JsonLd } from '@/components/seo/schemas'
import { pageMetadata } from '@/lib/seo/metadata'
import { isoMonth } from '@/lib/seo/dates'

// The most relevant commercial page for each blog category.
const CATEGORY_SERVICE = {
  'Profit Engineering™': { href: '/services/ecommerce-growth-consulting', label: 'Ecommerce Growth Consulting' },
  'Meta Ads': { href: '/services/meta-ads-management', label: 'Meta Ads Management' },
  'Shopify': { href: '/services/conversion-rate-optimization', label: 'Conversion Rate Optimization' },
  'Conversion Optimization': { href: '/services/conversion-rate-optimization', label: 'Conversion Rate Optimization' },
  'RTO Reduction': { href: '/anti-rto', label: 'the Anti-RTO Engine™' },
  'Performance Marketing': { href: '/services/performance-marketing', label: 'Performance Marketing' },
  'Scaling': { href: '/scale-engineering', label: 'Scale Engineering™' },
}

const slugify = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export async function generateStaticParams() { return BLOGS.map(b => ({ slug: b.slug })) }
export async function generateMetadata({ params }) {
  const p = await params; const b = getBlog(p.slug); if (!b) return {}
  const published = isoMonth(b.date)
  return pageMetadata({
    title: b.seoTitle,
    absoluteTitle: true,
    description: b.metaDescription,
    path: `/blog/${b.slug}`,
    type: 'article',
    image: { url: '/og.png', width: 1200, height: 630, alt: b.title },
    openGraph: { ...(published ? { publishedTime: published } : {}), section: b.category, authors: [b.author === 'sujay-raj-singh' ? `${SITE.url}/founder` : `${SITE.url}/about`] },
  })
}

function renderBody(body) {
  const lines = body.split('\n')
  const nodes = []
  let list = null; let listType = null
  const pushList = () => { if (list) { const Tag = listType === 'ol' ? 'ol' : 'ul'; nodes.push(<Tag key={nodes.length} className={`${listType==='ol'?'list-decimal':'list-disc'} pl-6 space-y-2 my-4 text-[16px] text-body`}>{list}</Tag>); list = null; listType = null } }
  const inline = (t) => {
    const parts = []; let rest = t; let key = 0
    const re = /\*\*(.+?)\*\*|\*(.+?)\*/g
    let m; let last = 0
    while ((m = re.exec(rest)) !== null) {
      if (m.index > last) parts.push(rest.slice(last, m.index))
      if (m[1]) parts.push(<strong key={key++} className="text-heading font-semibold">{m[1]}</strong>)
      else if (m[2]) parts.push(<em key={key++} className="italic">{m[2]}</em>)
      last = re.lastIndex
    }
    if (last < rest.length) parts.push(rest.slice(last))
    return parts
  }
  lines.forEach((line, i) => {
    if (line.startsWith('## ')) { pushList(); const t = line.slice(3); nodes.push(<h2 key={i} id={slugify(t)} className="scroll-mt-28 text-3xl md:text-4xl font-semibold tracking-tight text-gradient mt-14 mb-4">{t}</h2>) }
    else if (line.startsWith('### ')) { pushList(); nodes.push(<h3 key={i} className="text-xl md:text-2xl font-semibold text-heading mt-8 mb-3">{line.slice(4)}</h3>) }
    else if (/^\d+\. /.test(line)) { if (listType !== 'ol') { pushList(); list = []; listType = 'ol' } list.push(<li key={i}>{inline(line.replace(/^\d+\. /, ''))}</li>) }
    else if (line.startsWith('- ')) { if (listType !== 'ul') { pushList(); list = []; listType = 'ul' } list.push(<li key={i}>{inline(line.slice(2))}</li>) }
    else if (line.trim() === '') { pushList() }
    else { pushList(); nodes.push(<p key={i} className="my-4 text-[16px] text-body leading-relaxed">{inline(line)}</p>) }
  })
  pushList()
  return nodes
}

export default async function BlogPost({ params }) {
  const p = await params; const b = getBlog(p.slug); if (!b) return notFound()
  const published = isoMonth(b.date)
  const article = articleSchema({ headline: b.title, description: b.metaDescription, slug: b.slug, category: b.category, datePublished: published, dateModified: b.updated ? isoMonth(b.updated) || b.updated : published, author: b.author })
  // Table of contents generated from the article's real H2 headings, with working anchors.
  const headings = b.body.split('\n').filter(l => l.startsWith('## ')).map(l => l.slice(3))
  const related = [...BLOGS.filter(x => x.slug !== b.slug && x.category === b.category), ...BLOGS.filter(x => x.slug !== b.slug && x.category !== b.category)].slice(0, 3)
  const service = CATEGORY_SERVICE[b.category]
  return (
    <main className="bg-background text-heading min-h-screen">
      <JsonLd data={article} />
      <PageHero eyebrow={`${b.category} · ${b.readingTime}`} title={b.title} subtitle={b.excerpt} breadcrumbs={[{label:'Blog',href:'/blog'},{label:b.title}]} />
      <article className="px-6 py-12"><div className="max-w-3xl mx-auto">
        <ArticleByline author={b.author} dateLabel={b.date} dateTime={published} updatedLabel={b.updated} />
        {headings.length > 1 && (
          <nav aria-labelledby="toc-heading" className="rounded-2xl border border-border bg-card p-6 mb-10">
            <h2 id="toc-heading" className="text-[11px] tracking-[0.2em] uppercase text-body mb-3">Table of contents</h2>
            <ol className="list-decimal pl-5 space-y-1.5 text-[14px] text-body">{headings.map(t => (<li key={t}><a href={`#${slugify(t)}`} className="hover:text-primary">{t}</a></li>))}</ol>
          </nav>
        )}
        <div className="prose-invert">{renderBody(b.body)}</div>
        {service && (
          <aside className="mt-12 rounded-2xl border border-border bg-card p-6 text-[15px] text-body leading-relaxed">
            <span className="font-semibold text-heading">Putting this into practice?</span> Rapid Revenue applies these ideas through <Link href={service.href} className="text-primary underline underline-offset-4">{service.label}</Link>, guided by the <Link href="/framework" className="text-primary underline underline-offset-4">Profit Engineering™ framework</Link>.
          </aside>
        )}
        <AuthorBox author={b.author} />
        <div className="mt-12 rounded-2xl border border-border bg-gradient-to-br from-card to-transparent p-8 text-center" data-cta-location="blog-article"><h2 className="text-2xl font-semibold">Want us to engineer this for your brand?</h2><a href={SITE.calendly} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-[14px] font-medium">Book Strategy Call<ArrowRight className="h-4 w-4" aria-hidden="true" /></a></div>
      </div></article>
      <section className="py-16 px-6"><div className="max-w-4xl mx-auto"><h2 className="text-[11px] tracking-[0.25em] uppercase text-heading mb-4">Related articles</h2><div className="grid md:grid-cols-3 gap-3">{related.map(r=>(<Link key={r.slug} href={`/blog/${r.slug}`} className="rounded-xl border border-border bg-card p-5 hover:border-primary/40"><div className="text-[11px] uppercase tracking-[0.15em] text-body">{r.category}</div><div className="mt-2 text-[15px] font-semibold text-heading line-clamp-3">{r.title}</div></Link>))}</div></div></section>
    </main>
  )
}
