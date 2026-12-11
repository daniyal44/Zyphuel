/**
 * Editorial links from blog articles into the three commercial service pages
 * (/petrol-delivery-lahore/, /diesel-delivery-lahore/, /emergency-fuel-delivery-lahore/).
 *
 * Each entry is written as a real sentence, not a keyword dump: `lead` + anchor + `tail`
 * renders as one contextual paragraph inside the article body, so the blog post keeps
 * reading like an article and the service page gets a body-level, topically-matched link
 * instead of only the generic footer/nav path.
 *
 * Facts used here are the locked commercial rules (5–15 L, Rs. 300 for 5–10 L,
 * Rs. 320–400 for 11–15 L, OGRA + Rs. 5.00/L markup, single 45-minute window,
 * 8 AM–10 PM order intake, 24/7 WhatsApp). Do not add claims that are not on the page.
 */
export const BLOG_SERVICE_LINKS = {
  'future-of-fuel-delivery-lahore': {
    path: '/petrol-delivery-lahore/',
    label: 'Petrol delivery in Lahore',
    lead: 'Daily pricing only helps if you can order before the rate moves, which is exactly what ',
    anchor: 'doorstep petrol delivery in Lahore',
    tail: ' is built for: the price you see is the official OGRA rate plus a fixed Rs. 5.00 per litre margin, with the delivery fee shown before you confirm.',
  },
  'download-zyphuel-apk-guide': {
    path: '/petrol-delivery-lahore/',
    label: 'Petrol delivery in Lahore',
    lead: 'The app is only the ordering layer; the fuel itself arrives through ',
    anchor: 'petrol refill at your home or office in Lahore',
    tail: ', pumped from a calibrated meter into the vehicle or generator tank in 5 to 15 litre dispatches.',
  },
  'generator-refueling-services-lahore': {
    path: '/diesel-delivery-lahore/',
    label: 'Diesel delivery in Lahore',
    lead: 'Standby generators are one of the four supported refuel targets, and the operational side of that is documented on ',
    anchor: 'diesel delivery in Lahore for generators, fleets and machinery',
    tail: ', including the 5–15 litre band and how a top-up is scheduled around load-shedding hours.',
  },
  'generator-diesel-lpg-delivery-lahore': {
    path: '/diesel-delivery-lahore/',
    label: 'Diesel delivery in Lahore',
    lead: 'Only diesel generators are refuelled — LPG is not a supported fuel — and the exact scope is set out on ',
    anchor: 'diesel delivery in Lahore for standby generators',
    tail: ', which lists the accepted targets and the volumes each one realistically needs.',
  },
  'iot-telemetry-fuel-delivery': {
    path: '/petrol-delivery-lahore/',
    label: 'Petrol delivery in Lahore',
    lead: 'Every measurement described in this article ends up on a customer invoice, and you can see what that looks like on ',
    anchor: 'petrol delivery in Lahore with a calibrated digital meter',
    tail: ', where the litre count comes from the flow meter rather than the pump display.',
  },
  'zyphuel-calibrated-telemetry-fleet': {
    path: '/diesel-delivery-lahore/',
    label: 'Diesel delivery in Lahore',
    lead: 'Fleet operators get the same meter discipline described here, applied to scheduled refuelling, on ',
    anchor: 'diesel delivery in Lahore for commercial fleets',
    tail: ', which also covers consolidated invoicing for multiple vehicles at one address.',
  },
  'global-vs-pakistan-on-demand-fuel-delivery-benchmarks': {
    path: '/petrol-delivery-lahore/',
    label: 'Petrol delivery in Lahore',
    lead: 'For the local version of the model compared in this article, the operational detail is on ',
    anchor: 'petrol delivery in Lahore',
    tail: ': fixed 5–15 litre volumes, one 45-minute delivery window, and no priority surcharge tier.',
  },
  'can-you-buy-petrol-online-how-to-order-guide': {
    path: '/petrol-delivery-lahore/',
    label: 'Petrol delivery in Lahore',
    lead: 'If you want the short version instead of the full walkthrough, ',
    anchor: 'petrol delivery in Lahore',
    tail: ' states what you can order, what it costs and which parts of the city are inside the dispatch zone.',
  },
  'emergency-petrol-delivery-near-me-roadside-guide': {
    path: '/emergency-fuel-delivery-lahore/',
    label: 'Emergency fuel delivery in Lahore',
    lead: 'The roadside procedure in this guide is summarised as a checklist on ',
    anchor: 'emergency fuel delivery in Lahore',
    tail: ', including what to tell the dispatcher, where to wait, and what the 10:00 PM online cutoff means for a late-night breakdown.',
  },
  'petrol-price-today-pakistan-fuel-delivery-cost-calculator': {
    path: '/petrol-delivery-lahore/',
    label: 'Petrol delivery in Lahore',
    lead: 'The calculator here gives you the per-litre cost; the fee ladder and the ordering steps sit on ',
    anchor: 'petrol delivery in Lahore',
    tail: ', where the total is itemised before you confirm the order.',
  },
  'petrol-pump-near-me-lahore-doorstep-alternative': {
    path: '/petrol-delivery-lahore/',
    label: 'Petrol delivery in Lahore',
    lead: 'The queue-free version of the pump trip described here is ',
    anchor: 'doorstep petrol delivery in Lahore',
    tail: ', which explains how a short-fuelled tank gets topped up without a forecourt visit.',
  },
  'diesel-delivery-lahore-price-per-litre-fleet-budget': {
    path: '/diesel-delivery-lahore/',
    label: 'Diesel delivery in Lahore',
    lead: 'The per-litre maths in this article uses the same rates you can check on ',
    anchor: 'diesel delivery in Lahore for generators, fleets and machinery',
    tail: ', where each grade, volume step and delivery fee is listed in one place.',
  },
  'fuel-delivery-charges-lahore-explained': {
    path: '/petrol-delivery-lahore/',
    label: 'Petrol delivery in Lahore',
    lead: 'The fee structure explained here applies across all grades; the live ordering version is on ',
    anchor: 'petrol delivery in Lahore',
    tail: ', where the Rs. 300 fee for 5–10 litres and the Rs. 320–400 band for 11–15 litres are applied at checkout.',
  },
  'generator-diesel-consumption-lahore-load-shedding-plan': {
    path: '/diesel-delivery-lahore/',
    label: 'Diesel delivery in Lahore',
    lead: 'Once you know your hourly burn rate, the next step is a top-up, and ',
    anchor: 'diesel delivery in Lahore',
    tail: ' covers the dispatch side — including how the 15 litre per-order cap affects a multi-generator site.',
  },
  'zyphuel-ios-app-step-by-step-guide': {
    path: '/petrol-delivery-lahore/',
    label: 'Petrol delivery in Lahore',
    lead: 'Whichever platform you order from, the fuel arrives the same way, and ',
    anchor: 'petrol delivery in Lahore',
    tail: ' documents the dispatch side that the app screens are only a front end for.',
  },
  'petrol-delivery-app-lahore-how-it-works': {
    path: '/petrol-delivery-lahore/',
    label: 'Petrol delivery in Lahore',
    lead: 'This article covers the app flow end to end; the service rules behind it are set out on ',
    anchor: 'petrol delivery in Lahore',
    tail: ', from the 5 litre minimum to the four supported refuel targets.',
  },
  'winter-fuel-tips-pakistan-generator-diesel-2026': {
    path: '/diesel-delivery-lahore/',
    label: 'Diesel delivery in Lahore',
    lead: 'Cold-weather handling advice is only useful with a refill you can actually schedule, and ',
    anchor: 'diesel delivery in Lahore for standby generators',
    tail: ' is where the winter top-up window and volume limits are listed.',
  },
  'zyphuel-vs-petrol-station-cost-comparison-lahore': {
    path: '/petrol-delivery-lahore/',
    label: 'Petrol delivery in Lahore',
    lead: 'The comparison in this article prices a pump trip against a doorstep order, and the fee side of that equation is itemised on ',
    anchor: 'petrol delivery in Lahore',
    tail: ' rather than buried in the terms.',
  },
};

export const getBlogServiceLink = (slug) => BLOG_SERVICE_LINKS[slug] || null;
