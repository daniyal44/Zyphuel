# Diesel Delivery in Lahore — `/diesel-delivery-lahore/`

**Created:** 2026-12-11
**Source component:** `src/pages/FuelServiceLandingPage.jsx`
**Content source:** `src/data/seoServicePages.js` (`FUEL_SERVICE_PAGES[1]`)
**Styles:** `src/pages/FuelServiceLandingPage.css`
**Prerender route:** `prerender.js` → `buildServiceLandingRoute()`

---

## 1. Why this page exists

Diesel intent in the GSC export was visible but far off the click zone, and the
queries carried no dedicated landing page:

| Query | Impressions | Clicks | Avg. position |
| :--- | ---: | ---: | ---: |
| `diesel refueling services` | 28 | 0 | 43.82 |
| `diesel` | 12 | 0 | 9.17 |
| `diesel fuel near me` | 8 | 0 | 5.00 |
| `diesel delivery` | 5 | 0 | 2.20 |
| `diesel delivery near me` | 5 | 0 | 18.00 |
| `diesel home delivery` | 3 | 0 | 1.00 |
| `mobile diesel suppliers` | 1 | 0 | 11.00 |

`diesel refueling services` at position 43.8 was the clearest signal that no
page on the site actually describes diesel refueling as a service; it was only
one bullet inside `/services/`.

---

## 2. Page specification

| Field | Value |
| :--- | :--- |
| **Canonical** | `https://zyphuel.netlify.app/diesel-delivery-lahore/` |
| **Title** | `Diesel Delivery in Lahore — Generators, Fleets & Machinery \| Zyphuel` |
| **Meta description** | Euro-V diesel delivered to generators, fleets and machinery in Lahore. 5–15 L doorstep orders, Rs. 300–400 fee, metered invoice, dispatch within 45 minutes. |
| **H1** | Diesel Delivery in Lahore for Generators, Fleets and Machinery |
| **Primary keyword** | diesel delivery Lahore |
| **Secondary keywords** | diesel delivery near me, diesel home delivery, diesel refueling services, diesel supply near me, diesel suppliers near me, generator diesel delivery Lahore, online diesel delivery, mobile diesel delivery |
| **Search intent** | Commercial / transactional (local, with a B2B secondary intent) |

## 3. Content structure

1. Breadcrumb, H1, standfirst, CTA row.
2. Quick answer block.
3. *Where doorstep diesel delivery is used* — the three diesel-relevant targets.
4. *How generator diesel refueling works* — rooftop/basement hose handling, 5 steps.
5. *What diesel delivery costs in Lahore* — fee logic + the B2B/above-15 L boundary.
6. *Scheduled refills instead of emergency top-ups* — recurring contract framing.
7. Fee table (shared `DOORSTEP_FEE_ROWS`).
8. Coverage list.
9. FAQ (8 Q&A).
10. Related services → petrol page, emergency page, generator refueling guide, `/order/`.
11. Closing CTA with order window + WhatsApp.

## 4. Structured data emitted

Same graph shape as the petrol page: `Organization`, `WebSite`,
`LocalBusiness`, `BreadcrumbList`, `Service` (`serviceType: "Diesel delivery"`),
`WebPage`, `FAQPage` with exactly the rendered questions.

## 5. Internal links out

`/petrol-delivery-lahore/`, `/emergency-fuel-delivery-lahore/`,
`/blog/generator-refueling-services-lahore/`, `/order/`, `/services/`
(breadcrumb), `/download/` (closing CTA).
Inbound: site-wide footer + sibling landing pages.

## 6. Business rules honoured

- 5–15 L doorstep band; above 15 L is explicitly routed to a scheduled
  commercial contract instead of pretending it is a consumer order.
- Same fee table as every other page (Rs. 300 → Rs. 400).
- OGRA ex-depot rate + Rs. 5.00/L; no hardcoded "today" rate.
- One 45-minute window, no express tier.
- No jerrycans / storage drums.

## 7. Changelog

| Date | Change |
| :--- | :--- |
| 2026-12-11 | Page created with prerender route, Service/FAQPage/Breadcrumb schema, sitemap entry, footer link and `llms.txt` entry. |
