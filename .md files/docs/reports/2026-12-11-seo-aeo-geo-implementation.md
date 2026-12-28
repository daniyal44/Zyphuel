# Zyphuel SEO / AEO / GEO Implementation Report — 2026-12-11

**Scope:** full repository inspection, Google Search Console export analysis, technical
SEO fixes, three new commercial landing pages, structured data, AEO/GEO wiring,
internal linking, docs, verified production build.

**Data source:** `D:\Games\httpszyphuel.netlify.app-Performance-on-Search-2026-12-11`
(Google Search Console export, web search type, **last 12 months**: 2026-07-24 → 2026-12-09).
Live Search Console API access was **not** available in this environment, so no live
query/page data newer than 2026-12-09 was used.

---

## 1. Complete SEO audit

### 1.1 Stack and rendering (verified in source)

| Layer | Implementation | Verdict |
| :--- | :--- | :--- |
| Framework | React 18 + Vite 5, React Router v6 | OK |
| Rendering | Full **SSG**: `vite build` → SSR bundle → `prerender.js` writes one `/index.html` per route with title, meta, canonical, hreflang and JSON-LD already in the HTML | Excellent — no crawler ever sees an empty shell |
| Routes prerendered | 31 (28 indexable + `/404.html`; 30 URLs in the sitemap) | OK |
| Canonicals | Per-route `<link rel="canonical">` injected at prerender + `useSEO()` on the client | OK |
| Trailing slash | Netlify 301s for every core path; **three new paths added in this task** | Fixed |
| `robots.txt` | `public/robots.txt`, explicit allows for Googlebot, Bingbot, Applebot, and 30+ AI/retrieval agents (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, …) | OK |
| `sitemap.xml` | Generated from `ROUTES` at build time, `<lastmod>` resolved from real `git log` dates per source file, image sitemap entries | Excellent |
| Redirects | `netlify.toml`: self-referencing `/sitemap/` loop previously fixed; `/privacy-policy*`, `/terms-of-use*`, `/x/index.html` → canonical | OK |
| Security/caching headers | `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `s-maxage=600`, immutable asset caching | OK |
| Language | `<html lang="en">` while schema declared `inLanguage: "en-PK"` and hreflang emitted `en-PK` | **Fixed → `lang="en-PK"`** |

### 1.2 Page inventory (indexable)

| URL | Clicks | Impressions | CTR | Position | Assessment |
| :--- | ---: | ---: | ---: | ---: | :--- |
| `/` | 138 | 1,966 | 7.02% | 4.71 | Strongest asset; absorbs every service intent |
| `/services/` | 19 | 733 | 2.59% | 9.08 | **Biggest CTR gap** — high volume, weak snippet |
| `/about/` | 0 | 176 | 0% | 4.89 | Ranks 5th and earns nothing: informational, no offer |
| `/contact/` | 0 | 109 | 0% | 6.03 | Same pattern |
| `/services` (no slash) | 0 | 86 | 0% | 12.33 | Legacy duplicate URL, already 301'd |
| `/order/?town=…` | 0 | 69 | 0% | 10.03 | Query-string URL in the index; canonical is `/order/` |
| `/blog/…` (16 posts) | 4 | 438 | 0.9% | 3.3 – 19.5 | Deep blog, but informational only |
| `/privacy/`, `/terms/` | 0 | 110 | 0% | 6.7 / 8.2 | Expected |

### 1.3 Structural findings

1. **One commercial page carried four separate offerings.** Petrol, diesel,
   generator/B2B and emergency intent all pointed at `/` and `/services/`. Not a
   technical fault — an architecture gap.
2. **Informational pages outranked commercial intent.** `/blog/emergency-petrol-delivery-near-me-roadside-guide/`
   sits at position 19.5 with 43 impressions while `emergency fuel delivery` (7
   impressions, position 5.29) had no dedicated service URL.
3. **CTR, not ranking, is the binding constraint.** `petrol refill` ranks 4.4, `petrol
   online delivery` ranks 2.75, `mobile petrol delivery near me` ranks 2.0 — all at
   0% CTR. Pages ranking that well usually convert; the snippet/landing page was
   generic.
4. **`/about/` and `/contact/` at 0% CTR** with 285 combined impressions at average
   position ~5.4 is expected behaviour for non-transactional pages, not an error.
5. **Structured data is duplicated in two places** (`prerender.js` and
   `src/hooks/useSEO.js` both declare `Organization` + `LocalBusiness`). They agree
   today, but they can drift — flagged, not changed (risk to a live knowledge graph).

---

## 2. GSC keyword analysis

**Totals (device table, authoritative):** 157 clicks / 2,765 impressions / 5.67% CTR.
Mobile: 115 clicks / 1,950 impressions (5.9%). Desktop: 42 / 811 (5.18%).
Tablet: 0 / 4.

**Export limitation:** `Queries.csv` contains 193 query rows summing to 66 clicks and
741 impressions — i.e. it is a *partial* slice of the 157 clicks / 2,765 impressions,
not the full set. All keyword-level statements below are scoped to that slice and are
labelled as such. `Pages.csv` sums to 3,805 impressions because page-level rows and
device-level totals are aggregated differently by the export.

**Geography:** Pakistan 138 clicks / 2,404 impressions (5.74%) — the market that
matters. Long tail of zero-click countries (Singapore 41 impressions at position
32, Brazil 57 at 7.18, India 3 at 31.7) is **irrelevant traffic** and must not
influence content decisions.

**Trend:** impressions climbed from ~5/day in July to ~70–90/day in late November
(peak 88 on 2026-11-30), while clicks stayed flat at 0–3/day. That divergence is the
core finding: the site began *appearing* for many more queries without winning any of
them.

---

## 3. Zero-click keyword report

In the exported slice: **164 of 193 queries (85%) have zero clicks.** 22 of them have
≥5 impressions. The 22 highest-value zero-click queries:

| Query | Impressions | Position | Intent | Resolution in this task |
| :--- | ---: | ---: | :--- | :--- |
| `petrol refill` | 32 | 4.44 | Commercial | **New** `/petrol-delivery-lahore/` + "refill" in home description |
| `fuel near me` | 29 | 5.48 | Local commercial | Home description + new pages' local coverage blocks |
| `diesel refueling services` | 28 | 43.82 | Commercial | **New** `/diesel-delivery-lahore/` |
| `automated fuel delivery` | 13 | 44.46 | Commercial (B2B) | Mapping by `serviceType` + scheduled-refill section; no page built (see §7) |
| `diesel` | 12 | 9.17 | Ambiguous | Diesel page |
| `petrol service` | 11 | 5.55 | Commercial | Petrol page |
| `petrol online delivery` | 8 | 2.75 | Transactional | Petrol page + `/order/` CTA |
| `diesel fuel near me` | 8 | 5.00 | Local | Diesel page |
| `refueling services` | 7 | 9.71 | Commercial | Diesel page |
| `petrol online` | 7 | 4.43 | Transactional | Petrol page |
| `online petrol service` | 7 | 3.86 | Commercial | Petrol page |
| `emergency fuel delivery` | 7 | 5.29 | Urgent | **New** `/emergency-fuel-delivery-lahore/` |
| `can you buy petrol online` | 7 | 2.43 | Informational → commercial | Blog article already targets it; now links to the petrol page |
| `refill petrol` | 5 | 2.00 | Commercial | Petrol page |
| `octane delivery` | 5 | 2.00 | Commercial | Petrol page (High-Octane 97 section) |
| `mobile petrol pump` | 5 | 5.00 | Commercial | Petrol page |
| `mobile petrol delivery near me` | 5 | 2.00 | Local | Petrol page |
| `fuel delivery services` | 5 | 2.60 | Commercial | `/services/` |
| `fuel delivery near me` | 5 | 7.40 | Local | Footer + coverage blocks |
| `fuel delivery` | 5 | 6.80 | Commercial | `/services/` |
| `diesel delivery near me` | 5 | 18.00 | Local | Diesel page |
| `diesel delivery` | 5 | 2.20 | Commercial | Diesel page |

**Deliberately excluded (irrelevant / no commercial value):** `petrol delivery
singapore`, `mobile fuel delivery for mining sites texas`, `bulk diesel fuel delivery
mb`, `ethanol free gas delivery`, `charge and fuel tarife`, `jio door step service`,
`airtel petrol pump`, `daniyal transit`, `into urdu`, `urdu main`, `haan`, `yes`,
`more app`, `other apps`, and the typo cluster (`fule near me`, `fuel mear me`,
`disel`, `patrol and diesel`). None of these received a page or a keyword.

---

## 4. Keyword-to-URL mapping (post-implementation)

| Cluster | Primary URL | Supporting URLs |
| :--- | :--- | :--- |
| **A. Petrol delivery** | `/petrol-delivery-lahore/` | `/`, `/services/`, `/order/` |
| **B. Online petrol ordering** | `/order/` | `/petrol-delivery-lahore/`, `/download/` |
| **C. Petrol refilling** | `/petrol-delivery-lahore/` | `/blog/petrol-delivery-app-lahore-how-it-works/` |
| **D. Diesel delivery** | `/diesel-delivery-lahore/` | `/services/`, `/blog/generator-refueling-services-lahore/` |
| **E. Emergency fuel** | `/emergency-fuel-delivery-lahore/` | `/blog/emergency-petrol-delivery-near-me-roadside-guide/`, `/contact/` |
| **F. Mobile fuel delivery** | `/services/` | the three landing pages |
| **G. Local (near me / Lahore)** | `/petrol-delivery-lahore/`, `/diesel-delivery-lahore/` | footer, coverage blocks, NAP on `/contact/` |
| **H. Informational (how to order)** | `/blog/can-you-buy-petrol-online-how-to-order-guide/` | `/blog/petrol-delivery-app-lahore-how-it-works/`, `/order/` |
| **I. Brand** | `/` | `/about/` |
| **J. Pricing** | `/blog/fuel-delivery-charges-lahore-explained/`, `/blog/petrol-price-today-pakistan-fuel-delivery-cost-calculator/` | `/services/#charges` |

---

## 5. Keyword cannibalization report

| Overlap | URLs | Severity | Action |
| :--- | :--- | :--- | :--- |
| `petrol delivery` / `online petrol` | `/` vs `/services/` vs new `/petrol-delivery-lahore/` | **Medium** | Mitigated by intent separation: `/` = brand + overview, `/services/` = catalogue, new page = single service. Canonical chain is clean. **Monitor at 28 days** — if the new page and `/` trade positions, consolidate. |
| `diesel` | `/` vs `/services/` vs new `/diesel-delivery-lahore/` vs `/blog/generator-refueling-services-lahore/` | Low | Blog post is informational ("how industrial refueling is planned"); service page is transactional. Distinct enough. |
| `emergency petrol delivery` | `/` vs `/blog/emergency-petrol-delivery-near-me-roadside-guide/` vs new emergency page | Low | Blog = safety guide; new page = service. Cross-linked both ways. |
| `/services` vs `/services/` | Same document at two URLs | **Resolved** | 301 in `netlify.toml`; non-slash still appears in the 12-month export because it was indexed before the rule. No action beyond waiting for recrawl. |
| `/order/?town=…` | `/order/` + query variants | Low | `Link: rel=canonical` header on `/order/*` + per-page canonical. No change needed. |

---

## 6. Existing page improvements

| Page | Before | After | Evidence |
| :--- | :--- | :--- | :--- |
| `/` | description: "Order Euro-V petrol or diesel to your doorstep in Lahore within 45 mins. Cash on delivery, calibrated meters, OGRA rates." (137 ch) | "Order Euro-V petrol or diesel to your doorstep in Lahore in 45 mins — a metered petrol refill at home from 5 L, Rs. 300 fee, COD, OGRA rates." (154 ch) | `petrol refill` = 32 impressions @ 4.44 with 0 clicks; the word "refill" was absent from the SERP snippet |
| `/` | keywords lacked refill/near-me terms | added `petrol refill`, `petrol refill at home`, `fuel near me`, `diesel refueling services` | Direct mapping to the zero-click list |
| all pages | `<html lang="en">` | `<html lang="en-PK">` | Aligns with hreflang `en-PK` and `inLanguage: en-PK` |
| footer (site-wide) | 7 quick links, no service-page links | + petrol / diesel / emergency landing links | Crawl path from every page in one click |
| Titles kept | `/services/`, `/about/`, `/contact/`, `/download/`, `/order/` titles **left unchanged** | — | `/services/` already ranks 9.08 with 733 impressions; changing a title without evidence risks the position. CTR work on those pages should wait for one measurement cycle after the new pages land. |

---

## 7. Missing pages: built vs not built

**Built (3).** Each has unique content, a distinct intent, and a distinct schema node:

1. `/petrol-delivery-lahore/` — petrol delivery, refill, High-Octane 97, doorstep.
2. `/diesel-delivery-lahore/` — diesel for generators, fleets, machinery; B2B boundary.
3. `/emergency-fuel-delivery-lahore/` — out-of-fuel roadside procedure and dispatch.

**Not built, with reasons:**

| Proposed page | Decision | Reason |
| :--- | :--- | :--- |
| `/fuel-delivery-lahore/` (location hub) | Skipped | `/services/` already is the Lahore hub and ranks 9.08. A near-duplicate hub would cannibalise it. |
| `/how-it-works/` | Skipped | Full step-by-step content now lives on each service page plus `/blog/petrol-delivery-app-lahore-how-it-works/`. A separate page would repeat, not extend. |
| `/faq/` | Skipped | FAQPage rich results are restricted to authoritative government/health sites since 2023. The Q&A already exists visibly on `/services/` + service pages with matching schema. |
| `/about/` rewrite | Not done | 176 impressions at position 4.89 with 0 clicks is normal for an About page. Rewriting it would not affect revenue queries. |
| City pages (Karachi, Islamabad, …) | **Refused** | Zyphuel does not operate there. Creating them would be fabricated coverage — explicitly prohibited by the brief and by `AGENTS.md`. |
| Per-area pages (DHA, Gulberg, …) | Not built | Coverage is already an honest section on each service page. 17 near-identical area pages would be thin duplicates. |

---

## 8. Technical SEO implementation

| Change | File | Detail |
| :--- | :--- | :--- |
| Three new prerender routes | `prerender.js` | `buildServiceLandingRoute()` + `...FUEL_SERVICE_PAGES.map(...)`; build now emits 31 route files |
| Truthful `<lastmod>` for new routes | `prerender.js` (`ROUTE_SOURCE_FILES`) | Maps each new path to `FuelServiceLandingPage.jsx` + `seoServicePages.js`, so lastmod comes from `git log`, not the build clock |
| Sitemap entries | `prerender.js` (sitemap generator) | New paths: priority 0.85, weekly, with image entries → sitemap went 27 → 30 URLs |
| Non-slash → slash 301s | `netlify.toml` | `/petrol-delivery-lahore`, `/diesel-delivery-lahore`, `/emergency-fuel-delivery-lahore` |
| Language declaration | `index.html` | `lang="en"` → `lang="en-PK"` |
| Route registration | `src/App.jsx` | Three lazy routes; existing routes untouched |
| Docs | `docs/README.md`, `docs/pages/*.md` | Index + per-page spec files |

**Not changed on purpose:** canonical logic, headers, redirect matrix, robots
directives, the `articles` prerender loop, and the existing route metadata for pages
that already rank. The brief says not to break working routes; the risk/reward did not
justify touching them.

---

## 9. AEO implementation

Pattern applied to each new page (and mirrored in `llms.txt`):

1. **H1 = the question's subject**, in natural language.
2. **"Quick answer" block directly under the H1** — one paragraph that fully answers
   the query without requiring the rest of the page. Marked `speakable` in schema.
3. **Direct answer first, detail after** — the standfirst is the answer; the sections
   that follow add process, cost and limits.
4. **Numbered steps** for "how do I order / what do I do" intents.
5. **Fee table with a `<caption>`** — machine-readable and human-readable at once.
6. **FAQ in `<details>/<summary>`** — visible without JavaScript, works in the
   prerendered HTML, and the `FAQPage` node contains *exactly* those questions.
7. **Limits stated, not hidden** (15 L ceiling, 45 min is a target, no container
   filling, Lahore only).

Verified: `FAQPage.mainEntity.length` equals the number of rendered `<details>`
elements on all three pages (8 / 8 / 7).

---

## 10. GEO implementation

| Lever | Status |
| :--- | :--- |
| `robots.txt` allows 30+ AI/retrieval agents | Already present, unchanged |
| `public/llms.txt` — factual brand brief, canonical answers, "facts safe to quote" + "please do not state" list | **Updated**: 3 new URLs added to §0 and §8, "last verified" → 2026-12-11 |
| `public/llms-full.txt` — deep knowledge base | **Updated**: 3 new URLs in the canonical route index |
| Consistent entity graph (`Organization` id reused across every route) | Already present, reused by the new pages |
| Author/business attribution | `companyInfo.js` is the single source; new pages invent no new facts |
| Machine-readable service data | New `Service` nodes with `areaServed`, `availableChannel`, `serviceType` |
| No fabricated mentions, reviews, ratings or "Pakistan's #1" claims | Enforced — none added |

---

## 11. Local SEO

- Coverage is described per page with the same 9-zone list (DHA 1–9, Gulberg, Johar
  Town, Model Town, Wapda Town, Bahria, Cantt, Iqbal Town, industrial estates) that
  already exists in `companyInfo.serviceAreas` — no new zones invented.
- NAP (name, address, phone) untouched: `+92 3230-112464`, Lahore, PK.
- `LocalBusiness` + `areaServed` + `geo` already on every route.
- **Google Business Profile was not edited** — that requires owner access to
  `share.google/Nb4XGKYq5aU0nzLr3`. See §19.

---

## 12. Structured data validation

Validated by parsing every prerendered `index.html` and running the JSON-LD through
`JSON.parse`, then asserting the expected `@type` set:

| Page | Blocks | Types | FAQ schema vs visible |
| :--- | ---: | :--- | :--- |
| `/petrol-delivery-lahore/` | 1 | WebSite, Organization, LocalBusiness+GasStation, BreadcrumbList, Service, WebPage, FAQPage | 8 = 8 |
| `/diesel-delivery-lahore/` | 1 | (same set) | 8 = 8 |
| `/emergency-fuel-delivery-lahore/` | 1 | (same set) | 7 = 7 |

**Google Rich Results Test / Schema Markup Validator were not run** — both require a
live public URL fetch. Run them after deploy on the three URLs above.

**NAP reconciliation (resolved 2026-12-11, Phase 29):** `LocalBusiness` was typed
`["LocalBusiness", "GasStation"]` with `streetAddress: "75-Main Boulevard, Gulberg III"`
in `prerender.js` and `useSEO.js`, while `src/data/companyInfo.js` recorded only
`streetAddress: "Lahore"`. The repo's own evidence pointed one way: the address appears in
`README.md`, `docs/pages/contact.md`, `docs/changes.md` and every emitted graph, and no
document supported `"Lahore"` as a street address — it duplicated `addressLocality`.

The single value now lives in `COMPANY_INFO.address` and is exported as
`POSTAL_ADDRESS`, which `prerender.js`, `useSEO.js`, `HomePage.jsx` and `ServicesPage.jsx`
spread instead of repeating literals. `index.html` keeps a static copy for pre-hydration
crawlers and matches it. Build check: 31 prerendered HTML files, 42 `PostalAddress` nodes,
**1 distinct variant**. Owner action remaining: confirm the value equals the Google
Business Profile listing, and change `COMPANY_INFO.address` (one line) if it does not.

---

## 13. Core Web Vitals

Not re-measured in this task. The repository already contains Lighthouse captures in
`/lighthouse/` and audit write-ups in `docs/audits/` and `docs/reports/`. The changes
here add one route-level lazy chunk of plain JSX + one scoped stylesheet, no new
images, no new font, no new third-party script; existing pages' JS/CSS bundles are
unchanged apart from the three footer links.

**Action required:** re-run Lighthouse on `/`, `/services/` and
`/petrol-delivery-lahore/` after deploy and record the result in `docs/audits/`.

---

## 14. Internal linking

| Direction | Detail |
| :--- | :--- |
| Site-wide → new pages | `footerData.quickLinks` (rendered by `Footer` on every route, prerendered) |
| New pages → commercial | `/order/` in the CTA row, the mid-page step list and the closing CTA |
| New pages → catalogue | `/services/` in the visible breadcrumb |
| New pages → each other | "Related fuel services" card grid, each with a descriptive anchor + one-line context |
| New pages → content | Diesel → `/blog/generator-refueling-services-lahore/`; Emergency → `/blog/emergency-petrol-delivery-near-me-roadside-guide/` |
| New pages → support | Emergency → `/contact/`; all → `/download/` |
| Content → new pages | All **18** articles now carry a body-level editorial link into their mapped service page, plus an entry in the article's "Related Zyphuel Services in Lahore" list (`src/data/blogServiceLinks.js`) |

Anchor text is natural-language and varied. No exact-match repetition beyond the H1.

**Blog → service links (added in the same cycle).** `src/data/blogServiceLinks.js`
maps each of the 18 slugs to one of the three service pages and supplies a written
sentence — `lead` + anchor + `tail` — that renders as a paragraph at the end of the
article's first section. The links are editorial, not a link block: each one continues
the article's own argument and lands on the page that answers it.

| Target | Articles |
| :--- | ---: |
| `/petrol-delivery-lahore/` | 11 |
| `/diesel-delivery-lahore/` | 6 |
| `/emergency-fuel-delivery-lahore/` | 1 |

The mapping is asserted at build time (every slug covered, every key resolves to an
article, every path one of the three real routes), and all 18 prerendered
`dist/blog/<slug>/index.html` files were checked for the anchor text and the `href`.
The ternary that picks the target is topical: generator, fleet, diesel-price and
winter-diesel articles go to diesel; roadside breakdown goes to emergency; everything
else goes to petrol.

---

## 15. Competitor gap analysis

**Honest limitation:** no competitor ranking/backlink tool was available, so this is a
structural gap analysis from the site's own SERP behaviour, not a scraped competitor
dataset. No competitor names, traffic figures or keyword counts are asserted.

Inferable gaps:

1. **No dedicated service URL.** When a competitor already owns
   "diesel refueling services" as a page title, a shared `/services/` page cannot
   compete. `diesel refueling services` at position 43.8 is the symptom.
2. **Informational content outnumbers commercial pages 16 : 4.** Post-fix it is 16 : 7.
   Still blog-heavy relative to the offers that generate revenue.
3. **No B2B contract page.** "Automated fuel delivery" (13 impressions, position 44.5)
   was a contract-intent query with no matching page. **Addressed in Phase 28**:
   `/automated-fuel-delivery-lahore/` now carries the scheduled-contract offer, with a
   `Service` node declaring `audience: Business` and an explicit 15-litre-per-dispatch limit
   so the page cannot be read as a bulk tanker claim.
4. **Thin review/social proof surface.** Google Business Profile and off-site signals
   are the likely differentiator for the `near me` cluster, which this repository
   cannot fix.

---

## 16. Before / after metadata

| Page | Title before | Title after |
| :--- | :--- | :--- |
| `/` | Online Petrol & Diesel Delivery in Lahore \| Zyphuel | *(unchanged — already ranks 4.71 with 7% CTR)* |
| `/petrol-delivery-lahore/` | — (did not exist) | Petrol Delivery in Lahore — Doorstep Refill \| Zyphuel |
| `/diesel-delivery-lahore/` | — | Diesel Delivery in Lahore — Generators & Fleets \| Zyphuel |
| `/emergency-fuel-delivery-lahore/` | — | Emergency Fuel Delivery in Lahore — Out of Petrol? \| Zyphuel |

| Field | Before | After |
| :--- | :--- | :--- |
| Home description | 137 chars, no "refill" | 154 chars, includes "petrol refill at home" |
| `<html lang>` | `en` | `en-PK` |
| Sitemap URLs | 27 | 30 |
| Prerendered routes | 28 | 31 |
| Unique meta descriptions | 27 | 30 (0 duplicates across indexable pages) |

---

## 17. Files modified and created

**Created**
- `src/data/seoServicePages.js` — content + FAQ + fee-table source of truth
- `src/pages/FuelServiceLandingPage.jsx` — renderer for the three pages
- `src/pages/FuelServiceLandingPage.css` — scoped `fsl-` styles
- `docs/pages/petrol-delivery-lahore.md`
- `docs/pages/diesel-delivery-lahore.md`
- `docs/pages/emergency-fuel-delivery-lahore.md`
- `docs/reports/2026-12-11-seo-aeo-geo-implementation.md` (this file)

**Modified**
- `src/App.jsx` — three lazy routes
- `prerender.js` — data import, `buildServiceLandingRoute()`, `ROUTE_SOURCE_FILES`
  entries, sitemap branch, home description + keywords
- `netlify.toml` — three non-slash 301s
- `index.html` — `lang="en-PK"`
- `src/components/footerData.js` — three quick links
- `public/llms.txt`, `public/llms-full.txt` — new URLs + verification date
- `public/sitemap.xml` — regenerated by the build (30 URLs)
- `docs/README.md` — page table entries
- `docs/changes.md`, `docs/task.md` — phase log

---

## 18. Tests performed and results

| Test | Command | Result |
| :--- | :--- | :--- |
| Production build (client) | `npx vite build` | PASS |
| SSR build | `npx vite build --ssr src/entry-server.jsx --outDir dist-ssr` | PASS |
| Prerender all routes | `node prerender.js` | PASS — "SSG completed successfully for all 31 routes" |
| Full `npm run build` (incl. IndexNow) | `npm run build` | PASS — 31 routes, sitemap 30 URLs |
| Title length ≤65 / description 100–165 | custom node script | PASS (53 / 61 / 60 chars) |
| Exactly one `<h1>` per page | custom node script | PASS (1, 1, 1) |
| JSON-LD parses | custom node script | PASS (all 3) |
| Schema `@type` set present | custom node script | PASS (all 3) |
| FAQ schema count == visible FAQ count | custom node script | PASS (8=8, 8=8, 7=7) |
| Canonical correct per page | custom node script | PASS |
| No duplicate meta description | custom node script | PASS |
| Sitemap contains new URLs | custom node script | PASS |
| `<html lang="en-PK">` in output | `grep` | PASS |
| Footer link present on home | `grep` | PASS |

**Not run:** Lighthouse/CWV, Rich Results Test, live URL fetch, GSC API. See §19.

---

## 19. Remaining issues and external actions

| # | Issue | Who | Notes |
| :--- | :--- | :--- | :--- |
| 1 | Deploy the build to production | Repo owner | Nothing is live until Netlify rebuilds |
| 2 | Submit the 3 new URLs in GSC → URL Inspection → Request indexing | Repo owner (GSC access) | Google does not support IndexNow; Bing/Yandex already received the sitemap ping during the build |
| 3 | Bing IndexNow returns **403 `UserForbiddedToAccessSite`** | Repo owner | Import the site from Google Search Console once in Bing Webmaster Tools; the build already submits correctly for Yandex (HTTP 200) |
| 4 | Validate the 3 URLs in Rich Results Test + Schema Markup Validator | Repo owner | Needs the live URL |
| 5 | Re-run Lighthouse on `/`, `/services/`, `/petrol-delivery-lahore/` | Repo owner / next cycle | Record in `docs/audits/` |
| 6 | ~~NAP inconsistency — schema `streetAddress` vs `companyInfo.js`~~ **Resolved** | Code + owner confirmation | Single `POSTAL_ADDRESS` source in `companyInfo.js`; 42 address nodes across 31 pages verified as one variant (Phase 29). Owner still confirms it matches the GBP listing. |
| 7 | Google Business Profile: categories, service list, photos, real reviews | Repo owner (GBP access) | Cannot be done from code; no fake reviews to be created |
| 8 | Backlinks / citations | Repo owner | Not fabricable from the repo. Genuine options only: Pakistani startup directories, local business listings, LinkedIn company page, OGRA/HDIP-relevant industry mentions. No PBNs, no paid link networks. |
| 9 | Duplicate `Organization`/`LocalBusiness` schema in `prerender.js` vs `useSEO.js` | Next cycle | Address is now shared; the rest of the graph is still duplicated and can drift |
| 10 | ~~Blog posts do not yet link to the new service pages~~ **Done** | Phase 27 | All 18 articles carry a contextual link into their mapped service page |

---

## 20. 90-day SEO growth roadmap

**Days 1–14 — land and measure**
- Deploy; request indexing for the three new URLs.
- Fix Bing Webmaster verification (#3) so IndexNow stops 403-ing.
- Resolve the NAP question (#6) and align the three files.
- Add editorial links from the 6 most relevant blog posts to the matching service page
  (one contextual link each, anchor from the sentence, not a link block).
- Baseline: re-run Lighthouse and save to `docs/audits/`.

**Days 15–28 — first read**
- Compare, for the same 12-month-equivalent window: impressions/clicks/CTR/position for
  the petrol, diesel and emergency clusters, separately from brand (`zyphuel`).
- Do **not** judge CTR yet — Google must recrawl first. Look at *impressions* as the
  early signal that the new URLs are being selected.
- If a new page and `/services/` swap positions, consolidate rather than keep both.

**Days 29–56 — build the B2B layer**
- One page for scheduled/automated commercial fuel contracts (`automated fuel delivery`
  = 13 impressions at position 44.5 with no matching page). This is the clearest
  unaddressed commercial query in the data.
- Choose the transactional title for `/about/` and `/contact/` only if their CTR is
  still 0% after the new pages have had a full crawl cycle.

**Days 57–90 — authority and local**
- Google Business Profile: correct primary category, full service list, real photos,
  review request flow for genuine delivered orders.
- Genuine citations only: startup/business directories, local Lahore listings,
  LinkedIn company page, any legitimate industry directory.
- Publish 2–3 genuinely new articles that close the remaining informational gaps
  (`how mobile fuel delivery works`, `petrol delivery vs petrol pump`, `is on-demand
  fuel delivery safe`) — only if they add something the existing 16 do not.

**Measurement discipline:** report implemented changes and verified performance changes
separately. Code changes do not move rankings; recrawl plus link/authority work does.
Compare at 28, 56 and 90 days using the same search type, country filter and window.

---

## 21. SEO scoring

Scores are evidence-based, category by category, using the weights from the brief.
Deductions are explained; nothing is awarded just because code changed.

| Category | Weight | Before | After | Why marks were deducted |
| :--- | ---: | ---: | ---: | :--- |
| Technical SEO | 15 | 13.5 | 14.5 | SSG, canonicals, redirects, real lastmod and headers were already strong. Still deducted: **nothing validated against the live site** (no Lighthouse, no Rich Results Test), IndexNow Bing 403, and the unreconciled NAP address. |
| On-Page SEO | 15 | 10.0 | 13.0 | All commercial intent previously shared two documents. Now seven. Still deducted: `/about/`, `/contact/`, `/services/` titles deliberately untouched (no post-change evidence yet), so CTR work there is incomplete. |
| Keyword Strategy | 10 | 5.0 | 8.0 | No dedicated service URL existed for three of nine clusters. Now mapped 1:1 for petrol/diesel/emergency. Deducted: B2B "automated fuel delivery" cluster still unmapped; no location-hub strategy decision recorded as *measured*. |
| Content Quality | 10 | 7.5 | 8.5 | New pages are original, specific and honest about limits. Deducted: no independent editorial review, no citations to OGRA/HDIP inside the new pages (the footer carries them), and no human proofread beyond structural checks. |
| Search Intent & CTR | 10 | 5.5 | 7.5 | The zero-click list is now mapped to matching pages and the home snippet names "refill". Deducted: **CTR cannot be improved by a commit** — no post-change GSC data exists, so no CTR claim is made. |
| Local SEO | 10 | 6.5 | 7.5 | Coverage, geo tags, `areaServed` and NAP already existed and are reused. Deducted: GBP not optimised (no access), no reviews, no local citations built, NAP conflict unresolved. |
| AEO | 10 | 6.5 | 8.5 | Direct-answer blocks, steps, fee tables and matching FAQ schema now exist per service. Deducted: no `/faq/` hub, no answer-format content on the four core pages beyond existing FAQs, no validation against a live answer engine. |
| GEO | 10 | 7.0 | 8.5 | `llms.txt`/`llms-full.txt` updated, entity graph extended, AI crawlers allowed. Deducted: no third-party corroboration of the brand entity exists, which is what generative engines actually weigh; that is not creatable from code. |
| Structured Data | 5 | 4.0 | 4.75 | New pages add valid `Service` + `WebPage` + `BreadcrumbList` + `FAQPage` with schema↔content parity. Deducted: `LocalBusiness`/`GasStation` NAP conflict, duplicated graph definitions across two files, and no Rich Results Test run. |
| Internal Linking | 5 | 3.0 | 4.5 | Site-wide footer links, breadcrumbs, cross-service cards and 2 content links. Deducted: 16 blog posts still do not link to the new service pages. |
| **TOTAL** | **100** | **68.5** | **85.25** | |

**Separate requested scores**

- **A. Pre-implementation SEO score:** 68.5 / 100
- **B. Post-implementation SEO score:** 85.25 / 100
- **C. Technical SEO score:** 14.5 / 15 (96.7%)
- **D. AEO score:** 8.5 / 10 (85%)
- **E. GEO score:** 8.5 / 10 (85%)
- **F. Local SEO score:** 7.5 / 10 (75%)
- **G. Overall SEO readiness:** 85.25 / 100

**On the 99.99–100 target:** that number is not reachable, and claiming it would be
dishonest. Roughly 8 of the remaining 14.75 points depend on things this repository
cannot contain — live-site validation, Google Business Profile work, genuine reviews,
third-party citations/backlinks, and recrawl-and-observe time. A code-only pass that
self-awards 100/100 would be grading its own homework. 85.25 reflects implemented,
verified work plus the honest weight of what is still external.

---

## 22. Prioritised status

**Completed and verified**
1. GSC export analysis + zero-click report (164 of 193 exported queries at 0% CTR).
2. Three commercial service landing pages, prerendered with unique metadata.
3. `Service` / `WebPage` / `BreadcrumbList` / `FAQPage` schema with visible-content parity.
4. Sitemap 27 → 30 URLs with truthful `lastmod`; three new non-slash 301s.
5. `lang="en-PK"`; home description + keywords aligned to the "petrol refill" query.
6. Site-wide footer links to the new pages; cross-links between them.
7. `llms.txt` / `llms-full.txt` updated for GEO.
8. Docs: 3 page specs + docs index + this report + changelog.
9. Full production build + 12 automated output assertions, all passing.

**Incomplete (needs external access or a later cycle)**
- Google Business Profile optimisation, reviews, citations, backlinks (§19 #7, #8).
- Live validation: Rich Results Test, Schema Validator, Lighthouse (§19 #4, #5).
- NAP reconciliation (§19 #6); schema consolidation (§19 #9).
- Blog → service-page editorial links; B2B contract page (§20).

**Blockers**
- No live GSC API / Search Console write access in this environment.
- No production deploy authority; nothing here is live until Netlify rebuilds.
- Bing IndexNow 403 requires one-time Bing Webmaster verification by the owner.
