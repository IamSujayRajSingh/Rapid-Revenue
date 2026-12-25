import Link from 'next/link'
import PageHero from '@/components/site/page-hero'
import CTASection from '@/components/site/cta-section'
import BlogSearch from '@/components/blog/blog-search'
import { BLOGS, blogsByCluster } from '@/lib/data/blogs'
import { ArrowUpRight } from 'lucide-react'
import { pageMetadata } from '@/lib/seo/metadata'
import { JsonLd, webPageSchema } from '@/components/seo/schemas'
import { absoluteUrl } from '@/lib/seo/metadata'

const TITLE = 'D2C Growth & Profit Engineering Blog'
const DESCRIPTION = 'Practical guides for Indian D2C founders on RTO and COD, Meta Ads and ROAS, unit economics, break-even ROAS and Shopify conversion.'

export const metadata = pageMetadata({ title: TITLE, path: '/blog', description: DESCRIPTION })

function Card({ b, featured = false }) {
  const search = [b.title, b.excerpt, b.keyword, ...(b.secondaryKeywords || []), b.category].join(' ').toLowerCase()
  return (
    <Link data-article-card data-search={search} href={`/blog/${b.slug}`} className={`group rounded-3xl border border-border bg-card p-8 hover:border-primary/40 transition ${featured ? 'md:col-span-2' : ''}`}>
      <div className="flex items-center gap-3 text-[11px] tracking-[0.15em] uppercase text-body"><span>{featured ? 'Start here · Pillar guide' : b.category}</span><span>·</span><span>{b.readingTime}</span></div>
      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-gradient leading-tight">{b.title}</h3>
      <p className="mt-3 text-[14px] text-body leading-relaxed">{b.excerpt}</p>
      <div className="mt-6 inline-flex items-center gap-1.5 text-[12px] text-body">Read the guide <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition" aria-hidden="true" /></div>
    </Link>
  )
}

export default function BlogIndex() {
  const clusters = blogsByCluster()
  const collection = {
    ...webPageSchema({ type: 'CollectionPage', path: '/blog', name: TITLE, description: DESCRIPTION }),
    mainEntity: { '@type': 'ItemList', itemListElement: BLOGS.map((b, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(`/blog/${b.slug}`) })) },
  }
  return (
    <main className="bg-background text-heading min-h-screen">
      <JsonLd data={collection} />
      <PageHero eyebrow="Blog" title={<>Field notes on<br /><span className="italic font-light">profitable growth.</span></>} subtitle="Practical guides for Indian D2C founders: stop ROAS crashes, cut RTO losses and know what each order really earns." breadcrumbs={[{ label: 'Blog' }]} />
      <section className="py-8 px-6"><div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <BlogSearch />
        <nav aria-label="Topics" className="flex flex-wrap gap-2">
          {clusters.map(c => (<a key={c.id} href={`#${c.id}`} className="rounded-full border border-border bg-secondary px-3 py-1 text-[12px] text-body hover:text-primary">{c.name} ({c.articles.length})</a>))}
        </nav>
      </div></section>
      {clusters.map(c => (
        <section key={c.id} id={c.id} data-cluster-section aria-labelledby={`${c.id}-heading`} className="py-10 px-6 scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            <h2 id={`${c.id}-heading`} className="text-3xl md:text-4xl font-semibold tracking-tight text-gradient">{c.name}</h2>
            <p className="mt-3 max-w-3xl text-[15px] text-body leading-relaxed">{c.description}</p>
            <div className="mt-8 grid md:grid-cols-2 gap-4">
              {c.articles.map(b => <Card key={b.slug} b={b} featured={b.slug === c.pillar} />)}
            </div>
          </div>
        </section>
      ))}
      <CTASection />
    </main>
  )
}
