import { createCountryMeta } from './extraCountries.js'

const NAMES = `
Afghanistan, Albania, Algeria, Andorra, Angola, Argentina, Armenia, Austria, Azerbaijan,
Bangladesh, Belarus, Belgium, Benin, Bosnia and Herzegovina, Botswana, Brazil, Brunei, Bulgaria,
Burkina Faso, Burundi, Cambodia, Cameroon, Chile, China, Colombia, Costa Rica, Croatia, Cuba,
Cyprus, Czechia, Denmark, Djibouti, Dominican Republic, Ecuador, Egypt, Eritrea, Estonia,
Eswatini, Ethiopia, Fiji, Finland, Gabon, Georgia, Ghana, Greece, Guatemala, Guinea, Guyana,
Haiti, Honduras, Hungary, Iceland, India, Indonesia, Iran, Iraq, Jamaica, Japan, Jordan,
Kazakhstan, Kenya, Kyrgyzstan, Laos, Latvia, Lebanon, Lesotho, Liberia, Libya, Lithuania,
Luxembourg, Madagascar, Malawi, Malaysia, Maldives, Mali, Malta, Mauritania, Mauritius,
Mexico, Moldova, Mongolia, Montenegro, Morocco, Mozambique, Myanmar, Namibia, Nepal,
Nicaragua, Niger, Nigeria, North Korea, North Macedonia, Norway, Panama, Paraguay,
Peru, Philippines, Poland, Portugal, Romania, Russia, Rwanda, Senegal, Serbia, Singapore,
Slovakia, Slovenia, Somalia, South Africa, South Korea, South Sudan, Sri Lanka, Sudan,
Suriname, Sweden, Switzerland, Syria, Taiwan, Tajikistan, Tanzania, Thailand, Timor-Leste,
Togo, Tonga, Tunisia, Turkmenistan, Uganda, Ukraine, Uruguay, Uzbekistan, Venezuela, Vietnam,
Yemen, Zambia, Zimbabwe
`.split(',').map((name) => name.trim()).filter(Boolean)

const slugify = (name) =>
  name
    .toLowerCase()
    .replace(/['']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const REGIONS = {
  'north-korea': 'Asia',
  'south-korea': 'Asia',
  'timor-leste': 'Asia',
  'vatican-city': 'Europe',
}

export const WORLD_COUNTRIES = NAMES.map((name) => {
  const slug = slugify(name)
  return createCountryMeta({
    slug,
    name,
    shortName: name,
    region: REGIONS[slug] || 'Global',
    flag: '',
    intro: `${name} has its own fuel retail, licensing and payment rules. This guide explains Zyphuel’s metered model and what to compare locally; operations are in Lahore, Pakistan.`,
    language: 'Local languages and English are widely used; the Zyphuel website and app are in English.',
    payments: 'Cards and mobile wallets are common in many markets; cash remains accepted in many places.',
    appNote: 'The Android app and web order flow are built for Pakistan/Lahore orders.',
  })
})
