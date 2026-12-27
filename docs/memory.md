# Zyphuel Core System Invariants & Permanent Business Memory (`memory.md`)

This document defines the immutable business rules, operational constants, and architectural invariants that govern the Zyphuel platform. Every AI assistant, developer, and maintainer must preserve these invariants across all future iterations.

---

## 1. Core Business Logic & Pricing Rules (Permanent Memory)

### 1.1 Minimum & Maximum Doorstep Fuel Volume & Targets
- **Hard Bounds**: Strictly **5 Litres minimum** up to **15 Litres maximum** per single mobile doorstep delivery order.
- **Clamping Logic**: All volume input fields clamp inputs below 5L to 5L, and inputs above 15L to 15L.
- **Increment Step**: Exactly `+1 Litre` per stepper click.
- **Volume Presets (Chips)**: `[5, 7, 10, 12, 15]` with explicit `15L Max` capacity indicator.
- **Refueling Targets**: Strictly 4 application targets (Car/Sedan/SUV, Motorbike/Scooter, Standby Generator, Commercial Machinery). Jerrycan / Safe Storage Drum is completely removed.
- **Bulk Refueling Separation**: Commercial orders exceeding 15 Litres (up to 10,000+ Litres) are serviced exclusively through scheduled commercial B2B bowser contracts.

### 1.2 Doorstep Delivery Charges (Strictly Rs. 300 – Rs. 400 Range)
- **Nominal Base Fee**: Fixed **Rs. 300.00** flat fee for orders up to **10 Litres** (5L–10L).
- **High-Capacity Scaled Delivery Fee (11L–15L Max)**: Bounded strictly between **Rs. 300.00 and Rs. 400.00** with a linear +Rs. 20/L step:
  - 11 Litres = Rs. 320.00
  - 12 Litres = Rs. 340.00
  - 13 Litres = Rs. 360.00
  - 14 Litres = Rs. 380.00
  - 15 Litres (Max) = Rs. 400.00
- **Purged Legacy Labels**: Explicitly removed `(Orders ≤ 10L)`, `(Order <10)`, and `Fixed Rate (≤10L)` tags across the app.
- **Urgent Delivery Surcharge**: Controlled, reasonable priority fee of **+Rs. 100.00** flat. Always keep this surcharge reasonable.
- **Zero Hidden Surcharges**: Fuel is charged at exact retail petrol pump rates without unannounced surcharges.

### 1.3 Delivery Arrival Windows
- **Simple Dispatch**: **Within 45 Mins** on doorstep across covered sectors of Lahore.
- **Urgent Dispatch**: **10–20 Mins** express priority response.
- **Live Countdown**: Initialized to `45m 00s` upon standard order placement and decrements second-by-second in active state persistence.

### 1.4 Payment Modes & Online Payments Integration
- **Cash on Delivery (COD)**: Available for domestic doorstep fuel orders between **5 Litres and 10 Litres**. Customers are requested to keep exact change ready upon bowser arrival.
- **Instant Online Payments (No Cash on Hand Alternative)**: If the customer does not have physical cash ready, bowser pilots carry active QR codes for on-spot digital mobile wallet transfers:
  - **JazzCash**
  - **Easypaisa**
  - **NayaPay**
  - **Raast / Online Bank Transfer**
- **Advance Payment Policy**: Orders exceeding 10 Litres (**11L to 15L Max**) require advance digital payment confirmation prior to bowser dispatch for safety and high-volume compliance.
- **Corporate Fleet Invoicing**: B2B accounts are provided direct bank transfer, 15-day, and 30-day consolidated corporate credit lines.

### 1.5 Retail Petrol Pump Tariff Markup
- **Formula**: `Retail Petrol Pump Rate = Base OGRA Ex-Depot Rate + Rs. 5.00 / Litre` (`PUMP_RATE_MARKUP = 5.00`).
- **Application**: Applied dynamically across Super Euro-V Petrol, Hi-Cetane Euro-V Diesel, and High-Octane 97.
- **UI Invariant**: Internal markup formulas are calculated in the background; customer-facing cards display clean, professional final pump rates.

---

## 2. Operational Invariants & Operating Hours

### 2.1 Service Availability, Order Intake & Strict 10:00 PM Cutoff
- **Retired (PERMANENT)**: The "Every day 8:00 AM – 10:00 PM" online doorstep order intake window statement and its meaning are permanently removed from every active website location. Do NOT reintroduce an online ordering schedule, daily intake window, or "8:00 AM – 10:00 PM" ordering hours. There is no advertised online order intake schedule.
- **Strict Night Cutoff (10:00 PM – 8:00 AM PKT)** (functional control, not an advertised schedule):
  - The "Complete Order" button (`.truck-button`, `#truck-submit-btn`) is **strictly hidden and removed from the DOM** under all circumstances.
  - A dedicated Night Cutoff alert card is rendered with a live PKT clock and direct 24/7 WhatsApp emergency helpline button.
  - Order submissions are blocked client-side and server-side via `plugins/zyphuel-order-guard/zyphuel-order-guard.php` (returning HTTP 403 Forbidden).
- **Customer Support Desk & Office Verification Schedule** (the only advertised hours):
  - Monday – Thursday: 10:00 AM – 8:00 PM
  - Friday: 10:00 AM – 1:00 PM & 2:00 PM – 4:00 PM (Friday break 1:00 PM – 2:00 PM)
  - Saturday – Sunday: 10:00 AM – 2:00 PM
  - **Single source of truth**: `SCHEDULE` in `src/components/OperatingScheduleCard.jsx` is shared by the homepage card and the global footer strip (`FooterSchedule.jsx`). It always has exactly three grouped rows; never add a fourth per-day row or reintroduce a `6:00 PM` weekend time. The footer strip must render on every route.
- **AppGuide invariant**: `src/components/AppGuide.jsx` is the single step-by-step app guide. Keep 5–15 L, Rs. 300 on 5–10 L / Rs. 320–400 on 11–15 L, COD 5–10 L / advance digital 11–15 L, one 45-minute window, no express tier, and WhatsApp 24/7 `+92 3230-112464`. Do not advertise an 8 AM–10 PM online intake window; the iOS app is not on the App Store and iPhone users order via the website. `GlobalAppGuide` in `App.jsx` renders the full 8-step guide in a collapsed `<details>` on every page without an inline guide; skip duplicate routes (`/download/`, `/blog/`, `/blog/:slug`, `/blog/:slug/sub/:sub`, `/global/:slug/blog/:post`).
- **Automated Dispatch & Support**: Dedicated WhatsApp customer helpline available 24/7 at `+92 3230-112464`.

### 2.2 Coverage Area (Lahore Metropolitan)
- DHA Lahore (Phase 1 through Phase 9 Prism)
- Gulberg (I, II, III, Main Boulevard)
- Johar Town (Phase 1 & Phase 2)
- Model Town & Garden Town
- Bahria Town Lahore
- Lahore Cantt & Askari Housing Schemes
- Industrial Zones: Sundar Industrial Estate & Quaid-e-Azam Industrial Estate

### 2.3 Single Persistent Startup Transparency Statement
- The startup disclosure statement (*"Not a corporate giant — just an agile startup..."*) is permanently anchored exclusively on the `HomePage.jsx` hero section. It must **never** be duplicated on child pages (`OrderPage`, `ServicesPage`, `AboutPage`).

### 2.4 Automated Dispatch & WhatsApp Synchronization
- Direct pre-filled WhatsApp dispatch URL wired to `+92 3230-112464` containing Order ID, Customer Name, Phone, Delivery Address, Fuel Grade, Target Asset, Volume, Rate, and Grand Total.

---

## 3. Corporate Identity & Regulatory Credentials

- **Company Name**: Zyphuel
- **Headquarters**: Lahore, Pakistan.
- **Founder & Leading Web Developer**: Muhammad Daniyal
- **OGRA Distribution License**: `OGRA/DL-7492/LHE`
- **National Tax Number (NTN / STRN)**: `9482710-3`
- **SECP Corporate Incorporation**: `0248195`
- **Official Website**: `https://zyphuel.netlify.app`
- **Contact number**: `+92 3230-112464`
- **Complaint Email**: `m.daniyalkhan490@gmail.com`

---

## 4. Mandatory AI Agent Documentation Rule

Whenever any page, component, pricing, logic, UI element, or data file is modified or created, you **MUST ALWAYS** immediately update the corresponding markdown file in `docs/pages/<page>.md` or `docs/pages/subpages/<subpage>.md` with the exact modifications, updated parameters, and changelog.
