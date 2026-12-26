# Global Fuel Delivery Guides (`/global/`)

## Purpose

Zyphuel's physical operations are in Lahore, Pakistan. This page explains the service
model — metered doorstep delivery, emergency dispatch, generator refueling, telemetered
fleet supply and the mobile app — country by country, for an international audience
(students, expatriates, travelling professionals, fleet buyers and partners).

It is **informational**: it is not a claim that Zyphuel delivers in any country other
than Pakistan, and it does not replace local advice on fuel, transport, insurance or tax.

## Route and entry points

- URL: `/global/` (also `/global`)
- React page: `src/pages/GlobalGuidesPage.jsx`
- Content source: `src/data/globalGuides.js`
- Prerender + schema: `prerender.js` (route entry and `ROUTE_SOURCE_FILES`)
- Linked from: `/services/` ("Global Fuel Guides" button)

## Content structure

Seven country guides, each with:

- Short intro and region/flag
- Quick facts: language, payments, app note
- Six feature explanations: doorstep delivery, emergency/roadside, automated/telemetered
  fleet delivery, generator refueling, app/web ordering, payments/receipts/support
- A "before you rely on any fuel-delivery service" checklist
- A disclaimer that operations are in Lahore, Pakistan

Countries: UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain (Gulf), United Kingdom, Ireland, Netherlands (Europe), United States, Canada (Americas), Australia, New Zealand (Pacific).

## Business rules that MUST stay accurate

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
