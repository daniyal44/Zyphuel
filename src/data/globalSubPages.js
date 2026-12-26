/**
 * Content source for the two country sub-page templates:
 *   /global/{country}/delivery/
 *   /global/{country}/emergency/
 *
 * One source for the React page (CountrySubPage.jsx) and the prerenderer
 * (prerender.js): title, description, FAQ and visible copy cannot drift.
 *
 * Scope: Zyphuel operates in Lahore, Pakistan. These are explainers for an
 * international audience — not claims of delivery in the country in the URL.
 */

import { APP_VERSION } from './appVersion.js'

export const SUB_PAGE_TOPICS = [
  {
    slug: 'delivery',
    shortName: 'Delivery',
    title: 'Fuel Delivery',
    description: (country) =>
      `How Zyphuel’s metered doorstep fuel delivery works (5–15 L, four refueling targets, QR invoice) and what to check locally in ${country.name}. Operations in Lahore, Pakistan.`,
    intro: (country) =>
      `Doorstep delivery is the core Zyphuel service: a metered refill of Super Petrol (92), High-Octane 97 or Euro-V Diesel, 5–15 L per order, at one of four refueling targets (Car/Sedan/SUV, Motorbike/Scooter, Standby Generator, Commercial Machinery). In Pakistan the order is placed on the web or the Android app (v${APP_VERSION}), dispatched for delivery within 45 minutes, and paid by cash on delivery or a digital wallet. This page explains that model for a reader in ${country.name} and what to check locally.`,
    includes: [
      'Metered dispensing with a visible flow-meter reading and a QR/barcode invoice.',
      '5 L minimum / 15 L maximum, +1 L steps, with chips at 5/7/10/12/15.',
      'Four supported refueling targets only; no jerrycans or loose containers.',
      'Pakistan delivery fees: Rs. 300 for 5–10 L; 11L=320, 12L=340, 13L=360, 14L=380, 15L=400.',
      'Fuel billed at the OGRA ex-depot rate + Rs. 5.00/L (Pakistan).',
      'One delivery window only: within 45 minutes. No urgent/express tier.',
    ],
    localCheck: [
      'Operator licensing, insurance and vehicle/transport rules for fuel delivery.',
      'Fuel grade and your vehicle/generator/commercial requirement.',
      'Quantity (5–15 L) and exact delivery address/access.',
      'Payment and receipt norms, plus any local tax/invoicing requirements.',
      'Whether metered doorstep delivery is permitted or restricted locally.',
    ],
    steps: [
      'Choose the fuel grade and one refueling target.',
      'Set a quantity between 5 and 15 L (1 L steps).',
      'Enter the delivery address and review the quoted fuel/fee lines.',
      'Dispatch assigns the nearest metered unit (in Pakistan, within 45 minutes).',
      'Receive, verify the metered litres, pay COD or digitally, and keep the QR/barcode invoice.',
    ],
    different: (country) =>
      `Doorstep fuel is a niche, often regulated activity in ${country.name}. Local suppliers, licensing, insurance and transport rules may differ from Pakistan. Use this page to understand the model, then confirm with a licensed local provider before relying on it.`,
    faqs: (country) => [
      {
        q: `Can I order 5 litres in ${country.name}?`,
        a: 'The 5–15 L range and 1 L steps are part of Zyphuel’s Pakistan order model. Whether a local provider offers the same range is a local question — verify with them.',
      },
      {
        q: 'Which fuels can I get?',
        a: 'Zyphuel’s Pakistan model covers Super Petrol (92), High-Octane 97 and Euro-V Diesel. Local fuel grades and specifications differ by market.',
      },
      {
        q: `Does Zyphuel deliver in ${country.name}?`,
        a: 'No. Zyphuel operates in Lahore, Pakistan. This guide explains the model for an international audience and is not a promise of delivery in this country.',
      },
    ],
  },
  {
    slug: 'emergency',
    shortName: 'Emergency',
    title: 'Emergency / Roadside Delivery',
    description: (country) =>
      `How Zyphuel’s metered emergency/roadside delivery works, what to verify locally in ${country.name}, and why the 45-minute commitment applies to Pakistan operations only.`,
    intro: (country) =>
      `Emergency/roadside delivery is the same metered idea under time pressure: a certified unit dispatches to the location, pumps a measured amount (5–15 L) into the supported target, and issues a QR/barcode invoice. In Pakistan the target is dispatch within 45 minutes, with support via the helpdesk/WhatsApp. This page explains the model for ${country.name} and what to verify before an emergency.`,
    includes: [
      'Metered dispensing and a recorded litre count / QR/barcode invoice.',
      '5–15 L per order in 1 L steps, across the four supported targets only.',
      'Pakistan delivery window: within 45 minutes. No urgent/express tier.',
      'Pakistan support: Mon–Thu 10:00–20:00, Fri 10:00–13:00 & 14:00–16:00, Sat–Sun 10:00–14:00; WhatsApp helpline 24/7 (+92 3230-112464).',
      'Payment in Pakistan: cash on delivery or digital wallets, with a receipt.',
    ],
    localCheck: [
      'Roadside-assistance/insurer cover and emergency-response rules.',
      'Local road, transport and tanker/equipment restrictions.',
      'Fuel grade and vehicle/generator compatibility.',
      'Access, safety and permissions at the location.',
      'Payment/receipt norms and any local emergency requirements.',
    ],
    steps: [
      'Contact the helpline/app with location, fuel need and quantity (5–15 L).',
      'Confirm the supported target and access/safety details.',
      'Dispatch assigns the nearest unit (in Pakistan, within 45 minutes).',
      'Receive, verify the metered litres, pay, and keep the invoice.',
      'Outside Pakistan, follow your local roadside-assistance/insurer process and use this page to compare the model.',
    ],
    different: (country) =>
      `Emergency fuel and roadside assistance are heavily regulated and insurer-dependent. In ${country.name}, local roadside providers, fuel-supplier rules and insurance terms may differ. Confirm cover and local law before an emergency.`,
    faqs: (country) => [
      {
        q: `How fast is emergency delivery in ${country.name}?`,
        a: 'Zyphuel’s Pakistan commitment is dispatch within 45 minutes. That commitment applies to Pakistan operations; do not assume it in this country.',
      },
      {
        q: 'What quantities can I request?',
        a: '5–15 L per order in 1 L steps in the Pakistan model. Local providers may differ.',
      },
      {
        q: `Does Zyphuel provide emergency service in ${country.name}?`,
        a: 'No. Operations are in Lahore, Pakistan. This page is an explainer for an international audience and is not a service promise.',
      },
    ],
  },
]

export function getSubPage(slug) {
  return SUB_PAGE_TOPICS.find((topic) => topic.slug === slug)
}

export function subPageFaqSchema(path, faqs) {
  return {
    '@type': 'FAQPage',
    '@id': `https://zyphuel.netlify.app${path}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }
}
