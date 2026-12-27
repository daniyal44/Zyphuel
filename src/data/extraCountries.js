import { APP_VERSION } from './appVersion.js'

const features = (name) => [
  {
    title: 'Doorstep fuel delivery',
    text: `Zyphuel delivers metered petrol or diesel to the door, 5–15 L per order, with a QR/barcode invoice. In ${name}, fuel retail is supplier-led and doorstep delivery is a regulated niche — check licensing, insurance and transport rules before relying on it.`,
  },
  {
    title: 'Emergency / roadside delivery',
    text: `Emergency top-ups use the same metered approach where a dispatch unit can reach you. Roadside-assistance cover, insurer positions and local road/weather rules differ in ${name} — verify them before an emergency.`,
  },
  {
    title: 'Automated / telemetered fleet delivery',
    text: `Fleet orders can be metered, tracked and invoiced. If you run a fleet in ${name}, reconcile that with local fuel-tax, reporting, insurance and safety requirements.`,
  },
  {
    title: 'Generator refueling',
    text: `Standby-generator diesel refills use the 5–15 L per-order model, not bulk tankers. Outside Pakistan, confirm fuel grade, storage, ventilation and any local refueling permits in ${name}.`,
  },
  {
    title: 'App and web ordering',
    text: `Order on the web or the Android app (current build v${APP_VERSION}); both are built for Lahore/Pakistan addresses. In ${name}, treat them as information first and contact us before relying on them.`,
  },
  {
    title: 'Payments, receipts and support',
    text: `In Pakistan you can pay cash on delivery or with JazzCash, Easypaisa, NayaPay or a Raast bank transfer, with a QR/barcode invoice. Payment, tax and receipt norms in ${name} differ — confirm what a local provider offers.`,
  },
]

export function createCountryMeta(meta) {
  const { name, shortName } = meta
  return {
    ...meta,
    shortName: shortName || name,
    features: features(name),
    checklist: [
      'Confirm the fuel grade and your vehicle/generator requirement.',
      'Check the quantity (5–15 L) and the exact delivery address.',
      'Verify local licensing, insurance and transport/tax rules.',
    ],
  }
}

export const EXTRA_COUNTRIES = [
  createCountryMeta({
    slug: 'france',
    name: 'France',
    region: 'Europe',
    flag: '🇫🇷',
    intro:
      'A mature card-and-wallet payments market, dense urban delivery and a fuel retail sector dominated by forecourt operators. This guide helps international readers understand Zyphuel’s model and what to compare in France.',
    language: 'French and English are widely used; the Zyphuel website and app are in English.',
    payments: 'Cards and mobile wallets are routine; cash is accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
  }),
  createCountryMeta({
    slug: 'spain',
    name: 'Spain',
    region: 'Europe',
    flag: '🇪🇸',
    intro:
      'A strong mobile-payment culture, seasonal travel patterns and a forecourt-led fuel market. This guide sets out Zyphuel’s model so readers in Spain can compare it honestly with local options.',
    language: 'Spanish and English are widely used; the Zyphuel website and app are in English.',
    payments: 'Cards and mobile wallets are common; cash remains accepted in many settings.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
  }),
  createCountryMeta({
    slug: 'italy',
    name: 'Italy',
    region: 'Europe',
    flag: '🇮🇹',
    intro:
      'A fragmented regional market, strong local fuel retail and a growing interest on-demand services. This guide explains Zyphuel’s model for readers comparing options across Italy.',
    language: 'Italian and English are widely used; the Zyphuel website and app are in English.',
    payments: 'Cards and mobile wallets are common; cash is accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
  }),
  createCountryMeta({
    slug: 'turkey',
    name: 'Turkey',
    region: 'Europe / Asia',
    flag: '🇹🇷',
    intro:
      'A large, mobile-first market with a strong delivery culture and a fuel retail sector shaped by local suppliers. This guide helps international readers understand Zyphuel’s model and what to verify in Turkey.',
    language: 'Turkish and English are widely used; the Zyphuel website and app are in English.',
    payments: 'Cards and mobile wallets are common; cash is accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
  }),
]
