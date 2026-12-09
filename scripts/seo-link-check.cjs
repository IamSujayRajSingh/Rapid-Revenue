// Usage: node scripts/seo-link-check.cjs .   (after `yarn build:next`; reads .next/server/app/*.html)
// Internal-link audit of the prerendered HTML:
//  - every internal <a href> must resolve to a prerendered page or a known public file
//  - indexable pages should not link to noindex pages (except deliberate nav/footer links)
//  - reports inbound internal-link counts from page bodies (<main>) to find orphan pages
// Exit code 1 when a broken internal link is found.
const fs = require('fs'), path = require('path')
const root = path.join(process.argv[2] || '.', '.next/server/app')
const pub = path.join(process.argv[2] || '.', 'public')
const files = []
;(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f.endsWith('.html')) files.push(p) } })(root)

const pages = {}
for (const f of files) {
  const route = '/' + path.relative(root, f).split(path.sep).join('/').replace(/\.html$/, '').replace(/^index$/, '')
  if (/^\/(_not-found|_global-error)/.test(route)) continue
  const h = fs.readFileSync(f, 'utf8')
  const robots = (/<meta name="robots" content="([^"]*)"/.exec(h) || [])[1] || ''
  const main = (/<main[\s\S]*?<\/main>/.exec(h) || [''])[0]
  const hrefs = [...h.matchAll(/<a [^>]*href="([^"]+)"/g)].map(m => m[1])
  const bodyHrefs = [...main.matchAll(/<a [^>]*href="([^"]+)"/g)].map(m => m[1])
  pages[route] = { noindex: robots.includes('noindex'), hrefs, bodyHrefs }
}
// Routes served by route handlers or public files rather than prerendered HTML.
const EXTRA = new Set(['/robots.txt', '/sitemap.xml', '/llms.txt'])
const normal = href => {
  if (!href.startsWith('/') || href.startsWith('//')) return null
  const p = href.split('#')[0].split('?')[0]
  return p === '' ? null : (p.length > 1 ? p.replace(/\/$/, '') : p)
}
const exists = p => pages[p] || EXTRA.has(p) || fs.existsSync(path.join(pub, p)) || /^\/library\/[^/]+$/.test(p) || /^\/(api|admin)\//.test(p)

const broken = [], toNoindex = [], inbound = {}
for (const [route, pg] of Object.entries(pages)) {
  for (const href of new Set(pg.hrefs)) {
    const p = normal(href); if (!p) continue
    if (!exists(p)) broken.push(`${route} -> ${href}`)
  }
  for (const href of new Set(pg.bodyHrefs)) {
    const p = normal(href); if (!p || p === route) continue
    inbound[p] = (inbound[p] || 0) + 1
    if (!pg.noindex && pages[p]?.noindex && !/^\/(portfolio|admin)/.test(p)) toNoindex.push(`${route} -> ${p}`)
  }
}
const indexable = Object.keys(pages).filter(r => !pages[r].noindex).sort()
const orphans = indexable.filter(r => r !== '/' && !inbound[r])
console.log(`Pages: ${Object.keys(pages).length} (${indexable.length} indexable)`)
console.log(`Broken internal links: ${broken.length}`); broken.forEach(b => console.log('  BROKEN', b))
console.log(`Body links from indexable pages to noindex pages: ${toNoindex.length}`); toNoindex.forEach(b => console.log('  NOINDEX-TARGET', b))
console.log(`Indexable pages with no in-body (<main>) inbound links: ${orphans.length}`); orphans.forEach(o => console.log('  ORPHAN-BODY', o))
if (process.argv.includes('--inbound')) for (const r of indexable) console.log('  INBOUND', inbound[r] || 0, r)
process.exit(broken.length ? 1 : 0)
