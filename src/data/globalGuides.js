/**
 * Content source for the global guides page (/global/).
 *
 * Why this page exists: Zyphuel's physical operations are in Lahore, Pakistan.
 * An international audience — students, expatriates, travelling professionals,
 * fleet buyers and partners — still needs to understand how the service model
 * works and what is different in their market. These guides explain that
 * country by country, feature by feature, without claiming local delivery
 * outside Pakistan.
 *
 * One source for BOTH the React page (GlobalGuidesPage.jsx) and the
 * prerenderer (prerender.js): visible copy and structured data cannot drift.
 *
 * Business rules that MUST stay accurate (see AGENTS.md):
 *   5 L minimum / 15 L maximum, +1 L step, chips 5/7/10/12/15.
 *   Rs. 300 delivery fee for 5–10 L; 11L=320, 12L=340, 13L=360, 14L=380, 15L=400.
 *   Fuel billed at OGRA ex-depot rate + Rs. 5.00/L.
 *   One delivery window only: within 45 minutes. No urgent/express tier.
 *   Exactly four refueling targets; no jerrycans or loose containers.
 *   Support hours: Mon–Thu 10:00–20:00, Fri 10:00–13:00 & 14:00–16:00,
 *   Sat–Sun 10:00–14:00; WhatsApp helpline 24/7 (+92 3230-112464).
 */

import { APP_VERSION } from './appVersion.js'
import { EXTRA_COUNTRIES } from './extraCountries.js'
import { WORLD_COUNTRIES } from './worldCountries.js'

export const GLOBAL_COUNTRIES = [
  {
    slug: 'uae',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    region: 'Gulf',
    flag: '🇦🇪',
    intro:
      'A large expatriate and student population, high smartphone use, and a fuel market built around prepaid pumps. This guide explains how Zyphuel’s metered doorstep model works and what to check before you rely on any fuel-delivery service here.',
    language: 'English and Arabic are widely used; the Zyphuel website and app are in English.',
    payments: 'Card payments and mobile wallets are routine; cash is still accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
    features: [
      {
        title: 'Doorstep fuel delivery',
        text: 'Zyphuel pumps metered Euro-V petrol, High-Octane 97 or diesel at your address, 5–15 L per order, with a QR/barcode invoice. Doorstep fuel is a niche, locally regulated service in most markets — confirm the local operator’s licences and insurance before depending on it.',
      },
      {
        title: 'Emergency / roadside delivery',
        text: 'Urgent top-ups use the same metered approach, subject to the nearest dispatch unit. Roadside-fuel rules, insurer positions and tanker restrictions differ by country, so verify local law and your policy first.',
      },
      {
        title: 'Automated / telemetered fleet delivery',
        text: 'Fleet deliveries can be tracked and metered, with calibrated dispensing and invoices. If you run a fleet abroad, compare your own metering, reconciliation and compliance requirements side by side.',
      },
      {
        title: 'Generator refueling',
        text: 'Standby-generator diesel refills follow the same 5–15 L per-order model, not bulk tankers. For generators outside Pakistan, check fuel grade, storage, ventilation and local refueling rules.',
      },
      {
        title: 'App and web ordering',
        text: `Order on the web or the Android app (current build v${APP_VERSION}). Both are designed around Lahore addresses; for use outside Pakistan, contact us before relying on them.`,
      },
      {
        title: 'Payments, receipts and support',
        text: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer, and get a QR/barcode invoice. Payment and receipt rules differ abroad — confirm what your local provider offers.',
      },
    ],
    checklist: [
      'Confirm the fuel grade and your vehicle/generator requirement.',
      'Check the quantity (5–15 L) and the exact delivery address.',
      'Verify local licences, insurance and any tanker/roadside restrictions.',
    ],
  },
  {
    slug: 'saudi-arabia',
    name: 'Saudi Arabia',
    shortName: 'Saudi',
    region: 'Gulf',
    flag: '🇸🇦',
    intro:
      'A majority-expat workforce, a strong mobile-payment culture and a fuel market with its own licensing and supplier structure. This guide sets out Zyphuel’s model so international readers can compare it honestly with local options.',
    language: 'Arabic and English are widely used; the Zyphuel website and app are in English.',
    payments: 'Card and mobile wallet payments are common; cash remains accepted in many settings.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
    features: [
      {
        title: 'Doorstep fuel delivery',
        text: 'Zyphuel delivers metered petrol or diesel to the door, 5–15 L per order, with a QR/barcode invoice. Doorstep fuel is a regulated niche in Saudi Arabia; supplier licensing and logistics rules should be checked locally.',
      },
      {
        title: 'Emergency / roadside delivery',
        text: 'Emergency top-ups follow the same metered model where a dispatch unit can reach you. Roadside assistance, insurer cover and road rules vary — verify them before an emergency.',
      },
      {
        title: 'Automated / telemetered fleet delivery',
        text: 'Fleet orders can be metered and tracked with clear invoices. For international fleet buyers, reconcile that against local fuel-tax, invoicing and safety requirements.',
      },
      {
        title: 'Generator refueling',
        text: 'Standby-generator diesel refills use the same 5–15 L per-order model. Outside Pakistan, confirm grade, storage, ventilation and any local refueling permits.',
      },
      {
        title: 'App and web ordering',
        text: `Order via the web or the Android app (current build v${APP_VERSION}). Both target Lahore/Pakistan delivery; use them for information first if you are outside Pakistan.`,
      },
      {
        title: 'Payments, receipts and support',
        text: 'Pakistan supports cash on delivery or JazzCash, Easypaisa, NayaPay and Raast transfers, with a QR/barcode invoice. Abroad, local payment rails and receipt/tax rules apply — ask before travelling or opening an account.',
      },
    ],
    checklist: [
      'Confirm fuel grade and the correct vehicle/generator fit.',
      'Check quantity (5–15 L) and delivery address.',
      'Confirm local supplier licensing, insurance and road/transport rules.',
    ],
  },
  {
    slug: 'united-kingdom',
    name: 'United Kingdom',
    shortName: 'UK',
    region: 'Europe',
    flag: '🇬🇧',
    intro:
      'A mature online-payments market, dense urban delivery and a fuel retail sector dominated by forecourt operators. This guide explains Zyphuel’s model for readers comparing on-demand fuel options across the UK.',
    language: 'English is the default; the Zyphuel website and app are in English.',
    payments: 'Contactless cards and mobile wallets are standard; cash is accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
    features: [
      {
        title: 'Doorstep fuel delivery',
        text: 'Zyphuel’s model is metered petrol/diesel at the door, 5–15 L per order, with a QR/barcode invoice. UK fuel delivery is a specialist, regulated activity — check the operator’s licensing, insurance and vehicle standards.',
      },
      {
        title: 'Emergency / roadside delivery',
        text: 'Urgent top-ups depend on the nearest dispatch unit. Roadside-assistance cover, insurance and emergency-response rules differ in the UK; verify both before you need them.',
      },
      {
        title: 'Automated / telemetered fleet delivery',
        text: 'Fleet deliveries can be metered, tracked and invoiced. UK fleet buyers should align that with local fuel-tax, HVIP/reconciliation and safety requirements.',
      },
      {
        title: 'Generator refueling',
        text: 'Standby-generator diesel refills follow the 5–15 L per-order model. For UK sites, check storage, ventilation, spill procedures and local refueling rules.',
      },
      {
        title: 'App and web ordering',
        text: `Order on the web or the Android app (current build v${APP_VERSION}); both are built for Lahore/Pakistan addresses. Outside Pakistan, treat them as information and contact us first.`,
      },
      {
        title: 'Payments, receipts and support',
        text: 'Pakistan offers cash on delivery or JazzCash, Easypaisa, NayaPay and Raast transfers with a QR/barcode invoice. UK payment and receipt/tax norms differ — confirm with the local provider.',
      },
    ],
    checklist: [
      'Confirm fuel grade and vehicle/generator requirement.',
      'Check quantity (5–15 L) and the exact address.',
      'Verify operator licensing, insurance and any local fuel-delivery rules.',
    ],
  },
  {
    slug: 'united-states',
    name: 'United States',
    shortName: 'USA',
    region: 'Americas',
    flag: '🇺🇸',
    intro:
      'A large, decentralised fuel market with state-by-state rules, strong card payments and a wide range of generator and fleet needs. This guide explains Zyphuel’s model for an international audience comparing options.',
    language: 'English is the default; the Zyphuel website and app are in English.',
    payments: 'Cards and mobile wallets are common; cash is accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
    features: [
      {
        title: 'Doorstep fuel delivery',
        text: 'Zyphuel delivers metered petrol or diesel to the door, 5–15 L per order, with a QR/barcode invoice. US fuel delivery is state-regulated and often tied to licensed carriers — check local licensing and insurance.',
      },
      {
        title: 'Emergency / roadside delivery',
        text: 'Emergency top-ups depend on the nearest dispatch unit. Roadside-assistance cover, insurer rules and state transport rules vary; verify them before an emergency.',
      },
      {
        title: 'Automated / telemetered fleet delivery',
        text: 'Fleet orders can be metered and tracked with invoices. US fleet buyers should reconcile fuel-tax, reporting and safety requirements with any new provider.',
      },
      {
        title: 'Generator refueling',
        text: 'Standby-generator diesel refills use the 5–15 L per-order model. Outside Pakistan, check grade, storage, ventilation and local refueling/permit rules.',
      },
      {
        title: 'App and web ordering',
        text: `Order via the web or the Android app (current build v${APP_VERSION}); both target Lahore/Pakistan. Outside Pakistan, use them for information first and contact us.`,
      },
      {
        title: 'Payments, receipts and support',
        text: 'Pakistan supports cash on delivery or JazzCash, Easypaisa, NayaPay and Raast transfers with a QR/barcode invoice. US payment, tax and receipt norms differ — confirm locally.',
      },
    ],
    checklist: [
      'Confirm fuel grade and vehicle/generator fit.',
      'Check quantity (5–15 L) and delivery address.',
      'Verify state/carrier licensing, insurance and road rules.',
    ],
  },
  {
    slug: 'canada',
    name: 'Canada',
    shortName: 'Canada',
    region: 'Americas',
    flag: '🇨🇦',
    intro:
      'A federal-provincial structure, bilingual markets in places, and strong card/ Interac payment habits. This guide helps international readers understand Zyphuel’s model and what to compare locally.',
    language: 'English is the default; French is widely used in Quebec. The Zyphuel website and app are in English.',
    payments: 'Debit/card and Interac transfers are common; mobile wallets are used; cash is accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
    features: [
      {
        title: 'Doorstep fuel delivery',
        text: 'Zyphuel’s model is metered fuel at the door, 5–15 L per order, with a QR/barcode invoice. Canadian fuel delivery is regulated provincially — check licensing, insurance and carrier rules.',
      },
      {
        title: 'Emergency / roadside delivery',
        text: 'Emergency top-ups depend on the nearest dispatch unit. Roadside-assistance cover, insurance and provincial rules differ — verify before an emergency.',
      },
      {
        title: 'Automated / telemetered fleet delivery',
        text: 'Fleet deliveries can be metered and tracked with invoices. Align that with provincial fuel-tax, reporting and safety requirements.',
      },
      {
        title: 'Generator refueling',
        text: 'Standby-generator diesel refills follow the 5–15 L per-order model. Outside Pakistan, check grade, storage, ventilation and local refueling rules.',
      },
      {
        title: 'App and web ordering',
        text: `Order on the web or the Android app (current build v${APP_VERSION}); both are built for Lahore/Pakistan. Outside Pakistan, treat them as information and contact us first.`,
      },
      {
        title: 'Payments, receipts and support',
        text: 'Pakistan supports cash on delivery or JazzCash, Easypaisa, NayaPay and Raast transfers with a QR/barcode invoice. Canadian payment, tax and receipt norms differ — confirm locally.',
      },
    ],
    checklist: [
      'Confirm fuel grade and vehicle/generator requirement.',
      'Check quantity (5–15 L) and the exact address.',
      'Verify provincial licensing, insurance and transport rules.',
    ],
  },
  {
    slug: 'australia',
    name: 'Australia',
    shortName: 'Australia',
    region: 'Pacific',
    flag: '🇦🇺',
    intro:
      'A wide, geographically dispersed market with strong card payments, strict fuel-quality standards and a large generator/fleet base. This guide explains Zyphuel’s model for international comparison.',
    language: 'English is the default; the Zyphuel website and app are in English.',
    payments: 'Cards and mobile wallets are common; cash is accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
    features: [
      {
        title: 'Doorstep fuel delivery',
        text: 'Zyphuel delivers metered petrol or diesel to the door, 5–15 L per order, with a QR/barcode invoice. Australian fuel delivery is regulated and often requires licensed operators — check local rules and insurance.',
      },
      {
        title: 'Emergency / roadside delivery',
        text: 'Emergency top-ups depend on the nearest dispatch unit. Roadside-assistance cover, insurer rules and state transport requirements vary — verify them first.',
      },
      {
        title: 'Automated / telemetered fleet delivery',
        text: 'Fleet orders can be metered, tracked and invoiced. Reconcile that with local fuel-tax, reporting and safety obligations.',
      },
      {
        title: 'Generator refueling',
        text: 'Standby-generator diesel refills use the 5–15 L per-order model. Outside Pakistan, check grade, storage, ventilation and local refueling rules.',
      },
      {
        title: 'App and web ordering',
        text: `Order via the web or the Android app (current build v${APP_VERSION}); both target Lahore/Pakistan. Outside Pakistan, use them for information and contact us.`,
      },
      {
        title: 'Payments, receipts and support',
        text: 'Pakistan supports cash on delivery or JazzCash, Easypaisa, NayaPay and Raast transfers with a QR/barcode invoice. Australian payment, tax and receipt norms differ — confirm locally.',
      },
    ],
    checklist: [
      'Confirm fuel grade and vehicle/generator fit.',
      'Check quantity (5–15 L) and delivery address.',
      'Verify operator licensing, insurance and state/territory rules.',
    ],
  },
  {
    slug: 'germany',
    name: 'Germany',
    shortName: 'Germany',
    region: 'Europe',
    flag: '🇩🇪',
    intro:
      'A dense, regulated market with strong card/SEPA payment habits, strict fuel-quality rules and a large industrial generator base. This guide sets out Zyphuel’s model for an international audience.',
    language: 'German and English are widely used; the Zyphuel website and app are in English.',
    payments: 'Card and SEPA/online transfers are common; cash is still used in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
    features: [
      {
        title: 'Doorstep fuel delivery',
        text: 'Zyphuel’s model is metered fuel at the door, 5–15 L per order, with a QR/barcode invoice. German fuel delivery is tightly regulated — check operator licensing, insurance and vehicle/transport rules.',
      },
      {
        title: 'Emergency / roadside delivery',
        text: 'Emergency top-ups depend on the nearest dispatch unit. Roadside-assistance cover, insurance and local emergency rules differ — verify before an emergency.',
      },
      {
        title: 'Automated / telemetered fleet delivery',
        text: 'Fleet deliveries can be metered and tracked with invoices. Align that with German fuel-tax, reporting and safety requirements.',
      },
      {
        title: 'Generator refueling',
        text: 'Standby-generator diesel refills follow the 5–15 L per-order model. Outside Pakistan, check grade, storage, ventilation and local refueling/permit rules.',
      },
      {
        title: 'App and web ordering',
        text: `Order on the web or the Android app (current build v${APP_VERSION}); both are built for Lahore/Pakistan. Outside Pakistan, treat them as information and contact us first.`,
      },
      {
        title: 'Payments, receipts and support',
        text: 'Pakistan supports cash on delivery or JazzCash, Easypaisa, NayaPay and Raast transfers with a QR/barcode invoice. German payment, tax and receipt norms differ — confirm locally.',
      },
    ],
    checklist: [
      'Confirm fuel grade and vehicle/generator requirement.',
      'Check quantity (5–15 L) and the exact address.',
      'Verify licensing, insurance and local fuel-delivery rules.',
    ],
  },
  {
    slug: 'qatar',
    name: 'Qatar',
    shortName: 'Qatar',
    region: 'Gulf',
    flag: '🇶🇦',
    intro:
      'A high-income, expat-heavy market with strong mobile-wallet use and a fuel retail sector led by licensed suppliers. This guide explains Zyphuel’s model so international readers can compare it honestly.',
    language: 'Arabic and English are widely used; the Zyphuel website and app are in English.',
    payments: 'Card and mobile wallet payments are common; cash is accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
    features: [
      {
        title: 'Doorstep fuel delivery',
        text: 'Zyphuel delivers metered petrol or diesel to the door, 5–15 L per order, with a QR/barcode invoice. Fuel retail in Qatar is supplier-led and regulated — check operator licensing, insurance and logistics before relying on any doorstep provider.',
      },
      {
        title: 'Emergency / roadside delivery',
        text: 'Emergency top-ups follow the same metered model where a dispatch unit can reach you. Roadside-assistance cover, insurer positions and road rules differ — verify them before an emergency.',
      },
      {
        title: 'Automated / telemetered fleet delivery',
        text: 'Fleet orders can be metered, tracked and invoiced. Align that with local fuel-tax, reporting and safety requirements.',
      },
      {
        title: 'Generator refueling',
        text: 'Standby-generator diesel refills use the 5–15 L per-order model. Outside Pakistan, check grade, storage, ventilation and any local refueling permits.',
      },
      {
        title: 'App and web ordering',
        text: `Order via the web or the Android app (current build v${APP_VERSION}); both target Lahore/Pakistan. Outside Pakistan, use them for information first and contact us.`,
      },
      {
        title: 'Payments, receipts and support',
        text: 'Pakistan supports cash on delivery or JazzCash, Easypaisa, NayaPay and Raast transfers with a QR/barcode invoice. Local payment, tax and receipt norms differ — confirm with the provider.',
      },
    ],
    checklist: [
      'Confirm fuel grade and vehicle/generator fit.',
      'Check quantity (5–15 L) and the exact address.',
      'Verify operator licensing, insurance and transport rules.',
    ],
  },
  {
    slug: 'kuwait',
    name: 'Kuwait',
    shortName: 'Kuwait',
    region: 'Gulf',
    flag: '🇰🇼',
    intro:
      'A high-income market with a large expatriate workforce and a licensed, supplier-led fuel sector. This guide sets out Zyphuel’s model for an international audience.',
    language: 'Arabic and English are widely used; the Zyphuel website and app are in English.',
    payments: 'Card and mobile wallet payments are common; cash is accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
    features: [
      {
        title: 'Doorstep fuel delivery',
        text: 'Zyphuel’s model is metered fuel at the door, 5–15 L per order, with a QR/barcode invoice. Kuwait’s fuel market is licensed and supplier-led — check licensing, insurance and carrier rules.',
      },
      {
        title: 'Emergency / roadside delivery',
        text: 'Emergency top-ups depend on the nearest dispatch unit. Roadside-assistance cover, insurance and road rules vary — verify them before you need them.',
      },
      {
        title: 'Automated / telemetered fleet delivery',
        text: 'Fleet deliveries can be metered and tracked with invoices. Reconcile that with local fuel-tax, reporting and safety obligations.',
      },
      {
        title: 'Generator refueling',
        text: 'Standby-generator diesel refills follow the 5–15 L per-order model. Outside Pakistan, check grade, storage, ventilation and local refueling rules.',
      },
      {
        title: 'App and web ordering',
        text: `Order on the web or the Android app (current build v${APP_VERSION}); both are built for Lahore/Pakistan. Outside Pakistan, treat them as information and contact us first.`,
      },
      {
        title: 'Payments, receipts and support',
        text: 'Pakistan offers cash on delivery or JazzCash, Easypaisa, NayaPay and Raast transfers with a QR/barcode invoice. Local payment and receipt norms differ — confirm locally.',
      },
    ],
    checklist: [
      'Confirm fuel grade and vehicle/generator requirement.',
      'Check quantity (5–15 L) and delivery address.',
      'Verify licensing, insurance and transport rules.',
    ],
  },
  {
    slug: 'oman',
    name: 'Oman',
    shortName: 'Oman',
    region: 'Gulf',
    flag: '🇴🇲',
    intro:
      'A growing economy with a mixed expat population and a licensed fuel retail sector. This guide helps international readers understand Zyphuel’s model and what to compare locally.',
    language: 'Arabic and English are widely used; the Zyphuel website and app are in English.',
    payments: 'Card and mobile wallet payments are common; cash is accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
    features: [
      {
        title: 'Doorstep fuel delivery',
        text: 'Zyphuel delivers metered petrol or diesel to the door, 5–15 L per order, with a QR/barcode invoice. Oman’s fuel retail is licensed and supplier-led — check operator licensing, insurance and logistics.',
      },
      {
        title: 'Emergency / roadside delivery',
        text: 'Emergency top-ups depend on the nearest dispatch unit. Roadside-assistance cover, insurance and local road rules differ — verify before an emergency.',
      },
      {
        title: 'Automated / telemetered fleet delivery',
        text: 'Fleet orders can be metered, tracked and invoiced. Align that with local fuel-tax, reporting and safety requirements.',
      },
      {
        title: 'Generator refueling',
        text: 'Standby-generator diesel refills use the 5–15 L per-order model. Outside Pakistan, check grade, storage, ventilation and local refueling/permit rules.',
      },
      {
        title: 'App and web ordering',
        text: `Order via the web or the Android app (current build v${APP_VERSION}); both target Lahore/Pakistan. Outside Pakistan, use them for information and contact us.`,
      },
      {
        title: 'Payments, receipts and support',
        text: 'Pakistan supports cash on delivery or JazzCash, Easypaisa, NayaPay and Raast transfers with a QR/barcode invoice. Local payment, tax and receipt norms differ — confirm locally.',
      },
    ],
    checklist: [
      'Confirm fuel grade and vehicle/generator fit.',
      'Check quantity (5–15 L) and the exact address.',
      'Verify licensing, insurance and transport rules.',
    ],
  },
  {
    slug: 'bahrain',
    name: 'Bahrain',
    shortName: 'Bahrain',
    region: 'Gulf',
    flag: '🇧🇭',
    intro:
      'A small, densely populated island market with a large expatriate community and a licensed fuel sector. This guide explains Zyphuel’s model for international comparison.',
    language: 'Arabic and English are widely used; the Zyphuel website and app are in English.',
    payments: 'Card and mobile wallet payments are common; cash is accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
    features: [
      {
        title: 'Doorstep fuel delivery',
        text: 'Zyphuel’s model is metered fuel at the door, 5–15 L per order, with a QR/barcode invoice. Bahrain’s fuel retail is licensed and supplier-led — check licensing, insurance and transport rules.',
      },
      {
        title: 'Emergency / roadside delivery',
        text: 'Emergency top-ups depend on the nearest dispatch unit. Roadside-assistance cover, insurance and island road/ferry logistics differ — verify them first.',
      },
      {
        title: 'Automated / telemetered fleet delivery',
        text: 'Fleet deliveries can be metered and tracked with invoices. Reconcile that with local fuel-tax, reporting and safety requirements.',
      },
      {
        title: 'Generator refueling',
        text: 'Standby-generator diesel refills follow the 5–15 L per-order model. Outside Pakistan, check grade, storage, ventilation and local refueling rules.',
      },
      {
        title: 'App and web ordering',
        text: `Order via the web or the Android app (current build v${APP_VERSION}); both are built for Lahore/Pakistan. Outside Pakistan, treat them as information and contact us.`,
      },
      {
        title: 'Payments, receipts and support',
        text: 'Pakistan offers cash on delivery or JazzCash, Easypaisa, NayaPay and Raast transfers with a QR/barcode invoice. Local payment and receipt norms differ — confirm with the provider.',
      },
    ],
    checklist: [
      'Confirm fuel grade and vehicle/generator fit.',
      'Check quantity (5–15 L) and the exact address.',
      'Verify licensing, insurance and transport/ferry rules.',
    ],
  },
  {
    slug: 'ireland',
    name: 'Ireland',
    shortName: 'Ireland',
    region: 'Europe',
    flag: '🇮🇪',
    intro:
      'A small, English-speaking market with strong card payments and a forecourt-led fuel retail sector. This guide explains Zyphuel’s model for an international audience.',
    language: 'English is the default; the Zyphuel website and app are in English.',
    payments: 'Contactless cards and mobile wallets are standard; cash is accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
    features: [
      {
        title: 'Doorstep fuel delivery',
        text: 'Zyphuel delivers metered petrol or diesel to the door, 5–15 L per order, with a QR/barcode invoice. Irish fuel retail is forecourt-led and delivery is a specialist, regulated activity — check licensing and insurance.',
      },
      {
        title: 'Emergency / roadside delivery',
        text: 'Emergency top-ups depend on the nearest dispatch unit. Roadside-assistance cover, insurance and local emergency rules differ — verify before an emergency.',
      },
      {
        title: 'Automated / telemetered fleet delivery',
        text: 'Fleet orders can be metered and tracked with invoices. Align that with Irish fuel-tax, reporting and safety requirements.',
      },
      {
        title: 'Generator refueling',
        text: 'Standby-generator diesel refills use the 5–15 L per-order model. Outside Pakistan, check grade, storage, ventilation and local refueling rules.',
      },
      {
        title: 'App and web ordering',
        text: `Order on the web or the Android app (current build v${APP_VERSION}); both target Lahore/Pakistan. Outside Pakistan, use them for information first and contact us.`,
      },
      {
        title: 'Payments, receipts and support',
        text: 'Pakistan supports cash on delivery or JazzCash, Easypaisa, NayaPay and Raast transfers with a QR/barcode invoice. Irish payment, tax and receipt norms differ — confirm locally.',
      },
    ],
    checklist: [
      'Confirm fuel grade and vehicle/generator fit.',
      'Check quantity (5–15 L) and delivery address.',
      'Verify operator licensing, insurance and local rules.',
    ],
  },
  {
    slug: 'netherlands',
    name: 'Netherlands',
    shortName: 'Netherlands',
    region: 'Europe',
    flag: '🇳🇱',
    intro:
      'A dense, highly connected market with strong card/SEPA payment habits and strict environmental and safety rules. This guide sets out Zyphuel’s model for international comparison.',
    language: 'Dutch and English are widely used; the Zyphuel website and app are in English.',
    payments: 'Card and SEPA/online transfers are common; mobile wallets are used; cash is accepted in some places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
    features: [
      {
        title: 'Doorstep fuel delivery',
        text: 'Zyphuel’s model is metered fuel at the door, 5–15 L per order, with a QR/barcode invoice. Dutch fuel delivery is tightly regulated — check operator licensing, insurance and vehicle/transport rules.',
      },
      {
        title: 'Emergency / roadside delivery',
        text: 'Emergency top-ups depend on the nearest dispatch unit. Roadside-assistance cover, insurance and local emergency rules differ — verify them first.',
      },
      {
        title: 'Automated / telemetered fleet delivery',
        text: 'Fleet deliveries can be metered and tracked with invoices. Align that with Dutch fuel-tax, reporting and safety obligations.',
      },
      {
        title: 'Generator refueling',
        text: 'Standby-generator diesel refills follow the 5–15 L per-order model. Outside Pakistan, check grade, storage, ventilation and local refueling/permit rules.',
      },
      {
        title: 'App and web ordering',
        text: `Order via the web or the Android app (current build v${APP_VERSION}); both target Lahore/Pakistan. Outside Pakistan, use them for information and contact us.`,
      },
      {
        title: 'Payments, receipts and support',
        text: 'Pakistan offers cash on delivery or JazzCash, Easypaisa, NayaPay and Raast transfers with a QR/barcode invoice. Dutch payment, tax and receipt norms differ — confirm locally.',
      },
    ],
    checklist: [
      'Confirm fuel grade and vehicle/generator fit.',
      'Check quantity (5–15 L) and the exact address.',
      'Verify licensing, insurance and local fuel-delivery rules.',
    ],
  },
  {
    slug: 'new-zealand',
    name: 'New Zealand',
    shortName: 'New Zealand',
    region: 'Pacific',
    flag: '🇳🇿',
    intro:
      'A geographically dispersed market with strong card payments and a forecourt-led fuel sector. This guide helps international readers understand Zyphuel’s model and what to compare locally.',
    language: 'English is the default; the Zyphuel website and app are in English.',
    payments: 'Cards and mobile wallets are common; cash is accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
    features: [
      {
        title: 'Doorstep fuel delivery',
        text: 'Zyphuel delivers metered petrol or diesel to the door, 5–15 L per order, with a QR/barcode invoice. NZ fuel retail is forecourt-led and delivery is regulated — check licensing, insurance and transport rules.',
      },
      {
        title: 'Emergency / roadside delivery',
        text: 'Emergency top-ups depend on the nearest dispatch unit. Roadside-assistance cover, insurance and local road/weather rules differ — verify before an emergency.',
      },
      {
        title: 'Automated / telemetered fleet delivery',
        text: 'Fleet orders can be metered, tracked and invoiced. Reconcile that with local fuel-tax, reporting and safety requirements.',
      },
      {
        title: 'Generator refueling',
        text: 'Standby-generator diesel refills use the 5–15 L per-order model. Outside Pakistan, check grade, storage, ventilation and local refueling rules.',
      },
      {
        title: 'App and web ordering',
        text: `Order on the web or the Android app (current build v${APP_VERSION}); both are built for Lahore/Pakistan. Outside Pakistan, treat them as information and contact us first.`,
      },
      {
        title: 'Payments, receipts and support',
        text: 'Pakistan supports cash on delivery or JazzCash, Easypaisa, NayaPay and Raast transfers with a QR/barcode invoice. Local payment, tax and receipt norms differ — confirm with the provider.',
      },
    ],
    checklist: [
      'Confirm fuel grade and vehicle/generator fit.',
      'Check quantity (5–15 L) and the exact address.',
      'Verify licensing, insurance and regional transport rules.',
    ],
  },
...EXTRA_COUNTRIES,
  ...WORLD_COUNTRIES,
]

export const GLOBAL_FAQS = [
  {
    q: 'Does Zyphuel deliver in these countries?',
    a: 'No. Zyphuel’s physical operations are in Lahore, Pakistan. These guides explain the service model for an international audience and are not a promise of delivery in any other country.',
  },
  {
    q: 'Can I use the Zyphuel app outside Pakistan?',
    a: `The app and web order flow are built for Pakistan/Lahore addresses. Current app build is v${APP_VERSION}. If you are outside Pakistan, contact us before relying on them.`,
  },
  {
    q: 'Which payment methods do you accept?',
    a: 'In Pakistan, cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers, with a QR/barcode invoice. Payment and receipt rules differ in other countries.',
  },
  {
    q: 'How much fuel can I order?',
    a: '5 to 15 litres per order, in 1-litre steps, with a 5 L minimum and 15 L maximum. There is no jerrycan or loose-container supply.',
  },
]

export function globalFaqSchema() {
  return {
    '@type': 'FAQPage',
    '@id': 'https://zyphuel.netlify.app/global/#faq',
    mainEntity: GLOBAL_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }
}
