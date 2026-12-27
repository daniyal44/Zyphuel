import { EXTRA_COUNTRIES } from './extraCountries.js'
import { APP_VERSION } from './appVersion.js'

const article = (country, slug, title, excerpt, sections, faqs) => ({
  country: country.slug,
  slug,
  title,
  excerpt,
  kind: 'article',
  dateModified: '2026-12-27',
  sections,
  faqs,
})

const subArticle = (country, slug, title, excerpt, sections, faqs) => ({
  country: country.slug,
  slug,
  title,
  excerpt,
  kind: 'sub-article',
  dateModified: '2026-12-27',
  sections,
  faqs,
})

const postsFor = (country) => {
  const n = country.name
  const s = country.shortName
  return [
    article(
      country,
      `fuel-delivery-${country.slug}-model`,
      `Fuel Delivery in ${n}: How Zyphuel’s Model Works`,
      `A plain-language explainer of metered doorstep delivery, the 5–15 L range, the four supported targets and what to verify locally in ${n}.`,
      [
        {
          heading: 'The model in one paragraph',
          body: `Zyphuel is a Lahore-based, metered fuel delivery service. It pumps Super Petrol (92), High-Octane 97 or Euro-V Diesel — 5 to 15 litres per order — to one of four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery. Orders are placed on the web or the Android app (current build v${APP_VERSION}), dispatch targets 45 minutes in Pakistan, and payment can be cash on delivery or a digital wallet, with a QR/barcode invoice.`,
        },
        {
          heading: 'How an order moves',
          body: 'You choose the fuel grade and one refueling target, set a quantity between 5 and 15 L in 1-litre steps, enter the delivery address and review the quoted fuel/fee lines before confirming. Dispatch assigns the nearest metered unit; the driver pumps into the tank through a metered pistol, shows the dispensed litres, and issues a QR/barcode invoice. That is the Pakistan flow — a useful comparison for any market you are evaluating.',
        },
        {
          heading: `What is different in ${n}`,
          body: `Fuel retail in ${n} is supplier-led and regulated, with licensing, insurance and transport expectations that can differ from Pakistan. Doorstep delivery is not a universal service, and a 45-minute dispatch commitment is a Pakistan operations commitment — not a promise of coverage in ${n}. The app and web flow are built for Lahore addresses, so use them to understand the model and confirm with a licensed local provider before relying on any service.`,
        },
        {
          heading: 'A practical checklist',
          body: 'Confirm the fuel grade and your vehicle/generator requirement; check quantity (5–15 L) and the exact address/access; verify operator licensing, insurance and local transport/tax rules; and clarify payment/receipt norms. If any answer is unclear, ask before you commit.',
        },
      ],
      [
        {
          q: `Does Zyphuel deliver fuel in ${n}?`,
          a: `No. Zyphuel operates in Lahore, Pakistan. This post explains the model for an international audience and is not a promise of delivery in ${n}.`,
        },
        {
          q: 'How much fuel can I order?',
          a: 'The Pakistan model is 5–15 L per order in 1-litre steps. Local providers may offer different ranges.',
        },
        {
          q: 'Which fuels are supported?',
          a: 'Super Petrol (92), High-Octane 97 and Euro-V Diesel in the Pakistan model. Local fuel grades and specifications differ by market.',
        },
      ]
    ),
    article(
      country,
      `generator-diesel-refill-${country.slug}`,
      `Generator Diesel Refill in ${n}: Sizing, Storage and Delivery`,
      `A practical look at standby-generator diesel refills: matching fuel to the load, safe storage, metered delivery and the local checks that matter in ${n}.`,
      [
        {
          heading: 'Why generator fuel needs its own checklist',
          body: `A standby generator is a critical asset, and fuel is part of that reliability story. The right grade, a clean storage setup and a understood delivery process matter more than a single emergency top-up. This post explains the metered refill model and the checks to run in ${n}.`,
        },
        {
          heading: 'Sizing and consumption',
          body: 'Match the fuel grade and specification to the manufacturer’s requirement, and estimate consumption from run hours and load rather than guessing. A 5–15 L order is a delivery quantity, not a tank size — plan storage and refill frequency separately.',
        },
        {
          heading: 'Storage, ventilation and safety',
          body: 'Fuel storage needs correct containers, ventilation, spill containment and access control, and it must follow local rules. Zyphuel’s Pakistan model does not supply jerrycans or loose containers; deliveries are metered into the supported target. Confirm site access, safety controls and permitting with the site and local supplier.',
        },
        {
          heading: 'Delivery mechanics and local checks',
          body: `A metered delivery records the dispensed litres and issues a QR/barcode invoice. In ${n}, check the supplier’s licensing and insurance, the vehicle/transport rules, and the site’s access and safety procedures. Use the metered record for reconciliation.`,
        },
      ],
      [
        {
          q: 'Can I order 5 litres of generator diesel?',
          a: 'The Pakistan model starts at 5 L and goes to 15 L in 1-litre steps. Local supply ranges may differ.',
        },
        {
          q: `Does Zyphuel refuel generators in ${n}?`,
          a: `No. Operations are in Lahore, Pakistan. This post is an explainer for an international audience.`,
        },
        {
          q: 'What should I check before a generator delivery?',
          a: 'Fuel grade/spec, storage and ventilation rules, site access, supplier licensing/insurance, and payment/receipt norms.',
        },
      ]
    ),
    article(
      country,
      `app-payments-receipts-${country.slug}`,
      'App, Payments and Receipts: Using Zyphuel from Outside Pakistan',
      'How the Zyphuel app and web order flow work, how payments and QR/barcode receipts operate in Pakistan, and what changes when you are outside Pakistan.',
      [
        {
          heading: 'The app and web flow',
          body: `The order page and the Android app (current build v${APP_VERSION}) let you choose a fuel grade, a supported target, a quantity and a delivery address, then review the quote before confirming. The app is designed around Lahore/Pakistan delivery, so treat it as the model reference if you are evaluating the service elsewhere.`,
        },
        {
          heading: 'Payments and receipts in Pakistan',
          body: 'In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer. A metered delivery produces a QR/barcode invoice with the dispensed litres. For commercial orders, direct bank transfers and monthly billing accounts are supported.',
        },
        {
          heading: 'What changes when you are outside Pakistan',
          body: `Payment rails, receipt/tax rules and app-store/regional availability differ by country, including ${n}. The app and web flow are built for Pakistan addresses, and the 45-minute dispatch commitment applies to Pakistan operations. If you are outside Pakistan, contact us to confirm what is possible.`,
        },
        {
          heading: 'Practical tips',
          body: 'Have the exact address/access details ready, double-check the quantity and fuel grade, save the invoice, and confirm local payment/receipt requirements.',
        },
      ],
      [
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
      ]
    ),
    subArticle(
      country,
      `emergency-fuel-prep-${country.slug}`,
      'Emergency Fuel Top-Up: Prepare Before You Need It',
      'A short, practical sub-article on what to know and say before an emergency fuel top-up, and why local roadside/insurer processes matter.',
      [
        {
          heading: 'Before the emergency',
          body: 'Keep the location/access details, the vehicle or generator details, the fuel need and a realistic quantity (5–15 L in the Pakistan model) ready. Know who will be at the site and what safety controls apply.',
        },
        {
          heading: 'What to say when you call',
          body: 'Share the exact location, access notes, fuel type, quantity, the supported target, and a contact number. If you are outside Pakistan, follow your local roadside-assistance/insurer process.',
        },
        {
          heading: 'What to expect',
          body: 'In Pakistan, dispatch targets 45 minutes and the delivery is metered with a QR/barcode invoice. Outside Pakistan, timing and process depend on the local provider, insurer and road/transport rules.',
        },
      ],
      [
        {
          q: 'How quickly can I get an emergency top-up?',
          a: 'The Pakistan commitment is dispatch within 45 minutes. That does not apply to other countries.',
        },
        {
          q: `Does Zyphuel provide emergency service in ${n}?`,
          a: `No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.`,
        },
      ]
    ),
    subArticle(
      country,
      `fleet-telemetry-reconciliation-${country.slug}`,
      'Fleet Telemetry and Metered Delivery: How Reconciliation Works',
      'A short sub-article on metered delivery records, telemetry and fleet reconciliation — and what to ask a provider when comparing markets.',
      [
        {
          heading: 'Why metering and reconciliation matter',
          body: 'For fleets, accurate litre counts and invoices are as important as the delivery itself. Metered records support budgeting, procurement and audits, and they reduce disputes about what was dispensed.',
        },
        {
          heading: 'How metered delivery works',
          body: 'A metered unit pumps through a calibrated pistol, records the dispensed litres and issues a QR/barcode invoice. Ask how meter calibration, data access and reporting work before signing up.',
        },
        {
          heading: 'What to ask a provider',
          body: `Ask about calibration intervals, reporting formats, data access, invoicing/tax treatment, insurance and compliance. In ${n}, align these with local fuel-tax, safety and site requirements.`,
        },
      ],
      [
        {
          q: 'Is metered delivery available for fleets?',
          a: 'The Pakistan model supports metered fleet deliveries with records/invoices. Availability and terms are local — confirm with the provider.',
        },
        {
          q: `Does Zyphuel operate fleets in ${n}?`,
          a: `No. Operations are in Lahore, Pakistan. This sub-article is an explainer for an international audience.`,
        },
      ]
    ),
  ]
}

export function makeCountryPosts(country) {
  return postsFor(country)
}

export const EXTRA_COUNTRY_POSTS = EXTRA_COUNTRIES.flatMap(postsFor)
