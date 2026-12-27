// Stable URL slug for a country feature title, shared by the page and prerenderer
// so the visible link and the prerendered route can never drift.
export function featureSlug(title) {
  return title
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
