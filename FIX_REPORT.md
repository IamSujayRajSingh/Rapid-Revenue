# Local Website Repair Report

Last updated: 2026-12-09. Latest work: Kolkata office contact details (see final section).
Machine: Windows 11, Node.js 26.13.1, Git 2.56. No secret values
appear in this report.

## Current stack

- **Framework:** Next.js 15.5.29 App Router, React 18, JavaScript, Tailwind CSS 3, framer-motion.
- **Hosting target:** Cloudflare Workers through `@opennextjs/cloudflare` 1.20.17 and Wrangler 4.162.0.
- **Backend:** one catch-all API route, `app/api/[[...path]]/route.js`.
- **Database:** Cloudflare D1 (SQLite), binding `DB`. Tables `resources` and `leads` are created
  automatically on first use. MongoDB is no longer used.
- **Auth:** a single shared admin password (`ADMIN_PASSWORD`). No auth provider.
- **Package manager:** Yarn Classic 1.22.22.
- **Original builder:** Emergent. Its hosted MongoDB and its data were never part of the export.

## Work done, in order

### Stage 1: make the export run on Windows

| Issue (evidence) | Root cause | Fix |
| --- | --- | --- |
| `node_modules/next` missing; `.yarn-integrity` said `linux-arm64` | Export copied the Linux container's `node_modules` | `yarn install --frozen-lockfile` |
| `yarn dev` -> `'NODE_OPTIONS' is not recognized` | POSIX-only env prefix in the script | Removed the prefix |
| No `.env`; settings shipped as `env.txt` | Emergent export format | Local values in `.env.development.local` (git-ignored); names in `.env.example` |

### Stage 2: prepare for Cloudflare (MongoDB kept)

- Added the OpenNext adapter, Wrangler, `wrangler.jsonc`, `open-next.config.ts`, `public/_headers`.
- `next` 15.5.18 -> 15.5.29 (required by the adapter's peer range).
- Proved with a temporary local MongoDB that the original route failed in Workers on every
  second request (`Cannot perform I/O on behalf of a different request`).

### Stage 3: Cloudflare-native backend, cleanup, branding (this update)

**Database and backend**

- Rewrote `app/api/[[...path]]/route.js` to use Cloudflare D1 instead of MongoDB. Every
  endpoint, URL, request body and response shape is the same as before.
- Search uses a case-insensitive "contains" on title, description and tags (as before). Tags
  are stored as a JSON list and filtered with SQLite's `json_each`.
- The library still seeds itself from `lib/data/resource-seed.js` when empty. Seed rows now use
  fixed ids with `INSERT OR IGNORE`, so simultaneous first visits cannot create duplicates.
- IDs come from the built-in `crypto.randomUUID()` instead of the `uuid` package.
- `wrangler.jsonc` declares the `DB` binding. `next.config.js` calls
  `initOpenNextCloudflareForDev()` so `yarn dev` gets the same local D1 database.
- Secrets needed on Cloudflare dropped from three to one (`ADMIN_PASSWORD`).

**Removed as unused** (all recoverable from Git commit `f41ed6f` or earlier)

- `components/ui/` (48 shadcn components), `hooks/`, `lib/utils.js`, `lib/constants/`,
  `app/providers.js`, `components.json`: nothing in the site imported them.
- Emergent leftovers: `.emergent/`, `test_result.md`, `tests/`, `test_reports/`, `memory/`,
  `gitignore.txt`.
- 52 npm packages that no remaining file imports, including `mongodb`, `uuid`, `axios`, `zod`,
  `lodash`, `swr`, all `@radix-ui/*`, `@tanstack/*`, `react-hook-form`, `date-fns`, `dayjs`.
  Dependencies went from 58 to 8, dev dependencies from 6 to 4.
- `next.config.js`: `output: 'standalone'`, the MongoDB external-package entry, the 2-second
  file-polling tweak, `onDemandEntries`, and an unused image host pattern. These were
  Emergent-container settings.
- `package.json`: duplicate scripts `dev:no-reload` and `dev:webpack`, and `start` (plain
  `next start` cannot reach D1; use `yarn preview`). Package renamed to `rapid-revenue`.
- Worker bundle: 1418 KiB -> 1179 KiB compressed.

**Kept on purpose**

- The `headers()` block in `next.config.js` (frame and CORS headers). It changes behaviour, so
  it is not dead code. See Remaining issues.
- `package.json` `resolutions` (security pins for indirect dependencies).
- `env.txt` (untracked, git-ignored). It still holds the old exported values; delete it yourself
  once you no longer need it.

**Logo and favicon**

- `logo.png` -> `public/logo.png`, `favicon.png` -> `public/favicon.png` (moved from the project root).
- New `components/site/logo.js`. The header and footer show the wordmark logo instead of the
  "R" tile and text. Because the artwork is black on transparent and the site is black, it is
  displayed inverted (white) with CSS, and cropped to the artwork band.
- The admin login and admin library show the target mark inside the existing light tile.
- `app/layout.js` declares `/favicon.png` as the icon. `/logo.png` now resolves for the
  structured-data (SEO) references that already pointed at it.

## Validation (final state)

| Check | Command | Result |
| --- | --- | --- |
| Cloudflare build | `npx opennextjs-cloudflare build` | Compiled, 65/65 static pages, `OpenNext build complete` |
| Bundle size | `npx wrangler deploy --dry-run` | 5815 KiB, gzip 1179 KiB; bindings `DB` (D1) and `ASSETS` |
| Workers runtime pages | `curl` against `wrangler dev` | 32 routes incl. `/logo.png`, `/favicon.png` -> 200; unknown path -> 404 |
| Prerendered page cache | `curl -I /about` | `x-opennext-cache: HIT` |
| API on Workers runtime (local D1) | 26-step script | 26/26 pass |
| API on `next dev` (local D1) | same script | 26/26 pass |
| Seeding race | 6 simultaneous first requests on an empty database | all report 15 resources, no duplicates |
| Sequential and concurrent load | 8 sequential + 12 concurrent DB requests | all 200, both runtimes |
| Long / special search strings | `q=%`, 90-character `q` | 200 with empty result, no error |
| Browser, Workers build | home page | Renders, wordmark logo visible, no console errors |
| Browser, dev | header logo 144x44 px, header height unchanged (84 px); admin login mark loads | OK |
| Leftover references | grep for `mongodb`, `MONGO_URL`, `uuid`, `components/ui`, `emergent` | none |

The 26-step script covers: health, list and auto-seed, pagination, search, featured filter,
tags, by-slug, 404s, lead save, gated download and counter, admin login right/wrong, admin
list/leads, admin create/update/delete, and drafts hidden from the public list.

**Not tested:** anything on a real Cloudflare account, including the automatic creation of the
D1 database on first deploy (documented by Cloudflare; a manual fallback is in the README).
After the D1 rewrite the contact form and admin screens were verified through the API, not
re-clicked in the browser.

## Remaining issues

1. **No data migration.** The D1 database starts empty apart from the 15 seed resources.
   Leads collected on Emergent were never in the export.
2. **`public/og.png` is missing** (1200x630 social-preview image); link previews will have no image.
3. **Favicon is black on transparent.** It will be hard to see on dark browser tabs. A version
   with a light background would fix that.
4. **Placeholder content from the builder:** phone `+91 00000 00000`, WhatsApp number
   `919999999999` (`lib/site-config.js`), and seed resource links pointing at `example.com`.
5. **Admin security (unchanged):** the admin "token" is the password itself, sent in an
   `x-admin-key` header. The password in `env.txt` came out of the builder export; choose a new one.
6. **Permissive headers (unchanged):** `X-Frame-Options: ALLOWALL`, `frame-ancestors *`,
   `Access-Control-Allow-Origin: *`. These suited Emergent's preview iframe.
7. **Font (unchanged):** `<body>` carries Tailwind's `font-sans`, which overrides Inter, so text
   renders in the system font. This is how the export behaves.
8. **Windows + OpenNext:** officially "not fully compatible". It built and ran here.
9. **Local secrets inside local builds:** values from `.env.development.local` are written into
   the bundle's unused `development` section when you build on this machine. Building through
   Cloudflare's Git integration avoids that.

## Requires your input or approval

- Install Yarn globally: `npm install -g yarn@1.22.22` (a temporary `npx` shim was used here).
- Cloudflare: `npx wrangler login`, `npx wrangler secret put ADMIN_PASSWORD`, `yarn deploy`.
- Decide on items 2 to 6 above.
- Optional cleanup: the temporary MongoDB download (about 780 MB) from the earlier test is in
  the session temp folder `%LOCALAPPDATA%\Temp\claude\...\scratchpad\mongo` and can be deleted.

## Production deployment (2026-11-14)

- **Problem reported:** `therapidrevenue.in` showed an error page after the domain was attached.
- **Cause:** the Worker `rapid-revenue` only held the placeholder that `wrangler secret put`
  creates (it returned Cloudflare error 1101). The GitHub-connected build had not produced a
  deployment (no new version 30+ minutes after the trigger commit `c24c415`); its log was not read.
- **Fix:** built locally with `.env.development.local` moved aside (the bundle's env sections
  are empty: no local passwords inside), then deployed. `yarn deploy` failed at its last step
  (`yarn exec wrangler`: `Couldn't find the binary wrangler`), so that step was run directly as
  `OPEN_NEXT_DEPLOY=true npx wrangler deploy`. Version `4e42702d-c826-4d88-b939-5920c062de1c`.
- **Verified (GET requests only, no data written):** on `https://therapidrevenue.in` and
  `https://rapid-revenue.sujayraj4.workers.dev`, 20 pages and assets return 200, unknown pages 404,
  `/api/health` ok, library returns 15 resources from D1, prerendered pages `x-opennext-cache: HIT`.
- **Not working:** `www.therapidrevenue.in` has no DNS record (non-existent domain).
- **Open (resolved 2026-11-15, see next section):** why the GitHub build did not deploy.

## GitHub -> Cloudflare build fix (2026-11-15)

**Reported failure (Cloudflare build of 2026-11-14):** `yarn run build` succeeded, then
`npx wrangler deploy` stopped with `Could not find compiled Open Next config, did you run the
build command?`.

**Root cause (verified in the adapter source and reproduced by reading the config):**

- `package.json` had `"build": "next build"`. Cloudflare's build command `yarn run build`
  therefore produced only `.next/`.
- `npx wrangler deploy` detects an OpenNext project and hands over to
  `opennextjs-cloudflare deploy`, which requires `.open-next/.build/open-next.config.edge.mjs`
  (`node_modules/@opennextjs/cloudflare/dist/cli/commands/utils/utils.js`,
  `retrieveCompiledConfig`). Only `opennextjs-cloudflare build` creates it.
- Running `next build` first and the adapter afterwards is not enough: the adapter sets
  standalone build mode before it calls the Next.js build, so the adapter has to drive it.
- This also answers the open question from 2026-11-14 ("why the GitHub build did not deploy").

Nothing else was wrong: adapter 1.20.17 accepts Next.js 15.5.29 and Wrangler 4.162.0 (its peer
ranges are `next >=15.5.29 <16`, `wrangler ^4.148.0`), `wrangler.jsonc` and
`open-next.config.ts` were valid, and only `yarn.lock` exists (no second lockfile).

**Changes**

| File | Change | Why |
| --- | --- | --- |
| `package.json` | `build` is now `opennextjs-cloudflare build`; new `build:next` is `next build` | Cloudflare's existing `yarn run build` now produces `.open-next/`, with no dashboard change |
| `open-next.config.ts` | Added `buildCommand: "yarn build:next"` | Without it the adapter would call `yarn build`, which is now itself (endless loop) |
| `package.json` | `preview` is now `opennextjs-cloudflare build && opennextjs-cloudflare populateCache local && wrangler dev` | Same steps as before, but the old form ended in `yarn exec wrangler`, which Yarn Classic cannot run on Windows (`Couldn't find the binary wrangler`) |
| `package.json`, `yarn.lock` | `resolutions.yaml` 2.8.3 -> 2.9.1 | `@opennextjs/aws` 4.1.16 asks for `yaml ^2.9.1`; removes the install warning |
| `yarn.lock` | `caniuse-lite` 1.0.30001727 / 1.0.30001793 -> 1.0.30001826 (one entry) | Removes the "Browserslist: caniuse-lite is outdated" build warning. Data package only |
| `app/layout.js` | `alternates.canonical` changed from `SITE.url` to `'./'` (approved by the owner on 2026-11-15) | Every page except blog posts declared the home page as its canonical URL. See below |
| `README_LOCAL_SETUP.md`, `FIX_REPORT.md` | Commands, dashboard settings, troubleshooting row | Documentation |

Not changed on purpose:

- `resolutions.postcss` 8.5.10. Next.js pins `postcss` 8.4.31 exactly, so the warning
  `Resolution field "postcss@8.5.10" is incompatible with requested version "postcss@8.4.31"`
  stays. Removing the pin would move Next.js back to the older PostCSS. Harmless.
- No TypeScript or ESLint was added. The site is plain JavaScript without `tsconfig.json` or an
  ESLint config, so there is nothing for a type-check or lint script to run.
- `deploy` script. It still ends in `yarn exec wrangler` on Windows (workaround in the README).
  Deploys are meant to come from GitHub, where the build runs on Linux.
- Routes, design, API code, `wrangler.jsonc`, `next.config.js`.

**Validation (2026-11-15, Windows 11, Node 26.13.1, Yarn 1.22.22; local only)**

| Check | Command | Result |
| --- | --- | --- |
| Install as Cloudflare does | `yarn --frozen-lockfile` | PASSED. Only the postcss warning remains |
| Type check / lint | none exist | NOT APPLICABLE (JavaScript project). Next.js's own build-time check passed |
| Next.js build | runs inside `yarn run build` as `yarn build:next` | PASSED. Compiled, 65/65 static pages, no Browserslist warning |
| OpenNext build, from a clean tree (`.next` and `.open-next` deleted first) | `yarn run build` | PASSED. `.open-next/worker.js`, `.open-next/assets/`, `.open-next/.build/open-next.config.edge.mjs` created |
| Deploy packaging, nothing uploaded | `OPEN_NEXT_DEPLOY=true npx wrangler deploy --dry-run` | PASSED. 246 asset files, 5817 KiB / gzip 1179 KiB, bindings `DB` and `ASSETS` |
| Local Workers preview | `yarn preview` and `npx wrangler dev` | PASSED. Ready on port 8787 |
| Routes | script, `curl` | PASSED. All 58 sitemap URLs 200; `/admin/login`, `/admin/library`, `/library/<slug>`, `/robots.txt`, `/sitemap.xml`, `/logo.png`, `/favicon.png` 200; unknown page and unknown service slug 404; 11 JS/CSS/font files of the home page 200 |
| API, local D1 only | same script | PASSED. health, list (15 seeded), by slug, tags, 404s, contact lead, gated download, admin login, admin list/leads, create/update/delete, draft hidden from public list |
| Auth fails closed | same script | PASSED. No key, wrong key, empty key and wrong/empty password all 401 on every admin endpoint and method |
| Browser | home, library, calculator, contact (mobile width), admin | PASSED with a limit. No console errors, images load, no horizontal overflow at 375 px, `/admin/library` redirects to `/admin/login` when not signed in. Fade-in animations could not be watched because the test browser pane was hidden |
| Cloudflare's own build and deploy | not run | NOT VERIFIED. Needs a push. The last step there (`yarn exec wrangler deploy`) runs on Linux and could not be run on this PC |

Total for the script: 39 checks, 39 passed. Test rows went into the local D1 copy under
`.wrangler/` only. Nothing was committed, pushed or deployed, and no production resource was
touched.

**Canonical URL fix (found during verification, approved, done)**

- Before: `app/layout.js` set `alternates: { canonical: SITE.url }` and every page except blog
  posts inherited it, so `/about`, `/services` and every service, industry and case-study page
  told search engines that their canonical address was the home page. This came with the export.
- Now: `canonical: './'`. Next.js resolves it against `metadataBase` and the current route.
- Verified on the local Workers preview after a full rebuild: all 58 sitemap URLs serve exactly
  one canonical tag equal to their own sitemap URL (0 mismatches); the home page is still
  `https://therapidrevenue.in`; blog posts keep their own value; `/library/<slug>` gets its own;
  query strings are dropped (`/about?utm_source=x` -> `/about`). The 39-check script was rerun:
  39 passed.
- The 404 page now shows `/_not-found` as canonical instead of the home page. It is served with
  status 404 and `noindex`, so search engines ignore it.

**Found during verification, not changed (your decision)**

- **`og:url`.** The social-sharing URL has the same inheritance problem: every page except blog
  posts reports the home page as `og:url` (`openGraph.url: SITE.url` in `app/layout.js`). Not
  changed because only the canonical fix was approved.
- Items 2 to 7 under "Remaining issues" above are unchanged (`og.png` missing, permissive frame
  and CORS headers, admin token is the password itself, placeholder seed links).
- `www.therapidrevenue.in` still has no DNS record.

**Cloudflare dashboard values** (Workers & Pages -> `rapid-revenue` -> Settings -> Build)

| Setting | Value |
| --- | --- |
| Build command | `yarn run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |
| Production branch | whichever is set there now; `main` and `local-repair` are the same commit |
| Output directory | none (Workers reads `main` and `assets` from `wrangler.jsonc`) |
| Build variables | none required. Optional `CORS_ORIGINS` (read at build time) |
| Runtime secret | `ADMIN_PASSWORD` under Settings -> Variables and Secrets |
| Compatibility | from `wrangler.jsonc`: date `2026-10-01`, flags `nodejs_compat`, `global_fetch_strictly_public` |

## Push and first Cloudflare builds (2026-11-15)

- Commit `4ebf67b` (the build fix and the canonical fix) was pushed to `main` at 14:36 IST with
  the owner's approval. `local-repair` was not pushed and is still at `432d1ab`.
- GitHub shows two Cloudflare "Workers Builds: rapid-revenue" checks, both failed:
  - on `4ebf67b` (`main`), finished 09:08:36 UTC, build id `d8e4af9e-2d24-45c6-b4d1-8f6b3b78fa96`.
    **Its log has not been seen. Cause unknown.**
  - on `432d1ab`, finished 09:16:37 UTC, build id `94892cff-173e-4701-acb7-bf8bcd6ad831`. This is
    the log the owner supplied. It is the old commit: it runs `next build`, and still shows the
    `yaml@2.8.3` and Browserslist warnings that `4ebf67b` removed. It fails with the original
    error, as expected for that commit. It does not test the fix.
- Reproduction of the fix commit the way Cloudflare builds it, on this PC: fresh clone of
  `4ebf67b`, clean `yarn --frozen-lockfile`, `yarn run build` with `CI=true`, no terminal attached
  and no local env files: PASSED (65/65 pages, `.open-next/worker.js` and the compiled config
  created). So the commit is complete; whatever failed in build `d8e4af9e` is specific to
  Cloudflare's Linux builder or its settings. This PC has no Linux environment (WSL, Docker) to
  test further.
- The live site still serves the previous deployment (old canonical tags).

**Domain problem found while checking the live site (not caused by the push)**

- `therapidrevenue.in` (no www) has no A or AAAA record at its Cloudflare nameservers, so it
  does not load. It already failed 24 seconds after the push, before any build could have run.
- `www.therapidrevenue.in` now resolves and returns 200, as does the `workers.dev` address. On
  2026-11-14 it was the other way round (apex worked, www had no record), so the custom domain
  was changed in the Cloudflare dashboard since then.
- Every canonical tag, `robots.txt` and `sitemap.xml` point at the address without www.
- Owner action: Worker `rapid-revenue` -> Settings -> Domains & Routes -> add
  `therapidrevenue.in` as a Custom Domain again (keep www as well).

## Git

`main` is at `4ebf67b` locally and on GitHub. `local-repair` is at `432d1ab` locally and on
GitHub. GitHub's default branch is `main` (changed by the owner on 2026-11-17; checked with
`git ls-remote --symref origin HEAD`, local `origin/HEAD` refreshed with `git remote set-head origin -a`).
The Cloudflare production branch is also `main` (owner's dashboard screenshot, 2026-11-17), build
command `yarn run build`, deploy command `npx wrangler deploy`, root `/`, builds enabled. So every
push to `main` starts a production build. The latest build still shows as failed.
On 2026-11-17 the owner pasted a build log again (09:14–09:16 UTC on 2026-11-15). It is the
`432d1ab` log once more: it runs `$ next build` (432d1ab's script; `main` runs
`opennextjs-cloudflare build`) and ends with "Could not find compiled Open Next config". So no build
of `main` has been seen to fail with a known cause. Next step: start a fresh build of `main`
(Retry build on the `main` deployment, or a new push) and read that log if it fails.

## Premium Blue Soft UI colour update — 2026-11-20

### Scope and findings

- Local branch: `codex/premium-blue-theme`, based on `687195e`. The working tree was clean
  before this task. Changes are uncommitted; nothing was pushed or deployed.
- Inspected project instructions, both READMEs, package scripts and Yarn lockfile, framework
  and Cloudflare configuration, page/component source, API implementation, environment-variable
  references and previous repair history. There are no standalone lint, typecheck or test scripts.
- The original Emergent export now runs Next.js 15.5.29 / React 18 / Tailwind 3, with a local API
  implementation and Cloudflare D1 storage. Admin authentication remains the existing password
  flow. Calendly, WhatsApp and product destinations remain external links.
- Existing CSS variables were largely bypassed by hardcoded dark Tailwind classes. Updated the
  central palette and connected those classes to semantic Tailwind tokens. Individual JSX edits
  are colour values/classes only; no markup was rebuilt.
- White cards, light input surfaces, navy headings, slate body text, blue buttons and hover
  states now apply across public pages, library states, navigation, footer, admin forms and
  modals. Existing decorative gradients, grids, glows and charts use blue/light colours.
- Updated the standalone calculator report's existing CSS and the browser theme-colour value.
  SEO titles, descriptions, canonical tags, structured data and tracking configuration are unchanged.
- No sections, content, routes, links, images, dependencies, breakpoints, spacing, fonts, sizes,
  radii, animations, calculation logic or event handlers changed. No external settings or
  environment files changed. No new components or visual elements were added.

### Final palette

| Use | Colour | Value |
| --- | --- | --- |
| Primary background | Ice White | `#F5F7FA` |
| Secondary surface | Cloud Grey | `#E7ECF4` |
| Cards | Pure White | `#FFFFFF` |
| Accent / primary buttons | Royal Blue | `#1C4FD1` |
| Primary hover | Deep Royal Blue | `#1742B5` |
| Headings | Midnight Navy | `#101A32` |
| Body text | Slate Grey | `#526078` |
| Soft highlights | Light Blue | `#A6C8FF` |
| Borders | Soft Grey | `#DDE5EF` |
| Existing shadows | Muted navy | `rgba(16,26,50,0.08)` |
| Existing glow | Soft blue | `rgba(28,79,209,0.10)` |

RGB channels in `app/globals.css` are referenced by the existing Tailwind theme, allowing
opacity variants without duplicating the palette. White foregrounds are retained on blue CTAs.

### Preserved colour exceptions

- Logo and favicon files are unchanged. Removed the logo's old CSS `invert` filter to display
  its original black artwork against the light background; its crop and dimensions are unchanged.
- WhatsApp green `#25D366` and its white floating-button icon are preserved.
- Error/destructive red, success green, warning amber, status indicators and calculator
  positive/negative/warning tones retain their meaning. Pale semantic text was darkened to
  red/emerald/amber 700 for light-surface readability. Profit/loss chart/report colours are
  `#047857` and `#B91C1C`; the improved-path series remains green.
- The original noise texture and all asset bytes are unchanged. Shadow geometry and animation
  settings are unchanged; shadow colour changes apply only to elements that already had shadows.

### Modified files (41)

Central theme and report:

- `app/globals.css`
- `tailwind.config.js`
- `FIX_REPORT.md`

Shared site and root layout:

- `app/layout.js`
- `components/site/cta-section.js`
- `components/site/faq.js`
- `components/site/footer.js`
- `components/site/logo.js`
- `components/site/nav.js`
- `components/site/page-hero.js`
- `components/site/section-label.js`
- `components/site/sticky-cta.js`

Existing route components and charts:

- `app/page.js`
- `app/about/page.js`
- `app/admin/library/page.js`
- `app/admin/login/page.js`
- `app/anti-rto/page.js`
- `app/blog/page.js`
- `app/blog/[slug]/page.js`
- `app/calculator/page.js`
- `app/calculator/charts.js`
- `app/case-studies/page.js`
- `app/case-studies/[slug]/page.js`
- `app/contact/page.js`
- `app/cookies/page.js`
- `app/faq/page.js`
- `app/founder/page.js`
- `app/framework/page.js`
- `app/industries/page.js`
- `app/industries/[slug]/page.js`
- `app/library/page.js`
- `app/library/[slug]/page.js`
- `app/philosophy/page.js`
- `app/privacy/page.js`
- `app/resources/page.js`
- `app/results/page.js`
- `app/scale-engineering/page.js`
- `app/services/page.js`
- `app/services/[slug]/page.js`
- `app/sprint/page.js`
- `app/terms/page.js`

### Validation and evidence

| Check | Command / method | Result |
| --- | --- | --- |
| Local branch | `git switch -c codex/premium-blue-theme` | Created from clean `main` at `687195e` |
| Selected package manager | `npm exec --package=yarn@1.22.22 -- yarn --version` | Yarn 1.22.22; no app package or lockfile changes |
| Production build | `npm exec --package=yarn@1.22.22 -- yarn build` | PASS: Next.js compiled, 65/65 static pages, OpenNext worker generated; exit 0 |
| Build-time checks | Existing Next.js build checks | PASS; no separate configured lint/typecheck/test commands to run |
| Source preservation | `node .wrangler/theme-qa/verify-source.cjs` | PASS: parsed all 38 modified JSX files and compared with HEAD, allowing colour-only changes; structure, text, non-colour classes, handlers and calculations match |
| CSS/config preservation | Same source check using PostCSS / Tailwind configuration comparison | PASS: non-colour declarations, dimensions, typography, animation and theme configuration match; backend, data, assets, dependencies, hosting configuration and SEO source files have no diff |
| Whitespace | `git -c core.safecrlf=false diff --check` | PASS |
| Local development preview | `npm exec --package=yarn@1.22.22 -- yarn dev` | PASS |
| Browser layout comparison | Before/after computed dimensions, fonts, margins, padding, gaps, display, borders and radii | PASS: 482 homepage elements match at both 1440×900 and 375×812 |
| Responsive appearance | Browser at 375×812, 768×1024 and 1440×900 | PASS: homepage has no horizontal overflow; logos load; original responsive classes unchanged |
| Interactive browser checks | Mobile menu open/close, library search/filter, FAQ, calculator, admin redirect | PASS: search returns 3 matching resources; filter panel opens; FAQ expands; revenue edit updates MER to 3.00x; reset restores original inputs; admin library redirects to sign-in |
| Contact form | Submit synthetic data on localhost | PASS: local D1 write and visible “Message received.” state |
| Gated resource form | Submit synthetic data on localhost | PASS: local D1 write, visible “Your access is ready” state, original resource URL returned |
| Downloadable report | `node .wrangler/theme-qa/verify-report.cjs` | PASS: executed the existing download handler offline; emitted standalone HTML with light colours and unchanged default result ₹-2.90L |
| Local preview cache | `node_modules/.bin/opennextjs-cloudflare.cmd populateCache local` | PASS: prepared static assets using the same step already present in `yarn preview`; the 99 HTTP checks were repeated successfully afterwards |
| Built Workers runtime | `node node_modules/wrangler/bin/wrangler.js dev --local --port 8787` | PASS: D1 and assets explicitly reported as local |
| Built routes/assets/API reads | `node .wrangler/theme-qa/smoke.cjs` | PASS: 99 checks, 0 failures; all 58 sitemap pages, all 15 library detail routes, admin routes, robots, assets, health/tags and expected 401/404 responses |
| Main text contrast | WCAG luminance calculations | Body: 6.36:1 on white, 5.92:1 on Ice White, 5.36:1 on Cloud Grey; navy on Ice White 16.09:1; white on blue 6.80:1, hover 8.46:1 |

Screenshots, temporary verification scripts, the generated report and runtime check counts are
under the already-ignored `.wrangler/theme-qa/` folder. They are local QA artifacts, not shipped
application files. Screenshots: `premium-blue-desktop.jpg`, `premium-blue-mobile.jpg`,
`premium-blue-tablet.jpg`. Two synthetic leads were written only to the local D1 copy, using
`theme-qa@example.invalid`. No production writes, real email, bookings or messages were triggered.

### Limits and existing issues

- OpenNext emits its existing Windows compatibility warning; the complete build and local
  Workers runtime nevertheless passed.
- Starting Wrangler directly before the existing cache-preparation step emitted read-only-cache
  messages for static pages. Running `populateCache local` resolved those page warnings. The
  deliberately nonexistent service slug still logs a read-only-cache write attempt while
  returning the correct 404. The cache adapter and route configuration were not changed.
- External booking, product and WhatsApp destinations were preserved, not submitted to or
  changed. Production Cloudflare deployment was not tested or performed.
- Authenticated admin editing and exit-intent modal behaviour were checked by source comparison
  and compilation, not a complete browser flow. Their colour classes are updated.
- The report's HTML generation was verified offline; browser download transfer was not verified.
- The library seed still points at `example.com`. Its existing success text claims an emailed
  copy, but the API contains no mail delivery integration. This pre-existing copy/functionality
  mismatch was left intact as required by the colour-only scope.
- `public/og.png` is still absent. Logo and favicon assets load; the missing social-preview image
  is an existing issue, not introduced by this update.
- No setup or credential changes are required for the new colours. Historical deployment notes
  elsewhere in this report describe earlier work, not actions taken during this task.

### Preview locally

From PowerShell in this project folder, with the existing dependencies and local configuration:

```powershell
cd 'C:\Users\iamsu\Downloads\Rapid Revenue Website'
npm exec --package=yarn@1.22.22 -- yarn dev
```

Open **http://localhost:3000**. If Yarn is already on PATH, `yarn dev` is equivalent.
No deployment command is needed. Test preview servers were stopped after verification.

## Rapid Revenue portfolio page

Local branch: `codex/portfolio-page`. The existing Emergent export uses Next.js App Router, React, Tailwind and Yarn v1. OpenNext builds the Cloudflare Worker. The existing API uses Cloudflare D1, with a separate local database for preview. The portfolio is statically rendered and needs no database, credentials, packages or hosting changes.

The new route brings all eleven sections of the supplied brief into the existing blue theme. It includes a featured anonymous fashion case, two labelled before-and-after charts, a filterable evidence gallery with keyboard controls, and the existing booking and services destinations. The navigation link sits under Results to keep the existing desktop header layout. A second link appears in the Resources column of the footer.

All 31 slides, their notes and embedded images were inspected locally. `reference-private/` contains the deck, extracted media and the slide-to-page map. The gallery displays six labelled placeholders pending permission and redaction. The additional snapshots withhold numerical claims. The featured case uses the requested founder-reported estimates with a verification note beside the charts. The portfolio canonical points to `/portfolio` on the site's configured domain. The route sets `noindex, nofollow` and is omitted from the sitemap for the local review.

### File inventory

| File | Change |
| --- | --- |
| `app/portfolio/page.js` | Added the route, page sections and metadata |
| `components/portfolio/section.js` | Added reusable section headings and cards |
| `components/portfolio/section-navigation.js` | Added anchor navigation with focus and reduced-motion support |
| `components/portfolio/outcome-comparison.js` | Added the two outcome charts and qualifications |
| `components/portfolio/evidence-gallery.js` | Added category filters, placeholder cards and the modal viewer |
| `components/portfolio/portfolio.module.css` | Added portfolio and viewer styles |
| `lib/data/portfolio.js` | Added editable portfolio copy and evidence records |
| `lib/site-config.js` | Added the two Portfolio links |
| `.gitignore` | Added `/reference-private/` |
| `PORTFOLIO_APPROVAL_CHECKLIST.md` | Added evidence approval steps and local preview instructions |
| `FIX_REPORT.md` | Recorded scope, executed checks and pending approvals |

The private reference folder and `.wrangler/portfolio-qa/` are ignored. The latter contains local review screenshots and verification results.

### Executed verification

| Check | Command or method | Result |
| --- | --- | --- |
| Production build | `npm exec --package=yarn@1.22.22 -- yarn build` | Passed on the final code. 66/66 static pages generated and the OpenNext Worker built. The Next.js build ran its configured validation. The repository has no separate lint, typecheck or test scripts. |
| Local Worker | `& .\node_modules\.bin\opennextjs-cloudflare.cmd populateCache local` then `node node_modules/wrangler/bin/wrangler.js dev --local --port 8787` | Passed. Direct `/portfolio` returned HTTP 200 with a cache hit. Bindings were local. |
| Portfolio and assets | `node .wrangler/portfolio-qa/check.cjs` | 15 successful requests on the final build, including 13 asset requests. Confirmed required sections, exact title, canonical, noindex, sitemap exclusion, six evidence placeholders and chart qualifications. Checked for omitted snapshot figures and private assets in the rendered page and build. |
| Existing site smoke checks | `node .wrangler/theme-qa/smoke.cjs` | 99 passed before the final portfolio-only focus refinements, covering all 58 sitemap pages, 15 library detail routes, assets, API reads and expected error statuses. |
| Scope and whitespace | SHA-256 comparison with the working tree before the portfolio changes, `git check-ignore`, and `git diff --check` | Existing tracked files match their pre-portfolio contents except `.gitignore`, `lib/site-config.js` and this report. The PowerPoint is ignored. No source images match public assets and no private deck files appear in the packaged assets. |
| Responsive layouts | Browser at 360, 390, 430, 768, 1024 and 1440 CSS pixels | No horizontal overflow, clipped content in the measured text elements or failed image loads. Inspected the desktop hero, mobile hero, comparison charts and mobile evidence viewer visually. |
| Links and anchors | Browser against local Worker | The hero link reached the featured case and focused its section. The mobile Results → Portfolio link resolved and closed the menu. The final services CTA loaded `/services`, and its footer Portfolio link returned to the new page. Confirmed the booking CTA points to the existing Calendly session URL. |
| Evidence interaction | Browser against local Worker | Filters returned all 6, Shopify 3, Meta 2 and other 1. Viewer opened and advanced between records. Final build passed focus on open, Tab and Shift+Tab wrapping, Escape dismissal, focus restoration and background scroll restoration. |

Screenshots: `.wrangler/portfolio-qa/portfolio-desktop.jpg`, `portfolio-mobile.jpg`, `portfolio-outcomes.jpg` and `portfolio-viewer-mobile.jpg`. Booking verification covered the link destination. Future approved evidence images need a separate readability and redaction check with their actual files.

### Founder review and preview

Follow `PORTFOLIO_APPROVAL_CHECKLIST.md` to verify the matched 60-day reports, approve the public case wording and confirm permission and redaction for each screenshot. Resolve the inconsistent skincare conversion metrics before approving numbers. Publication requires explicit authorisation. This work is local and unpublished.

From the project folder, run `npm exec --package=yarn@1.22.22 -- yarn dev` and open `http://localhost:3000/portfolio`. Stop it with Ctrl+C when finished. The checklist also provides the local Cloudflare preview commands.

### Evidence image approval and local update — 2026-11-20

The site owner approved all six gallery entries for public use in this chat. `PORTFOLIO_APPROVAL_CHECKLIST.md` records that approval and the remaining client permissions, case verification and page publication steps. The local page keeps its noindex setting and remains outside the sitemap.

Replaced the placeholders with six redacted excerpts drawn from seven main-deck screenshots. One gallery entry shows two separate Shopify windows. Cropping excluded the campaign names, IDs and budget settings, client and product details, and the unresolved skincare conversion panels. Prepared eight WebPs including two thumbnail sizes, 63,008 bytes in total, under `public/images/portfolio/`. The full deck and unredacted source files remain in the ignored reference directory.

Updated `lib/data/portfolio.js` with the approved assets and descriptive alt text, `components/portfolio/evidence-gallery.js` with the full-resolution viewer link, and `app/portfolio/page.js` with refreshed evidence and review copy. The approval checklist and this report document those changes. No dependency or hosting changes were needed.

Executed verification on the existing local development server. All eight WebPs returned HTTP 200 with the correct MIME type and matched their local files byte for byte. The private deck URL returned 404. The portfolio returned HTTP 200 with noindex and was absent from the sitemap. Checked the rendered images, image metadata, desktop layout at 1440 px, and Meta filtering and the expanded image at 390 px. Verified focus wrapping, Escape and focus restoration after adding the full-resolution link. `git diff --check` passed. This follow-up used the development build so the open review server could stay running. The prior production build results are recorded above.

### GitHub push — 2026-11-20

With explicit approval to push the code, committed the Premium Blue theme as `7f88f3b` and the portfolio with its approved redacted images as `c5041c4`. Staged file checks excluded the private presentation, original images, local credentials, and review documents. Pushed only `codex/portfolio-page` to the public `IamSujayRajSingh/Rapid-Revenue` repository. Both commits have `[skip ci]`. Verified the remote branch matches the local commit and `main` remains at `687195e`. GitHub reported that the Cloudflare Workers build was skipped and showed zero deployments for the portfolio commit. This report and the approval checklist remain local.

## Founder authority, SEO, AEO and GEO upgrade — 2026-11-30

Local, uncommitted work on `codex/portfolio-page`. Nothing pushed or deployed; no Cloudflare, DNS or account settings changed. Full detail in `docs/seo/` (audit, implementation report, keyword map, entity/schema map, 90-day roadmap, monitoring guide, manual actions, deployment checklist, editorial policy draft).

- **Founder page** `/founder` rebuilt with 11 sections, the owner-supplied photo (AVIF/WebP, 480/720/1120 widths, square headshots, 1200×630 social card; metadata-free), Person + ProfilePage schema, eight FAQs. Only owner-supplied facts; the earlier quote attributed to the founder and the "100+ brands" claim were removed from this page.
- **Site-wide:** preferred host changed to `https://www.therapidrevenue.in`; apex → www 308 redirect in `next.config.js`; per-page titles, descriptions, canonicals and Open Graph via `lib/seo/metadata.js`; missing `/og.png` created; `@id`-linked JSON-LD (`components/seo/schemas.js`); sitemap with real dates (`lib/seo/routes.js`); `/llms.txt`; FAQ answers now in HTML; blog byline, linked table of contents, author/publisher box, related links; About/home founder introductions; nav About submenu; AEO answers on About, framework and three service pages; Privacy/Terms `\'` typo fixed; unused Inter font preloading turned off (no visual change); env-gated GA4/Cloudflare analytics and CTA click events.
- **Commands:** `npm exec --package=yarn@1.22.22 -- yarn build:next` (passed, 67 pages); `npm exec --package=yarn@1.22.22 -- yarn build` (OpenNext, passed); `opennextjs-cloudflare populateCache local`; `wrangler dev --local --port 8787`; `node scripts/seo-smoke.cjs http://localhost:8787` (**252 passed, 0 failed**); `node scripts/seo-audit-html.cjs .` (0 duplicate titles/descriptions, one H1 per indexable page, 0 JSON-LD errors); apex `Host` header test returned 308 to www with path and query; browser checks at 1024 px and 375 px.
- **Live-site findings (read-only GETs):** apex and www both serve 200; `http://www` does not redirect to HTTPS; Anti-RTO CTA (`/are`) 404; Sprint CTA host `lp1.therapidrevenue.in` does not resolve; no analytics installed.
- **Needs owner action:** see `docs/seo/MANUAL_ACTIONS_REQUIRED.md` (broken CTAs, unverified home/case-study/results claims, pricing and minimum-term conflict with `/faq`, article authorship, social profiles, office location, Cloudflare apex domain + Always Use HTTPS, Search Console/Bing, GA4 decision).

### Production deployment — 2026-11-30

With the owner's explicit approval, the SEO commit `1437811` was fast-forwarded onto `main` (after GitHub's PR #2 merge `e5cd403`; no force push). Because it carried `[skip ci]`, Cloudflare skipped it; an empty commit `baca5a7` then triggered the production build. GitHub showed one zero-second "failure" run for `baca5a7` followed by a second run; the result of that second run could not be read because the unauthenticated GitHub API rate limit was reached, but the live site serves the new build.

Verified on `https://www.therapidrevenue.in` (read-only GETs): `node scripts/seo-smoke.cjs https://www.therapidrevenue.in` → **252 passed, 0 failed** (all 58 sitemap URLs 200 with www self-canonicals and one H1; robots, sitemap, llms.txt, images, founder schema/OG; noindex routes; 404; trailing-slash 308; API health). Browser: `/founder` has no console errors, the AVIF photo loads, and Organization, WebSite, Person, ProfilePage, BreadcrumbList and FAQPage JSON-LD are present. `https://therapidrevenue.in/founder` now 308-redirects to www. Still open: `http://www…` returns 200 (turn on Always Use HTTPS), the Anti-RTO and Sprint CTA links, and the other items in `docs/seo/MANUAL_ACTIONS_REQUIRED.md`.

## SEO research, topical authority and blog infrastructure — 2026-12-09

Local, uncommitted work on branch `seo/topical-authority` (created from `codex/portfolio-page` at `fc6f479`). Nothing committed, pushed or deployed; no Cloudflare, DNS, Search Console or account settings changed.

- **Research docs** (`docs/seo/`): `website-seo-audit.md`, `keyword-research.csv` (about 140 keywords; volume, difficulty, CPC and rank recorded as unavailable — no GSC/GA4/Ahrefs/Semrush access), `research/autocomplete-india-2026-12-09.tsv` (695 Google/YouTube India autocomplete rows), `competitor-analysis.md` (14 competitors, 12 page reviews), `top-10-keywords.md`, `topical-authority-map.md`, `content-roadmap.csv` (36 items), `90-day-seo-plan.md`, `seo-measurement-framework.md`, `seo-reporting-template.md`, `content-inventory.csv`, and the operating guide `docs/seo/CLAUDE.md` (referenced from the root `CLAUDE.md`).
- **Blog infrastructure:** articles moved to `lib/data/articles/` with a registry in `lib/data/blogs.js` (the old `blogs.js` became `articles/legacy.js`); draft/published workflow (drafts are generated for review but are noindex and excluded from listing, sitemap, llms.txt and related links); clusters (`lib/data/clusters.js`); offer CTAs with Calendly UTM parameters (`lib/data/offers.js`, `components/blog/offer-cta.js`); server-rendered markdown body with heading anchors and build-time link validation (`components/blog/article-body.js`); listing with cluster sections, topic chips and progressive search (`app/blog/page.js`, `components/blog/blog-search.js`); article page with short answer, table of contents, FAQ, sources, pillar/spoke navigation, updated date and reading time. Case proof is gated by `CASE_STUDY_APPROVED = false` in `lib/data/proof.js`.
- **Content:** 5 existing articles rewritten and kept published; 13 new articles as drafts awaiting factual review; unsupported claims removed from the 5 legacy posts; `performance-marketing` and `ecommerce-growth-consulting` service pages rewritten with problems, engagements (prices from `ENGAGEMENTS`) and FAQs. Sitemap dates updated in `lib/seo/routes.js`.
- **Commands:** `yarn build:next` (passed, 74 HTML pages, 58 indexable); `node scripts/seo-audit-html.cjs .` (0 duplicate titles/descriptions, one H1 per page, no JSON-LD errors); `node scripts/seo-link-check.cjs . --inbound` (new script: 0 broken internal links, 0 body links to noindex pages; body orphans only `/contact`, `/cookies`, `/library`, `/privacy`, `/results`, `/terms`, which are reachable from navigation); built sitemap has `/blog` plus 10 published articles and no drafts; llms.txt lists only published articles. Browser checks with `next dev`: blog search filtering, pillar article and service page at 375 px (no horizontal overflow), draft banner and noindex, booking links with UTM, no console errors.
- **OpenNext:** `yarn build` passed (Worker built). **Not run:** `seo-smoke.cjs` against `wrangler dev`; PageSpeed (API quota 429).
- **Owner decisions needed:** draft approvals and founder review; case-study and home-page statistics (audit A1–A2); FAQ term conflict (A6); Atavia case permission; Anti-RTO and Sprint CTA links; Always Use HTTPS; Search Console and GA4 set-up; thin legacy posts.

### 13 new articles published at the owner's request — 2026-12-09

The owner asked for all 13 draft articles to be published. Each now has `status: 'published'`, `published: '2026-12-09'` and a `reviewStatus` saying it was published without a founder fact-check (`reviewedBy` is not set). The sitemap now falls back to `published` when an article has no `updated` date. SEO docs, the roadmap and `content-inventory.csv` were updated to match.

Checks: `yarn build:next` passed (74 pages, 71 indexable). `seo-link-check.cjs --inbound` found 0 broken links and gave every article at least 3 in-body inbound links. `seo-audit-html.cjs` found no duplicate titles or descriptions and no JSON-LD errors; all 23 articles are `index, follow` with BlogPosting schema, in the sitemap (lastmod 2026-12-09) and in llms.txt. The only remaining title warnings are four legacy posts over 60 characters, which were not changed. The articles go live only when PR 3 is merged into `main`. The PR's Cloudflare Workers Builds check failed on the previous push; a clean checkout builds locally, so the cause still needs the Cloudflare build log.

## Kolkata office contact details (2026-12-09)

- The business location was set to Bengaluru in the contact page, footer, FAQ and Organization structured data. `lib/site-config.js` now supplies the Kolkata postal address and the formatted phone number to each surface. The existing phone and WhatsApp links use the same number.
- Updated `app/contact/page.js`, `app/faq/page.js`, `app/llms.txt/route.js`, `components/site/footer.js` and `components/seo/schemas.js`. The contact page replaces the map placeholder with a Google Maps search link for the supplied address. The footer displays the full address and clickable phone site-wide.
- `yarn build` passed after pointing `TEMP`, `TMP` and `XDG_CONFIG_HOME` to writable paths for the local Windows sandbox. Local cache setup used `yarn opennextjs-cloudflare populateCache local`. No repository configuration changes were needed for either command.
- `node scripts/seo-link-check.cjs .` reported zero broken internal links across 74 pages. `node scripts/seo-audit-html.cjs .` reported zero JSON-LD errors. Local assertions confirmed the new address and phone in all 74 rendered footers, the contact and FAQ page content, Organization and FAQ structured data, and `/llms.txt`. The local Worker returned the new details on seven sampled routes. `scripts/seo-smoke.cjs` passed all 304 checks against the local Worker using Wrangler's programmatic local API.
- No additional user setup is required. Verification used baseline `0f389b2`, whose source tree matches the merged `main` baseline `3147c88`. Pushing the update to `main` uses the repository's standard Cloudflare deployment workflow.

## Anti-RTO Engine link (2026-12-23)

- Replaced the old Anti-RTO Engine URL (`https://therapidrevenue.in/are`, recorded as a 404 in the earlier audit) with the owner-supplied `https://lp.therapidrevenue.in/anti-rto-engine` in `lib/site-config.js` (both buttons on `/anti-rto`) and `lib/data/resource-seed.js` (resource library entry). The new URL returned HTTP 200.

## Meta ads landing page `/growth-call` (2026-12-23)

- New `noindex` page for paid traffic: `app/growth-call/page.js` and `components/growth-call/` (spend calculator, inline Calendly calendar, mobile button, styles). Not in the sitemap or `/llms.txt`. The new `components/site/site-chrome.js`, used in `app/layout.js`, hides the site menu, footer, floating buttons and exit popup on this route only.
- UTM tags on the incoming ad link are passed to Calendly. Completed bookings send `strategy_call_booked` through the existing analytics helper, which does nothing until GA4 or GTM is configured. No Meta Pixel is installed.
- Offer facts come from the owner's 2026-12-23 brief: ₹20,000 to ₹30,000 a month excluding ad spend, and over $70 million in ad spend managed.
- **Owner to resolve:** the site elsewhere states "From ₹35,000/month, minimum three months" (`lib/data/founder.js`) and "₹150Cr+ ad spend managed" (`app/page.js`).
- Checks: `yarn build:next` passed (75 pages); `seo-link-check.cjs` found 0 broken links; `seo-audit-html.cjs` found no duplicate titles or JSON-LD errors. In headless Edge the calendar loaded and resized on desktop and phone sizes, there was no sideways overflow at 320, 390 or 768 px, and the mobile button reached the calendar. No test booking was made. Not run: `yarn build` (Worker) and `seo-smoke.cjs`.

### Meta Pixel on `/growth-call` (2026-12-23)

- Added `lib/meta-pixel.js` and `components/growth-call/pixel-consent.js`. The Pixel loads on this route only, and only after the visitor accepts, because the published Cookies Policy says marketing cookies are used with consent. It sends `PageView`, then `Schedule` when Calendly reports a completed booking. Automatic click and page-content collection is turned off.
- **Pixel ID:** the default is `1565572978966787` ("The Rapid Revenue" dataset, supplied by the owner and confirmed read-only in the Rapid Revenue ad account). It runs only on `therapidrevenue.in` hosts. No Cloudflare variable is needed; `NEXT_PUBLIC_META_PIXEL_ID` overrides it.
- Checks: `yarn build` passed with a dummy ID. `seo-smoke.cjs` against the local Worker passed all 304 checks. Headless Edge at phone and desktop sizes, with Facebook requests blocked, confirmed: nothing loads before a choice or after Decline; Accept queues `PageView`; a simulated Calendly booking queues `Schedule`; a message from another origin is ignored; `/about` never loads the Pixel. Delivery to Meta and a real booking are untested.
- **Conversion event:** `Schedule` (`content_name: Free strategy call`), sent once Calendly confirms the booking. No click- or URL-based event rule was created in Meta, because it would count visitors who did not book.
- **Recheck with the real ID:** `yarn build` passed. With `www.therapidrevenue.in` mapped to the local Worker and Facebook blocked, consent, `PageView` and `Schedule` behaved as above. On localhost the consent bar does not appear. `seo-smoke.cjs` passed 304 of 304, and the link and HTML audits are clean. Nothing was created or changed in Meta.

### Calendar loading on `/growth-call` (2026-12-23)

- The page and Anti-RTO link fix went live in `8ec2861`. The calendar now starts loading once the page has loaded (it was lazy-loaded on scroll), with preconnects to Calendly, a "Loading available times…" message, and a new-tab link after 10 seconds. **Local only, not published.**
- Three paired phone-size runs, local build against the live version: ready in 8.8 to 9.2 s against 10.5 to 11.0 s. The local page itself responds faster, so the live gain may be smaller; most of the wait is Calendly's own loading.
- With Calendly unreachable, both messages appeared. `yarn build`, `seo-smoke.cjs` (304 of 304), link and HTML audits passed.

### Tawk.to live chat (2026-12-23)

- Added the owner's Tawk.to snippet through `components/site/live-chat.js` in `app/layout.js`, so it loads on every public page. Left out of `/admin`. **Local only, not published.**
- Bubble position is set in code: bottom left on the main site, right side on `/growth-call`, to keep clear of the booking and WhatsApp buttons. At 375 px on `/growth-call` its frame overlaps the corner of the main button's box by about 15 by 13 px on first load.
- Checked in the built-in browser at desktop and phone sizes: widget connects and reports "online". Headless Edge gets a 403 from Tawk.to, so automated headless checks cannot exercise the chat. No chat message was sent.
- `yarn build`, `seo-smoke.cjs` (304 of 304), link and HTML audits passed.
- Open: the chat loads before any cookie choice, and the Cookies Policy does not mention live chat.

### Fee removed from `/growth-call` (2026-12-23)

- At the owner's request, removed the monthly fee amount from the plan box and the ad-budget FAQ. The page still says the ad budget is separate. **Local only; the live page shows the old amount until this is published.**

### Meta Conversions API for bookings (2026-12-23)

- New `app/api/booking-event/route.js` and `lib/meta-capi.js`: a completed `/growth-call` booking is also sent to dataset `1565572978966787` from the server (Graph API v27.0), with the same event ID as the Pixel's `Schedule` so Meta counts it once.
- Sent only after the visitor accepts cookies. Sends IP address, browser user agent, Meta's cookie IDs and the ad click ID; no name, email or phone number.
- Needs the Worker secret `META_CAPI_TOKEN` (owner to create). Without it the endpoint replies `not_configured` and only the Pixel reports. `META_TEST_EVENT_CODE` is optional and temporary.
- The endpoint checks the request origin, which is not authentication: a forged request could still add a false booking event.
- Tests with Facebook blocked or stubbed: matching IDs, no call without consent, bad input rejected, Meta errors handled, token never logged. `yarn build`, `seo-smoke.cjs` (304 of 304), link and HTML audits passed. **Not tested against Meta. Local only, not published.**

### Published 2026-12-23 (`110d5bc`)

- Conversions API code, Tawk.to chat, earlier calendar loading and the fee removal are live. Live smoke check 304 of 304.
- Token and delivery confirmed by the owner's test booking: browser and server both reached Meta, counted as one `Schedule`.
- Live calendar timings, phone size: 7.9, 8.0 and 9.0 s alone, 11.3 s while other checks ran, and one run that did not load in about 26 s (new-tab message shown; cause unknown).
- Cloudflare starts two builds for each push; one succeeds and one fails (seen since 2026-11-30). The failing build's log is only in the Cloudflare dashboard.

## Meta campaign published 2026-12-23

- Ad account `1939936219935368`: campaign `120255584251950769` (Leads), one ad set `120255584252900769` (INR 1,000/day at ad set level, optimised for `Schedule` on dataset `1565572978966787`, India, Advantage+ audience and placements), 10 ads linking to `/growth-call` with a different `utm_content` for each ad.
- Read back from Meta: 12 draft objects, all validated, no errors. Published with the owner's approval; read back live as active, with the ads in Meta review.
- Dataset check: the owner's test booking is counted as one `Schedule` event.

## Founder page pricing removed 2026-12-23

- `app/founder/page.js`: engagement cards no longer show the price or the price-based bullet points; the footnote now says pricing is confirmed in writing. Published in `1e43a67`.
- Follow-up, all remaining fees: removed from the `ENGAGEMENTS` data, service pages, their cost FAQs, the blog offer box and `llms.txt`. Rupee figures in articles are worked examples, not fees, and stay.

## Cookie prompt removed 2026-12-23

- At the owner's request `/growth-call` no longer asks for cookie consent (the only prompt on the site). The Meta Pixel now starts when that page opens, and bookings are reported to Meta for every visitor except those who had pressed Decline before.
- `/cookies` no longer promises consent for marketing cookies; it now describes the Meta Pixel, live chat and Calendly, and how to opt out. The chat button moved down into the space the prompt used.
- Open: whether opt-in consent is needed for the site's visitors (for example under India's DPDP Act) is for the owner to confirm with a legal adviser.

## `/growth-call` made indexable 2026-12-25

- Cause of "not indexed": the page was launched on 2026-12-23 with a deliberate `noindex, follow` tag and left out of the sitemap. Confirmed on the live page. `robots.txt`, the canonical and the HTTP 200 response were fine.
- At the owner's request: removed `noindex` in `app/growth-call/page.js` and added the route to `lib/seo/routes.js` (sitemap).
- Checks: `yarn build:next` passed; built page is `index, follow` with a www self-canonical; sitemap has 72 URLs including this one; `seo-audit-html.cjs` found no duplicate titles or descriptions; `seo-link-check.cjs` found 0 broken links; `yarn build` (Worker) passed.
- Pushed to `main` on 2026-12-25 with the owner's approval. Next, the owner requests indexing in Search Console. The only internal link to the page is on `/cookies`.
