# Cloudflare Production Deployment Checklist

Deployment is through the existing workflow: a push to `main` triggers Cloudflare Workers Builds (`yarn run build`, then `npx wrangler deploy`). **Do not push or deploy without the owner's explicit approval.**

## 1. Before merging

- [ ] Resolve or accept items A1–A5 in `MANUAL_ACTIONS_REQUIRED.md` (broken CTAs, unverified claims, case-study verification, pricing, portfolio link).
- [ ] Review the founder page copy, especially the journey and engagement sections.
- [ ] Decide whether `/portfolio` stays noindex. If the founder page should not link to it yet, remove the "View the full case" link in `app/founder/page.js`.

## 2. Local verification (PowerShell, from the project folder)

```powershell
npm exec --package=yarn@1.22.22 -- yarn build
```

```powershell
& .\node_modules\.bin\opennextjs-cloudflare.cmd populateCache local
```

```powershell
node node_modules/wrangler/bin/wrangler.js dev --local --port 8787
```

```powershell
node scripts/seo-smoke.cjs http://localhost:8787
```

Expected: build passes (67 static pages), smoke test reports 0 failures. Open `http://localhost:8787/founder` and check the page. Stop the Worker with Ctrl+C. None of these commands deploy.

## 3. Commit and merge (owner-approved)

- [ ] Commit on `codex/portfolio-page` (exclude `reference-private/`, `.env*`, `.dev.vars`).
- [ ] Open a pull request into `main`; merging starts the production build.

## 4. Cloudflare settings (dashboard)

- [ ] Custom domains: `www.therapidrevenue.in` **and** `therapidrevenue.in` attached to the Worker.
- [ ] Always Use HTTPS on.
- [ ] Optional build variables (if chosen): `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION`, `NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN`. Leave unset otherwise.
- [ ] `ADMIN_PASSWORD` secret still set (unchanged).

## 5. After the build deploys

- [ ] `curl -I https://therapidrevenue.in/founder` → 301/308 to `https://www.therapidrevenue.in/founder`.
- [ ] `curl -I http://www.therapidrevenue.in/` → redirect to https.
- [ ] `https://www.therapidrevenue.in/founder` 200; photo loads; no console errors.
- [ ] `/robots.txt` shows `Sitemap: https://www.therapidrevenue.in/sitemap.xml`.
- [ ] `/sitemap.xml` lists 58 www URLs.
- [ ] `/llms.txt` 200 text/plain.
- [ ] View source on `/founder`: canonical, `og:image` (founder card), Person + ProfilePage JSON-LD.
- [ ] Rich Results Test and Schema Markup Validator on `/founder`, `/about`, one service and one blog URL; record warnings in `ENTITY_AND_SCHEMA_MAP.md`.
- [ ] Social preview check (LinkedIn Post Inspector) for `/founder`.
- [ ] Contact form submits (use a clearly labelled test entry, then delete it from D1 admin), Calendly and WhatsApp links open.
- [ ] Search Console: submit sitemap, request indexing for `/founder` and `/`.

## Rollback

Workers & Pages → `rapid-revenue` → Deployments → select the previous version → **Rollback**. Or revert the merge commit on `main`.
