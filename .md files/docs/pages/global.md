# Global Fuel Delivery Guides (`/global/`)

## Purpose

Zyphuel's physical operations are in Lahore, Pakistan. This page explains the service
model — metered doorstep delivery, emergency dispatch, generator refueling, telemetered
fleet supply and the mobile app — country by country, for an international audience
(students, expatriates, travelling professionals, fleet buyers and partners).

It is **informational**: it is not a claim that Zyphuel delivers in any country other
than Pakistan, and it does not replace local advice on fuel, transport, insurance or tax.

## Routes and entry points

- URL: `/global/` (hub with country cards), `/global/{country}/` (one page per country) for all 14
  countries: uae, saudi-arabia, qatar, kuwait, oman, bahrain, united-kingdom, ireland,
  netherlands, united-states, canada, australia, new-zealand, germany.
- Sub-pages: `/global/{country}/delivery/` and `/global/{country}/emergency/` for all 14 countries
  (28 pages total), each with its own meta, schema, FAQ and sitemap entry.
- Hub page: `src/pages/GlobalGuidesPage.jsx`
- Country page: `src/pages/CountryGuidePage.jsx` (reads `:slug`, renders one country)
- Content source: `src/data/globalGuides.js`
- Prerender + schema: `prerender.js` (hub route, one route per country via
  `buildCountryGuideRoute`, and source-files entries for accurate lastmod)
- Linked from: `/services/` ("Global Fuel Guides" button) and the hub cards.

## Content structure

Hub (`/global/`): intro, scope note, country cards (all 14), the six feature areas, FAQ and CTAs.

Each country page (`/global/{country}/`): scope note near the top, quick facts (language,
payments, app), six feature explanations (doorstep delivery, emergency/roadside,
automated/telemetered fleet delivery, generator refueling, app/web ordering,
payments/receipts/support), a "before you rely on any fuel-delivery service" checklist, the
Lahore/Pakistan disclaimer, CTAs, links to the two deep-dive sub-pages and to other country guides.

Each sub-page (`/global/{country}/delivery/` and `/emergency/`): scope note, "what the model
includes" list, step-by-step order/emergency flow, "what to check locally" list, a
"what differs in this country" note, visible FAQ (matched to FAQPage schema), CTAs, and links
back to the country page and hub.

Countries: UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain (Gulf), United Kingdom, Ireland,
Netherlands (Europe), United States, Canada (Americas), Australia, New Zealand (Pacific), Germany.

## Country blog (Phase 3 pilot)

- Index: `/global/{country}/blog/` — lists a country's posts (articles and sub-articles).
- Post: `/global/{country}/blog/{post}/` — Article schema, breadcrumbs, related posts, CTAs.
- Data source: `src/data/countryPosts.js` (currently 765 posts across 153 countries:
  3 articles + 2 sub-articles each, plus 153 indexes).
- Prerender/sitemap: blog indexes and posts are generated only for countries that have posts,
  so empty indexes are not published or indexed.
- To add a country: append posts to `src/data/countryPosts.js`; the country page shows a
  "Country blog" card automatically when posts exist.

### Content ladder and version on every page

- Feature pages (918): each of the 6 features per country gets its own page at
  `/global/{country}/features/{feature-slug}/` — full text, scope note, version/build, links to
  the guide, the two sub-pages, the country blog and the other features. Generated from
  `src/data/globalGuides.js` by `prerender.js` and served by `src/pages/CountryFeaturePage.jsx`.
- Ladder: country guide (6 features) → 2 sub-pages (delivery, emergency) → country blog index →
  5 posts (3 articles + 2 sub-articles) per country.
- Every visitor-facing article, sub-article, blog and sub-blog renders the current app version
  from `src/data/appVersion.js` (v2.6.4.0.0.508 / build 260400508) — never hardcoded.
- Verified: 18/18 `/blog/` article pages, 765/765 country blog post pages, 918/918 feature pages,
  and the 306 country sub-pages all contain the current version and build.

- 5 L minimum / 15 L maximum, +1 L step, chips 5/7/10/12/15.
- Rs. 300 delivery fee for 5–10 L; 11L=320, 12L=340, 13L=360, 14L=380, 15L=400.
- Fuel billed at OGRA ex-depot rate + Rs. 5.00/L.
- One delivery window only: within 45 minutes. No urgent/express tier.
- Exactly four refueling targets; no jerrycans or loose containers.
- Support: Mon–Thu 10:00–20:00, Fri 10:00–13:00 & 14:00–16:00, Sat–Sun 10:00–14:00;
  WhatsApp helpline 24/7 (+92 3230-112464).
- Current Android app version: `APP_VERSION` (rendered dynamically, never hardcoded).

## Structured data

`/global/` carries WebPage + BreadcrumbList + FAQPage schema generated from
`GLOBAL_FAQS` in `src/data/globalGuides.js` (shared with the visible FAQ accordion).
The page does **not** claim local service availability outside Pakistan.

## Verification

- `npm run check:version` must pass (no stale version/build strings in src/public).
- `npm run build` must pass and must generate `dist/global/index.html`.
- Check the prerendered HTML contains all seven country sections and `v${APP_VERSION}`.
