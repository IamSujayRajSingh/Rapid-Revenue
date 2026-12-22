# Manual Actions Required (owner approval or account access)

Nothing below was done automatically. Ordered by priority.

## A. Decisions and verification (before deploying)

1. **Broken CTAs (critical).** Provide working URLs for:
   - Anti-RTO Engine: resolved 2026-12-23. `SITE.antiRto` now points to `https://lp.therapidrevenue.in/anti-rto-engine` (returns 200).
   - Profit Engineering Sprint: `https://lp1.therapidrevenue.in/profit-engineering-sprint` does not resolve (`SITE.sprint`). Either create the DNS record/page or give a new URL.
2. **Unverified claims.** Confirm with evidence, correct or remove:
   - Home hero stats: 120+ brands scaled, ₹150Cr+ ad spend managed, 8+ years experience, ₹500Cr+ revenue influenced (`app/page.js`). "8+ years" conflicts with a 2019 graduation.
   - "100+ D2C brands" (resources, library, sprint "Advisor to 100+", blog article), "hundreds of D2C brands" (About).
   - "India's Leading Profit Engineering Company" badge (home) and About hero subtitle.
   - `/results` dashboard "medians" labelled "Placeholder charts for illustration".
   - The six `/case-studies/*` pages (builder-generated figures). Recommended: replace with real, permissioned cases or set them to noindex until verified.
   - Anti-RTO FAQ "30–50% within 90 days"; blog claims "35% to under 15%", "₹1L/day to ₹10L/day".
3. **Featured case study.** Verify the 60-day RTO/ROAS figures against matched reports and confirm client permission (also tracked in `PORTFOLIO_APPROVAL_CHECKLIST.md`). The founder page links to `/portfolio#featured-case`; approve portfolio publication or ask for the link to be removed.
4. **Pricing consistency.** `/faq` says "Retainers start at 6 months" and lists ₹1L–₹5Cr+/month brands; the new offers say a 3-month minimum and ₹3L–₹50L/month ideal clients. Confirm which is current, and whether prices include GST.
5. **Article authorship.** Tell us which of the 10 articles Sujay wrote or reviewed. Then set `author: 'sujay-raj-singh'` in `lib/data/blogs.js` for those only.
6. **Social profiles.** Confirm whether `https://x.com/SujayRajSingh` and `https://www.instagram.com/sujay_raj_singh_/` are active professional profiles. X is kept in the footer but not in schema; the personal Instagram was replaced in the footer by the company account `rapidrevenueofficial`.
7. **Office location.** Confirm "Bengaluru, India" (contact page, footer, Organization address). Add a street address only if you want a public office listing.
8. **Editorial policy.** Review `docs/seo/EDITORIAL_POLICY_DRAFT.md`; publish only what you actually follow.

## B. Cloudflare (dashboard: dash.cloudflare.com → therapidrevenue.in)

1. **Apex domain to Worker.** Workers & Pages → `rapid-revenue` → Settings → Domains & Routes → add `therapidrevenue.in` as a Custom Domain (keep `www`). The code then redirects apex → www with a 308. Alternative without code: Rules → Redirect Rules → "Redirect from root to WWW" template (301, preserve query string).
2. **HTTPS.** SSL/TLS → Edge Certificates → **Always Use HTTPS: On**. (Live `http://www…` currently returns 200.) Optional: HSTS after confirming HTTPS works on all subdomains.
3. **Bot settings check.** Security → Bots: confirm Bot Fight Mode / Super Bot Fight Mode does not challenge verified bots. Security → Settings → "Block AI bots" / AI Crawl Control: if enabled, it can block AI *search* crawlers too; review per crawler. Do not create broad WAF skip rules; if needed, skip only for Cloudflare's "Verified Bot" category.
4. **Managed robots.txt.** Security → Bots → "Manage your robots.txt" is currently off (the site's own robots.txt is served). Leave off, or the managed directives will be prepended.
5. **workers.dev.** Optionally disable the `rapid-revenue.sujayraj4.workers.dev` route (Settings → Domains & Routes) so only the custom domain serves the site.
6. **Web Analytics (cookieless).** Analytics & Logs → Web Analytics → add site → choose automatic setup for the proxied hostname. No code or token needed. (If you prefer manual, put the token in the build variable `NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN`.)

## C. Search engines and analytics

1. **Google Search Console:** add a **Domain property** `therapidrevenue.in` and verify by DNS TXT record (Cloudflare DNS). Submit `https://www.therapidrevenue.in/sitemap.xml`. Use URL Inspection → Request indexing for `/founder`.
2. **Bing Webmaster Tools:** Import from Google Search Console (fastest) or verify via DNS/`NEXT_PUBLIC_BING_SITE_VERIFICATION`. Submit the sitemap. Bing data also feeds Copilot.
3. **IndexNow (optional):** Bing Webmaster → IndexNow; generate a key, host it as `public/<key>.txt`, and submit changed URLs after each deploy. Not implemented because a key and a post-deploy step are needed.
4. **Google Analytics 4:** decide whether to use GA4 (cookies) given your privacy/consent position under India's DPDP Act. If yes: create a GA4 property and web stream for `https://www.therapidrevenue.in`, then set build variable `NEXT_PUBLIC_GA_MEASUREMENT_ID` in Cloudflare (Workers & Pages → rapid-revenue → Settings → Build → Variables and secrets) and redeploy. Mark `generate_lead` and `book_strategy_call_click` as key events. Update the Cookies/Privacy pages to describe it.
5. **Completed bookings:** configure Calendly as described in `SEO_MONITORING_GUIDE.md`.

## D. Crawler policy (only if you want to change it)

Current policy (unchanged): all crawlers allowed except `/api/`. AI search crawlers (OAI-SearchBot, PerplexityBot, Claude-SearchBot) and AI training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot) are both allowed, as before. To opt out of **training only** while staying visible in AI search, change the `rules` in `app/robots.js` to add groups such as:

```js
{ userAgent: ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot'], disallow: '/' },
```

(Google-Extended does not affect Google Search or AI Overviews ranking/inclusion.)

## E. Security items seen (not SEO, unchanged)

`X-Frame-Options: ALLOWALL`, `frame-ancestors *`, `Access-Control-Allow-Origin: *` in `next.config.js`; admin token equals the password (see FIX_REPORT).
