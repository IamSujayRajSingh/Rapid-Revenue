import { SITE } from '@/lib/site-config'
import { SERVICES } from '@/lib/data/services'
import { BLOGS } from '@/lib/data/blogs'
import { FOUNDER, ENGAGEMENTS } from '@/lib/data/founder'
import { absoluteUrl } from '@/lib/seo/metadata'

// /llms.txt — an experimental, plain-Markdown summary for AI assistants (llmstxt.org proposal).
// It is supplementary only: it is generated from the same data as the pages, so it cannot drift,
// and it contains no claims that are not on the website itself.
export const dynamic = 'force-static'

export function GET() {
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.name} is an Indian D2C growth and Profit Engineering™ company. It helps ecommerce founders build profitable, scalable brands by improving unit economics, conversion, Return-to-Origin (RTO) and retention before scaling advertising. Co-founded by ${FOUNDER.name}.`,
    '',
    'Key facts:',
    `- Website: ${SITE.url}/`,
    `- Office address: ${SITE.addressLine}`,
    `- Phone: ${SITE.phone}`,
    `- Co-founder: ${FOUNDER.name}, ${FOUNDER.jobTitle} (${absoluteUrl(FOUNDER.path)})`,
    '- Methodology: Profit Engineering™, five pillars: Psychology Engineering™, Messaging Engineering™, Conversion Engineering™, Profit Engineering™, Scale Engineering™',
    '- Market: India. Typical clients: D2C brands with roughly ₹3 lakh to ₹50 lakh monthly revenue in fashion, apparel, skincare, beauty, supplements, healthcare and other ecommerce categories',
    `- Contact: ${absoluteUrl('/contact')} · strategy calls: ${SITE.calendly}`,
    '',
    '## Company and founder',
    `- [About Rapid Revenue](${absoluteUrl('/about')}): what the company does and how it differs from traditional agencies`,
    `- [${FOUNDER.name}, co-founder](${absoluteUrl(FOUNDER.path)}): background, philosophy, expertise, a documented client result and engagement options`,
    `- [Philosophy](${absoluteUrl('/philosophy')}): the beliefs behind the approach`,
    '',
    '## Methodology',
    `- [Profit Engineering™ framework](${absoluteUrl('/framework')}): the five pillars, plus how to improve profitability without more ad spend and when a brand is ready to scale`,
    `- [Scale Engineering™](${absoluteUrl('/scale-engineering')}): the fifth pillar`,
    `- [Anti-RTO Engine™](${absoluteUrl('/anti-rto')}): toolkit for reducing Return-to-Origin losses`,
    '',
    '## Services',
    ...SERVICES.map(s => `- [${s.title}](${absoluteUrl(`/services/${s.slug}`)}): ${s.tagline}`),
    '',
    '## Engagement options',
    ...ENGAGEMENTS.map(e => `- ${e.name}: ${e.price} (${e.cadence}). ${e.summary}`),
    '',
    '## Guides',
    ...BLOGS.map(b => `- [${b.title}](${absoluteUrl(`/blog/${b.slug}`)}): ${b.excerpt}`),
    '',
    '## Optional',
    `- [FAQs](${absoluteUrl('/faq')})`,
    `- [Profit calculator](${absoluteUrl('/calculator')})`,
    `- [Sitemap](${absoluteUrl('/sitemap.xml')})`,
    '',
  ]
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
