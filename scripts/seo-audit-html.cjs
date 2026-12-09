// Usage: node scripts/seo-audit-html.cjs .   (after yarn build; reads .next/server/app/*.html)
// Audits prerendered HTML in .next/server/app: title, description, canonical, og, h1, JSON-LD.
const fs = require('fs'), path = require('path')
const root = path.join(process.argv[2], '.next/server/app')
const files = []
;(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f.endsWith('.html')) files.push(p) } })(root)
const dec = s => s && s.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
const get = (h, re) => { const m = re.exec(h); return m ? dec(m[1]) : null }
const rows = [], seenT = {}, seenD = {}
for (const f of files) {
  const route = '/' + path.relative(root, f).split(path.sep).join('/').replace(/\.html$/, '').replace(/^index$/, '')
  const h = fs.readFileSync(f, 'utf8')
  const title = get(h, /<title>([^<]*)<\/title>/)
  const desc = get(h, /<meta name="description" content="([^"]*)"/)
  const canon = get(h, /<link rel="canonical" href="([^"]*)"/)
  const ogUrl = get(h, /<meta property="og:url" content="([^"]*)"/)
  const ogImg = get(h, /<meta property="og:image" content="([^"]*)"/)
  const robots = get(h, /<meta name="robots" content="([^"]*)"/)
  const h1 = (h.match(/<h1[\s>]/g) || []).length
  const lang = get(h, /<html lang="([^"]*)"/)
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => m[1])
  const ldTypes = []; let ldErr = 0
  for (const j of ld) { try { const o = JSON.parse(j); ldTypes.push(o['@type']) } catch { ldErr++ } }
  const dupType = ldTypes.filter((t, i) => ldTypes.indexOf(t) !== i)
  rows.push({ route, title, tlen: title && title.length, dlen: desc && desc.length, canon, ogUrl, ogImg, robots, h1, lang, ld: ldTypes.join(','), ldErr, dupType: dupType.join(',') })
  if (!(robots || '').includes('noindex')) { (seenT[title] = seenT[title] || []).push(route); (seenD[desc] = seenD[desc] || []).push(route) }
}
for (const r of rows.sort((a, b) => a.route.localeCompare(b.route))) console.log(JSON.stringify(r))
console.log('\nDUPLICATE TITLES:', JSON.stringify(Object.entries(seenT).filter(([, v]) => v.length > 1)))
console.log('DUPLICATE DESCRIPTIONS:', JSON.stringify(Object.entries(seenD).filter(([, v]) => v.length > 1)))
