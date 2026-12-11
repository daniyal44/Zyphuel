# Petrol Delivery in Lahore — `/petrol-delivery-lahore/`

**Created:** 2026-12-11
**Source component:** `src/pages/FuelServiceLandingPage.jsx`
**Content source:** `src/data/seoServicePages.js` (`FUEL_SERVICE_PAGES[0]`)
**Styles:** `src/pages/FuelServiceLandingPage.css`
**Prerender route:** `prerender.js` → `buildServiceLandingRoute()`

---

## 1. Why this page exists

Google Search Console (web search, 12 months to 2026-12-11) showed the petrol
intent clusters ranking but earning no clicks, all landing on the homepage or
`/services/`, which mix four different offers into one document:

| Query | Impressions | Clicks | Avg. position |
| :--- | ---: | ---: | ---: |
| `petrol refill` | 32 | 0 | 4.44 |
| `petrol service` | 11 | 0 | 5.55 |
| `petrol online delivery` | 8 | 0 | 2.75 |
| `online petrol service` | 7 | 0 | 3.86 |
| `mobile petrol delivery near me` | 5 | 0 | 2.00 |
| `petrol delivery app` | 3 | 0 | 2.33 |

The page gives this single intent its own URL, H1 and FAQ set so the SERP
snippet can state the actual service instead of a generic homepage title.

---

## 2. Page specification

| Field | Value |
| :--- | :--- |
| **Canonical** | `https://zyphuel.netlify.app/petrol-delivery-lahore/` |
| **Title** | `Petrol Delivery in Lahore — Doorstep Refill in 45 Mins \| Zyphuel` |
| **Meta description** | Order 5–15 litres of Euro-V petrol or High-Octane 97 to your car, bike or home in Lahore. Rs. 300 delivery fee for 5–10 L, calibrated meter, 45-minute dispatch. |
| **H1** | Petrol Delivery in Lahore: Doorstep Refuelling Within 45 Minutes |
| **Robots** | `index, follow` (default; `X-Robots-Tag` from `netlify.toml`) |
| **Primary keyword** | petrol delivery Lahore |
| **Secondary keywords** | petrol delivery near me, online petrol delivery, petrol home delivery, petrol refill at home, petrol at home, petrol delivery service, petrol service near me, mobile petrol delivery, doorstep petrol delivery, high octane 97 delivery Lahore |
| **Search intent** | Commercial / transactional (local) |

## 3. Content structure (top to bottom)

1. Visible breadcrumb: Home → Services → Petrol Delivery in Lahore.
2. H1 + standfirst + CTA row (Order fuel / WhatsApp / Call).
3. **Quick answer** block (`#fsl-answer-heading`) — the paragraph an answer
   engine can quote without reading the rest of the page.
4. *What you can order for petrol delivery in Lahore* — grades, 5–15 L band,
   the four supported refueling targets.
5. *How a doorstep petrol refill works* — 5 numbered steps.
6. *Petrol delivery vs driving to a petrol pump* — cost/transparency argument.
7. *When petrol delivery makes sense — and when it does not* — honest limits
   (15 L ceiling, large near-empty tanks).
8. *Petrol delivery charges in Lahore* — fee table (5 L = Rs. 300 … 15 L = Rs. 400).
9. *Where petrol delivery is available in Lahore* — covered zones.
10. FAQ (8 Q&A, `<details>` accordions).
11. Related services (diesel, emergency, `/services/`, `/order/`).
12. Closing CTA with the 8 AM – 10 PM order window and the 24/7 WhatsApp line.

## 4. Structured data emitted

Single `@graph` in one JSON-LD script (`id="seo-schema"`):

- `Organization` (`#organization`), `WebSite` (`#website`), `LocalBusiness` (`#localbusiness`) — shared site nodes.
- `BreadcrumbList` — Home → Services → this page.
- `Service` — `serviceType: "Petrol delivery"`, `areaServed: City Lahore`, `availableChannel` → `/order/`, phone `+923230112464`.
- `WebPage` — `inLanguage: en-PK`, `speakable` on `h1` and `.fsl-answer p`.
- `FAQPage` — exactly the 8 questions rendered on the page (no extra, no missing).

Nothing in the schema claims a rating, review count, price or address that is
not visible on the page or in `src/data/companyInfo.js`.

## 5. Internal links out

| Target | Anchor | Context |
| :--- | :--- | :--- |
| `/diesel-delivery-lahore/` | Diesel delivery in Lahore | Related services |
| `/emergency-fuel-delivery-lahore/` | Emergency fuel delivery in Lahore | Related services |
| `/services/` | All services, grades and fees | Related services + breadcrumb |
| `/order/` | Order petrol online | Related services + every CTA |
| `/blog/generator-refueling-services-lahore/` | (via related block on sibling pages) | — |
| `/contact/` | Contact the helpline | (on the emergency page) |
| `/download/` | Download the Android app | Closing CTA |

Inbound links: site-wide footer (`src/components/footerData.js` → `quickLinks`)
and the two sibling landing pages.

## 6. Business rules honoured

- 5 L minimum / 15 L maximum, +1 L step — stated explicitly.
- Rs. 300 for 5–10 L; 11L 320 / 12L 340 / 13L 360 / 14L 380 / 15L 400.
- Fuel = OGRA ex-depot rate + Rs. 5.00/L (live rate shown on `/order/`, never
  hardcoded as a "today" price).
- One delivery window: within 45 minutes. No urgent tier, no express surcharge.
- Online intake 8:00 AM – 10:00 PM PKT; WhatsApp `+92 3230-112464` 24/7.
- Exactly four refueling targets; jerrycans and loose containers explicitly
  refused (visible AND in the FAQ schema).

## 7. Changelog

| Date | Change |
| :--- | :--- |
| 2026-12-11 | Page created with prerender route, Service/FAQPage/Breadcrumb schema, sitemap entry, footer link and `llms.txt` entry. |
