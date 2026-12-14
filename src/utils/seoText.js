/**
 * SERP text shaping shared by the prerenderer (prerender.js) and the client
 * (src/pages/BlogArticlePage.jsx), so the <title>/<meta name="description">
 * a crawler sees is identical to the one hydration writes.
 *
 * The previous implementation cut at the last space before the limit, which
 * produced fragments that ended mid-clause in the search result, e.g.
 *   "Can You Buy Petrol Online? Complete Guide to | Zyphuel"
 *   "... how the Rs"
 * Every blog article rendered a broken title or description this way.
 *
 * These helpers prefer a natural boundary (sentence end, then a question mark
 * or colon clause, then a comma clause) and only fall back to a word cut.
 * Trailing function words are stripped so a description never ends on "the",
 * "to", "per" or "and".
 */

const TRAILING_PUNCTUATION = /[\s,;:.–—-]+$/

// Words that must never be the last word of a clipped title or description.
const DANGLING_WORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'nor', 'so', 'yet',
  'of', 'to', 'in', 'on', 'at', 'for', 'from', 'by', 'with', 'as', 'via',
  'into', 'onto', 'over', 'under', 'about', 'than', 'then', 'per', 'vs',
  'is', 'are', 'was', 'were', 'be', 'been', 'being', 'am',
  'this', 'that', 'these', 'those', 'it', 'its', 'their', 'your', 'our', 'his', 'her',
  'how', 'what', 'why', 'when', 'where', 'which', 'who', 'whom', 'whose',
  'not', 'no', 'up', 'out', 'if', 'when',
])

const normalise = (text) => String(text || '').replace(/\s+/g, ' ').trim()

const cutAtWord = (value, max) => {
  const cut = value.slice(0, max)
  const space = cut.lastIndexOf(' ')
  return space > max * 0.5 ? cut.slice(0, space) : cut
}

const stripDanglingWords = (value) => {
  let out = value.replace(TRAILING_PUNCTUATION, '')
  const words = out.split(' ')
  while (words.length > 1) {
    const last = words[words.length - 1].toLowerCase().replace(/[^a-z]/g, '')
    if (!DANGLING_WORDS.has(last)) break
    words.pop()
    out = words.join(' ').replace(TRAILING_PUNCTUATION, '')
  }
  return out
}

/**
 * Last sentence-ending punctuation inside `limit` that is followed by a real
 * new sentence (an uppercase letter). Requiring an uppercase letter keeps
 * abbreviations such as "Rs. 300" or "v2.6.4" from being treated as full stops.
 */
const lastSentenceEnd = (value, limit) => {
  const scope = value.slice(0, limit + 1)
  let boundary = -1
  const re = /[.!?](?=\s+[A-Z"'“(])/g
  let match
  while ((match = re.exec(scope)) !== null) boundary = match.index
  return boundary
}

/**
 * Clips a phrase for a <title> element. Prefers the head of a colon clause or a
 * complete question ("Can You Buy Petrol Online?"), otherwise a word-safe cut
 * with any dangling function words removed.
 *
 * Keep `max` around 50 so the final "<result> | Zyphuel" stays inside the
 * ~60-character SERP display width.
 */
export function clipTitle(text, max = 50) {
  const value = normalise(text)
  if (!value) return ''
  if (value.length <= max) return value.replace(TRAILING_PUNCTUATION, '')

  const scope = value.slice(0, max + 1)
  const boundary = Math.max(
    scope.lastIndexOf('? '),
    scope.lastIndexOf(': '),
    scope.lastIndexOf(' — '),
    scope.lastIndexOf(' - ')
  )

  if (boundary > max * 0.33) {
    const head = value.slice(0, boundary + 1).replace(TRAILING_PUNCTUATION, '')
    if (head.length >= 12) return head
  }

  return stripDanglingWords(cutAtWord(value, max))
}

/**
 * Clips article copy for a meta description. Returns a complete, punctuated
 * phrase no longer than `max` characters.
 */
export function clipDescription(text, max = 155) {
  const value = normalise(text)
  if (!value) return ''
  if (value.length <= max) {
    return /[.!?]$/.test(value) ? value : `${value.replace(TRAILING_PUNCTUATION, '')}.`
  }

  const sentenceEnd = lastSentenceEnd(value, max)
  if (sentenceEnd >= max * 0.5) {
    return value.slice(0, sentenceEnd + 1).trim()
  }

  const scope = value.slice(0, max + 1)
  const clauseEnd = Math.max(
    scope.lastIndexOf(', '),
    scope.lastIndexOf('; '),
    scope.lastIndexOf(': '),
    scope.lastIndexOf(' — ')
  )

  const cut = clauseEnd >= max * 0.6 ? value.slice(0, clauseEnd) : cutAtWord(value, max)
  const cleaned = stripDanglingWords(cut)
  const completed = cleaned.length >= 60
    ? cleaned
    : cutAtWord(value, max).replace(TRAILING_PUNCTUATION, '')
  return /[.!?]$/.test(completed) ? completed : `${completed}.`
}

export default clipTitle
