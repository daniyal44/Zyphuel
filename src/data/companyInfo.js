import { APP_VERSION, APP_SIZE, RELEASE_DATE, MIN_ANDROID } from './appVersion.js';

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
  logoUrl: 'https://zyphuel.netlify.app/images/logo.png',
  logoWideUrl: 'https://zyphuel.netlify.app/images/Zyphuel-logo.png',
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
    role: 'Founder & Leading Web Developer',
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
    role: 'Founder & Leading Web Developer',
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
    'Canal Road corridor'
  ]
};

// Schema.org PostalAddress built from COMPANY_INFO, so the street address exists in
// exactly one place. prerender.js, useSEO.js, HomePage and ServicesPage spread this
// object instead of repeating literals — a mismatch between them is what produced the
// old `streetAddress: "Lahore"` vs `"75-Main Boulevard, Gulberg III"` split.
// index.html carries a static copy of this graph for pre-hydration crawlers; keep its
// streetAddress identical to COMPANY_INFO.address.streetAddress.
export const POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: COMPANY_INFO.address.streetAddress,
  addressLocality: COMPANY_INFO.address.addressLocality,
  addressRegion: COMPANY_INFO.address.addressRegion,
  postalCode: COMPANY_INFO.address.postalCode,
  addressCountry: COMPANY_INFO.address.addressCountry,
};
