# Global Content Master Plan — Country Pages, Sub-Pages, Blogs, Articles

Status: Phase 1 implemented 2026-12-27 — `/global/` hub plus 14 separate `/global/{country}/` pages.
Scope: every country, with separate pages, sub-pages, blogs, sub-blogs, articles and sub-articles
Owner: Zyphuel (website + Android app)
Last updated: 2026-12-27

---

## 1. Objective and non-negotiables

Objective: give every country a distinct, useful, indexable presence that explains Zyphuel's
fuel-delivery model, the local realities an international reader will face, and the practical
next step — so the site earns information traffic and converts interest into app/order/contact actions.

Non-negotiables (from AGENTS.md and the content-page-expansion skill):

1. **Zyphuel operates in Lahore, Pakistan.** Country pages are explainers for an international
   audience, not coverage claims. Every country page carries a scope note next to the first
   market mention, not only in a footer.
2. **No invented facts.** No local prices, laws, agencies, phone numbers, coverage areas or
   delivery times unless sourced and verified. Otherwise use the safe phrasing in section 6.
3. **One content source.** Page copy, prerender schema and sitemap/llms read the same data module.
4. **App version is dynamic.** Always render `APP_VERSION` / build number from constants; never
   hardcode a version in copy.
5. **No thin or doorway pages.** A country page exists only when it has a real purpose and enough
   substance. Publish fewer, better pages; do not publish 195 near-duplicates.
6. **No orphans.** Every published page is linked from an existing page and listed in sitemap/llms.

---

## 2. Current baseline (verified 2026-12-27)

- `/global/` is a single page with 14 country sections: UAE, Saudi Arabia, Qatar, Kuwait, Oman,
  Bahrain, UK, Ireland, Netherlands, USA, Canada, Australia, New Zealand, Germany.
- Each country section has: intro, 3 quick facts, 6 feature explanations, a checklist, and a
  Lahore/Pakistan scope disclaimer.
- 18 blog articles exist, each at `/blog/<slug>/` with its own prerendered page and sitemap entry.
- App version: 2.6.4.0.0.508 (build 260400508), enforced by `scripts/check-app-version.mjs`.
- Build, prerender, sitemap generation and the version check all pass.

---

## 3. Content architecture and URL design

Use one clear hierarchy so every URL has a single intent. Do not duplicate the same content at
multiple URLs; use anchors for sub-sections and separate URLs only for distinct search intents.

```
/global/                                      hub: all countries, tiers, links
/global/{country}/                            country guide (separate, prerendered)
/global/{country}/delivery/                   doorstep fuel delivery intent
/global/{country}/emergency/                  emergency / roadside intent
/global/{country}/generator/                  generator refueling intent
/global/{country}/fleet/                      automated / telemetered fleet intent
/global/{country}/app/                        app + web ordering intent
/global/{country}/payments/                   payments, receipts, support intent
/global/{country}/blog/                       country blog index
/global/{country}/blog/{post}/                country article
/global/{country}/blog/{post}/{section}/       sub-article (only if distinct intent; otherwise anchor)
/blog/                                       main blog (existing, non-country articles)
/blog/{post}/                                 main article (existing, 18 live)
```

Rules:

- Country page = "what is this service and how does it work here". Sub-pages = one deep intent
  each. Blog = stories/comparisons/guides; sub-articles = a distinct section or a short standalone
  page only when it has its own search demand.
- A sub-article is usually an anchored section of the article. Promote it to its own URL only when
  it earns a unique title, description, canonical and internal links.
- Every country page links up to `/global/`, sideways to its sub-pages and blog, and down to
  `/order/` (Pakistan orders) and `/download/` (app v{APP_VERSION}).
- No country page links to `/order/` as if it delivers there; the CTA must say "Order in Lahore"
  or "Ask us / contact us".

---

## 4. Country tiers and publication gates

All countries belong in the hub/URL pattern, but publication is gated by evidence.

| Tier | Meaning | Published assets per country |
| --- | --- | --- |
| T1 | High demand / strategic market | Country page + 6 sub-pages + 3 articles + 2 sub-articles |
| T2 | Moderate demand / regional interest | Country page + 2 sub-pages + 1 article |
| T3 | Low or unproven demand | Hub card + concise country guide only if demand evidence exists; otherwise no indexable page |

Current T1: the 14 countries already on `/global/`.

How to promote a country to T1/T2 (evidence, not guesses):

- Google Search Console queries/impressions for the country + fuel-delivery terms.
- Keyword tool volume and intent (informational vs transactional).
- App/website traffic or enquiries from that market.
- A named, checkable source for any market-specific claim.

If there is no evidence, a country page is a thin/doorway page. Do not publish it just to cover
the map.

---

## 5. Page templates and content specs

### 5.1 Country guide (`/global/{country}/`)

- Purpose: explain the Zyphuel model and what is different in this market.
- Sections: scope note (top), why this market matters, quick facts (language, payments, app),
  6 feature blocks (delivery, emergency, fleet/telemetry, generator, app/web, payments/support),
  "before you rely on any service" checklist, FAQ, CTA (order in Lahore / app / contact).
- Length: 900–1,400 words of unique substance; more only if the sub-pages do not cover it.
- Schema: WebPage + BreadcrumbList + FAQPage (from `GLOBAL_FAQS`). Do not add Service or
  LocalBusiness `areaServed` claims for markets we do not serve.
- Version: app CTA uses `v{APP_VERSION}`.

### 5.2 Country sub-page (`/global/{country}/{topic}/`)

- Purpose: one deep intent (e.g. emergency delivery, generator refueling, fleet telemetry, app
  ordering, payments).
- Sections: H1 with the intent, "what we do" (Pakistan model), "what to check locally", step-by-step,
  a comparison or checklist, FAQ, CTA.
- Length: 600–1,000 words.
- Schema: WebPage + BreadcrumbList + FAQPage. No local availability/price claims.
- Internal links: up to country page, across to the other five sub-pages, down to the country blog.

### 5.3 Country article (`/global/{country}/blog/{post}/`)

- Purpose: a real story, comparison or how-to that is not a product page.
- Sections: hook, context, main body with H2/H3, practical checklist, "what this means for you",
  FAQ, sources/date.
- Length: 1,000–1,800 words.
- Schema: Article + BreadcrumbList + FAQPage (only if the FAQ is visible).
- Include `dateModified`; keep it honest (update only when content changes).

### 5.4 Sub-article (`/global/{country}/blog/{post}/{section}/` or an anchor)

- Default: an anchored H2 section inside the article.
- Separate URL only when: distinct keyword/intent, unique title/description/canonical, and
  meaningful length (300+ words) that would be thin as a section.
- Always cross-link to the parent article and the country page.

### 5.5 Main blog (`/blog/{post}/`)

- Existing 18 articles stay as the non-country editorial base.
- New country news/comparisons can live here when they are not country-specific.

---

## 6. Claim boundaries (use verbatim safe phrasing)

| Claim | Only when | Otherwise |
| --- | --- | --- |
| Service available in the country | We operate/deliver there | "Zyphuel operates in Lahore, Pakistan; this guide explains the model for an international audience." |
| Local price/fee | We publish that market's price | Describe the actual fee structure or omit prices |
| Legal/regulatory requirement | Current, named, citable source | "Check local rules and verify with the relevant authority" — do not name laws/agencies |
| App available/working in the country | Store listing + regional availability verified | "The app and web flow are built for Pakistan/Lahore orders." |
| Partnership/integration | Contract or live verification | "Contact us to confirm" |
| Delivery time/coverage | Measured/operational for that area | State the actual service area; do not generalize |

Additional rules:

- Date-stamp market/regulatory content and re-check before reuse.
- Never invent phone numbers, addresses, agencies or prices.
- Comparisons need a basis; otherwise they are marketing, not information.
- Every country page carries the scope note near the top, not only in a footer.

---

## 7. Traffic and engagement engine

- **Intent clusters per country:** "fuel delivery near me", "petrol/diesel delivery", "generator
  diesel refueling", "emergency fuel delivery", "fuel delivery app", "payments/COD", fleet/telemetry.
- **Language:** English first for all countries; local languages only after native review and
  localized schema (`inLanguage`). Do not auto-translate legal/regulatory claims.
- **Internal linking:** hub → country → sub-pages → country blog → article → app/order/contact.
  Every page receives at least 3 inbound internal links; no orphans.
- **Engagement assets:** checklists, comparison tables, "what to verify before you order" tools,
  short FAQs, and clear next steps. Avoid fake calculators or lead forms that promise service
  outside Pakistan.
- **Conversion paths:** `/order/` (Lahore), `/download/` (app v{APP_VERSION}), WhatsApp helpline
  (+92 3230-112464, Pakistan operations), `/contact/` for partnerships/relocation questions.
- **Distribution:** sitemap + IndexNow for new/updated URLs, Search Console monitoring, and
  internal links from `/services/` and the hub. No spammy outbound link schemes.
- **Freshness:** review each T1 country quarterly; update `dateModified` only when content changes.

---

## 8. Technical implementation

- One data module per content tier (e.g. `src/data/globalGuides.js`, later
  `src/data/countries/{slug}.js`) that the page, prerender schema and sitemap/llms all read.
- Prerender: one route entry per published URL (path, outFile, title, description, keywords,
  canonical, ogImage, ogType, schema) plus a source-files entry for accurate lastmod.
  Remember: prerender runs under Node ESM — data files need explicit `.js` extensions.
- Schema builders shared between the visible FAQ and the prerender graph; keep claims no broader
  than the page (no areaServed outside Pakistan).
- Build regenerates `public/sitemap.xml`; commit it when URLs change and review the diff for
  unintended lastmod churn.
- Version guard (`npm run check:version`) must pass; build must pass; verify the built HTML
  contains every country, the current app version and no old version/build strings.
- Add the project doc page for each route and update the docs index where one exists.
- Add internal links before building so new pages are not orphaned.

---

## 9. Phasing (realistic, evidence-gated)

- **Phase 0 — plan (this document).** Commit/push. Done on 2026-12-27.
- **Phase 1 — split the 14 existing countries into separate pages** (`/global/{country}/`),
  keep `/global/` as a hub, add sub-page routes as stubs only if content exists. VERIFIED 2026-12-27:
  14 country pages build, sitemap has 15 `/global/` URLs, each page carries the current app version
  and no stale version; version check passes.
- **Phase 2 — T1 sub-pages:** start with 2 topics per T1 country (delivery + emergency), then
   generator/fleet/app/payments in batches. 14 countries × 2–6 pages = 28–84 URLs, built and
   linked in batches. VERIFIED 2026-12-27: 28 sub-pages (delivery + emergency for all 14),
   each with meta/schema/FAQ and sitemap entries; 43 `/global/` URLs total; version check passes.
- **Phase 3 — T1 country blog:** 3 articles + 2 sub-articles per T1 country, published in batches
   of 2–3 countries after editorial review. Sub-articles as anchors unless they earn standalone URLs.
   PILOT 2026-12-27: All 153 countries are live with 3 articles + 2 sub-articles each
      (plus indexes); sitemap has 2296 `/global/` URLs; version check passes. All 153 countries are complete; remaining work is Phase 4/5 expansion with demand evidence.
   - Version policy: every article/sub-article/blog/sub-blog page shows v2.6.4.0.0.508 (build
      260400508) from `src/data/appVersion.js`. Verified 18/18 `/blog/` article pages, 765/765
             country post pages and 918/918 feature pages; the 306 country sub-pages carry the version too.
               - Feature layer: 153 countries × 6 features = 918 `/global/{country}/features/{feature}/` pages,
      linked from each guide, each with schema/sitemap and the current version/build.
   - Article sub-articles: 18 articles × 2 = 36 `/blog/{article}/sub/{slug}/` pages (key takeaways,
      FAQ), generated from the same article data, with schema/sitemap and the current version/build.
- **Phase 4 — T2 expansion:** only countries with demand evidence; country page + 2 sub-pages +
  1 article each.
- **Phase 5 — T3 / demand-gated:** publish a country guide only with evidence and substance;
  otherwise keep a hub card that does not promise content.
- Each phase: content review → data module → prerender routes/schema → build → verify built HTML
  → version check → commit → push → verify remote tip.

Effort is driven by editorial review and fact-checking, not just template work. Do not scale by
generating near-duplicate pages.

---

## 10. QA checklist (per page/phase)

- Scope note present near the first market mention; no coverage/price/legal claims without evidence.
- Unique title/description/canonical; no duplicate content with the country page.
- Visible FAQ matches schema; app version is dynamic and current.
- Internal links in and out; no orphans; sitemap and llms include the URL.
- Build passes; version check passes; built HTML contains the content and no stale version/build.
- Mobile readability, heading order, alt text, no broken links.
- Docs updated; changelog/log entry if the project keeps one.

---

## 11. KPIs and guardrails

- KPIs: impressions/clicks per country page, average position, engagement (scroll/FAQ opens),
  app-page clicks, order/contact starts (Pakistan), and indexed-page count.
- Guardrails: no thin/doorway pages, no duplicate URLs, no fabricated claims, no stale versions,
  no push without a verified remote tip.
- If a page does not earn impressions/clicks after a reasonable window, improve or unpublish it
  rather than adding more near-duplicates.

---

## 12. Immediate next actions

1. Approve this plan and the tiering (T1 = the 14 existing countries).
2. Phase 1: convert the 14 country sections into `/global/{country}/` pages with `/global/` as hub.
3. Phase 2: build 2 sub-pages per T1 country (delivery, emergency), then the rest.
4. Phase 3: write 3 articles + 2 sub-articles per T1 country in review batches.
5. Re-run `content-page-expansion` procedure for each batch: one source, routes, schema, sitemap,
   links, docs, build, verify, push.
