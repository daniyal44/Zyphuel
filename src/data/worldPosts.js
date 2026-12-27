import { WORLD_COUNTRIES } from './worldCountries.js'
import { makeCountryPosts } from './extraCountryPosts.js'

export const WORLD_COUNTRY_POSTS = WORLD_COUNTRIES.flatMap(makeCountryPosts)
