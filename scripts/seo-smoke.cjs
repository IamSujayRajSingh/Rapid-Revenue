// Usage: node scripts/seo-smoke.cjs http://localhost:8787   (run against a local Worker, never production writes)
// Smoke test against the local Worker: every sitemap URL, key assets and expected statuses.
const BASE = process.argv[2] || 'http://localhost:8787'
const PROD = 'https://www.therapidrevenue.in'
let pass = 0, fail = 0
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.log('FAIL', msg) } }

async function get(path, opts = {}) {
  const r = await fetch(BASE + path, { redirect: 'manual', ...opts })
  const body = r.headers.get('content-type')?.match(/text|xml|json|javascript/) ? await r.text() : Buffer.from(await r.arrayBuffer())
  return { status: r.status, type: r.headers.get('content-type'), loc: r.headers.get('location'), cache: r.headers.get('cache-control'), body }
}

;(async () => {
  const sm = await get('/sitemap.xml')
  ok(sm.status === 200 && /xml/.test(sm.type), 'sitemap 200 xml')
  const urls = [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
  const lastmods = [...sm.body.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(m => m[1])
  ok(urls.length > 50 && urls.every(u => u.startsWith(PROD)), `sitemap ${urls.length} urls on www`)
  ok(!urls.some(u => /^\/(portfolio|admin|api|library\/)/.test(u.slice(PROD.length))), 'sitemap excludes noindex/private')
  ok(new Set(lastmods).size > 1, 'sitemap lastmod not uniform')
  for (const u of urls) {
    const path = u.slice(PROD.length) || '/'
    const p = await get(path)
    ok(p.status === 200, `${path} status ${p.status}`)
    const canon = /<link rel="canonical" href="([^"]+)"/.exec(p.body)?.[1]
    ok(canon === u, `${path} canonical ${canon}`)
    ok(!/noindex/.test(/<meta name="robots" content="([^"]+)"/.exec(p.body)?.[1] || ''), `${path} indexable`)
    ok((p.body.match(/<h1[\s>]/g) || []).length === 1, `${path} one h1`)
  }
  const rb = await get('/robots.txt')
  ok(rb.status === 200 && rb.body.includes(`Sitemap: ${PROD}/sitemap.xml`) && rb.body.includes('Disallow: /api/'), 'robots.txt')
  const ll = await get('/llms.txt')
  ok(ll.status === 200 && /text\/plain/.test(ll.type) && ll.body.includes('/founder'), 'llms.txt')
  for (const img of ['/images/founder/sujay-raj-singh-rapid-revenue.webp', '/images/founder/sujay-raj-singh-rapid-revenue-720.avif', '/images/founder/sujay-raj-singh-og.jpg', '/og.png', '/images/founder/sujay-raj-singh-rapid-revenue-headshot-320.webp']) {
    const r = await get(img)
    ok(r.status === 200 && /image\//.test(r.type), `${img} ${r.status} ${r.type} cache=${r.cache}`)
  }
  const f = await get('/founder')
  ok(f.body.includes('"@type":"ProfilePage"') && f.body.includes('"@type":"Person"') && f.body.includes('founder#person'), 'founder schema')
  ok(f.body.includes('og:image" content="https://www.therapidrevenue.in/images/founder/sujay-raj-singh-og.jpg'), 'founder og image')
  ok(f.body.includes('Techno India Salt Lake') && f.body.includes('How can I book a strategy call'), 'founder content in HTML')
  ok((await get('/portfolio')).body.includes('noindex'), 'portfolio still noindex')
  ok((await get('/admin/login')).body.includes('noindex'), 'admin noindex')
  ok((await get('/library/some-resource')).body.includes('noindex'), 'library detail noindex')
  ok((await get('/this-page-does-not-exist')).status === 404, 'unknown 404')
  const slash = await get('/founder/')
  ok(slash.status === 308 && /\/founder$/.test(slash.loc || ''), `trailing slash -> ${slash.status} ${slash.loc}`)
  const api = await get('/api/health')
  ok(api.status === 200, `api health ${api.status}`)
  console.log(`\n${pass} passed, ${fail} failed`)
  process.exit(fail ? 1 : 0)
})().catch(e => { console.error(e); process.exit(2) })
