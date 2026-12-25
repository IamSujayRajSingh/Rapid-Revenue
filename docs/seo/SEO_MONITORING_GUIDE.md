# SEO Monitoring and Maintenance Guide

## Measurement plan

| KPI | Source | How | Cadence |
| --- | --- | --- | --- |
| Organic impressions, clicks, CTR, position | Google Search Console → Performance | Filter Search type: Web | Weekly |
| Non-branded organic traffic | GSC → Performance → Queries | Query filter, **Custom (regex), Doesn't match**: `rapid\s*revenue|therapidrevenue|sujay` | Monthly |
| Branded search visibility | GSC | Same regex, **Matches** | Monthly |
| Founder-name visibility | GSC → Queries containing `sujay`; page `/founder` | Also manual search for "Sujay Raj Singh" from a logged-out browser | Monthly |
| Indexed pages | GSC → Indexing → Pages; Bing Webmaster → Index | Compare with 58 sitemap URLs | Monthly |
| Core Web Vitals (field) | GSC → Core Web Vitals; PageSpeed Insights (CrUX) | Needs enough Chrome traffic; may show "no data" initially | Monthly |
| Organic leads | GA4 → `generate_lead` with session source = organic | Mark `generate_lead` as a key event | Monthly |
| Booking intent | GA4 → `book_strategy_call_click` by `cta_location` | Clicks only; not completed bookings | Monthly |
| Completed bookings | Calendly (scheduled events) or GA4 if Calendly redirects to a thank-you page | See below | Monthly |
| Organic conversion rate | GA4: organic `generate_lead` (+ bookings) ÷ organic sessions | | Monthly |
| AI referral traffic | GA4 → Traffic acquisition, session source contains `chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`, `claude.ai` | Many AI answers send no referrer, so this undercounts | Monthly |
| AI answer mentions | Manual sample: ask 10 fixed prompts (e.g. "Who is Sujay Raj Singh?", "D2C growth agency India for RTO reduction", "What is Profit Engineering?") in ChatGPT Search, Perplexity, Gemini, Copilot, Google AI Mode | Log date, platform, mentioned (Y/N), cited URL, accuracy | Monthly |

**Limits of AI visibility measurement:** answers vary by user, location, time and model; no platform offers impression data for mentions; Google AI Overview clicks are merged into normal GSC data; a sample is indicative, not a ranking.

## Completed bookings

The site links to Calendly in a new tab, so the site cannot see a completed booking. Options: (1) in Calendly, set the event's confirmation page to redirect to a new `/thank-you` page and track a `booking_confirmed` event there (requires a paid Calendly plan); (2) use Calendly's GA4 integration where available; (3) embed Calendly inline and listen for `calendly.event_scheduled` postMessage. None is implemented yet.

## Maintenance routines

- **When editing a page:** update its `updated` date in `lib/seo/routes.js` (and `FOUNDER.pageUpdated` for `/founder`). Never set dates to "today" automatically.
- **New blog post:** add to `lib/data/blogs.js` with `date: 'Month YYYY'`; it appears in the sitemap, `/llms.txt`, blog index and related links automatically. Use `author: 'sujay-raj-singh'` only if he wrote or reviewed it.
- **New page:** export `metadata = pageMetadata({...})`, add it to `STATIC_ROUTES` in `lib/seo/routes.js`, keep one H1.
- **Before each deploy:** run the build and the checks in `DEPLOYMENT_CHECKLIST.md`.
- **Quarterly:** re-audit claims, broken links (Anti-RTO, Sprint), schema (Rich Results Test), and `robots.txt` / Cloudflare bot settings.

## Local audit commands

From the project folder (PowerShell):

```powershell
npm exec --package=yarn@1.22.22 -- yarn build
```

Then run the HTML audit (titles, descriptions, canonicals, H1s, JSON-LD) and, with a local Worker running on port 8787 (see DEPLOYMENT_CHECKLIST.md), the smoke test:

```powershell
node scripts/seo-audit-html.cjs .
```

```powershell
node scripts/seo-smoke.cjs http://localhost:8787
```
