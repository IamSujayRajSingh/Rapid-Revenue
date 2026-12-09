# SEO and Content Operating Guide — Rapid Revenue

Read this before researching, writing, editing or publishing any blog article or service page on
https://www.therapidrevenue.in. It sits alongside the root `CLAUDE.md` and `AGENTS.md` and does not
replace them: their rules (no deploys, pushes, DNS or production changes without explicit owner
approval; no secrets in output) still apply.

Last updated: 2026-12-09. Owner of content decisions: Sujay Raj Singh (founder).

## 1. Who we write for

- **Reader:** Indian D2C founder or growth lead, ₹3L–₹50L monthly revenue, ₹1L–₹5L monthly ad spend,
  Shopify store, Meta-led acquisition, meaningful COD share.
- **Their real problems:** ROAS falling while spend rises; RTO and COD eating margin and cash; not
  knowing contribution margin per order; scaling ads without losing profit; low store conversion.
- **Not for:** enterprise brands, agencies looking for templates, readers outside India (we can be
  useful to them, but examples, currency and logistics assume India).

## 2. Positioning and voice

- Rapid Revenue is founder-led profit engineering for Indian D2C: we judge ads, CRO and ops by
  contribution margin and delivered revenue, not platform ROAS.
- Write like a practitioner explaining their working to a founder: direct, specific, rupee maths,
  no hype. British spelling is fine ("optimise", "programme"); keep it consistent within a page.
- Every article answers the question in the first 60 words (the `answer` field renders as
  "The short answer") and then earns the rest of its length with method, maths and decisions.

## 3. Keyword strategy

Source of truth: `docs/seo/top-10-keywords.md`, `keyword-research.csv`, `topical-authority-map.md`,
`content-roadmap.csv`.

- One primary keyword per URL. Before writing, search `keyword-research.csv` and
  `content-inventory.csv` for the keyword: if another URL already targets it, update that URL instead
  of creating a competitor page (cannibalisation).
- Demand evidence is Google India autocomplete and SERP review only. **No search volume, keyword
  difficulty, CPC, ranking or traffic figure exists in this repo.** Do not invent one. If a tool
  (Search Console, Ahrefs, Semrush) is connected later, record the source and date next to any number.
- Clusters (ids in `lib/data/clusters.js`): `rto-cod`, `meta-roas`, `unit-economics`,
  `conversion`, `framework`. Each has one pillar; every spoke links up to its pillar and the pillar
  links down to every published spoke.

## 4. Where content lives (architecture)

| What | Where |
| --- | --- |
| Articles | `lib/data/articles/<slug>.js` (one default-export object each); older short posts in `lib/data/articles/legacy.js` |
| Article registry | `lib/data/blogs.js` — import new articles here; exports `ALL_BLOGS`, `BLOGS` (published only), `getBlog`, `blogsByCluster` |
| Clusters, pillars, cluster CTAs | `lib/data/clusters.js` |
| Offers and booking URL with UTM | `lib/data/offers.js` (prices come from `ENGAGEMENTS` in `lib/data/founder.js`) |
| Case proof gate | `lib/data/proof.js` (`CASE_STUDY_APPROVED`) |
| Article renderer | `components/blog/article-body.js` (markdown subset), `app/blog/[slug]/page.js` |
| Listing + search | `app/blog/page.js`, `components/blog/blog-search.js` |
| Service pages | `lib/data/services.js`, `app/services/[slug]/page.js` |
| Sitemap / llms.txt | `lib/seo/routes.js` → `app/sitemap.js`, `app/llms.txt/route.js` |
| Metadata and schema | `lib/seo/metadata.js`, `components/seo/schemas.js` |

### Article fields

Required: `slug`, `title` (H1), `seoTitle` (≤ 60 characters; the brand suffix is not added to
articles), `metaDescription` (≤ 155 characters, contains the keyword), `keyword`,
`secondaryKeywords`, `category`, `cluster`, `status` (`'draft'` or `'published'`), `author`
(`'rapid-revenue'` unless the founder wrote it), `reviewStatus`, `excerpt`, `answer`, `body`,
`faqs` (`[{ q, a }]`), `sources` (`[{ label, url, note }]`).

Optional: `published` (ISO date of first publication), `updated` (ISO date of last meaningful
change), `offer` (`single-problem-fix` | `growth-partnership` | `founder-program`; defaults to the
cluster's offer), `cta`, `reviewedBy` (`'sujay-raj-singh'` **only** if he actually reviewed it).

### Body markdown supported

`##` / `###` headings (become the table of contents), paragraphs, `-` and `1.` lists, `**bold**`,
`*italic*`, `[text](/path)` links, pipe tables, `> ` callouts, and the `{{case-note}}` token (renders
the anonymised case only when `CASE_STUDY_APPROVED` is true). Links to `/blog/<slug>` that do not
exist fail the build; links to drafts render as plain text until the draft is published.

## 5. Writing rules

- Lead with the answer. Then: why it happens, how to diagnose, what to do, the maths, what to watch.
- Use worked rupee examples, and label every invented number: "Illustrative example — not client
  data". Check every calculation; keep units (per order, per month, % of revenue) explicit.
- India context where it is real: COD, RTO, NDR, GST, pin-code serviceability, payment gateway and
  COD fees, courier mix, festive seasonality, WhatsApp confirmation (with consent).
- Do not copy or closely paraphrase competitor pages. Cite primary sources (Meta, Shopify, Google,
  courier or payment-provider docs, government sources) in `sources`, with a note on what each
  supports.
- No filler intros, no "in today's fast-paced world", no keyword stuffing. The primary keyword goes
  in the title, the first 100 words, one H2 where natural, the meta description and the slug.
- 2–6 FAQs that a founder would really ask, each answered in 2–4 sentences. FAQPage schema is emitted
  for published articles only.

## 6. Fact-checking and claims (non-negotiable)

- **No fabricated statistics, benchmarks, testimonials, client results or experiences.** If a
  benchmark is needed and no source exists, describe how to calculate it from the reader's own data.
- **Authorship:** articles are by "Rapid Revenue" unless Sujay wrote or reviewed them. Never write
  "In my experience…" or quotes in his name. Set `reviewedBy` only after he has reviewed the final
  text, and update `reviewStatus` to say so.
- **Case proof:** the only case cleared for drafting is the anonymised fashion-brand case in
  `lib/data/proof.js` (ROAS about 1.5x → 3.7x and RTO about 28–29% → 15% over about 60 days). It is
  founder recollection, not independently audited, and the client has not given permission. Keep
  `CASE_STUDY_APPROVED = false` until the founder confirms the numbers and the permission; never name
  the client.
- **Do not repeat** these unverified site claims in new content: "120+ brands", "₹150Cr+",
  "India's Leading", "100+ brands", the six `/case-studies/*` results, or 6-month minimums. See
  `docs/seo/website-seo-audit.md` (A1–A7).
- Offers and prices must match `ENGAGEMENTS` in `lib/data/founder.js`:
  Single Problem Fix ₹9,999 one-time; Done-for-You Growth Partnership from ₹35,000/month
  (₹50,000 with creative, or 10% of ad spend, whichever is higher; 3-month minimum);
  12-Week Founder Consultation Program ₹1,20,000. If prices change, change them there only.

## 7. Conversion mapping

| Content type | Offer key | CTA intent |
| --- | --- | --- |
| A single, specific problem (RTO, COD verification, NDR, checkout, a ROAS drop) | `single-problem-fix` | "Get this one problem fixed" |
| Performance, Meta structure, creative testing, scaling | `growth-partnership` | "Have us run it with you" |
| Profitability, unit economics, metrics, strategy | `founder-program` | "Build the operating system over 12 weeks" |

`OfferCta` links to `/founder#work-with-me` and to Calendly with
`utm_source=therapidrevenue.in&utm_medium=blog&utm_campaign=<slug>`. Keep `data-cta-location`
attributes: analytics events depend on them. Do not add pop-ups or new tracking scripts.

## 8. Internal linking rules

- Spoke → its pillar (in the first third of the body) and → 1–3 sibling spokes.
- Pillar → every published spoke in its cluster (the page also lists spokes automatically).
- Every article → the cluster's service page and `/framework` where relevant.
- Descriptive anchor text containing the target page's topic; no "click here"; no more than one
  link to the same URL per section.
- No orphans: after a build, `node scripts/seo-link-check.cjs . --inbound` must show every
  published article with at least 3 in-body inbound links.

## 9. Technical requirements

- Pages stay statically prerendered and crawlable without JavaScript (search is progressive
  enhancement only).
- One H1 per page; titles and descriptions unique; canonical is the `www` URL; JSON-LD validates.
- Drafts: `noindex, follow`, no Article/FAQ schema, absent from `/sitemap.xml`, `/llms.txt`,
  `/blog` and related links. Do not change this behaviour.
- Never run `next dev` and then inspect `.next/` for audits: dev overwrites the prerendered output.
  Rebuild with `yarn build:next` first.

## 10. Publishing checklist (draft → published)

1. Founder (or a named reviewer) has read the final text; all numbers, claims, prices and sources
   checked; illustrative examples labelled.
2. In the article file set `status: 'published'`, `published: 'YYYY-MM-DD'`, `updated` to the same
   date, `reviewStatus` to what actually happened, and `reviewedBy` only if true.
3. Add the new URL to the pillar's body if it is not already linked; check sibling links.
4. `yarn build:next` (must pass) → `node scripts/seo-audit-html.cjs .` (no duplicate titles or
   descriptions, one H1, no JSON-LD errors) → `node scripts/seo-link-check.cjs . --inbound`
   (0 broken links, no orphan articles).
5. Confirm the page is `index, follow`, has BlogPosting + FAQPage JSON-LD, and appears in the built
   sitemap and llms.txt.
6. Update `docs/seo/content-inventory.csv` (status, dates, links) and add a line to `FIX_REPORT.md`.
7. Commit on a branch. **Deploying needs explicit owner approval** (see `DEPLOYMENT_CHECKLIST.md`).
8. After deployment, request indexing in Search Console only if someone with access does it; never
   record a URL as submitted or indexed without that confirmation.

## 11. Updating existing content

- Refresh when the facts change (platform features, fees, laws), when Search Console shows
  impressions without clicks (rewrite title and description first), or every 6 months for pillars.
- Change `updated` only for meaningful content changes, not typo fixes; the sitemap `lastmod`
  follows it.
- Keep URLs stable. If a slug must change, add a 308 redirect in `next.config.js` and update every
  internal link.
- Thin legacy posts (`profitable-scaling-ecommerce`, `profit-engineering-framework`,
  `increase-aov-ecommerce`, `ecommerce-scaling-checklist`; about 140–215 words each) should be either
  expanded to stand alone or merged into their pillar with a redirect. This is the owner's decision.

## 12. Measurement

See `docs/seo/seo-measurement-framework.md` and `docs/seo/seo-reporting-template.md`. Rankings and
traffic are reported only from Search Console and GA4 exports with the date range stated.
