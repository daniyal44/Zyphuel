# Page Documentation: Terms of Use Page

## Overview & Identity
- **Page Name**: Terms of Use / Service Agreement
- **Route**: `/terms/`
- **Component File**: `src/pages/TermsOfUsePage.jsx`
- **Primary Purpose**: Defines the legal and operational terms governing the use of Zyphuel’s mobile fuel delivery services, digital platforms, pricing calculations, delivery dispatch obligations, safety protocols, and liability limitations in Lahore, Pakistan.

---

## SEO & Structured Data
- **Page Title**: `Terms of Use | Zyphuel Fuel Delivery`
- **Meta Description**: `The terms that govern your use of the Zyphuel website and Android app for fuel delivery in Lahore, including orders, payment, delivery, and dispute resolution.`
- **Schema Type**: `WebPage`

---

## Key Terms & Legal Framework
1. **Acceptance of Terms**:
   - Binding agreement for all users accessing the website, Android APK, or telephone dispatch.
2. **Use of Service**:
   - Minimum age 18 years.
   - Prohibits fraudulent bookings, hazardous tank access, or illegal reselling of fuel.
3. **Orders, Volumes & Delivery Speed**:
   - **Order Volume Limits**: Strictly **5 Litres minimum** up to **15 Litres maximum** for liquid fuel doorstep delivery / **5 kg** for LPG.
   - **Order Intake Window**: Online doorstep fuel orders are accepted daily from **8:00 AM to 10:00 PM PKT**. Between 10:00 PM and 8:00 AM, order intake is closed (Night Cutoff) and the Complete Order button is disabled and hidden.
   - **Delivery Windows**:
     - Simple/Standard: Estimated 45 minutes across central Lahore sectors.
     - Urgent/Priority: Estimated 10–20 minutes with priority routing.
4. **Pricing, Surcharges & Payments**:
   - Liquid fuels priced strictly per official OGRA ex-depot notifications plus retail pump markup (+Rs. 5.00/L).
   - Delivery Fees:
     - Standard Delivery: Fixed **Rs. 300.00** delivery fee for doorstep fuel orders up to 10 Litres; scaled fee applies for high-capacity orders between 11L and 15L Max (**Rs. 320.00 – Rs. 400.00** with +Rs. 20/L linear step).
     - Urgent Priority Dispatch: Flat **+Rs. 100.00** priority surcharge.
   - Payment Methods: Cash on Delivery (COD) for small volumes (≤10L fuel) and instant Online Payments (JazzCash, Easypaisa, NayaPay, Raast QR) across all order volumes.
5. **Cancellations & Safety Refusals**:
   - Orders can be cancelled prior to bowser departure without penalty.
   - Riders reserve the right to refuse dispensing into damaged, non-grounded, leaking, or plastic domestic containers that violate fire safety standards.
6. **Limitation of Liability**:
   - Force majeure protections (severe flooding, riots, fuel depot shut-offs).
7. **Contact & Dispute Resolution**:
   - Governed under the laws of the Islamic Republic of Pakistan, subject to the jurisdiction of courts in Lahore.
   - Contact Helpline: Consolidated exclusively to official Contact Desk (`/contact/`) | Email: `m.daniyalkhan490@gmail.com`

---

## Changelog
| Date | Changes Made | Rationale / User Request |
| :--- | :--- | :--- |
| **2026-10-23** | **Heading order fix**: legal sidebar titles demoted from `h3` to `h2` (`.legal-sidebar-title` selector + `TermsOfUsePage.jsx`); content now also paints without JavaScript thanks to the global `.fade-in-up` reveal gate (mobile FCP 7.0 s → 4.2 s). | Lighthouse Accessibility + performance audit — `/terms/` Accessibility / Best Practices / SEO **100/100**. |
| **2026-10-12** | **Google Search Console Indexing Fix & License Link Removal**: (1) Synchronized complete hreflang tags (`x-default`, `en`, `en-PK`), (2) Removed erroneous `<image:license>` tag in sitemap pointing to `/terms/` across all 16 image entries, eliminating Googlebot image parser confusion, (3) Verified meta robots and canonical alignment. | Fix Google Search Console "Discovered – currently not indexed" coverage drilldown issue for `/terms/`. |
| **2026-10-01** | **Order Window & Night Cutoff Legal Incorporation**: Added contractual terms specifying online doorstep fuel orders intake operates strictly 8:00 AM – 10:00 PM PKT daily, with a strict 10:00 PM night cutoff during which order submission is blocked. Updated delivery fee schedule to Rs. 300 (up to 10L) and Rs. 320–400 (+Rs. 20/L step for 11L–15L Max) and retail margin of +Rs. 5.00/L. Desk support hours: Monday–Thursday 10:00 AM – 8:00 PM, Friday 10:00 AM – 1:00 PM & 2:00 PM – 4:00 PM (Friday break 1:00 PM – 2:00 PM), Saturday–Sunday 10:00 AM – 2:00 PM. | Ensure 100% legal synchronization with frontend checkout controls and backend PHP guard. |
| **2026-10-01** | Updated standard doorstep delivery fee to fixed **Rs. 300.00** for orders up to 10 Litres, with dynamic demand surge pricing for high-capacity orders (11L–15L Max) and retail pump markup of +Rs. 5.00/L. | Synchronize Terms of Use with updated dispatch logistics pricing. |
| **2026-09-27** | Removed direct phone number display; routed to official Contact Page. | User requested: *"contact page ka elova mera phone number kise be or page per show nai hona chaye"*. Replaced raw phone number text with direct link to official Contact Page (`/contact/`) to consolidate personal telephone numbers exclusively to the designated contact gateway. |
| **2026-09-22** | Unified delivery fee to flat **Rs. 280.00** (+Rs. 100 urgent surcharge, Total Rs. 380), defined strict **5L Min to 15L Max** doorstep capacity limit, and purged all 50L references. | User requested delivery fee update, complete purge of 50L mentions, removal of • Min tag, and 15L max volume documentation. |
| **2026-09-17** | Updated standard delivery fee term from Rs. 250 to **Rs. 280** for sub-50L fuel orders. | Reflected nationwide fuel price increase in legal terms of use and checkout disclosure. |
| **2026-09-13** | Synchronized delivery pricing terms (min 5L, Rs. 150 standard fee, Rs. 100 urgent surcharge). | Align legal agreement with live checkout pricing and fee rules. |
| **2026-09-13** | Added standardized Working Hours and 24/7 Delivery disclosures to Section 8. | Complete schedule transparency across legal pages. |
| **2026-08-25** | Initial publication of the Terms of Use. | Establish contractual baseline for Lahore fuel delivery. |

---

## 2026-10-26 — SEO / AEO / GEO Hardening (Terms of Use)

- **Social card (OG/Twitter)**: every page now ships `/images/og-cover.jpg` (1920x1080, 57 KB) with **truthful** `og:image:width/height` read from the real asset at build time. Previously `og:image` pointed at `logo.png` (432x616) while the markup claimed 1200x630 — a false declaration that produced cropped/broken link previews on WhatsApp, LinkedIn, Facebook and X.
- **Entity consolidation**: `LocalBusiness` is now a single entity with `@id` `#localbusiness` (and `parentOrganization` → `#organization`) across static HTML, footer and client hydration. Added `openingHoursSpecification` (Mon–Thu 8–8, Fri 8–1, Sat–Sun 10–6), `contactPoint`, `currenciesAccepted: PKR` and `paymentAccepted`.
- **Removed false signals**: LPG and Water Tanker offers dropped from `hasOfferCatalog` (both services are unavailable), the invalid `SearchAction` pointing at a non-existent `?q=` search was removed, and the stale LPG/water keyword list was cleaned.
- **AEO**: the home page FAQ schema survives hydration again (18 questions mirrored from the visible Q&A hub) instead of being wiped when `useSEO` rebuilt the graph.

---

## 2026-11-15 — Social preview card (Terms of Use)

- **New card**: `/images/og-social-card.jpg` — 1200×630 (1.91:1), 83 KB JPEG, rendered from a branded layout: Zyphuel flame logo on a white plate, `LAHORE · PAKISTAN`, headline “Doorstep Petrol & Diesel Delivery in Lahore in 45 Mins”, pills `Within 45 Mins` / `0.01L Calibrated Meters` / `Cash on Delivery`, footer `zyphuel.netlify.app` and `+92 3230-112464`.
- **Why a new filename**: The previous card (`/images/og-cover.jpg`, 1920×1080, unbranded nozzle photo) was technically valid but had no logo or name, and Facebook/WhatsApp had cached it — shares kept showing a generic or blank preview. Shipping the card under a **new filename** invalidates that cached preview without changing the markup contract.
- **Tags for /terms/**: `image_src`, `og:image`, `og:image:url`, `og:image:secure_url`, `og:image:type` (`image/jpeg`), `og:image:width` (`1200`), `og:image:height` (`630`), `og:image:alt`, `twitter:image`, `twitter:image:src` and `twitter:image:alt` all resolve to the new card. Verified in the built `dist/terms/index.html`.
- **Content unchanged**: legal text, canonicals and schema are identical; only the preview card reference moved.
- **Unchanged**: page copy, pricing (5–15 L, Rs. 300–400 ladder, +Rs. 5.00/L markup), the single 45-minute window, 10:00 PM order cutoff and the schema graph.
