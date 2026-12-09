# SEO Reporting Templates

Copy a template into a new dated file (for example `docs/seo/reports/2027-01-05-weekly.md`) or a
shared doc. State the date range and source for every number. Use "—" with a reason when data is
unavailable; never estimate. Metric definitions: `docs/seo/seo-measurement-framework.md`.

---

## Weekly report (15 minutes, every Monday)

**Week:** YYYY-MM-DD to YYYY-MM-DD **Prepared by:** **Sources:** GSC (last 7 days vs previous 7), GA4, Calendly

### 1. Health check
- [ ] `yarn build:next` passed on the current branch
- [ ] `node scripts/seo-link-check.cjs . --inbound`: broken links ___, orphan articles ___
- [ ] `node scripts/seo-audit-html.cjs .`: duplicate titles ___, JSON-LD errors ___
- [ ] GSC Pages: newly "Not indexed" URLs ___ (list reasons)
- [ ] GSC Core Web Vitals: poor URLs ___

### 2. Search performance (GSC, 7 days)

| Metric | This week | Last week | Change |
| --- | --- | --- | --- |
| Impressions (site) | | | |
| Clicks (site) | | | |
| Impressions (`/blog/*`) | | | |
| Clicks (`/blog/*`) | | | |

### 3. Primary keywords

| Keyword | URL | Position | Impressions | Clicks | Note |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

### 4. Conversions
- CTA clicks from organic sessions (GA4, by `cta_location`):
- Calendly bookings with `utm_medium=blog` or `service` (by `utm_campaign`):
- Qualified calls (ICP match):

### 5. Content shipped this week
| URL | Action (published / updated / drafted) | Reviewed by | Inventory updated? |
| --- | --- | --- | --- |
| | | | |

### 6. Next week
- Publish:
- Update:
- Blockers / owner decisions needed:

---

## Monthly report (45 minutes, first working day of the month)

**Month:** **Prepared by:** **Sources:** GSC (28 days vs previous 28), GA4, Calendly, founder call notes

### 1. Summary (3 sentences)
What moved, why we think it moved, and the one decision needed.

### 2. Outcomes

| Metric | This month | Last month | Change | Source |
| --- | --- | --- | --- | --- |
| Organic clicks (site) | | | | GSC |
| Organic clicks to articles | | | | GSC |
| Organic clicks to service pages | | | | GSC |
| Organic engaged sessions | | | | GA4 |
| Organic CTA clicks | | | | GA4 |
| Booked calls from content | | | | Calendly UTM |
| Qualified calls | | | | Call notes |
| Calls by offer (₹9,999 fix / Partnership / 12-week) | | | | Call notes |

### 3. Cluster performance

| Cluster | Published URLs | Impressions | Clicks | Avg position (pillar keyword) | CTA clicks | Next action |
| --- | --- | --- | --- | --- | --- | --- |
| RTO & COD | | | | | | |
| Meta Ads & ROAS | | | | | | |
| Unit Economics & Profitability | | | | | | |
| Conversion & Shopify | | | | | | |
| Profit Engineering (framework) | | | | | | |

### 4. Top and bottom pages
- Top 5 URLs by clicks, with their main query:
- URLs with ≥ 500 impressions and CTR under 1% (rewrite titles):
- Published URLs with zero impressions (check indexing and intent):

### 5. New query opportunities
Queries from GSC with impressions but no dedicated page. Check against `keyword-research.csv`
before adding to `content-roadmap.csv`.

| Query | Impressions | Current URL showing | Proposed action |
| --- | --- | --- | --- |
| | | | |

### 6. Content and technical work done
- Published / updated (link to inventory rows):
- Technical fixes:
- Deployments (date, commit, approved by):

### 7. Decisions needed from the owner
- Draft approvals:
- Claims or case studies to verify:
- Budget or tool decisions (e.g. Ahrefs/Semrush):

### 8. Next month plan
Top 3 priorities, each with an owner and a due date.

---

## 90-day review (end of week 13)

1. Compare the primary keyword tracking sheet (week 0 → week 13).
2. Clusters ranked by qualified calls, then by clicks.
3. Keep / expand / consolidate / drop decision for each URL.
4. Refresh `top-10-keywords.md` with measured data from GSC (and Ahrefs/Semrush if connected),
   citing the export date.
5. Set the next 90-day roadmap.
