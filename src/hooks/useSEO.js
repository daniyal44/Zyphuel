import { useEffect } from 'react'
import { ORGANIZATION_SCHEMA, LOCAL_BUSINESS_SCHEMA, WEBSITE_SCHEMA } from '../data/companyInfo'

// NOTE: there is deliberately no DEFAULT_KEYWORDS list any more. It existed only to
// populate <meta name="keywords">, which Google has ignored since 2009 and which Bing
// can treat as a spam signal when it is long. Keyword targeting now lives entirely in
// the visible copy, headings and structured data of each page.

export function useSEO({ title, description, schema, image, url, type, canonicalPath, imageAlt, imageWidth, imageHeight }) {
  useEffect(() => {
    const domain = 'https://zyphuel.netlify.app'
    
    // 1. Basic Title Element
    if (title) {
      document.title = title
    }

    let fullUrl = url
    if (!fullUrl) {
      if (canonicalPath) {
        const cleanP = canonicalPath === '/' ? '/' : (canonicalPath.endsWith('/') ? canonicalPath : canonicalPath + '/')
        fullUrl = `${domain}${cleanP}`
      } else {
        const rawPath = window.location.pathname
        const cleanP = rawPath === '/' ? '/' : (rawPath.endsWith('/') ? rawPath : rawPath + '/')
        fullUrl = `${domain}${cleanP}`
      }
    } else if (!fullUrl.endsWith('/') && !fullUrl.includes('?')) {
      fullUrl = fullUrl + '/'
    }
    // Branded social card (1200x630, 1.91:1). Declared dimensions always match
    // the real asset — pages that pass a custom image report no dimensions at
    // all instead of repeating a wrong claim.
    const hasCustomImage = Boolean(image)
    const defaultImage = image || `${domain}/images/og-social-card.webp`
    const defaultType = type || 'website'
    const defaultAlt = imageAlt || 'Zyphuel — doorstep petrol and diesel delivery in Lahore within 45 minutes'
    const defaultWidth = imageWidth || (hasCustomImage ? null : '1200')
    const defaultHeight = imageHeight || (hasCustomImage ? null : '630')

    // Helper to set/update meta tag. A null/empty content removes the tag so a
    // stale value can never contradict the image actually being served.
    const setMetaTag = (name, property, content) => {
      let el = null
      if (name) {
        el = document.querySelector(`meta[name='${name}']`)
      } else if (property) {
        el = document.querySelector(`meta[property='${property}']`)
      }
      if (!content) {
        if (el && el.parentNode) el.parentNode.removeChild(el)
        return
      }
      if (!el) {
        el = document.createElement('meta')
        if (name) el.setAttribute('name', name)
        if (property) el.setAttribute('property', property)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    // Helper to set/update link tag
    const setLinkTag = (rel, href, attributes = {}) => {
      let selector = `link[rel="${rel}"]`
      if (attributes.hreflang) selector += `[hreflang="${attributes.hreflang}"]`
      let element = document.querySelector(selector)
      if (!element) {
        element = document.createElement('link')
        element.setAttribute('rel', rel)
        Object.keys(attributes).forEach((key) => element.setAttribute(key, attributes[key]))
        document.head.appendChild(element)
      }
      element.setAttribute('href', href)
    }

    // Combine keywords
    // (removed — see the note at the top of this file)

    // 2. Core On-Page & Technical Meta Tags
    setMetaTag('description', null, description)
    // Meta keywords is not a ranking signal: Google has ignored it since 2009 and
    // Bing treats a long list as a spam signal. `null` removes any tag left over
    // from the static template instead of writing a new one.
    setMetaTag('keywords', null, null)
    setMetaTag('robots', null, 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
    setMetaTag('image', null, defaultImage)
    setMetaTag('author', null, 'Muhammad Daniyal — Founder, Zyphuel')
    setMetaTag('publisher', null, 'Zyphuel Pakistan')

    // 2b. Local SEO Geo Location Tags (Lahore, Pakistan)
    setMetaTag('geo.region', null, 'PK-PB')
    setMetaTag('geo.placename', null, 'Lahore')
    setMetaTag('geo.position', null, '31.507534;74.334949')
    setMetaTag('ICBM', null, '31.507534, 74.334949')

    // 2c. Generative Engine & Voice Search Directives (GEO, AEO & VSO)
    setMetaTag('chatgpt-user', null, 'allow')
    setMetaTag('claudebot', null, 'allow')
    setMetaTag('perplexitybot', null, 'allow')
    setMetaTag('google-extended', null, 'allow')
    setMetaTag('oai-searchbot', null, 'allow')

    // 3. Open Graph Tags (Facebook, WhatsApp, LinkedIn)
    setMetaTag(null, 'og:title', title)
    setMetaTag(null, 'og:description', description)
    setMetaTag(null, 'og:image', defaultImage)
    setMetaTag(null, 'og:image:url', defaultImage)
    setMetaTag(null, 'og:image:secure_url', defaultImage)
    setMetaTag(null, 'og:image:type', defaultImage.endsWith('.png') ? 'image/png' : 'image/jpeg')
    setMetaTag(null, 'og:image:width', defaultWidth)
    setMetaTag(null, 'og:image:height', defaultHeight)
    setMetaTag(null, 'og:image:alt', defaultAlt)
    setMetaTag(null, 'og:url', fullUrl)
    setMetaTag(null, 'og:type', defaultType)
    setMetaTag(null, 'og:site_name', 'Zyphuel')

    // 4. Twitter Card Tags
    setMetaTag('twitter:card', null, 'summary_large_image')
    // twitter:site and twitter:creator omitted — no verified X/Twitter account
    setMetaTag('twitter:title', title)
    setMetaTag('twitter:description', description)
    setMetaTag('twitter:image', defaultImage)
    setMetaTag('twitter:image:alt', defaultAlt)

    // 5. Canonical Link & International Hreflang Tags
    setLinkTag('canonical', fullUrl)
    setLinkTag('alternate', fullUrl, { hreflang: 'x-default' })
    setLinkTag('alternate', fullUrl, { hreflang: 'en' })
    setLinkTag('alternate', fullUrl, { hreflang: 'en-PK' })

    // 6. Dynamic Multi-Schema Graph Construction (AEO, GEO, VSO & Schema.org)
    const currentPath = window.location.pathname
    const pathNameClean = currentPath === '/' ? 'Home' : currentPath.replace(/^\/+|\/+$/g, '').replace(/-/g, ' ')
    const pathTitleFormatted = pathNameClean
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')

    const breadcrumbSchema = {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": `${domain}/`
        },
        ...(currentPath !== '/' ? [{
          "@type": "ListItem",
          "position": 2,
          "name": pathTitleFormatted,
          "item": fullUrl
        }] : [])
      ]
    }

    let finalGraph = [
      WEBSITE_SCHEMA,
      ORGANIZATION_SCHEMA,
      LOCAL_BUSINESS_SCHEMA,
      breadcrumbSchema
    ]

    if (schema) {
      const cleanNode = (node) => {
        if (!node || typeof node !== 'object') return node
        const { ['@context']: _, ...rest } = node
        return rest
      }
      if (schema['@graph'] && Array.isArray(schema['@graph'])) {
        finalGraph = [...finalGraph, ...schema['@graph'].map(cleanNode)]
      } else {
        finalGraph.push(cleanNode(schema))
      }
    }

    const fullSchemaPayload = {
      "@context": "https://schema.org",
      "@graph": finalGraph
    }

    let scriptSchema = document.getElementById('seo-schema')
    if (!scriptSchema) {
      scriptSchema = document.createElement('script')
      scriptSchema.setAttribute('type', 'application/ld+json')
      scriptSchema.setAttribute('id', 'seo-schema')
      document.head.appendChild(scriptSchema)
    }
    scriptSchema.textContent = JSON.stringify(fullSchemaPayload)

  }, [title, description, schema, image, url, type, canonicalPath, imageAlt, imageWidth, imageHeight])
}
