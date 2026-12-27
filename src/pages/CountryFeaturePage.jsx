import { Link, useParams } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useSEO } from '../hooks/useSEO'
import { GLOBAL_COUNTRIES } from '../data/globalGuides'
import { featureSlug } from '../utils/featureSlug'
import { APP_VERSION, BUILD_NUMBER } from '../data/appVersion'

const BRAND = 'https://zyphuel.netlify.app'

export default function CountryFeaturePage() {
  const { slug, feature: featureSlugValue } = useParams()
  const country = GLOBAL_COUNTRIES.find((item) => item.slug === slug)
  const featureData = country?.features.find((item) => featureSlug(item.title) === featureSlugValue)
  const path =
    country && featureData ? `/global/${country.slug}/features/${featureSlugValue}/` : '/global/'

  useSEO({
    title:
      !country || !featureData
        ? 'Feature not found | Zyphuel'
        : `${featureData.title} in ${country.name} | Zyphuel`,
    description:
      !country || !featureData
        ? 'The feature page you are looking for does not exist.'
        : `${featureData.text} Operations in Lahore, Pakistan; this is not a claim of delivery in ${country.name}.`,
    keywords: country
      ? [
          featureData ? `${featureData.title} ${country.shortName}` : 'fuel delivery feature',
          `Zyphuel ${country.shortName}`,
          'fuel delivery guide',
          'generator diesel',
        ]
      : ['fuel delivery guide'],
    url: `${BRAND}${path}`,
    canonicalPath: path,
    type: 'website',
    schema:
      country && featureData
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebPage',
                '@id': `${BRAND}${path}#webpage`,
                url: `${BRAND}${path}`,
                name: `${featureData.title} in ${country.name} | Zyphuel`,
                description: featureData.text,
                inLanguage: 'en',
                isPartOf: { '@id': `${BRAND}/global/${country.slug}/#webpage` },
                breadcrumb: {
                  '@type': 'BreadcrumbList',
                  itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: `${BRAND}/` },
                    { '@type': 'ListItem', position: 2, name: 'Global Guides', item: `${BRAND}/global/` },
                    {
                      '@type': 'ListItem',
                      position: 3,
                      name: country.name,
                      item: `${BRAND}/global/${country.slug}/`,
                    },
                    {
                      '@type': 'ListItem',
                      position: 4,
                      name: featureData.title,
                      item: `${BRAND}${path}`,
                    },
                  ],
                },
              },
            ],
          }
        : {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebPage',
                '@id': `${BRAND}/global/#webpage`,
                url: `${BRAND}/global/`,
                name: 'Feature not found | Zyphuel',
                inLanguage: 'en',
              },
            ],
          },
  })

  const pageRef = useScrollReveal()

  if (!country || !featureData) {
    return (
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '820px', textAlign: 'center' }}>
          <h1 className="section-title">Feature not found</h1>
          <p className="section-subtitle">The feature you are looking for does not exist yet.</p>
          <Link to="/global/" className="btn btn-primary">
            Browse all country guides
          </Link>
        </div>
      </section>
    )
  }

  const otherFeatures = country.features.filter(
    (item) => featureSlug(item.title) !== featureSlugValue
  )

  return (
    <div ref={pageRef}>
      <article className="section-padding" style={{ backgroundColor: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="section-header fade-in-up" style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div
              className="section-badge-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '20px',
                background: 'rgba(2, 132, 199, 0.1)',
                color: '#0369a1',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              {country.flag} {country.name} · Feature
            </div>
            <h1 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.4rem)', margin: '0 0 14px 0' }}>
              {featureData.title}
            </h1>
            <p
              className="section-subtitle"
              style={{ maxWidth: '780px', margin: '0 auto', color: 'var(--text-secondary)' }}
            >
              {featureData.text}
            </p>
            <div style={{ marginTop: '16px', fontSize: '0.9rem', color: '#64748b' }}>
              App v{APP_VERSION} (build {BUILD_NUMBER}) · Operations in Lahore, Pakistan
            </div>
          </div>

          <div
            style={{
              maxWidth: '900px',
              margin: '0 auto 28px',
              padding: '18px 22px',
              borderRadius: '14px',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              color: '#475569',
              fontSize: '0.95rem',
              lineHeight: 1.65,
            }}
          >
            <strong>Please read:</strong> this page is an explainer for an international audience.
            Zyphuel’s physical operations are in Lahore, Pakistan; it is not a claim that Zyphuel
            delivers in {country.name}.
          </div>

          <div
            style={{
              display: 'flex',
              gap: '10px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: '36px',
            }}
          >
            <Link to={`/global/${country.slug}/`} className="btn btn-primary" style={{ minHeight: '48px' }}>
              {country.name} guide
            </Link>
            <Link to={`/global/${country.slug}/delivery/`} className="btn btn-secondary" style={{ minHeight: '48px' }}>
              Delivery sub-page
            </Link>
            <Link to={`/global/${country.slug}/emergency/`} className="btn btn-secondary" style={{ minHeight: '48px' }}>
              Emergency sub-page
            </Link>
            <Link to={`/global/${country.slug}/blog/`} className="btn btn-secondary" style={{ minHeight: '48px' }}>
              {country.name} blog
            </Link>
            <Link to="/order/" className="btn btn-primary" style={{ minHeight: '48px' }}>
              Order in Lahore
            </Link>
          </div>

          {otherFeatures.length > 0 && (
            <div style={{ maxWidth: '900px' }}>
              <h2 style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.6rem)', margin: '0 0 14px 0', color: '#0f172a' }}>
                More features in {country.name}
              </h2>
              <div style={{ display: 'grid', gap: '10px' }}>
                {otherFeatures.map((item) => (
                  <Link
                    key={item.title}
                    to={`/global/${country.slug}/features/${featureSlug(item.title)}/`}
                    style={{
                      padding: '14px 18px',
                      borderRadius: '12px',
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      color: '#0f172a',
                      textDecoration: 'none',
                      fontWeight: 600,
                    }}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  )
}
