# Automated Fuel Delivery in Lahore — `/automated-fuel-delivery-lahore/`

**Created:** 2026-12-11
**Source component:** `src/pages/FuelServiceLandingPage.jsx`
**Content source:** `src/data/seoServicePages.js` (`FUEL_SERVICE_PAGES[3]`)
**Styles:** `src/pages/FuelServiceLandingPage.css`
**Prerender route:** `prerender.js` → `buildServiceLandingRoute()`

---

## 1. Why this page exists

The GSC export (`Performance-on-Search-2026-12-11`) contained one commercial intent the site
had no document for:

| Query | Impressions | Clicks | Avg. position |
| :--- | ---: | ---: | ---: |
| `automated fuel delivery` | 13 | 0 | 44.46 |

Position 44.46 with zero clicks is a relevance problem, not a ranking problem: nothing on the
site is about *scheduled commercial supply*. `/diesel-delivery-lahore/` handles a single
doorstep order; `/services/` lists offers. Neither answers "can you keep our generator tank
filled on a schedule and invoice us monthly", which is what a business searching
`automated fuel delivery` is asking.

This page is that document, and it also gives the three consumer pages a B2B boundary to point
at instead of stretching their own scope.

---

## 2. Page specification

| Field | Value |
| :--- | :--- |
| **Canonical** | `https://zyphuel.netlify.app/automated-fuel-delivery-lahore/` |
| **Title** | `Automated Fuel Delivery in Lahore — B2B Contracts \| Zyphuel` (59 chars) |
| **Meta description** | Scheduled fuel contracts for generators, fleets and commercial sites in Lahore. Recurring metered dispatch, consolidated invoicing, OGRA + Rs. 5.00/L. (150 chars) |
| **H1** | Automated Fuel Delivery in Lahore for Generators and Commercial Sites |
| **Primary keyword** | automated fuel delivery |
| **Secondary keywords** | owned fuel delivery Lahore, B2B fuel delivery Lahore, commercial fuel contract Lahore, scheduled fuel delivery, generator fuel supply contract, fleet refueling contract Lahore |
| **Search intent** | Commercial / B2B contract enquiry (local) |
| **Schema audience** | `Business` (only page on the site that declares an audience) |

## 3. Content structure

1. Breadcrumb, H1, standfirst, CTA row — primary CTA is "Request a contract quote" → `/contact/`.
2. Quick answer block.
3. *What automated fuel delivery means at Zyphuel* — scheduled dispatch, and an explicit list of
   what it is **not** (unmanned station, tank installation, fuel-card network).
4. *Which sites a fuel contract covers* — the four supported refuel targets only.
5. *How a commercial contract is set up* — 5 steps, ending with a first-month consumption review.
6. *The 15-litre limit, stated plainly* — the honest volume maths, including when a licensed bulk
   supplier is the correct answer instead of Zyphuel.
7. *What each visit records* — metered litres on the QR/barcoded invoice, reconciliation against
   run hours or trip sheets.
8. *Contract pricing and invoicing* — OGRA + Rs. 5.00/L, per-dispatch fee ladder, no distance or
   surge surcharge, rate on invoice at day of dispatch.
9. *Site requirements and safety* — access, hose reach, no container filling, fill-point clear.
10. *Delivery hours and what happens out of hours* — 8:00 AM–10:00 PM intake, 45-minute target,
    24/7 WhatsApp for outages on a registered site.
11. Fee table (shared `DOORSTEP_FEE_ROWS`).
12. Coverage list (same 9 zones as every other page, no new areas).
13. FAQ (8 Q&A, three shared with the consumer pages).
14. Related services → diesel page, petrol page, generator refueling guide, `/services/`, `/contact/`.
15. Closing CTA — "Set up a scheduled fuel contract in Lahore" with a contract-specific paragraph.

## 4. Structured data emitted

`WebSite`, `Organization`, `LocalBusiness`, `BreadcrumbList`, `Service`
(`serviceType: "Scheduled commercial fuel supply"`, `audience: { "@type": "Business" }`,
`areaServed: Lahore`, `availableChannel` → `/order/`), `WebPage` (`inLanguage: en-PK`,
`speakable`), `FAQPage` with exactly the 8 rendered questions.

## 5. Internal links out

`/diesel-delivery-lahore/` (twice), `/petrol-delivery-lahore/`,
`/blog/generator-refueling-services-lahore/`, `/services/` (breadcrumb + related),
`/contact/` (quote CTA), `/order/` and `/download/` (closing area), `tel:` and `wa.me`.
Inbound: site-wide footer (`footerData.quickLinks`), the diesel page's related list, `llms.txt`
and `llms-full.txt`.

## 6. Business rules honoured

- A single doorstep dispatch is capped at 15 L **including** contracted sites; higher monthly
  demand is met with more scheduled dispatches, never by claiming bulk tanker delivery.
- Fee ladder unchanged: Rs. 300 for 5–10 L, +Rs. 20/L from 11 L to Rs. 400 at 15 L.
- OGRA ex-depot rate + Rs. 5.00/L, no hardcoded rate, rate shown per invoice.
- One 45-minute window, no urgent/express tier, no priority queue.
- Order intake 8:00 AM–10:00 PM PKT with the server-side 10:00 PM guard; WhatsApp 24/7.
- Four refuel targets only; no jerrycans, drums or storage tanks.
- Lahore only; the nine coverage zones are the existing `companyInfo` list.
- No invented contract minimums, SLAs, client names, reviews or bulk capacity.

## 7. Changelog

| Date | Change |
| :--- | :--- |
| 2026-12-11 | Page created with prerender route (32 routes), Service `audience: Business`, FAQPage parity (8/8), sitemap entry (31 URLs), non-slash 301, footer link, diesel-page related link and `llms.txt` / `llms-full.txt` entries. |
