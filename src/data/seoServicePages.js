/**
 * Content source for the three commercial service landing pages.
 *
 * Why these pages exist (Google Search Console, 12-month export 2026-12-11):
 *   - `petrol refill`            32 impressions @ position 4.4  → 0 clicks
 *   - `fuel near me`             29 impressions @ position 5.5  → 0 clicks
 *   - `diesel refueling services`28 impressions @ position 43.8 → 0 clicks
 *   - `emergency fuel delivery`   7 impressions @ position 5.3  → 0 clicks
 * Those queries were landing on the homepage and on /services/, which mix four
 * different offers in one document. Each entity below answers one of those
 * intents on its own URL.
 *
 * Everything here is read by BOTH the React page
 * (`src/pages/FuelServiceLandingPage.jsx`) and the prerenderer
 * (`prerender.js` → title, meta, canonical, Service/FAQPage/Breadcrumb schema,
 * sitemap entry). Keeping one source means the visible copy and the structured
 * data can never drift apart.
 *
 * Business rules that MUST stay accurate (see AGENTS.md):
 *   5 L minimum / 15 L maximum, +1 L step, chips 5/7/10/12/15.
 *   Rs. 300 delivery fee for 5–10 L; 11L=320, 12L=340, 13L=360, 14L=380, 15L=400.
 *   Fuel billed at OGRA ex-depot rate + Rs. 5.00/L.
 *   One delivery window only: within 45 minutes. No urgent/express tier.
 *   Online order intake 8:00 AM – 10:00 PM PKT daily; WhatsApp helpline 24/7.
 *   Exactly four refueling targets; no jerrycans or loose containers.
 */

const FEE_ROWS = [
  ['5 litres', 'Rs. 300'],
  ['7 litres', 'Rs. 300'],
  ['10 litres', 'Rs. 300'],
  ['11 litres', 'Rs. 320'],
  ['12 litres', 'Rs. 340'],
  ['13 litres', 'Rs. 360'],
  ['14 litres', 'Rs. 380'],
  ['15 litres (maximum)', 'Rs. 400'],
]

const ORDER_STEPS = [
  {
    title: 'Open the order page or the Android app',
    text: 'Go to the Zyphuel order page, or open the Zyphuel Android APK if you have it installed. No account is required to see the price before you confirm.',
  },
  {
    title: 'Pick the fuel grade and refueling target',
    text: 'Choose Super Petrol (92 octane), High-Octane 97 or Euro-V Diesel, then select exactly one of the four supported targets: Car/Sedan/SUV, Motorbike/Scooter, Standby Generator or Commercial Machinery.',
  },
  {
    title: 'Set the quantity',
    text: 'Pick 5, 7, 10, 12 or 15 litres, or type any whole number between 5 and 15. The delivery fee and fuel line are shown before you submit.',
  },
  {
    title: 'Confirm your Lahore address',
    text: 'Drop a pin or enter the street address. Dispatch assigns the nearest calibrated micro-refueler to that location.',
  },
  {
    title: 'Receive, verify, pay',
    text: 'The pilot pumps into your tank through a metered pistol, shows the dispensed litres on the flow meter, and issues a QR/barcoded invoice. Pay cash on delivery or scan to pay with JazzCash, Easypaisa, NayaPay or a Raast bank transfer.',
  },
]

const COVERAGE_AREAS = [
  'Gulberg I, II, III and MM Alam Road',
  'DHA Phase 1 to Phase 9 (including Prism and Rahbar)',
  'Johar Town and PIA Society',
  'Model Town, Garden Town and Faisal Town',
  'Wapda Town, Valencia Town and Lake City',
  'Bahria Town and Askari I to XI',
  'Lahore Cantt and Cavalry Ground',
  'Allama Iqbal Town, Samanabad, Township and Green Town',
  'Sundar Industrial Estate and Quaid-e-Azam Industrial Estate',
]

const SHARED_FAQ = {
  q: 'What if I order outside 8:00 AM – 10:00 PM?',
  a: 'Online order intake closes at 10:00 PM PKT and reopens at 8:00 AM. Between 10:00 PM and 8:00 AM the order button is disabled and the server rejects new orders. The WhatsApp helpline on +92 3230-112464 stays available around the clock for emergencies.',
}

const SHARED_FAQ_2 = {
  q: 'Do you fill jerrycans or storage drums?',
  a: 'No. Zyphuel refuels the four supported targets only — Car/Sedan/SUV, Motorbike/Scooter, Standby Generator and Commercial Machinery — using a direct tank connection. Loose containers, jerrycans and safe storage drums are not filled.',
}

const SHARED_FAQ_3 = {
  q: 'Can I pay with cash?',
  a: 'Yes. Cash on delivery is available for 5 to 10 litre orders. Every pilot also carries QR payment for JazzCash, Easypaisa, NayaPay and Raast bank transfer, and corporate accounts can be billed on 15- or 30-day terms.',
}

export const FUEL_SERVICE_PAGES = [
  {
    path: '/petrol-delivery-lahore/',
    slug: 'petrol-delivery-lahore',
    shortName: 'Petrol Delivery in Lahore',
    serviceType: 'Petrol delivery',
    image: '/images/fuel.png',
    title: 'Petrol Delivery in Lahore — Doorstep Refill | Zyphuel',
    metaDescription:
      'Order 5–15 litres of Euro-V petrol or High-Octane 97 to your car, bike or home in Lahore. Rs. 300 delivery fee for 5–10 L, calibrated meter, 45-minute dispatch.',
    keywords:
      'petrol delivery lahore, petrol delivery near me, online petrol delivery, petrol home delivery, petrol refill at home, petrol at home, petrol delivery service, petrol service near me, mobile petrol delivery, doorstep petrol delivery, high octane 97 delivery lahore, petrol refill',
    h1: 'Petrol Delivery in Lahore: Doorstep Refuelling Within 45 Minutes',
    answer:
      'Yes — you can order petrol online in Lahore and have it pumped directly into your car, motorbike or generator at your address. Zyphuel delivers 5 to 15 litres of Euro-V Super Petrol (92 octane) or High-Octane 97 within 45 minutes, measured on a calibrated digital flow meter, for a delivery fee of Rs. 300 on 5–10 litre orders.',
    intro: [
      'Petrol delivery replaces the pump trip, not the fuel itself. The petrol is the same terminal-sourced Euro-V product sold at a filling station; what changes is that you never queue for it, and the quantity is printed on a metered invoice instead of a pump dial you cannot re-check afterwards.',
      'This page covers what you can order, what it costs, how the refuel is physically done, and which parts of Lahore are inside the dispatch zone.',
    ],
    sections: [
      {
        heading: 'What you can order for petrol delivery in Lahore',
        paragraphs: [
          'Two grades are available. Super Petrol is the 92-octane grade suited to most cars, bikes and scooters. High-Octane 97 is the premium grade for high-compression engines and vehicles that specify it in the manual. Both are drawn from licensed oil marketing terminals and are billed at the official OGRA ex-depot rate plus a controlled Rs. 5.00 per litre retail margin.',
          'Volume is fixed at 5 litres minimum and 15 litres maximum per doorstep dispatch, in 1-litre steps. You can select a rapid chip (5, 7, 10, 12 or 15 litres) or type a custom number inside that range.',
        ],
        bullets: [
          'Car / Sedan / SUV — pumped into the vehicle tank wherever it is parked',
          'Motorbike / Scooter — direct tank refill at home, office or roadside',
          'Standby Generator — direct fill for petrol generators',
          'Commercial Machinery — small plant and equipment that runs on petrol',
        ],
      },
      {
        heading: 'How a doorstep petrol refill works',
        paragraphs: [
          'The whole flow takes about a minute of your time to place and a few minutes at the kerb. A trained pilot arrives in a purpose-built micro-refueler with a double-walled tank, an anti-static earthing reel and a metered dispensing pistol, then refuels the target you selected.',
        ],
        steps: ORDER_STEPS,
      },
      {
        heading: 'Petrol delivery vs driving to a petrol pump',
        paragraphs: [
          'A pump trip has costs that never appear on the receipt: the fuel burned driving there and back, the queue, and the fact that you cannot verify the litres after you leave the forecourt. Doorstep delivery makes those costs explicit instead — a fixed fee you see before you confirm, plus a metered litre count.',
          'For a 7-litre order the delivery fee is Rs. 300 and the fuel carries a Rs. 5.00 per litre margin. That is a transparent premium in exchange for not making the trip. For a 15-litre order the fee is Rs. 400, which is the highest fee Zyphuel charges.',
        ],
        bullets: [
          'No queue and no detour fuel burn',
          'Litres printed on a QR/barcoded invoice you keep',
          'Cash on delivery accepted, or scan to pay on arrival',
          'Same Euro-V grade sold at the pump, from the same terminals',
        ],
      },
      {
        heading: 'When petrol delivery makes sense — and when it does not',
        paragraphs: [
          'Doorstep refuelling fits a partly empty tank, a car that is parked for the week, a bike that is awkward to push to a station, or a generator that needs a top-up. It is not a substitute for a full 40-litre fill at a forecourt: the 15-litre doorstep ceiling exists for safety and rapid dispatch, so a nearly empty large tank usually needs more than one order or a station visit.',
          'If your vehicle is stranded with a dry tank, read the emergency fuel delivery page first — the roadside procedure is different and safety comes first.',
        ],
      },
    ],
    pricing: {
      heading: 'Petrol delivery charges in Lahore',
      intro:
        'The delivery fee depends only on volume, never on distance inside the service area. There is no surge pricing and no express tier — every order is dispatched within 45 minutes.',
      note:
        'Fuel is billed separately at the official OGRA ex-depot rate plus Rs. 5.00 per litre. Rates change with the government notification, so the live figure is always shown on the order page rather than printed here.',
    },
    coverage: {
      heading: 'Where petrol delivery is available in Lahore',
      paragraphs: [
        'Dispatch covers Lahore city. Coverage is confirmed per address at checkout — if a pin falls outside the operating zone, the order page says so before you pay anything.',
      ],
      areas: COVERAGE_AREAS,
    },
    faqs: [
      {
        q: 'Can petrol be delivered to my home in Lahore?',
        a: 'Yes. Zyphuel delivers 5 to 15 litres of Euro-V petrol or High-Octane 97 to a home, office or roadside location in Lahore, pumped directly into the vehicle or generator tank, within 45 minutes of order confirmation.',
      },
      {
        q: 'How much does petrol delivery cost in Lahore?',
        a: 'The delivery fee is Rs. 300 for 5 to 10 litres and rises by Rs. 20 per litre from 11 litres (Rs. 320) to the 15-litre maximum (Rs. 400). The fuel itself is billed at the official OGRA rate plus a Rs. 5.00 per litre margin, and the total is shown before you confirm.',
      },
      {
        q: 'Is the delivered petrol the same as a petrol pump?',
        a: 'Yes. Zyphuel lifts Euro-V Super Petrol (92 octane) and High-Octane 97 from licensed oil marketing terminals — the same supply chain that feeds retail forecourts — and dispenses it through a calibrated positive-displacement flow meter accurate to 0.01 litres.',
      },
      {
        q: 'How is the petrol quantity verified?',
        a: 'The pilot dispenses through a digital flow meter and the dispensed volume is printed on a QR/barcoded invoice, so you can re-read the exact litres after the vehicle has been refuelled. Nothing is estimated by dipstick or by eye.',
      },
      {
        q: 'Can I book a recurring petrol refill?',
        a: 'Yes. Recurring schedules are available for households, small fleets and commercial sites inside Lahore, either through the order page or by asking the dispatch desk on WhatsApp. Each scheduled visit is still capped at 15 litres per doorstep dispatch.',
      },
      SHARED_FAQ_3,
      SHARED_FAQ,
      SHARED_FAQ_2,
    ],
    related: [
      {
        label: 'Diesel delivery in Lahore',
        to: '/diesel-delivery-lahore/',
        description: 'Euro-V diesel for standby generators, fleets and machinery.',
      },
      {
        label: 'Emergency fuel delivery in Lahore',
        to: '/emergency-fuel-delivery-lahore/',
        description: 'Stranded with a dry tank? The roadside procedure and what to send us.',
      },
      {
        label: 'All services, grades and fees',
        to: '/services/',
        description: 'The full service catalogue with the 5–15 litre fee table.',
      },
      {
        label: 'Order petrol online',
        to: '/order/',
        description: 'Place a doorstep order in about a minute.',
      },
    ],
  },
  {
    path: '/diesel-delivery-lahore/',
    slug: 'diesel-delivery-lahore',
    shortName: 'Diesel Delivery in Lahore',
    serviceType: 'Diesel delivery',
    image: '/images/tank.png',
    title: 'Diesel Delivery in Lahore — Generators & Fleets | Zyphuel',
    metaDescription:
      'Euro-V diesel delivered to generators, fleets and machinery in Lahore. 5–15 L doorstep orders, Rs. 300–400 fee, metered invoice, dispatch within 45 minutes.',
    keywords:
      'diesel delivery lahore, diesel delivery near me, diesel home delivery, diesel refueling services, diesel supply near me, diesel suppliers near me, generator diesel delivery lahore, online diesel delivery, diesel fuel delivery, mobile diesel delivery, diesel delivery service',
    h1: 'Diesel Delivery in Lahore for Generators, Fleets and Machinery',
    answer:
      'Zyphuel delivers Euro-V diesel to standby generators, commercial fleets and machinery across Lahore. Order 5 to 15 litres online, and a calibrated micro-refueler fills the tank directly at your address within 45 minutes, with a metered invoice and a delivery fee of Rs. 300 for 5–10 litre orders.',
    intro: [
      'Diesel is usually bought in a hurry during a power cut, which is exactly when a forecourt run is most expensive. Doorstep delivery removes the trip: the generator tank is filled where the generator stands, including rooftop and basement installations, using a long-reach hose.',
      'The fuel is Euro-V ultra-low-sulphur diesel from licensed terminals, which is the grade modern generator and engine manufacturers specify for injector life.',
    ],
    sections: [
      {
        heading: 'Where doorstep diesel delivery is used',
        paragraphs: [
          'Zyphuel supports exactly four refueling targets, and three of them are the usual diesel consumers. The service is deliberately narrow: every dispatch is a direct tank connection, never a container handover.',
        ],
        bullets: [
          'Standby Generator — residential, plaza, clinic, school and factory gensets',
          'Commercial Machinery — forklifts, mini-excavators, compressors and site plant',
          'Car / Sedan / SUV — diesel passenger vehicles parked at home or work',
          'Motorbike / Scooter — where a diesel two-wheeler is in use',
        ],
      },
      {
        heading: 'How generator diesel refueling works',
        paragraphs: [
          'Tell dispatch where the generator sits and whether the tank is on the roof, in a basement or at ground level. The pilot brings a high-pressure hose with enough reach for rooftop and basement installations, earths the bowser against static, and fills through an anti-spill nozzle.',
        ],
        steps: ORDER_STEPS,
      },
      {
        heading: 'What diesel delivery costs in Lahore',
        paragraphs: [
          'The delivery fee is volume-based and fixed inside the service area: Rs. 300 for 5 to 10 litres, then +Rs. 20 per litre up to Rs. 400 at the 15-litre ceiling. Diesel itself is billed at the OGRA ex-depot rate plus Rs. 5.00 per litre.',
          'Larger requirements are handled differently. The 5–15 litre band is the doorstep consumer format; bulk commercial supply for tanks above 15 litres is arranged through a scheduled contract rather than a single order, so the pricing is quoted per site.',
        ],
      },
      {
        heading: 'Scheduled refills instead of emergency top-ups',
        paragraphs: [
          'Most generator owners do not want to think about diesel at all. A scheduled refill means the tank is topped up before the outage rather than during it, which removes the last-minute WhatsApp message and the risk of a genset stalling mid-load.',
          'Recurring schedules can be set for a household, a plaza, a clinic or a fleet yard. Consumption pattern, tank size and preferred window are recorded once, and each visit is still capped at the 15-litre doorstep limit unless a commercial contract is in place.',
        ],
      },
    ],
    pricing: {
      heading: 'Diesel delivery charges in Lahore',
      intro:
        'Fees depend on volume only. No distance surcharge, no surge pricing and no express tier — every order is dispatched within 45 minutes.',
      note:
        'Diesel is billed at the official OGRA ex-depot rate plus Rs. 5.00 per litre. The current rate is always shown on the order page, because the government revises it periodically.',
    },
    coverage: {
      heading: 'Diesel delivery areas in Lahore',
      paragraphs: [
        'Generator and machinery refueling covers Lahore city and the industrial estates inside it. Coverage is confirmed per address at checkout before payment.',
      ],
      areas: COVERAGE_AREAS,
    },
    faqs: [
      {
        q: 'Can diesel be delivered at home in Lahore?',
        a: 'Yes. Households and businesses in Lahore can have 5 to 15 litres of Euro-V diesel delivered to a standby generator, diesel vehicle or machine at their address, with a metered invoice and a delivery fee of Rs. 300 on 5–10 litre orders.',
      },
      {
        q: 'Do you deliver diesel for generators during load-shedding?',
        a: 'Yes. Generator refueling is a core service and runs throughout the daily order window of 8:00 AM to 10:00 PM PKT. Scheduled refills are recommended so a tank never runs dry during an outage; the 24/7 WhatsApp helpline handles out-of-hours emergencies.',
      },
      {
        q: 'How much does diesel delivery cost?',
        a: 'Delivery is Rs. 300 for 5 to 10 litres, then Rs. 320, 340, 360 and 380 for 11, 12, 13 and 14 litres, and Rs. 400 at the 15-litre maximum. The diesel itself is charged at the OGRA ex-depot rate plus a Rs. 5.00 per litre margin.',
      },
      {
        q: 'Can you fill a rooftop or basement generator tank?',
        a: 'Yes. The micro-refueler carries a long-reach high-pressure hose and an anti-spill nozzle, so rooftop, basement and courtyard generator tanks can be filled directly. Mention the tank position when ordering so the right hose length is loaded.',
      },
      {
        q: 'What about diesel for a factory or a large fleet tank?',
        a: 'Orders above 15 litres are handled as scheduled commercial supply rather than a consumer doorstep order. Contact the dispatch desk with the site address, tank capacity and expected monthly consumption for a quoted contract.',
      },
      SHARED_FAQ_3,
      SHARED_FAQ_2,
      SHARED_FAQ,
    ],
    related: [
      {
        label: 'Petrol delivery in Lahore',
        to: '/petrol-delivery-lahore/',
        description: 'Euro-V petrol and High-Octane 97 for cars, bikes and generators.',
      },
      {
        label: 'Emergency fuel delivery in Lahore',
        to: '/emergency-fuel-delivery-lahore/',
        description: 'What to do when the tank is already empty.',
      },
      {
        label: 'Generator refueling services guide',
        to: '/blog/generator-refueling-services-lahore/',
        description: 'How industrial and standby generator refueling is planned.',
      },
      {
        label: 'Order diesel online',
        to: '/order/',
        description: 'Place a metered doorstep diesel order.',
      },
    ],
  },
  {
    path: '/emergency-fuel-delivery-lahore/',
    slug: 'emergency-fuel-delivery-lahore',
    shortName: 'Emergency Fuel Delivery in Lahore',
    serviceType: 'Emergency fuel delivery',
    image: '/images/1.jpeg',
    title: 'Emergency Fuel Delivery in Lahore — Out of Petrol? | Zyphuel',
    metaDescription:
      'Ran out of petrol or diesel in Lahore? Send your live location on WhatsApp and a metered fuel bowser reaches you within 45 minutes. 5–15 L, Rs. 300 fee.',
    keywords:
      'emergency fuel delivery lahore, emergency petrol delivery, urgent petrol delivery, running out of fuel, fuel near me now, petrol delivery on road, roadside fuel assistance lahore, emergency diesel delivery, out of petrol help lahore',
    h1: 'Emergency Fuel Delivery in Lahore When You Run Out of Fuel',
    answer:
      'If your vehicle has run dry, pull over safely, switch on the hazard lights and stay with the car. Then send your live WhatsApp location to +92 3230-112464. Zyphuel dispatches a metered fuel bowser carrying 5 to 15 litres of Euro-V petrol or diesel, and reaches you within 45 minutes inside the Lahore service area.',
    intro: [
      'Running out of fuel is a safety problem before it is a logistics problem. The priority order is always: get off the traffic lane, make the vehicle visible, keep people away from the carriageway, and only then arrange fuel.',
      'This page explains the roadside procedure, what to send dispatch so the right bowser is loaded, and what the delivery costs.',
    ],
    sections: [
      {
        heading: 'What to do first, before you order fuel',
        paragraphs: [
          'Do these steps in order. They matter more than the fuel itself, especially on the Ring Road, the motorway link roads and any fast urban corridor.',
        ],
        bullets: [
          'Steer onto the shoulder or the left edge and stop as far from moving traffic as you can',
          'Switch on hazard lights immediately and raise the bonnet or tie a visible cloth to signal distress',
          'Place a reflective triangle about 50 metres behind the vehicle if you carry one',
          'Keep passengers, especially children, on the far side of the barrier and away from the lane',
          'Do not walk along a highway carrying a plastic bottle or can of fuel — never do this',
          'Share your live location rather than describing landmarks; a dropped pin is faster and safer',
        ],
      },
      {
        heading: 'How to request emergency fuel in Lahore',
        paragraphs: [
          'Two channels are always open. The WhatsApp helpline is staffed 24/7 and accepts a live location pin plus a photo of the fuel gauge. The website order page takes a full metered order and is available daily from 8:00 AM to 10:00 PM PKT.',
          'Whichever channel you use, have four things ready: the live pin, the fuel grade, the litres needed (5 to 15), and the vehicle make or plate so the pilot finds you.',
        ],
        steps: ORDER_STEPS,
      },
      {
        heading: 'How fast is emergency fuel delivery?',
        paragraphs: [
          'Inside the covered Lahore area the target is dispatch within 45 minutes of confirmation. That is the same single delivery window used for every Zyphuel order — there is no paid express tier and no priority queue, because there is only one queue.',
          'The 45 minutes is a dispatch target, not a guarantee. Traffic on Canal Road, the Ring Road and Main Boulevard at peak hours can extend it. If you are on a motorway outside the city, tell dispatch your exact location first: doorstep coverage is Lahore, and a highway rescue may need a different arrangement.',
        ],
      },
      {
        heading: 'What emergency fuel delivery costs',
        paragraphs: [
          'Emergency dispatch carries the standard fee — nothing extra is added for urgency. Fuel is billed at the OGRA ex-depot rate plus Rs. 5.00 per litre, and the delivery fee is Rs. 300 for 5 to 10 litres, rising to Rs. 400 at the 15-litre maximum.',
          'Payment is cash on delivery for 5–10 litre orders, or a QR scan on arrival for JazzCash, Easypaisa, NayaPay and Raast. Requests outside the 8:00 AM – 10:00 PM online window are handled through WhatsApp.',
        ],
      },
      {
        heading: 'Important limits',
        paragraphs: [
          'A roadside bowser is not a towing service, a jump start or a mechanical repair. Zyphuel supplies fuel into a supported vehicle tank only. Loose containers, jerrycans and drums are never filled, because decanting petrol into an ungrounded container at the roadside is a fire risk.',
          'If the vehicle will not start after refuelling, the problem is no longer fuel — call your workshop or a roadside assistance service.',
        ],
      },
    ],
    pricing: {
      heading: 'Emergency fuel delivery charges',
      intro:
        'Emergency dispatch uses exactly the same fee table as a planned order. Urgency is not surcharged.',
      note:
        'Fuel is billed at the official OGRA ex-depot rate plus Rs. 5.00 per litre, shown live on the order page at the time you order.',
    },
    coverage: {
      heading: 'Where roadside fuel delivery reaches in Lahore',
      paragraphs: [
        'Coverage follows the Lahore dispatch zone. Share the exact pin so dispatch can confirm the location before a bowser is assigned.',
      ],
      areas: COVERAGE_AREAS,
    },
    faqs: [
      {
        q: 'What should I do if my car runs out of petrol in Lahore?',
        a: 'Move onto the shoulder, switch on the hazard lights, place a warning triangle if you have one, and keep passengers away from the traffic lane. Then send a live location pin on WhatsApp to +92 3230-112464. A metered bowser with 5 to 15 litres of petrol or diesel is dispatched, targeting arrival within 45 minutes inside Lahore.',
      },
      {
        q: 'How long does emergency fuel delivery take?',
        a: 'The target is dispatch within 45 minutes of confirmation across the covered Lahore area. Peak-hour traffic on Canal Road, the Ring Road and Main Boulevard can extend that. There is no paid express tier — every order uses the same single window.',
      },
      {
        q: 'Is emergency fuel delivery more expensive?',
        a: 'No. The delivery fee is Rs. 300 for 5 to 10 litres and scales to Rs. 400 at 15 litres, exactly as for a planned order. Fuel is charged at the OGRA ex-depot rate plus Rs. 5.00 per litre.',
      },
      {
        q: 'Can you bring fuel in a jerrycan?',
        a: 'No. Fuel is dispensed from a sealed, metered bowser directly into the vehicle tank. Loose containers are not filled, and walking along a road with a plastic bottle of petrol is dangerous and should be avoided.',
      },
      {
        q: 'Can I order emergency fuel at night?',
        a: 'Online ordering closes at 10:00 PM PKT and reopens at 8:00 AM. Outside those hours the order button is disabled and server-side checks reject submissions. The WhatsApp helpline on +92 3230-112464 remains available 24/7 for emergencies.',
      },
      {
        q: 'Do you cover the motorway outside Lahore?',
        a: 'Doorstep delivery is scoped to Lahore city. For a breakdown on a motorway or highway outside the city, message the WhatsApp helpline with the exact location first so dispatch can confirm whether the position is serviceable before you rely on it.',
      },
      SHARED_FAQ_2,
    ],
    related: [
      {
        label: 'Petrol delivery in Lahore',
        to: '/petrol-delivery-lahore/',
        description: 'Planned doorstep petrol refills for cars, bikes and generators.',
      },
      {
        label: 'Diesel delivery in Lahore',
        to: '/diesel-delivery-lahore/',
        description: 'Generator, fleet and machinery diesel supply.',
      },
      {
        label: 'Roadside breakdown guide',
        to: '/blog/emergency-petrol-delivery-near-me-roadside-guide/',
        description: 'The full safety procedure when fuel runs out on the road.',
      },
      {
        label: 'Contact the 24/7 helpline',
        to: '/contact/',
        description: 'WhatsApp, call and support desk details.',
      },
    ],
  },
]

/** Fee table shared by the three landing pages so the numbers never diverge. */
export const DOORSTEP_FEE_ROWS = FEE_ROWS

export const FUEL_SERVICE_BY_PATH = Object.fromEntries(
  FUEL_SERVICE_PAGES.map((page) => [page.path, page])
)
