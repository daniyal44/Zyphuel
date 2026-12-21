import { APP_VERSION, APP_SIZE, RELEASE_DATE, MIN_ANDROID } from './appVersion.js'

// Centralized verified company and brand information for Zyphuel
export const COMPANY_INFO = {
  name: 'Zyphuel',
  legalName: 'Zyphuel',
  tagline: 'Doorstep Fuel Delivery in Lahore',
  description:
    'Zyphuel provides on-demand doorstep petrol, diesel, and utility delivery in Lahore with calibrated digital flow meters and live dispatch tracking.',
  phoneDisplay: '+92 3230-112464',
  phoneTel: '+923230112464',
  email: 'm.daniyalkhan490@gmail.com',
  complaintEmail: 'm.daniyalkhan490@gmail.com',
  domain: 'https://zyphuel.netlify.app',
  logoUrl: 'https://zyphuel.netlify.app/images/logo.webp',
  logoWideUrl: 'https://zyphuel.netlify.app/images/Zyphuel-logo.webp',
  hasMap: 'https://share.google/Nb4XGKYq5aU0nzLr3',
  headquarters: 'Lahore, Pakistan.',
  address: {
    streetAddress: '75-Main Boulevard, Gulberg III',
    addressLocality: 'Lahore',
    addressRegion: 'Punjab',
    postalCode: '54000',
    addressCountry: 'PK',
  },
  credentials: {
    companyName: 'Zyphuel',
    headquarters: 'Lahore, Pakistan.',
    founder: 'Muhammad Daniyal',
    role: 'Founder',
    officialWebsite: 'https://zyphuel.netlify.app',
    contactNumber: '+92 3230-112464',
    complaintEmail: 'm.daniyalkhan490@gmail.com',
  },
  geo: {
    latitude: 31.507534,
    longitude: 74.334949,
  },
  hours: 'Support Desk: Mon–Thu 8 AM – 10 PM, Fri–Sun 10 AM – 6 PM | Doorstep Orders: 8 AM – 10 PM Daily | WhatsApp Helpline: 24/7',
  orderHours: '8:00 AM – 10:00 PM Daily (PKT)',
  nightCutoffWindow: '10:00 PM – 8:00 AM (PKT)',
  founder: {
    name: 'Muhammad Daniyal',
    role: 'Founder',
    linkedin: 'https://www.linkedin.com/in/muhammad-daniyal490',
    github: 'https://github.com/daniyal44',
    facebook: 'https://www.facebook.com/muhammad.daniyal.522942/',
  },
  socials: {
    linkedinCompany: 'https://www.linkedin.com/company/zyphuel/',
    googleBusiness: 'https://share.google/Nb4XGKYq5aU0nzLr3',
    facebook: 'https://www.facebook.com/muhammad.daniyal.522942/',
  },
  app: {
    version: APP_VERSION,
    size: APP_SIZE,
    releaseDate: RELEASE_DATE,
    minAndroid: MIN_ANDROID,
    downloadUrl: 'https://zyphuel.netlify.app/APK/Zyphuel.apk',
  },
  serviceAreas: [
    'Gulberg',
    'DHA (Phase 1-9)',
    'Johar Town',
    'Model Town',
    'Wapda Town',
    'Cantonment (Cantt)',
    'Bahria Town',
    'Faisal Town',
    'Garden Town',
    'Valencia Town',
    'Township',
    'Green Town',
    'Allama Iqbal Town',
    'Samanabad',
    'Shalimar',
    'Mughalpura',
    'Canal Road corridor',
  ],
}

// ── Shared schema objects ───────────────────────────────────────────────
// Single source of truth: every page now imports these from `companyInfo` so the
// Organization and LocalBusiness nodes can never drift apart.  Keep every field
// identically structured across all consumers so the JSON‑LD @graph stays valid.

export const POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: '75-Main Boulevard, Gulberg III',
  addressLocality: 'Lahore',
  addressRegion: 'Punjab',
  postalCode: '54000',
  addressCountry: 'PK',
}

export const ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': 'https://zyphuel.netlify.app/#organization',
  name: 'Zyphuel',
  alternateName: [
    'Zyphuel Pakistan',
    'Zyphuel Fuel Delivery',
    'Zyphuel Mobile Refueling',
    'Zyphuel Technologies',
    'Zyphuel Energy Logistics',
  ],
  description:
    'Zyphuel delivers petrol and diesel to your door in Lahore, Pakistan — serving households, generator owners, and commercial fleets with calibrated 0.01L positive-displacement metering and live GPS tracking.',
  url: 'https://zyphuel.netlify.app',
  logo: 'https://zyphuel.netlify.app/images/logo.webp',
  image: 'https://zyphuel.netlify.app/images/logo.webp',
  telephone: '+923230112464',
  email: 'm.daniyalkhan490@gmail.com',
  hasMap: 'https://share.google/Nb4XGKYq5aU0nzLr3',
  sameAs: [
    'https://www.linkedin.com/company/zyphuel/',
    'https://www.linkedin.com/in/muhammad-daniyal490',
    'https://share.google/Nb4XGKYq5aU0nzLr3',
    'https://github.com/daniyal44',
    'https://www.facebook.com/muhammad.daniyal.522942/',
  ],
  address: {
    ...POSTAL_ADDRESS,
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+923230112464',
    contactType: 'customer service',
    availableLanguage: ['en', 'ur'],
    areaServed: 'PK',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 31.507534,
    longitude: 74.334949,
  },
  founder: {
    '@type': 'Person',
    '@id': 'https://zyphuel.netlify.app/#person-daniyal',
    name: 'Muhammad Daniyal',
    jobTitle: 'Founder',
    sameAs: [
      'https://www.linkedin.com/in/muhammad-daniyal490',
      'https://github.com/daniyal44',
      'https://www.facebook.com/muhammad.daniyal.522942/',
    ],
    knowsAbout: [
      'Fuel delivery logistics',
      'On-demand energy delivery',
      'Fleet refueling',
      'https://en.wikipedia.org/wiki/Fuel_dispenser',
      'https://en.wikipedia.org/wiki/Euro_V',
      'https://en.wikipedia.org/wiki/Diesel_engine',
      'https://en.wikipedia.org/wiki/Electric_generator',
    ],
  },
  knowsAbout: [
    'https://en.wikipedia.org/wiki/Fuel_dispenser',
    'https://en.wikipedia.org/wiki/Euro_V',
    'https://en.wikipedia.org/wiki/Lahore',
    'https://en.wikipedia.org/wiki/Diesel_engine',
    'https://en.wikipedia.org/wiki/Electric_generator',
    'On-demand fuel delivery',
    'Doorstep petrol delivery Lahore',
    'Generator diesel logistics Pakistan',
    'Calibrated electronic flow meters',
  ],
}

export const LOCAL_BUSINESS_SCHEMA = {
  '@type': ['LocalBusiness', 'GasStation'],
  '@id': 'https://zyphuel.netlify.app/#localbusiness',
  parentOrganization: {
    '@id': 'https://zyphuel.netlify.app/#organization',
  },
  name: 'Zyphuel Mobile Refueling & Fuel Agency',
  alternateName: [
    'Zyphuel Mobile Petrol Pump Lahore',
    'Zyphuel Fuel Agency Lahore',
    'Zyphuel Fuel Station On-Demand',
    'Zyphuel Energy Delivery',
  ],
  url: 'https://zyphuel.netlify.app',
  logo: 'https://zyphuel.netlify.app/images/logo.webp',
  image: 'https://zyphuel.netlify.app/images/logo.webp',
  telephone: '+923230112464',
  email: 'm.daniyalkhan490@gmail.com',
  priceRange: '$$',
  address: {
    ...POSTAL_ADDRESS,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 31.507534,
    longitude: 74.334949,
  },
  currenciesAccepted: 'PKR',
  paymentAccepted: 'Cash on Delivery, JazzCash, Easypaisa, NayaPay, Raast',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+923230112464',
    contactType: 'customer service',
    availableLanguage: ['en', 'ur'],
    hoursAvailable: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '10:00',
        closes: '20:00',
        name: 'Customer support desk & office verification',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Friday'],
        opens: '10:00',
        closes: '13:00',
        name: 'Customer support desk & office verification',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Friday'],
        opens: '14:00',
        closes: '16:00',
        name: 'Customer support desk & office verification',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday'],
        opens: '10:00',
        closes: '14:00',
        name: 'Customer support desk & office verification',
      },
    ],
    areaServed: 'PK',
  },
  areaServed: [
    { '@type': 'City', name: 'Lahore', sameAs: 'https://en.wikipedia.org/wiki/Lahore' },
    { '@type': 'AdministrativeArea', name: 'Gulberg, Lahore' },
    { '@type': 'AdministrativeArea', name: 'Defence Housing Authority (DHA) Lahore' },
    { '@type': 'AdministrativeArea', name: 'Johar Town, Lahore' },
    { '@type': 'AdministrativeArea', name: 'Model Town, Lahore' },
    { '@type': 'AdministrativeArea', name: 'Bahria Town, Lahore' },
    { '@type': 'AdministrativeArea', name: 'Cantt, Lahore' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Zyphuel Doorstep Refueling & Energy Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Doorstep Euro-V Super Petrol Delivery',
          description:
            'On-demand Super Euro-V petrol delivered directly to vehicles and homes with 0.01L digital calibrated metering.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Standby Generator Euro-V Diesel Refueling',
          description:
            'Scheduled and emergency diesel logistics for commercial, residential, and industrial generators.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Commercial Logistics Fleet Yard Refueling',
          description:
            'Bulk fuel replenishment for logistics vans, corporate vehicle fleets, and construction equipment.',
        },
      },
    ],
  },
  knowsAbout: [
    'Euro-V Fuel Standards',
    'Positive-Displacement Flow Meters',
    'OGRA Daily Fuel Pricing',
    'Standby Generator Refueling Logistics',
    'Doorstep Fuel Delivery Systems',
    'NFPA 385 Hazardous Material Safety',
    'Petrol Pump Operations Lahore',
    'Fuel Agency Bulk Supply Lahore',
    'Industrial Diesel Delivery Logistics',
  ],
  hasMap: 'https://share.google/Nb4XGKYq5aU0nzLr3',
  founder: {
    '@id': 'https://zyphuel.netlify.app/#person-daniyal',
  },
}

// ── Website schema ─────────────────────────────────────────────────────────
// Single source: every page imports WEBSITE_SCHEMA from `companyInfo` instead of
// defining it inline. Keeps Organization/LocalBusiness/@graph nodes in sync.
export const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': 'https://zyphuel.netlify.app/#website',
  url: 'https://zyphuel.netlify.app',
  name: 'Zyphuel',
  description: 'Zyphuel delivers on-demand petrol and diesel to homes, businesses, and fleets across Lahore, Pakistan, with calibrated digital flow meters.',
  publisher: {
    '@id': 'https://zyphuel.netlify.app/#organization'
  }
}

// ── Postal address ──────────────────────────────────────────────────────────
// Single source of truth for all emitted PostalAddress nodes. Every page spreads
// this object so the address can only be edited in one place (companyInfo.js).

// ── Derived ──────────────────────────────────────────────────────────────
// These are re‑exported here so the import surface stays the same, but downstream
// files (prerender.js, useSEO.js) import directly from the individual exports above.

// ── Version / cache hint ────────────────────────────────────────────────
// Bump this when any schema field changes so a rebuild re‑evaluates the graph;
// the SSG pipeline will detect the diff and refresh all 32 routes.
export const SCHEMA_VERSION = '2026-12-12-post-nap-guard'
