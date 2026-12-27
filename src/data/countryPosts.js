/**
 * Country blog content (Phase 3 pilot).
 *
 * One source for the country blog page and the prerenderer. Each post has a
 * country slug, a kind ('article' or 'sub-article'), sections and FAQs.
 *
 * Scope: Zyphuel operates in Lahore, Pakistan. These posts explain the model
 * for an international audience and do not claim delivery in the country.
 */

import { APP_VERSION } from './appVersion.js'
import { EXTRA_COUNTRY_POSTS } from './extraCountryPosts.js'
import { WORLD_COUNTRY_POSTS } from './worldPosts.js'

const MANUAL_COUNTRY_POSTS = [
  {
    country: 'uae',
    slug: 'fuel-delivery-uae-model',
    title: 'Fuel Delivery in the UAE: How Zyphuel’s Model Works',
    excerpt:
      'A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in the UAE.',
    kind: 'article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'The model in one paragraph',
        body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
      },
      {
        heading: 'How an order moves',
        body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
      },
      {
        heading: 'What is different in the UAE',
        body: 'Doorstep fuel is a niche, often regulated and supplier-led activity in the UAE. Licensing, insurance, transport and site-access rules can differ from Pakistan, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in the UAE. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.',
      },
      {
        heading: 'A practical checklist',
        body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport rules; and clarify payment/receipt norms and any local tax or invoicing requirements. If any answer is unclear, ask before you commit.',
      },
    ],
    faqs: [
      {
        q: 'Does Zyphuel deliver fuel in the UAE?',
        a: 'No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in the UAE.',
      },
      {
        q: 'How much fuel can I order?',
        a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
      },
      {
        q: 'Which fuels are supported?',
        a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
      },
    ],
  },
  {
    country: 'uae',
    slug: 'generator-diesel-refill-uae',
    title: 'Generator Diesel Refill in the UAE: Sizing, Storage and Delivery',
    excerpt:
      'A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in the UAE.',
    kind: 'article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'Why generator fuel needs its own checklist',
        body: 'A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in a market like the UAE, where site rules and supplier licensing can be specific.',
      },
      {
        heading: 'Sizing and consumption',
        body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately. For commercial sites, a recurring refit plan can be more sensible than one-off emergency calls.',
      },
      {
        heading: 'Storage, ventilation and safety',
        body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Before any delivery, confirm site access, safety controls and any permitting requirements with the site and the local supplier.',
      },
      {
        heading: 'Delivery mechanics and local checks',
        body: 'A metered delivery records the dispensed litres and issues a QR/barcode invoice. In the UAE, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation and keep the invoice with your maintenance records.',
      },
    ],
    faqs: [
      {
        q: 'Can I order 5 litres of generator diesel?',
        a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges and site requirements may differ.',
      },
      {
        q: 'Does Zyphuel refuel generators in the UAE?',
        a: 'No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.',
      },
      {
        q: 'What should I check before a generator delivery?',
        a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
      },
    ],
  },
  {
    country: 'uae',
    slug: 'app-payments-receipts-uae',
    title: 'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
    excerpt:
      'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
    kind: 'article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'The app and web flow',
        body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
      },
      {
        heading: 'Payments and receipts in Pakistan',
        body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported. Keep the invoice with your records for reconciliation.',
      },
      {
        heading: 'What changes when you are outside Pakistan',
        body: 'Payment rails, receipt/tax rules and app-store/regional availability differ by country. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible before relying on the app or an order.',
      },
      {
        heading: 'Practical tips',
        body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements. These small checks prevent most delivery and reconciliation surprises.',
      },
    ],
    faqs: [
      {
        q: 'Can I use the Zyphuel app outside Pakistan?',
        a: 'The app and web flow are built for Pakistan/Lahore orders. Contact us first if you are outside Pakistan; do not assume the order flow will work there.',
      },
      {
        q: 'What payment methods are accepted?',
        a: 'In Pakistan: cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers. Local payment methods differ elsewhere.',
      },
      {
        q: 'Will I get a receipt?',
        a: 'Yes — a metered delivery includes a QR/barcode invoice in the Pakistan model. Receipt/tax norms vary by country.',
      },
    ],
  },
  {
    country: 'uae',
    slug: 'emergency-fuel-prep-uae',
    title: 'Emergency Fuel Top-Up: Prepare Before You Need It',
    excerpt:
      'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
    kind: 'sub-article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'Before the emergency',
        body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply. A little preparation turns a chaotic call into a dispatch.',
      },
      {
        heading: 'What to say when you call',
        body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process and use this model only as a comparison.',
      },
      {
        heading: 'What to expect',
        body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules. Confirm cover and local law before an emergency.',
      },
    ],
    faqs: [
      {
        q: 'How quickly can I get an emergency top-up?',
        a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
      },
      {
        q: 'Does Zyphuel provide emergency service in the UAE?',
        a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
      },
    ],
  },
  {
    country: 'uae',
    slug: 'fleet-telemetry-reconciliation-uae',
    title: 'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
    excerpt:
      'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
    kind: 'sub-article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'Why metering and reconciliation matter',
        body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
      },
      {
        heading: 'How metered delivery works',
        body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Dispatch records and delivery notes can support reconciliation. Ask how meter calibration, data access and reporting work before signing up.',
      },
      {
        heading: 'What to ask a provider',
        body: 'Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In the UAE, align these with local fuel-tax, safety and site requirements.',
      },
    ],
    faqs: [
      {
        q: 'Is metered delivery available for fleets?',
        a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
      },
      {
        q: 'Does Zyphuel operate fleets in the UAE?',
        a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
      },
    ],
  },
  {
    country: 'saudi-arabia',
    slug: 'fuel-delivery-saudi-model',
    title: 'Fuel Delivery in Saudi Arabia: How Zyphuel’s Model Works',
    excerpt:
      'A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in Saudi Arabia.',
    kind: 'article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'The model in one paragraph',
        body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
      },
      {
        heading: 'How an order moves',
        body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
      },
      {
        heading: 'What is different in Saudi Arabia',
        body: 'Fuel retail in Saudi Arabia is supplier-led and regulated, with its own licensing, insurance and transport expectations. Doorstep delivery is not a universal service, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in Saudi Arabia. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.',
      },
      {
        heading: 'A practical checklist',
        body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport rules; and clarify payment/receipt norms and any local tax or invoicing requirements. If any answer is unclear, ask before you commit.',
      },
    ],
    faqs: [
      {
        q: 'Does Zyphuel deliver fuel in Saudi Arabia?',
        a: 'No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in Saudi Arabia.',
      },
      {
        q: 'How much fuel can I order?',
        a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
      },
      {
        q: 'Which fuels are supported?',
        a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
      },
    ],
  },
  {
    country: 'saudi-arabia',
    slug: 'generator-diesel-refill-saudi',
    title: 'Generator Diesel Refill in Saudi Arabia: Sizing, Storage and Delivery',
    excerpt:
      'A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in Saudi Arabia.',
    kind: 'article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'Why generator fuel needs its own checklist',
        body: 'A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in a market like Saudi Arabia, where site rules and supplier licensing can be specific.',
      },
      {
        heading: 'Sizing and consumption',
        body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately. For commercial sites, a recurring refill plan can be more sensible than one-off emergency calls.',
      },
      {
        heading: 'Storage, ventilation and safety',
        body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Before any delivery, confirm site access, safety controls and any permitting requirements with the site and the local supplier.',
      },
      {
        heading: 'Delivery mechanics and local checks',
        body: 'A metered delivery records the dispensed litres and issues a QR/barcode invoice. In Saudi Arabia, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation and keep the invoice with your maintenance records.',
      },
    ],
    faqs: [
      {
        q: 'Can I order 5 litres of generator diesel?',
        a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges and site requirements may differ.',
      },
      {
        q: 'Does Zyphuel refuel generators in Saudi Arabia?',
        a: 'No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.',
      },
      {
        q: 'What should I check before a generator delivery?',
        a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
      },
    ],
  },
  {
    country: 'saudi-arabia',
    slug: 'app-payments-receipts-saudi',
    title: 'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
    excerpt:
      'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
    kind: 'article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'The app and web flow',
        body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
      },
      {
        heading: 'Payments and receipts in Pakistan',
        body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported. Keep the invoice with your records for reconciliation.',
      },
      {
        heading: 'What changes when you are outside Pakistan',
        body: 'Payment rails, receipt/tax rules and app-store/regional availability differ by country. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible before relying on the app or an order.',
      },
      {
        heading: 'Practical tips',
        body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements. These small checks prevent most delivery and reconciliation surprises.',
      },
    ],
    faqs: [
      {
        q: 'Can I use the Zyphuel app outside Pakistan?',
        a: 'The app and web flow are built for Pakistan/Lahore orders. Contact us first if you are outside Pakistan; do not assume the order flow will work there.',
      },
      {
        q: 'What payment methods are accepted?',
        a: 'In Pakistan: cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers. Local payment methods differ elsewhere.',
      },
      {
        q: 'Will I get a receipt?',
        a: 'Yes — a metered delivery includes a QR/barcode invoice in the Pakistan model. Receipt/tax norms vary by country.',
      },
    ],
  },
  {
    country: 'saudi-arabia',
    slug: 'emergency-fuel-prep-saudi',
    title: 'Emergency Fuel Top-Up: Prepare Before You Need It',
    excerpt:
      'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
    kind: 'sub-article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'Before the emergency',
        body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply. A little preparation turns a chaotic call into a dispatch.',
      },
      {
        heading: 'What to say when you call',
        body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process and use this model only as a comparison.',
      },
      {
        heading: 'What to expect',
        body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules. Confirm cover and local law before an emergency.',
      },
    ],
    faqs: [
      {
        q: 'How quickly can I get an emergency top-up?',
        a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
      },
      {
        q: 'Does Zyphuel provide emergency service in Saudi Arabia?',
        a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
      },
    ],
  },
  {
    country: 'saudi-arabia',
    slug: 'fleet-telemetry-reconciliation-saudi',
    title: 'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
    excerpt:
      'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
    kind: 'sub-article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'Why metering and reconciliation matter',
        body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
      },
      {
        heading: 'How metered delivery works',
        body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Dispatch records and delivery notes can support reconciliation. Ask how meter calibration, data access and reporting work before signing up.',
      },
      {
        heading: 'What to ask a provider',
        body: 'Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In Saudi Arabia, align these with local fuel-tax, safety and site requirements.',
      },
    ],
    faqs: [
      {
        q: 'Is metered delivery available for fleets?',
        a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
      },
      {
        q: 'Does Zyphuel operate fleets in Saudi Arabia?',
        a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
      },
    ],
  },
  {
    country: 'united-kingdom',
    slug: 'fuel-delivery-uk-model',
    title: 'Fuel Delivery in the UK: How Zyphuel’s Model Works',
    excerpt:
      'A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in the UK.',
    kind: 'article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'The model in one paragraph',
        body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
      },
      {
        heading: 'How an order moves',
        body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
      },
      {
        heading: 'What is different in the UK',
        body: 'UK fuel retail is forecourt-led and delivery is a specialist, regulated activity. Licensing, insurance, vehicle/transport and site-access rules can differ from Pakistan, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in the UK. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.',
      },
      {
        heading: 'A practical checklist',
        body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport rules; and clarify payment/receipt norms and any local tax or invoicing requirements. If any answer is unclear, ask before you commit.',
      },
    ],
    faqs: [
      {
        q: 'Does Zyphuel deliver fuel in the UK?',
        a: 'No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in the UK.',
      },
      {
        q: 'How much fuel can I order?',
        a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
      },
      {
        q: 'Which fuels are supported?',
        a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
      },
    ],
  },
  {
    country: 'united-kingdom',
    slug: 'generator-diesel-refill-uk',
    title: 'Generator Diesel Refill in the UK: Sizing, Storage and Delivery',
    excerpt:
      'A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in the UK.',
    kind: 'article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'Why generator fuel needs its own checklist',
        body: 'A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in a market like the UK, where site rules and supplier licensing can be specific.',
      },
      {
        heading: 'Sizing and consumption',
        body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately. For commercial sites, a recurring refill plan can be more sensible than one-off emergency calls.',
      },
      {
        heading: 'Storage, ventilation and safety',
        body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Before any delivery, confirm site access, safety controls and any permitting requirements with the site and the local supplier.',
      },
      {
        heading: 'Delivery mechanics and local checks',
        body: 'A metered delivery records the dispensed litres and issues a QR/barcode invoice. In the UK, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation and keep the invoice with your maintenance records.',
      },
    ],
    faqs: [
      {
        q: 'Can I order 5 litres of generator diesel?',
        a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges and site requirements may differ.',
      },
      {
        q: 'Does Zyphuel refuel generators in the UK?',
        a: 'No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.',
      },
      {
        q: 'What should I check before a generator delivery?',
        a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
      },
    ],
  },
  {
    country: 'united-kingdom',
    slug: 'app-payments-receipts-uk',
    title: 'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
    excerpt:
      'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
    kind: 'article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'The app and web flow',
        body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
      },
      {
        heading: 'Payments and receipts in Pakistan',
        body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported. Keep the invoice with your records for reconciliation.',
      },
      {
        heading: 'What changes when you are outside Pakistan',
        body: 'Payment rails, receipt/tax rules and app-store/regional availability differ by country. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible before relying on the app or an order.',
      },
      {
        heading: 'Practical tips',
        body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements. These small checks prevent most delivery and reconciliation surprises.',
      },
    ],
    faqs: [
      {
        q: 'Can I use the Zyphuel app outside Pakistan?',
        a: 'The app and web flow are built for Pakistan/Lahore orders. Contact us first if you are outside Pakistan; do not assume the order flow will work there.',
      },
      {
        q: 'What payment methods are accepted?',
        a: 'In Pakistan: cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers. Local payment methods differ elsewhere.',
      },
      {
        q: 'Will I get a receipt?',
        a: 'Yes — a metered delivery includes a QR/barcode invoice in the Pakistan model. Receipt/tax norms vary by country.',
      },
    ],
  },
  {
    country: 'united-kingdom',
    slug: 'emergency-fuel-prep-uk',
    title: 'Emergency Fuel Top-Up: Prepare Before You Need It',
    excerpt:
      'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
    kind: 'sub-article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'Before the emergency',
        body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply. A little preparation turns a chaotic call into a dispatch.',
      },
      {
        heading: 'What to say when you call',
        body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process and use this model only as a comparison.',
      },
      {
        heading: 'What to expect',
        body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules. Confirm cover and local law before an emergency.',
      },
    ],
    faqs: [
      {
        q: 'How quickly can I get an emergency top-up?',
        a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
      },
      {
        q: 'Does Zyphuel provide emergency service in the UK?',
        a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
      },
    ],
  },
  {
    country: 'united-kingdom',
    slug: 'fleet-telemetry-reconciliation-uk',
    title: 'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
    excerpt:
      'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
    kind: 'sub-article',
    dateModified: '2026-12-27',
    sections: [
      {
        heading: 'Why metering and reconciliation matter',
        body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
      },
      {
        heading: 'How metered delivery works',
        body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Dispatch records and delivery notes can support reconciliation. Ask how meter calibration, data access and reporting work before signing up.',
      },
      {
        heading: 'What to ask a provider',
        body: 'Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In the UK, align these with local fuel-tax, safety and site requirements.',
      },
    ],
    faqs: [
      {
        q: 'Is metered delivery available for fleets?',
        a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
      },
      {
              q: 'Does Zyphuel operate fleets in the UK?',
              a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
            },
          ],
        },
        {
          country: 'qatar',
          slug: 'fuel-delivery-qatar-model',
          title: 'Fuel Delivery in Qatar: How Zyphuel’s Model Works',
          excerpt:
            'A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in Qatar.',
          kind: 'article',
          dateModified: '2026-12-27',
          sections: [
            {
              heading: 'The model in one paragraph',
              body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
            },
            {
              heading: 'How an order moves',
              body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
            },
            {
              heading: 'What is different in Qatar',
              body: 'Fuel retail in Qatar is supplier-led and regulated, with licensing, insurance and transport expectations that can differ from Pakistan. Doorstep delivery is not a universal service, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in Qatar. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.',
            },
            {
              heading: 'A practical checklist',
              body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport rules; and clarify payment/receipt norms and any local tax or invoicing requirements. If any answer is unclear, ask before you commit.',
            },
          ],
          faqs: [
            {
              q: 'Does Zyphuel deliver fuel in Qatar?',
              a: 'No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in Qatar.',
            },
            {
              q: 'How much fuel can I order?',
              a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
            },
            {
              q: 'Which fuels are supported?',
              a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
            },
          ],
        },
        {
          country: 'qatar',
          slug: 'generator-diesel-refill-qatar',
          title: 'Generator Diesel Refill in Qatar: Sizing, Storage and Delivery',
          excerpt:
            'A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in Qatar.',
          kind: 'article',
          dateModified: '2026-12-27',
          sections: [
            {
              heading: 'Why generator fuel needs its own checklist',
              body: 'A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in a market like Qatar, where site rules and supplier licensing can be specific.',
            },
            {
              heading: 'Sizing and consumption',
              body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately. For commercial sites, a recurring refill plan can be more sensible than one-off emergency calls.',
            },
            {
              heading: 'Storage, ventilation and safety',
              body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Before any delivery, confirm site access, safety controls and any permitting requirements with the site and the local supplier.',
            },
            {
              heading: 'Delivery mechanics and local checks',
              body: 'A metered delivery records the dispensed litres and issues a QR/barcode invoice. In Qatar, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation and keep the invoice with your maintenance records.',
            },
          ],
          faqs: [
            {
              q: 'Can I order 5 litres of generator diesel?',
              a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges and site requirements may differ.',
            },
            {
              q: 'Does Zyphuel refuel generators in Qatar?',
              a: 'No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.',
            },
            {
              q: 'What should I check before a generator delivery?',
              a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
            },
          ],
        },
        {
          country: 'qatar',
          slug: 'app-payments-receipts-qatar',
          title: 'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
          excerpt:
            'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
          kind: 'article',
          dateModified: '2026-12-27',
          sections: [
            {
              heading: 'The app and web flow',
              body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
            },
            {
              heading: 'Payments and receipts in Pakistan',
              body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported. Keep the invoice with your records for reconciliation.',
            },
            {
              heading: 'What changes when you are outside Pakistan',
              body: 'Payment rails, receipt/tax rules and app-store/regional availability differ by country. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible before relying on the app or an order.',
            },
            {
              heading: 'Practical tips',
              body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements. These small checks prevent most delivery and reconciliation surprises.',
            },
          ],
          faqs: [
            {
              q: 'Can I use the Zyphuel app outside Pakistan?',
              a: 'The app and web flow are built for Pakistan/Lahore orders. Contact us first if you are outside Pakistan; do not assume the order flow will work there.',
            },
            {
              q: 'What payment methods are accepted?',
              a: 'In Pakistan: cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers. Local payment methods differ elsewhere.',
            },
            {
              q: 'Will I get a receipt?',
              a: 'Yes — a metered delivery includes a QR/barcode invoice in the Pakistan model. Receipt/tax norms vary by country.',
            },
          ],
        },
        {
          country: 'qatar',
          slug: 'emergency-fuel-prep-qatar',
          title: 'Emergency Fuel Top-Up: Prepare Before You Need It',
          excerpt:
            'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
          kind: 'sub-article',
          dateModified: '2026-12-27',
          sections: [
            {
              heading: 'Before the emergency',
              body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply. A little preparation turns a chaotic call into a dispatch.',
            },
            {
              heading: 'What to say when you call',
              body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process and use this model only as a comparison.',
            },
            {
              heading: 'What to expect',
              body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules. Confirm cover and local law before an emergency.',
            },
          ],
          faqs: [
            {
              q: 'How quickly can I get an emergency top-up?',
              a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
            },
            {
              q: 'Does Zyphuel provide emergency service in Qatar?',
              a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
            },
          ],
        },
        {
          country: 'qatar',
          slug: 'fleet-telemetry-reconciliation-qatar',
          title: 'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
          excerpt:
            'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
          kind: 'sub-article',
          dateModified: '2026-12-27',
          sections: [
            {
              heading: 'Why metering and reconciliation matter',
              body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
            },
            {
              heading: 'How metered delivery works',
              body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Dispatch records and delivery notes can support reconciliation. Ask how meter calibration, data access and reporting work before signing up.',
            },
            {
              heading: 'What to ask a provider',
              body: 'Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In Qatar, align these with local fuel-tax, safety and site requirements.',
            },
          ],
          faqs: [
            {
              q: 'Is metered delivery available for fleets?',
              a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
            },
            {
              q: 'Does Zyphuel operate fleets in Qatar?',
              a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
            },
          ],
        },
        {
          country: 'germany',
          slug: 'fuel-delivery-germany-model',
          title: 'Fuel Delivery in Germany: How Zyphuel’s Model Works',
          excerpt:
            'A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in Germany.',
          kind: 'article',
          dateModified: '2026-12-27',
          sections: [
            {
              heading: 'The model in one paragraph',
              body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
            },
            {
              heading: 'How an order moves',
              body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
            },
            {
              heading: 'What is different in Germany',
              body: 'German fuel delivery is tightly regulated, with operator licensing, insurance and transport expectations that can differ from Pakistan. Doorstep delivery is not a universal service, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in Germany. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.',
            },
            {
              heading: 'A practical checklist',
              body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport rules; and clarify payment/receipt norms and any local tax or invoicing requirements. If any answer is unclear, ask before you commit.',
            },
          ],
          faqs: [
            {
              q: 'Does Zyphuel deliver fuel in Germany?',
              a: 'No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in Germany.',
            },
            {
              q: 'How much fuel can I order?',
              a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
            },
            {
              q: 'Which fuels are supported?',
              a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
            },
          ],
        },
        {
          country: 'germany',
          slug: 'generator-diesel-refill-germany',
          title: 'Generator Diesel Refill in Germany: Sizing, Storage and Delivery',
          excerpt:
            'A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in Germany.',
          kind: 'article',
          dateModified: '2026-12-27',
          sections: [
            {
              heading: 'Why generator fuel needs its own checklist',
              body: 'A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in a market like Germany, where site rules and supplier licensing can be specific.',
            },
            {
              heading: 'Sizing and consumption',
              body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately. For commercial sites, a recurring refill plan can be more sensible than one-off emergency calls.',
            },
            {
              heading: 'Storage, ventilation and safety',
              body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Before any delivery, confirm site access, safety controls and any permitting requirements with the site and the local supplier.',
            },
            {
              heading: 'Delivery mechanics and local checks',
              body: 'A metered delivery records the dispensed litres and issues a QR/barcode invoice. In Germany, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation and keep the invoice with your maintenance records.',
            },
          ],
          faqs: [
            {
              q: 'Can I order 5 litres of generator diesel?',
              a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges and site requirements may differ.',
            },
            {
              q: 'Does Zyphuel refuel generators in Germany?',
              a: 'No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.',
            },
            {
              q: 'What should I check before a generator delivery?',
              a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
            },
          ],
        },
        {
          country: 'germany',
          slug: 'app-payments-receipts-germany',
          title: 'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
          excerpt:
            'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
          kind: 'article',
          dateModified: '2026-12-27',
          sections: [
            {
              heading: 'The app and web flow',
              body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
            },
            {
              heading: 'Payments and receipts in Pakistan',
              body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported. Keep the invoice with your records for reconciliation.',
            },
            {
              heading: 'What changes when you are outside Pakistan',
              body: 'Payment rails, receipt/tax rules and app-store/regional availability differ by country. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible before relying on the app or an order.',
            },
            {
              heading: 'Practical tips',
              body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements. These small checks prevent most delivery and reconciliation surprises.',
            },
          ],
          faqs: [
            {
              q: 'Can I use the Zyphuel app outside Pakistan?',
              a: 'The app and web flow are built for Pakistan/Lahore orders. Contact us first if you are outside Pakistan; do not assume the order flow will work there.',
            },
            {
              q: 'What payment methods are accepted?',
              a: 'In Pakistan: cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers. Local payment methods differ elsewhere.',
            },
            {
              q: 'Will I get a receipt?',
              a: 'Yes — a metered delivery includes a QR/barcode invoice in the Pakistan model. Receipt/tax norms vary by country.',
            },
          ],
        },
        {
          country: 'germany',
          slug: 'emergency-fuel-prep-germany',
          title: 'Emergency Fuel Top-Up: Prepare Before You Need It',
          excerpt:
            'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
          kind: 'sub-article',
          dateModified: '2026-12-27',
          sections: [
            {
              heading: 'Before the emergency',
              body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply. A little preparation turns a chaotic call into a dispatch.',
            },
            {
              heading: 'What to say when you call',
              body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process and use this model only as a comparison.',
            },
            {
              heading: 'What to expect',
              body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules. Confirm cover and local law before an emergency.',
            },
          ],
          faqs: [
            {
              q: 'How quickly can I get an emergency top-up?',
              a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
            },
            {
              q: 'Does Zyphuel provide emergency service in Germany?',
              a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
            },
          ],
        },
        {
          country: 'germany',
          slug: 'fleet-telemetry-reconciliation-germany',
          title: 'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
          excerpt:
            'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
          kind: 'sub-article',
          dateModified: '2026-12-27',
          sections: [
            {
              heading: 'Why metering and reconciliation matter',
              body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
            },
            {
              heading: 'How metered delivery works',
              body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Dispatch records and delivery notes can support reconciliation. Ask how meter calibration, data access and reporting work before signing up.',
            },
            {
              heading: 'What to ask a provider',
              body: 'Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In Germany, align these with local fuel-tax, safety and site requirements.',
            },
          ],
          faqs: [
            {
              q: 'Is metered delivery available for fleets?',
              a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
            },
            {
                    q: 'Does Zyphuel operate fleets in Germany?',
                    a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                  },
                ],
              },
              {
                country: 'canada',
                slug: 'fuel-delivery-canada-model',
                title: 'Fuel Delivery in Canada: How Zyphuel’s Model Works',
                excerpt:
                  'A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in Canada.',
                kind: 'article',
                dateModified: '2026-12-27',
                sections: [
                  {
                    heading: 'The model in one paragraph',
                    body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
                  },
                  {
                    heading: 'How an order moves',
                    body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
                  },
                  {
                    heading: 'What is different in Canada',
                    body: 'Canadian fuel retail is supplier- and province-led, with licensing, insurance, tax and transport expectations that can differ from Pakistan. Doorstep delivery is not a universal service, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in Canada. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.',
                  },
                  {
                    heading: 'A practical checklist',
                    body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport/tax rules; and clarify payment/receipt norms and any provincial requirements. If any answer is unclear, ask before you commit.',
                  },
                ],
                faqs: [
                  {
                    q: 'Does Zyphuel deliver fuel in Canada?',
                    a: 'No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in Canada.',
                  },
                  {
                    q: 'How much fuel can I order?',
                    a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
                  },
                  {
                    q: 'Which fuels are supported?',
                    a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
                  },
                ],
              },
              {
                country: 'canada',
                slug: 'generator-diesel-refill-canada',
                title: 'Generator Diesel Refill in Canada: Sizing, Storage and Delivery',
                excerpt:
                  'A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in Canada.',
                kind: 'article',
                dateModified: '2026-12-27',
                sections: [
                  {
                    heading: 'Why generator fuel needs its own checklist',
                    body: 'A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in a market like Canada, where site rules and supplier licensing can be specific.',
                  },
                  {
                    heading: 'Sizing and consumption',
                    body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately. For commercial sites, a recurring refill plan can be more sensible than one-off emergency calls.',
                  },
                  {
                    heading: 'Storage, ventilation and safety',
                    body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Before any delivery, confirm site access, safety controls and any permitting requirements with the site and the local supplier.',
                  },
                  {
                    heading: 'Delivery mechanics and local checks',
                    body: 'A metered delivery records the dispensed litres and issues a QR/barcode invoice. In Canada, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation and keep the invoice with your maintenance records.',
                  },
                ],
                faqs: [
                  {
                    q: 'Can I order 5 litres of generator diesel?',
                    a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges and site requirements may differ.',
                  },
                  {
                    q: 'Does Zyphuel refuel generators in Canada?',
                    a: 'No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.',
                  },
                  {
                    q: 'What should I check before a generator delivery?',
                    a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
                  },
                ],
              },
              {
                country: 'canada',
                slug: 'app-payments-receipts-canada',
                title: 'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
                excerpt:
                  'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
                kind: 'article',
                dateModified: '2026-12-27',
                sections: [
                  {
                    heading: 'The app and web flow',
                    body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
                  },
                  {
                    heading: 'Payments and receipts in Pakistan',
                    body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported. Keep the invoice with your records for reconciliation.',
                  },
                  {
                    heading: 'What changes when you are outside Pakistan',
                    body: 'Payment rails, receipt/tax rules and app-store/regional availability differ by country. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible before relying on the app or an order.',
                  },
                  {
                    heading: 'Practical tips',
                    body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements. These small checks prevent most delivery and reconciliation surprises.',
                  },
                ],
                faqs: [
                  {
                    q: 'Can I use the Zyphuel app outside Pakistan?',
                    a: 'The app and web flow are built for Pakistan/Lahore orders. Contact us first if you are outside Pakistan; do not assume the order flow will work there.',
                  },
                  {
                    q: 'What payment methods are accepted?',
                    a: 'In Pakistan: cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers. Local payment methods differ elsewhere.',
                  },
                  {
                    q: 'Will I get a receipt?',
                    a: 'Yes — a metered delivery includes a QR/barcode invoice in the Pakistan model. Receipt/tax norms vary by country.',
                  },
                ],
              },
              {
                country: 'canada',
                slug: 'emergency-fuel-prep-canada',
                title: 'Emergency Fuel Top-Up: Prepare Before You Need It',
                excerpt:
                  'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
                kind: 'sub-article',
                dateModified: '2026-12-27',
                sections: [
                  {
                    heading: 'Before the emergency',
                    body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply. A little preparation turns a chaotic call into a dispatch.',
                  },
                  {
                    heading: 'What to say when you call',
                    body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process and use this model only as a comparison.',
                  },
                  {
                    heading: 'What to expect',
                    body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules. Confirm cover and local law before an emergency.',
                  },
                ],
                faqs: [
                  {
                    q: 'How quickly can I get an emergency top-up?',
                    a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
                  },
                  {
                    q: 'Does Zyphuel provide emergency service in Canada?',
                    a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                  },
                ],
              },
              {
                country: 'canada',
                slug: 'fleet-telemetry-reconciliation-canada',
                title: 'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
                excerpt:
                  'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
                kind: 'sub-article',
                dateModified: '2026-12-27',
                sections: [
                  {
                    heading: 'Why metering and reconciliation matter',
                    body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
                  },
                  {
                    heading: 'How metered delivery works',
                    body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Dispatch records and delivery notes can support reconciliation. Ask how meter calibration, data access and reporting work before signing up.',
                  },
                  {
                    heading: 'What to ask a provider',
                    body: 'Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In Canada, align these with local fuel-tax, safety and site requirements.',
                  },
                ],
                faqs: [
                  {
                    q: 'Is metered delivery available for fleets?',
                    a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
                  },
                  {
                    q: 'Does Zyphuel operate fleets in Canada?',
                    a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                  },
                ],
              },
              {
                country: 'australia',
                slug: 'fuel-delivery-australia-model',
                title: 'Fuel Delivery in Australia: How Zyphuel’s Model Works',
                excerpt:
                  'A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in Australia.',
                kind: 'article',
                dateModified: '2026-12-27',
                sections: [
                  {
                    heading: 'The model in one paragraph',
                    body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
                  },
                  {
                    heading: 'How an order moves',
                    body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
                  },
                  {
                    heading: 'What is different in Australia',
                    body: 'Australian fuel retail is supplier-led and state/territory regulated, with licensing, insurance, tax and transport expectations that can differ from Pakistan. Doorstep delivery is not a universal service, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in Australia. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.',
                  },
                  {
                    heading: 'A practical checklist',
                    body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport/tax rules; and clarify payment/receipt norms and any state/territory requirements. If any answer is unclear, ask before you commit.',
                  },
                ],
                faqs: [
                  {
                    q: 'Does Zyphuel deliver fuel in Australia?',
                    a: 'No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in Australia.',
                  },
                  {
                    q: 'How much fuel can I order?',
                    a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
                  },
                  {
                    q: 'Which fuels are supported?',
                    a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
                  },
                ],
              },
              {
                country: 'australia',
                slug: 'generator-diesel-refill-australia',
                title: 'Generator Diesel Refill in Australia: Sizing, Storage and Delivery',
                excerpt:
                  'A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in Australia.',
                kind: 'article',
                dateModified: '2026-12-27',
                sections: [
                  {
                    heading: 'Why generator fuel needs its own checklist',
                    body: 'A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in a market like Australia, where site rules and supplier licensing can be specific.',
                  },
                  {
                    heading: 'Sizing and consumption',
                    body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately. For commercial sites, a recurring refill plan can be more sensible than one-off emergency calls.',
                  },
                  {
                    heading: 'Storage, ventilation and safety',
                    body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Before any delivery, confirm site access, safety controls and any permitting requirements with the site and the local supplier.',
                  },
                  {
                    heading: 'Delivery mechanics and local checks',
                    body: 'A metered delivery records the dispensed litres and issues a QR/barcode invoice. In Australia, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation and keep the invoice with your maintenance records.',
                  },
                ],
                faqs: [
                  {
                    q: 'Can I order 5 litres of generator diesel?',
                    a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges and site requirements may differ.',
                  },
                  {
                    q: 'Does Zyphuel refuel generators in Australia?',
                    a: 'No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.',
                  },
                  {
                    q: 'What should I check before a generator delivery?',
                    a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
                  },
                ],
              },
              {
                country: 'australia',
                slug: 'app-payments-receipts-australia',
                title: 'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
                excerpt:
                  'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
                kind: 'article',
                dateModified: '2026-12-27',
                sections: [
                  {
                    heading: 'The app and web flow',
                    body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
                  },
                  {
                    heading: 'Payments and receipts in Pakistan',
                    body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported. Keep the invoice with your records for reconciliation.',
                  },
                  {
                    heading: 'What changes when you are outside Pakistan',
                    body: 'Payment rails, receipt/tax rules and app-store/regional availability differ by country. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible before relying on the app or an order.',
                  },
                  {
                    heading: 'Practical tips',
                    body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements. These small checks prevent most delivery and reconciliation surprises.',
                  },
                ],
                faqs: [
                  {
                    q: 'Can I use the Zyphuel app outside Pakistan?',
                    a: 'The app and web flow are built for Pakistan/Lahore orders. Contact us first if you are outside Pakistan; do not assume the order flow will work there.',
                  },
                  {
                    q: 'What payment methods are accepted?',
                    a: 'In Pakistan: cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers. Local payment methods differ elsewhere.',
                  },
                  {
                    q: 'Will I get a receipt?',
                    a: 'Yes — a metered delivery includes a QR/barcode invoice in the Pakistan model. Receipt/tax norms vary by country.',
                  },
                ],
              },
              {
                country: 'australia',
                slug: 'emergency-fuel-prep-australia',
                title: 'Emergency Fuel Top-Up: Prepare Before You Need It',
                excerpt:
                  'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
                kind: 'sub-article',
                dateModified: '2026-12-27',
                sections: [
                  {
                    heading: 'Before the emergency',
                    body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply. A little preparation turns a chaotic call into a dispatch.',
                  },
                  {
                    heading: 'What to say when you call',
                    body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process and use this model only as a comparison.',
                  },
                  {
                    heading: 'What to expect',
                    body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules. Confirm cover and local law before an emergency.',
                  },
                ],
                faqs: [
                  {
                    q: 'How quickly can I get an emergency top-up?',
                    a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
                  },
                  {
                    q: 'Does Zyphuel provide emergency service in Australia?',
                    a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                  },
                ],
              },
              {
                country: 'australia',
                slug: 'fleet-telemetry-reconciliation-australia',
                title: 'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
                excerpt:
                  'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
                kind: 'sub-article',
                dateModified: '2026-12-27',
                sections: [
                  {
                    heading: 'Why metering and reconciliation matter',
                    body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
                  },
                  {
                    heading: 'How metered delivery works',
                    body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Dispatch records and delivery notes can support reconciliation. Ask how meter calibration, data access and reporting work before signing up.',
                  },
                  {
                    heading: 'What to ask a provider',
                    body: 'Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In Australia, align these with local fuel-tax, safety and site requirements.',
                  },
                ],
                faqs: [
                  {
                    q: 'Is metered delivery available for fleets?',
                    a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
                  },
                  {
                          q: 'Does Zyphuel operate fleets in Australia?',
                          a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                        },
                      ],
                    },
                    {
                      country: 'kuwait',
                      slug: 'fuel-delivery-kuwait-model',
                      title: 'Fuel Delivery in Kuwait: How Zyphuel’s Model Works',
                      excerpt:
                        'A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in Kuwait.',
                      kind: 'article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'The model in one paragraph',
                          body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
                        },
                        {
                          heading: 'How an order moves',
                          body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
                        },
                        {
                          heading: 'What is different in Kuwait',
                          body: 'Fuel retail in Kuwait is supplier-led and regulated, with licensing, insurance and transport expectations that can differ from Pakistan. Doorstep delivery is not a universal service, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in Kuwait. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.',
                        },
                        {
                          heading: 'A practical checklist',
                          body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport rules; and clarify payment/receipt norms and any local tax or invoicing requirements. If any answer is unclear, ask before you commit.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'Does Zyphuel deliver fuel in Kuwait?',
                          a: 'No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in Kuwait.',
                        },
                        {
                          q: 'How much fuel can I order?',
                          a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
                        },
                        {
                          q: 'Which fuels are supported?',
                          a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
                        },
                      ],
                    },
                    {
                      country: 'kuwait',
                      slug: 'generator-diesel-refill-kuwait',
                      title: 'Generator Diesel Refill in Kuwait: Sizing, Storage and Delivery',
                      excerpt:
                        'A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in Kuwait.',
                      kind: 'article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'Why generator fuel needs its own checklist',
                          body: 'A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in a market like Kuwait, where site rules and supplier licensing can be specific.',
                        },
                        {
                          heading: 'Sizing and consumption',
                          body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately. For commercial sites, a recurring refill plan can be more sensible than one-off emergency calls.',
                        },
                        {
                          heading: 'Storage, ventilation and safety',
                          body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Before any delivery, confirm site access, safety controls and any permitting requirements with the site and the local supplier.',
                        },
                        {
                          heading: 'Delivery mechanics and local checks',
                          body: 'A metered delivery records the dispensed litres and issues a QR/barcode invoice. In Kuwait, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation and keep the invoice with your maintenance records.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'Can I order 5 litres of generator diesel?',
                          a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges and site requirements may differ.',
                        },
                        {
                          q: 'Does Zyphuel refuel generators in Kuwait?',
                          a: 'No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.',
                        },
                        {
                          q: 'What should I check before a generator delivery?',
                          a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
                        },
                      ],
                    },
                    {
                      country: 'kuwait',
                      slug: 'app-payments-receipts-kuwait',
                      title: 'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
                      excerpt:
                        'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
                      kind: 'article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'The app and web flow',
                          body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
                        },
                        {
                          heading: 'Payments and receipts in Pakistan',
                          body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported. Keep the invoice with your records for reconciliation.',
                        },
                        {
                          heading: 'What changes when you are outside Pakistan',
                          body: 'Payment rails, receipt/tax rules and app-store/regional availability differ by country. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible before relying on the app or an order.',
                        },
                        {
                          heading: 'Practical tips',
                          body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements. These small checks prevent most delivery and reconciliation surprises.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'Can I use the Zyphuel app outside Pakistan?',
                          a: 'The app and web flow are built for Pakistan/Lahore orders. Contact us first if you are outside Pakistan; do not assume the order flow will work there.',
                        },
                        {
                          q: 'What payment methods are accepted?',
                          a: 'In Pakistan: cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers. Local payment methods differ elsewhere.',
                        },
                        {
                          q: 'Will I get a receipt?',
                          a: 'Yes — a metered delivery includes a QR/barcode invoice in the Pakistan model. Receipt/tax norms vary by country.',
                        },
                      ],
                    },
                    {
                      country: 'kuwait',
                      slug: 'emergency-fuel-prep-kuwait',
                      title: 'Emergency Fuel Top-Up: Prepare Before You Need It',
                      excerpt:
                        'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
                      kind: 'sub-article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'Before the emergency',
                          body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply. A little preparation turns a chaotic call into a dispatch.',
                        },
                        {
                          heading: 'What to say when you call',
                          body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process and use this model only as a comparison.',
                        },
                        {
                          heading: 'What to expect',
                          body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules. Confirm cover and local law before an emergency.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'How quickly can I get an emergency top-up?',
                          a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
                        },
                        {
                          q: 'Does Zyphuel provide emergency service in Kuwait?',
                          a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                        },
                      ],
                    },
                    {
                      country: 'kuwait',
                      slug: 'fleet-telemetry-reconciliation-kuwait',
                      title: 'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
                      excerpt:
                        'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
                      kind: 'sub-article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'Why metering and reconciliation matter',
                          body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
                        },
                        {
                          heading: 'How metered delivery works',
                          body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Dispatch records and delivery notes can support reconciliation. Ask how meter calibration, data access and reporting work before signing up.',
                        },
                        {
                          heading: 'What to ask a provider',
                          body: 'Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In Kuwait, align these with local fuel-tax, safety and site requirements.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'Is metered delivery available for fleets?',
                          a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
                        },
                        {
                          q: 'Does Zyphuel operate fleets in Kuwait?',
                          a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                        },
                      ],
                    },
                    {
                      country: 'oman',
                      slug: 'fuel-delivery-oman-model',
                      title: 'Fuel Delivery in Oman: How Zyphuel’s Model Works',
                      excerpt:
                        'A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in Oman.',
                      kind: 'article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'The model in one paragraph',
                          body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
                        },
                        {
                          heading: 'How an order moves',
                          body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
                        },
                        {
                          heading: 'What is different in Oman',
                          body: 'Fuel retail in Oman is supplier-led and regulated, with licensing, insurance and transport expectations that can differ from Pakistan. Doorstep delivery is not a universal service, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in Oman. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.',
                        },
                        {
                          heading: 'A practical checklist',
                          body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport rules; and clarify payment/receipt norms and any local tax or invoicing requirements. If any answer is unclear, ask before you commit.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'Does Zyphuel deliver fuel in Oman?',
                          a: 'No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in Oman.',
                        },
                        {
                          q: 'How much fuel can I order?',
                          a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
                        },
                        {
                          q: 'Which fuels are supported?',
                          a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
                        },
                      ],
                    },
                    {
                      country: 'oman',
                      slug: 'generator-diesel-refill-oman',
                      title: 'Generator Diesel Refill in Oman: Sizing, Storage and Delivery',
                      excerpt:
                        'A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in Oman.',
                      kind: 'article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'Why generator fuel needs its own checklist',
                          body: 'A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in a market like Oman, where site rules and supplier licensing can be specific.',
                        },
                        {
                          heading: 'Sizing and consumption',
                          body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately. For commercial sites, a recurring refill plan can be more sensible than one-off emergency calls.',
                        },
                        {
                          heading: 'Storage, ventilation and safety',
                          body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Before any delivery, confirm site access, safety controls and any permitting requirements with the site and the local supplier.',
                        },
                        {
                          heading: 'Delivery mechanics and local checks',
                          body: 'A metered delivery records the dispensed litres and issues a QR/barcode invoice. In Oman, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation and keep the invoice with your maintenance records.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'Can I order 5 litres of generator diesel?',
                          a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges and site requirements may differ.',
                        },
                        {
                          q: 'Does Zyphuel refuel generators in Oman?',
                          a: 'No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.',
                        },
                        {
                          q: 'What should I check before a generator delivery?',
                          a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
                        },
                      ],
                    },
                    {
                      country: 'oman',
                      slug: 'app-payments-receipts-oman',
                      title: 'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
                      excerpt:
                        'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
                      kind: 'article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'The app and web flow',
                          body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
                        },
                        {
                          heading: 'Payments and receipts in Pakistan',
                          body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported. Keep the invoice with your records for reconciliation.',
                        },
                        {
                          heading: 'What changes when you are outside Pakistan',
                          body: 'Payment rails, receipt/tax rules and app-store/regional availability differ by country. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible before relying on the app or an order.',
                        },
                        {
                          heading: 'Practical tips',
                          body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements. These small checks prevent most delivery and reconciliation surprises.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'Can I use the Zyphuel app outside Pakistan?',
                          a: 'The app and web flow are built for Pakistan/Lahore orders. Contact us first if you are outside Pakistan; do not assume the order flow will work there.',
                        },
                        {
                          q: 'What payment methods are accepted?',
                          a: 'In Pakistan: cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers. Local payment methods differ elsewhere.',
                        },
                        {
                          q: 'Will I get a receipt?',
                          a: 'Yes — a metered delivery includes a QR/barcode invoice in the Pakistan model. Receipt/tax norms vary by country.',
                        },
                      ],
                    },
                    {
                      country: 'oman',
                      slug: 'emergency-fuel-prep-oman',
                      title: 'Emergency Fuel Top-Up: Prepare Before You Need It',
                      excerpt:
                        'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
                      kind: 'sub-article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'Before the emergency',
                          body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply. A little preparation turns a chaotic call into a dispatch.',
                        },
                        {
                          heading: 'What to say when you call',
                          body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process and use this model only as a comparison.',
                        },
                        {
                          heading: 'What to expect',
                          body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules. Confirm cover and local law before an emergency.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'How quickly can I get an emergency top-up?',
                          a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
                        },
                        {
                          q: 'Does Zyphuel provide emergency service in Oman?',
                          a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                        },
                      ],
                    },
                    {
                      country: 'oman',
                      slug: 'fleet-telemetry-reconciliation-oman',
                      title: 'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
                      excerpt:
                        'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
                      kind: 'sub-article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'Why metering and reconciliation matter',
                          body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
                        },
                        {
                          heading: 'How metered delivery works',
                          body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Dispatch records and delivery notes can support reconciliation. Ask how meter calibration, data access and reporting work before signing up.',
                        },
                        {
                          heading: 'What to ask a provider',
                          body: 'Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In Oman, align these with local fuel-tax, safety and site requirements.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'Is metered delivery available for fleets?',
                          a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
                        },
                        {
                          q: 'Does Zyphuel operate fleets in Oman?',
                          a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                        },
                      ],
                    },
                    {
                      country: 'bahrain',
                      slug: 'fuel-delivery-bahrain-model',
                      title: 'Fuel Delivery in Bahrain: How Zyphuel’s Model Works',
                      excerpt:
                        'A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in Bahrain.',
                      kind: 'article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'The model in one paragraph',
                          body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
                        },
                        {
                          heading: 'How an order moves',
                          body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
                        },
                        {
                          heading: 'What is different in Bahrain',
                          body: 'Fuel retail in Bahrain is supplier-led and regulated, with licensing, insurance and transport expectations that can differ from Pakistan. Doorstep delivery is not a universal service, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in Bahrain. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.',
                        },
                        {
                          heading: 'A practical checklist',
                          body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport rules; and clarify payment/receipt norms and any local tax or invoicing requirements. If any answer is unclear, ask before you commit.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'Does Zyphuel deliver fuel in Bahrain?',
                          a: 'No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in Bahrain.',
                        },
                        {
                          q: 'How much fuel can I order?',
                          a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
                        },
                        {
                          q: 'Which fuels are supported?',
                          a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
                        },
                      ],
                    },
                    {
                      country: 'bahrain',
                      slug: 'generator-diesel-refill-bahrain',
                      title: 'Generator Diesel Refill in Bahrain: Sizing, Storage and Delivery',
                      excerpt:
                        'A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in Bahrain.',
                      kind: 'article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'Why generator fuel needs its own checklist',
                          body: 'A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in a market like Bahrain, where site rules and supplier licensing can be specific.',
                        },
                        {
                          heading: 'Sizing and consumption',
                          body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately. For commercial sites, a recurring refill plan can be more sensible than one-off emergency calls.',
                        },
                        {
                          heading: 'Storage, ventilation and safety',
                          body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Before any delivery, confirm site access, safety controls and any permitting requirements with the site and the local supplier.',
                        },
                        {
                          heading: 'Delivery mechanics and local checks',
                          body: 'A metered delivery records the dispensed litres and issues a QR/barcode invoice. In Bahrain, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation and keep the invoice with your maintenance records.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'Can I order 5 litres of generator diesel?',
                          a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges and site requirements may differ.',
                        },
                        {
                          q: 'Does Zyphuel refuel generators in Bahrain?',
                          a: 'No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.',
                        },
                        {
                          q: 'What should I check before a generator delivery?',
                          a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
                        },
                      ],
                    },
                    {
                      country: 'bahrain',
                      slug: 'app-payments-receipts-bahrain',
                      title: 'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
                      excerpt:
                        'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
                      kind: 'article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'The app and web flow',
                          body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
                        },
                        {
                          heading: 'Payments and receipts in Pakistan',
                          body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported. Keep the invoice with your records for reconciliation.',
                        },
                        {
                          heading: 'What changes when you are outside Pakistan',
                          body: 'Payment rails, receipt/tax rules and app-store/regional availability differ by country. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible before relying on the app or an order.',
                        },
                        {
                          heading: 'Practical tips',
                          body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements. These small checks prevent most delivery and reconciliation surprises.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'Can I use the Zyphuel app outside Pakistan?',
                          a: 'The app and web flow are built for Pakistan/Lahore orders. Contact us first if you are outside Pakistan; do not assume the order flow will work there.',
                        },
                        {
                          q: 'What payment methods are accepted?',
                          a: 'In Pakistan: cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers. Local payment methods differ elsewhere.',
                        },
                        {
                          q: 'Will I get a receipt?',
                          a: 'Yes — a metered delivery includes a QR/barcode invoice in the Pakistan model. Receipt/tax norms vary by country.',
                        },
                      ],
                    },
                    {
                      country: 'bahrain',
                      slug: 'emergency-fuel-prep-bahrain',
                      title: 'Emergency Fuel Top-Up: Prepare Before You Need It',
                      excerpt:
                        'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
                      kind: 'sub-article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'Before the emergency',
                          body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply. A little preparation turns a chaotic call into a dispatch.',
                        },
                        {
                          heading: 'What to say when you call',
                          body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process and use this model only as a comparison.',
                        },
                        {
                          heading: 'What to expect',
                          body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules. Confirm cover and local law before an emergency.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'How quickly can I get an emergency top-up?',
                          a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
                        },
                        {
                          q: 'Does Zyphuel provide emergency service in Bahrain?',
                          a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                        },
                      ],
                    },
                    {
                      country: 'bahrain',
                      slug: 'fleet-telemetry-reconciliation-bahrain',
                      title: 'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
                      excerpt:
                        'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
                      kind: 'sub-article',
                      dateModified: '2026-12-27',
                      sections: [
                        {
                          heading: 'Why metering and reconciliation matter',
                          body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
                        },
                        {
                          heading: 'How metered delivery works',
                          body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Dispatch records and delivery notes can support reconciliation. Ask how meter calibration, data access and reporting work before signing up.',
                        },
                        {
                          heading: 'What to ask a provider',
                          body: 'Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In Bahrain, align these with local fuel-tax, safety and site requirements.',
                        },
                      ],
                      faqs: [
                        {
                          q: 'Is metered delivery available for fleets?',
                          a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
                        },
                        {
                                q: 'Does Zyphuel operate fleets in Bahrain?',
                                a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                              },
                            ],
                          },
                          {
                            country: 'ireland',
                            slug: 'fuel-delivery-ireland-model',
                            title: 'Fuel Delivery in Ireland: How Zyphuel’s Model Works',
                            excerpt:
                              'A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in Ireland.',
                            kind: 'article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'The model in one paragraph',
                                body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
                              },
                              {
                                heading: 'How an order moves',
                                body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
                              },
                              {
                                heading: 'What is different in Ireland',
                                body: 'Fuel retail in Ireland is supplier-led and regulated, with licensing, insurance and transport expectations that can differ from Pakistan. Doorstep delivery is not a universal service, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in Ireland. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.',
                              },
                              {
                                heading: 'A practical checklist',
                                body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport rules; and clarify payment/receipt norms and any local tax or invoicing requirements. If any answer is unclear, ask before you commit.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Does Zyphuel deliver fuel in Ireland?',
                                a: 'No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in Ireland.',
                              },
                              {
                                q: 'How much fuel can I order?',
                                a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
                              },
                              {
                                q: 'Which fuels are supported?',
                                a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
                              },
                            ],
                          },
                          {
                            country: 'ireland',
                            slug: 'generator-diesel-refill-ireland',
                            title: 'Generator Diesel Refill in Ireland: Sizing, Storage and Delivery',
                            excerpt:
                              'A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in Ireland.',
                            kind: 'article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'Why generator fuel needs its own checklist',
                                body: 'A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in a market like Ireland, where site rules and supplier licensing can be specific.',
                              },
                              {
                                heading: 'Sizing and consumption',
                                body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately. For commercial sites, a recurring refill plan can be more sensible than one-off emergency calls.',
                              },
                              {
                                heading: 'Storage, ventilation and safety',
                                body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Before any delivery, confirm site access, safety controls and any permitting requirements with the site and the local supplier.',
                              },
                              {
                                heading: 'Delivery mechanics and local checks',
                                body: 'A metered delivery records the dispensed litres and issues a QR/barcode invoice. In Ireland, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation and keep the invoice with your maintenance records.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Can I order 5 litres of generator diesel?',
                                a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges and site requirements may differ.',
                              },
                              {
                                q: 'Does Zyphuel refuel generators in Ireland?',
                                a: 'No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.',
                              },
                              {
                                q: 'What should I check before a generator delivery?',
                                a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
                              },
                            ],
                          },
                          {
                            country: 'ireland',
                            slug: 'app-payments-receipts-ireland',
                            title: 'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
                            excerpt:
                              'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
                            kind: 'article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'The app and web flow',
                                body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
                              },
                              {
                                heading: 'Payments and receipts in Pakistan',
                                body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported. Keep the invoice with your records for reconciliation.',
                              },
                              {
                                heading: 'What changes when you are outside Pakistan',
                                body: 'Payment rails, receipt/tax rules and app-store/regional availability differ by country. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible before relying on the app or an order.',
                              },
                              {
                                heading: 'Practical tips',
                                body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements. These small checks prevent most delivery and reconciliation surprises.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Can I use the Zyphuel app outside Pakistan?',
                                a: 'The app and web flow are built for Pakistan/Lahore orders. Contact us first if you are outside Pakistan; do not assume the order flow will work there.',
                              },
                              {
                                q: 'What payment methods are accepted?',
                                a: 'In Pakistan: cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers. Local payment methods differ elsewhere.',
                              },
                              {
                                q: 'Will I get a receipt?',
                                a: 'Yes — a metered delivery includes a QR/barcode invoice in the Pakistan model. Receipt/tax norms vary by country.',
                              },
                            ],
                          },
                          {
                            country: 'ireland',
                            slug: 'emergency-fuel-prep-ireland',
                            title: 'Emergency Fuel Top-Up: Prepare Before You Need It',
                            excerpt:
                              'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
                            kind: 'sub-article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'Before the emergency',
                                body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply. A little preparation turns a chaotic call into a dispatch.',
                              },
                              {
                                heading: 'What to say when you call',
                                body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process and use this model only as a comparison.',
                              },
                              {
                                heading: 'What to expect',
                                body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules. Confirm cover and local law before an emergency.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'How quickly can I get an emergency top-up?',
                                a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
                              },
                              {
                                q: 'Does Zyphuel provide emergency service in Ireland?',
                                a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                              },
                            ],
                          },
                          {
                            country: 'ireland',
                            slug: 'fleet-telemetry-reconciliation-ireland',
                            title: 'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
                            excerpt:
                              'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
                            kind: 'sub-article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'Why metering and reconciliation matter',
                                body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
                              },
                              {
                                heading: 'How metered delivery works',
                                body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Dispatch records and delivery notes can support reconciliation. Ask how meter calibration, data access and reporting work before signing up.',
                              },
                              {
                                heading: 'What to ask a provider',
                                body: 'Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In Ireland, align these with local fuel-tax, safety and site requirements.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Is metered delivery available for fleets?',
                                a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
                              },
                              {
                                q: 'Does Zyphuel operate fleets in Ireland?',
                                a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                              },
                            ],
                          },
                          {
                            country: 'netherlands',
                            slug: 'fuel-delivery-netherlands-model',
                            title: 'Fuel Delivery in the Netherlands: How Zyphuel’s Model Works',
                            excerpt:
                              'A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in the Netherlands.',
                            kind: 'article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'The model in one paragraph',
                                body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
                              },
                              {
                                heading: 'How an order moves',
                                body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
                              },
                              {
                                heading: 'What is different in the Netherlands',
                                body: 'Fuel retail in the Netherlands is supplier-led and regulated, with licensing, insurance and transport expectations that can differ from Pakistan. Doorstep delivery is not a universal service, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in the Netherlands. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.',
                              },
                              {
                                heading: 'A practical checklist',
                                body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport rules; and clarify payment/receipt norms and any local tax or invoicing requirements. If any answer is unclear, ask before you commit.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Does Zyphuel deliver fuel in the Netherlands?',
                                a: 'No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in the Netherlands.',
                              },
                              {
                                q: 'How much fuel can I order?',
                                a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
                              },
                              {
                                q: 'Which fuels are supported?',
                                a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
                              },
                            ],
                          },
                          {
                            country: 'netherlands',
                            slug: 'generator-diesel-refill-netherlands',
                            title: 'Generator Diesel Refill in the Netherlands: Sizing, Storage and Delivery',
                            excerpt:
                              'A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in the Netherlands.',
                            kind: 'article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'Why generator fuel needs its own checklist',
                                body: 'A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in a market like the Netherlands, where site rules and supplier licensing can be specific.',
                              },
                              {
                                heading: 'Sizing and consumption',
                                body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately. For commercial sites, a recurring refill plan can be more sensible than one-off emergency calls.',
                              },
                              {
                                heading: 'Storage, ventilation and safety',
                                body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Before any delivery, confirm site access, safety controls and any permitting requirements with the site and the local supplier.',
                              },
                              {
                                heading: 'Delivery mechanics and local checks',
                                body: 'A metered delivery records the dispensed litres and issues a QR/barcode invoice. In the Netherlands, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation and keep the invoice with your maintenance records.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Can I order 5 litres of generator diesel?',
                                a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges and site requirements may differ.',
                              },
                              {
                                q: 'Does Zyphuel refuel generators in the Netherlands?',
                                a: 'No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.',
                              },
                              {
                                q: 'What should I check before a generator delivery?',
                                a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
                              },
                            ],
                          },
                          {
                            country: 'netherlands',
                            slug: 'app-payments-receipts-netherlands',
                            title: 'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
                            excerpt:
                              'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
                            kind: 'article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'The app and web flow',
                                body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
                              },
                              {
                                heading: 'Payments and receipts in Pakistan',
                                body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported. Keep the invoice with your records for reconciliation.',
                              },
                              {
                                heading: 'What changes when you are outside Pakistan',
                                body: 'Payment rails, receipt/tax rules and app-store/regional availability differ by country. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible before relying on the app or an order.',
                              },
                              {
                                heading: 'Practical tips',
                                body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements. These small checks prevent most delivery and reconciliation surprises.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Can I use the Zyphuel app outside Pakistan?',
                                a: 'The app and web flow are built for Pakistan/Lahore orders. Contact us first if you are outside Pakistan; do not assume the order flow will work there.',
                              },
                              {
                                q: 'What payment methods are accepted?',
                                a: 'In Pakistan: cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers. Local payment methods differ elsewhere.',
                              },
                              {
                                q: 'Will I get a receipt?',
                                a: 'Yes — a metered delivery includes a QR/barcode invoice in the Pakistan model. Receipt/tax norms vary by country.',
                              },
                            ],
                          },
                          {
                            country: 'netherlands',
                            slug: 'emergency-fuel-prep-netherlands',
                            title: 'Emergency Fuel Top-Up: Prepare Before You Need It',
                            excerpt:
                              'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
                            kind: 'sub-article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'Before the emergency',
                                body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply. A little preparation turns a chaotic call into a dispatch.',
                              },
                              {
                                heading: 'What to say when you call',
                                body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process and use this model only as a comparison.',
                              },
                              {
                                heading: 'What to expect',
                                body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules. Confirm cover and local law before an emergency.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'How quickly can I get an emergency top-up?',
                                a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
                              },
                              {
                                q: 'Does Zyphuel provide emergency service in the Netherlands?',
                                a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                              },
                            ],
                          },
                          {
                            country: 'netherlands',
                            slug: 'fleet-telemetry-reconciliation-netherlands',
                            title: 'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
                            excerpt:
                              'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
                            kind: 'sub-article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'Why metering and reconciliation matter',
                                body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
                              },
                              {
                                heading: 'How metered delivery works',
                                body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Dispatch records and delivery notes can support reconciliation. Ask how meter calibration, data access and reporting work before signing up.',
                              },
                              {
                                heading: 'What to ask a provider',
                                body: 'Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In the Netherlands, align these with local fuel-tax, safety and site requirements.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Is metered delivery available for fleets?',
                                a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
                              },
                              {
                                q: 'Does Zyphuel operate fleets in the Netherlands?',
                                a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                              },
                            ],
                          },
                          {
                            country: 'united-states',
                            slug: 'fuel-delivery-united-states-model',
                            title: 'Fuel Delivery in the United States: How Zyphuel’s Model Works',
                            excerpt:
                              'A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in the United States.',
                            kind: 'article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'The model in one paragraph',
                                body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
                              },
                              {
                                heading: 'How an order moves',
                                body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
                              },
                              {
                                heading: 'What is different in the United States',
                                body: 'Fuel retail in the United States is supplier- and state-led, with licensing, insurance, tax and transport expectations that can differ from Pakistan. Doorstep delivery is not a universal service, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in the United States. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.',
                              },
                              {
                                heading: 'A practical checklist',
                                body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport/tax rules; and clarify payment/receipt norms and any state requirements. If any answer is unclear, ask before you commit.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Does Zyphuel deliver fuel in the United States?',
                                a: 'No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in the United States.',
                              },
                              {
                                q: 'How much fuel can I order?',
                                a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
                              },
                              {
                                q: 'Which fuels are supported?',
                                a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
                              },
                            ],
                          },
                          {
                            country: 'united-states',
                            slug: 'generator-diesel-refill-united-states',
                            title: 'Generator Diesel Refill in the United States: Sizing, Storage and Delivery',
                            excerpt:
                              'A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in the United States.',
                            kind: 'article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'Why generator fuel needs its own checklist',
                                body: 'A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in a market like the United States, where site rules and supplier licensing can be specific.',
                              },
                              {
                                heading: 'Sizing and consumption',
                                body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately. For commercial sites, a recurring refill plan can be more sensible than one-off emergency calls.',
                              },
                              {
                                heading: 'Storage, ventilation and safety',
                                body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Before any delivery, confirm site access, safety controls and any permitting requirements with the site and the local supplier.',
                              },
                              {
                                heading: 'Delivery mechanics and local checks',
                                body: 'A metered delivery records the dispensed litres and issues a QR/barcode invoice. In the United States, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation and keep the invoice with your maintenance records.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Can I order 5 litres of generator diesel?',
                                a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges and site requirements may differ.',
                              },
                              {
                                q: 'Does Zyphuel refuel generators in the United States?',
                                a: 'No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.',
                              },
                              {
                                q: 'What should I check before a generator delivery?',
                                a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
                              },
                            ],
                          },
                          {
                            country: 'united-states',
                            slug: 'app-payments-receipts-united-states',
                            title: 'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
                            excerpt:
                              'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
                            kind: 'article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'The app and web flow',
                                body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
                              },
                              {
                                heading: 'Payments and receipts in Pakistan',
                                body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported. Keep the invoice with your records for reconciliation.',
                              },
                              {
                                heading: 'What changes when you are outside Pakistan',
                                body: 'Payment rails, receipt/tax rules and app-store/regional availability differ by country. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible before relying on the app or an order.',
                              },
                              {
                                heading: 'Practical tips',
                                body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements. These small checks prevent most delivery and reconciliation surprises.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Can I use the Zyphuel app outside Pakistan?',
                                a: 'The app and web flow are built for Pakistan/Lahore orders. Contact us first if you are outside Pakistan; do not assume the order flow will work there.',
                              },
                              {
                                q: 'What payment methods are accepted?',
                                a: 'In Pakistan: cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers. Local payment methods differ elsewhere.',
                              },
                              {
                                q: 'Will I get a receipt?',
                                a: 'Yes — a metered delivery includes a QR/barcode invoice in the Pakistan model. Receipt/tax norms vary by country.',
                              },
                            ],
                          },
                          {
                            country: 'united-states',
                            slug: 'emergency-fuel-prep-united-states',
                            title: 'Emergency Fuel Top-Up: Prepare Before You Need It',
                            excerpt:
                              'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
                            kind: 'sub-article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'Before the emergency',
                                body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply. A little preparation turns a chaotic call into a dispatch.',
                              },
                              {
                                heading: 'What to say when you call',
                                body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process and use this model only as a comparison.',
                              },
                              {
                                heading: 'What to expect',
                                body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules. Confirm cover and local law before an emergency.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'How quickly can I get an emergency top-up?',
                                a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
                              },
                              {
                                q: 'Does Zyphuel provide emergency service in the United States?',
                                a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                              },
                            ],
                          },
                          {
                            country: 'united-states',
                            slug: 'fleet-telemetry-reconciliation-united-states',
                            title: 'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
                            excerpt:
                              'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
                            kind: 'sub-article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'Why metering and reconciliation matter',
                                body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
                              },
                              {
                                heading: 'How metered delivery works',
                                body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Dispatch records and delivery notes can support reconciliation. Ask how meter calibration, data access and reporting work before signing up.',
                              },
                              {
                                heading: 'What to ask a provider',
                                body: 'Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In the United States, align these with local fuel-tax, safety and site requirements.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Is metered delivery available for fleets?',
                                a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
                              },
                              {
                                q: 'Does Zyphuel operate fleets in the United States?',
                                a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                              },
                            ],
                          },
                          {
                            country: 'new-zealand',
                            slug: 'fuel-delivery-new-zealand-model',
                            title: 'Fuel Delivery in New Zealand: How Zyphuel’s Model Works',
                            excerpt:
                              'A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in New Zealand.',
                            kind: 'article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'The model in one paragraph',
                                body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
                              },
                              {
                                heading: 'How an order moves',
                                body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
                              },
                              {
                                heading: 'What is different in New Zealand',
                                body: 'Fuel retail in New Zealand is supplier-led and regulated, with licensing, insurance and transport expectations that can differ from Pakistan. Doorstep delivery is not a universal service, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in New Zealand. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.',
                              },
                              {
                                heading: 'A practical checklist',
                                body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport rules; and clarify payment/receipt norms and any local tax or invoicing requirements. If any answer is unclear, ask before you commit.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Does Zyphuel deliver fuel in New Zealand?',
                                a: 'No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in New Zealand.',
                              },
                              {
                                q: 'How much fuel can I order?',
                                a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
                              },
                              {
                                q: 'Which fuels are supported?',
                                a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
                              },
                            ],
                          },
                          {
                            country: 'new-zealand',
                            slug: 'generator-diesel-refill-new-zealand',
                            title: 'Generator Diesel Refill in New Zealand: Sizing, Storage and Delivery',
                            excerpt:
                              'A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in New Zealand.',
                            kind: 'article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'Why generator fuel needs its own checklist',
                                body: 'A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in a market like New Zealand, where site rules and supplier licensing can be specific.',
                              },
                              {
                                heading: 'Sizing and consumption',
                                body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately. For commercial sites, a recurring refill plan can be more sensible than one-off emergency calls.',
                              },
                              {
                                heading: 'Storage, ventilation and safety',
                                body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Before any delivery, confirm site access, safety controls and any permitting requirements with the site and the local supplier.',
                              },
                              {
                                heading: 'Delivery mechanics and local checks',
                                body: 'A metered delivery records the dispensed litres and issues a QR/barcode invoice. In New Zealand, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation and keep the invoice with your maintenance records.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Can I order 5 litres of generator diesel?',
                                a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges and site requirements may differ.',
                              },
                              {
                                q: 'Does Zyphuel refuel generators in New Zealand?',
                                a: 'No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.',
                              },
                              {
                                q: 'What should I check before a generator delivery?',
                                a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
                              },
                            ],
                          },
                          {
                            country: 'new-zealand',
                            slug: 'app-payments-receipts-new-zealand',
                            title: 'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
                            excerpt:
                              'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
                            kind: 'article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'The app and web flow',
                                body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
                              },
                              {
                                heading: 'Payments and receipts in Pakistan',
                                body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported. Keep the invoice with your records for reconciliation.',
                              },
                              {
                                heading: 'What changes when you are outside Pakistan',
                                body: 'Payment rails, receipt/tax rules and app-store/regional availability differ by country. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible before relying on the app or an order.',
                              },
                              {
                                heading: 'Practical tips',
                                body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements. These small checks prevent most delivery and reconciliation surprises.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Can I use the Zyphuel app outside Pakistan?',
                                a: 'The app and web flow are built for Pakistan/Lahore orders. Contact us first if you are outside Pakistan; do not assume the order flow will work there.',
                              },
                              {
                                q: 'What payment methods are accepted?',
                                a: 'In Pakistan: cash on delivery or JazzCash, Easypaisa, NayaPay and Raast bank transfers. Local payment methods differ elsewhere.',
                              },
                              {
                                q: 'Will I get a receipt?',
                                a: 'Yes — a metered delivery includes a QR/barcode invoice in the Pakistan model. Receipt/tax norms vary by country.',
                              },
                            ],
                          },
                          {
                            country: 'new-zealand',
                            slug: 'emergency-fuel-prep-new-zealand',
                            title: 'Emergency Fuel Top-Up: Prepare Before You Need It',
                            excerpt:
                              'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
                            kind: 'sub-article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'Before the emergency',
                                body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply. A little preparation turns a chaotic call into a dispatch.',
                              },
                              {
                                heading: 'What to say when you call',
                                body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process and use this model only as a comparison.',
                              },
                              {
                                heading: 'What to expect',
                                body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules. Confirm cover and local law before an emergency.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'How quickly can I get an emergency top-up?',
                                a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
                              },
                              {
                                q: 'Does Zyphuel provide emergency service in New Zealand?',
                                a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                              },
                            ],
                          },
                          {
                            country: 'new-zealand',
                            slug: 'fleet-telemetry-reconciliation-new-zealand',
                            title: 'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
                            excerpt:
                              'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
                            kind: 'sub-article',
                            dateModified: '2026-12-27',
                            sections: [
                              {
                                heading: 'Why metering and reconciliation matter',
                                body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
                              },
                              {
                                heading: 'How metered delivery works',
                                body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Dispatch records and delivery notes can support reconciliation. Ask how meter calibration, data access and reporting work before signing up.',
                              },
                              {
                                heading: 'What to ask a provider',
                                body: 'Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In New Zealand, align these with local fuel-tax, safety and site requirements.',
                              },
                            ],
                            faqs: [
                              {
                                q: 'Is metered delivery available for fleets?',
                                a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
                              },
                              {
                                q: 'Does Zyphuel operate fleets in New Zealand?',
                                a: 'No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.',
                              },
                            ],
                          },
                        ]
                        export const COUNTRY_POSTS = [...MANUAL_COUNTRY_POSTS, ...EXTRA_COUNTRY_POSTS, ...WORLD_COUNTRY_POSTS]

                        export function getCountryPosts(slug) {
  return COUNTRY_POSTS.filter((post) => post.country === slug)
}

export function getCountryPost(slug, postSlug) {
  return COUNTRY_POSTS.find((post) => post.country === slug && post.slug === postSlug)
}
