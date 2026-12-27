import { Link, useParams } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useSEO } from '../hooks/useSEO'
import { GLOBAL_COUNTRIES } from '../data/globalGuides'
import { getCountryPosts } from '../data/countryPosts'
import { featureSlug } from '../utils/featureSlug'
import { APP_VERSION } from '../data/appVersion'

const BRAND = 'https://zyphuel.netlify.app'

export default function CountryGuidePage() {
  const { slug } = useParams()
  const country = GLOBAL_COUNTRIES.find((item) => item.slug === slug)

  useSEO({
    title: country ? `${country.name} Fuel Delivery Guide | Zyphuel` : 'Country Guide | Zyphuel',
    description: country
      ? `How Zyphuel’s metered doorstep fuel delivery, emergency dispatch, generator refueling and app work in ${country.name} — explained for an international audience. Operations in Lahore, Pakistan.`
      : 'Zyphuel country guides for an international audience. Operations in Lahore, Pakistan.',
    keywords: country
      ? [`fuel delivery ${country.shortName}`, `${country.name} fuel delivery`, `Zyphuel ${country.shortName}`, `generator diesel ${country.shortName}`, `fuel delivery app ${country.shortName}`]
      : ['fuel delivery guide by country', 'Zyphuel global guides'],
    url: `${BRAND}/global/${country ? country.slug : ''}/`,
    canonicalPath: country ? `/global/${country.slug}/` : '/global/',
    type: 'website',
    schema: country
          ? {
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebPage',
                  '@id': `${BRAND}/global/${country.slug}/#webpage`,
                  url: `${BRAND}/global/${country.slug}/`,
                  name: `${country.name} Fuel Delivery Guide | Zyphuel`,
                  description: `How Zyphuel’s fuel delivery model works in ${country.name}, explained for an international audience. Operations in Lahore, Pakistan.`,
                  inLanguage: 'en',
                  isPartOf: { '@id': `${BRAND}/global/#webpage` },
                  about: { '@id': `${BRAND}/#localbusiness` },
                  breadcrumb: {
                    '@type': 'BreadcrumbList',
                    itemListElement: [
                      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BRAND}/` },
                      { '@type': 'ListItem', position: 2, name: 'Global Guides', item: `${BRAND}/global/` },
                      { '@type': 'ListItem', position: 3, name: country.name, item: `${BRAND}/global/${country.slug}/` },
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
                  name: 'Country Guide Not Found | Zyphuel',
                  inLanguage: 'en',
                },
              ],
            },
  })

  const pageRef = useScrollReveal()

  if (!country) {
    return (
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '820px', textAlign: 'center' }}>
          <h1 className="section-title">Country guide not found</h1>
          <p className="section-subtitle">The guide you are looking for does not exist yet.</p>
          <Link to="/global/" className="btn btn-primary">
            Browse all country guides
          </Link>
        </div>
      </section>
    )
  }

  const others = GLOBAL_COUNTRIES.filter((item) => item.slug !== country.slug)
  const countryPosts = getCountryPosts(country.slug)

  return (
    <div ref={pageRef}>
      <section
        className="section-padding"
        style={{ background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)', color: '#f8fafc' }}
      >
        <div className="container" style={{ maxWidth: '1120px' }}>
          <div className="section-header fade-in-up" style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div
              className="section-badge-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '20px',
                background: 'rgba(245, 158, 11, 0.14)',
                color: '#fbbf24',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              {country.flag} {country.region} · Country guide
            </div>
            <h1 className="section-title" style={{ color: '#f8fafc', fontSize: 'clamp(1.9rem, 4vw, 3rem)', margin: '0 0 14px 0' }}>
              {country.name}
            </h1>
            <p
              className="section-subtitle"
              style={{ maxWidth: '840px', margin: '0 auto', color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.7 }}
            >
              {country.intro}
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '24px' }}>
              <Link to="/order/" className="btn btn-primary" style={{ minHeight: '48px' }}>
                Order in Lahore
              </Link>
              <Link to="/download/" className="btn btn-secondary" style={{ minHeight: '48px' }}>
                Get the Android app (v{APP_VERSION})
              </Link>
            </div>
          </div>

          <div
            className="fade-in-up"
            style={{
              maxWidth: '900px',
              margin: '0 auto',
              padding: '18px 22px',
              borderRadius: '14px',
              background: 'rgba(148, 163, 184, 0.12)',
              border: '1px solid rgba(148, 163, 184, 0.25)',
              color: '#e2e8f0',
              fontSize: '0.95rem',
              lineHeight: 1.65,
            }}
          >
            <strong>Please read:</strong> Zyphuel’s physical operations are in Lahore, Pakistan. This
            guide is informational for an international audience and is not a claim that Zyphuel
            delivers in {country.name}. It does not replace local advice on fuel, transport,
            insurance or tax.
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#f8fafc' }}>
        <div className="container" style={{ maxWidth: '1120px' }}>
          <div
            className="fade-in-up"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '14px',
              marginBottom: '22px',
            }}
          >
            {[
              ['Language', country.language],
              ['Payments', country.payments],
              ['App', country.appNote],
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  padding: '16px 18px',
                  borderRadius: '12px',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#0369a1', marginBottom: '6px' }}>
                  {label}
                </div>
                <div style={{ fontSize: '0.94rem', color: '#334155', lineHeight: 1.6 }}>{value}</div>
              </div>
            ))}
          </div>

          <div
            className="fade-in-up"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}
          >
            {country.features.map((feature) => (
              <div
                key={feature.title}
                style={{
                  padding: '18px 20px',
                  borderRadius: '14px',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                }}
              >
                <h2 style={{ fontSize: '1.05rem', margin: '0 0 8px 0', color: '#0f172a' }}>{feature.title}</h2>
                <p style={{ margin: '0 0 10px 0', fontSize: '0.94rem', lineHeight: 1.7, color: '#475569' }}>
                  {feature.text}
                </p>
                <Link
                  to={`/global/${country.slug}/features/${featureSlug(feature.title)}/`}
                  style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0369a1', textDecoration: 'none' }}
                >
                  Read the full guide →
                </Link>
              </div>
            ))}
          </div>

          <div
            className="fade-in-up"
            style={{
              marginTop: '22px',
              padding: '18px 22px',
              borderRadius: '14px',
              background: '#ffffff',
              border: '1px solid #e2e8f0',
            }}
          >
            <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>Before you rely on any fuel-delivery service</div>
            <ul style={{ margin: 0, paddingLeft: '20px', color: '#475569', fontSize: '0.94rem', lineHeight: 1.75 }}>
              {country.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p style={{ margin: '14px 0 0', fontSize: '0.9rem', color: '#64748b', lineHeight: 1.65 }}>
              {country.note ||
                'Zyphuel’s physical operations are in Lahore, Pakistan. This guide is informational and is not a promise of delivery in this country.'}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '28px' }}>
            <Link to="/order/" className="btn btn-primary" style={{ minHeight: '48px' }}>
              Open the order page (Lahore)
            </Link>
            <Link to="/download/" className="btn btn-secondary" style={{ minHeight: '48px' }}>
              Download the Android app (v{APP_VERSION})
            </Link>
            <Link to="/global/" className="btn btn-secondary" style={{ minHeight: '48px' }}>
              All country guides
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
              <div className="container" style={{ maxWidth: '1120px' }}>
                <div className="section-header fade-in-up" style={{ textAlign: 'center', marginBottom: '20px' }}>
                  <h2 className="section-title" style={{ fontSize: 'clamp(1.3rem, 2.4vw, 1.8rem)', margin: '0 0 8px 0' }}>
                    Deep dives for {country.name}
                  </h2>
                  <p className="section-subtitle" style={{ maxWidth: '680px', margin: '0 auto' }}>
                    Two focused guides explain the delivery and emergency models in more detail.
                  </p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                  <Link
                    to={`/global/${country.slug}/delivery/`}
                    style={{
                      padding: '20px',
                      borderRadius: '14px',
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      textDecoration: 'none',
                      color: 'inherit',
                    }}
                  >
                    <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>Fuel Delivery</div>
                    <div style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.65 }}>
                      Metered doorstep delivery, quantities, targets, fees and what to check locally.
                    </div>
                  </Link>
                  <Link
                    to={`/global/${country.slug}/emergency/`}
                    style={{
                      padding: '20px',
                      borderRadius: '14px',
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      textDecoration: 'none',
                      color: 'inherit',
                    }}
                  >
                    <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>Emergency / Roadside</div>
                    <div style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.65 }}>
                      The emergency flow, dispatch expectations and what to verify before an emergency.
                    </div>
                  </Link>
                  {countryPosts.length > 0 && (
                    <Link
                      to={`/global/${country.slug}/blog/`}
                      style={{
                        padding: '20px',
                        borderRadius: '14px',
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        textDecoration: 'none',
                        color: 'inherit',
                      }}
                    >
                      <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>Country blog</div>
                      <div style={{ fontSize: '0.94rem', color: '#475569', lineHeight: 1.65 }}>
                        Articles and sub-articles about the fuel delivery model, explained for this market.
                      </div>
                    </Link>
                  )}
                </div>
              </div>
            </section>

            <section className="section-padding" style={{ backgroundColor: '#f8fafc' }}>
              <div className="container" style={{ maxWidth: '1120px' }}>
                <div className="section-header fade-in-up" style={{ textAlign: 'center', marginBottom: '20px' }}>
                  <h2 className="section-title" style={{ fontSize: 'clamp(1.3rem, 2.4vw, 1.8rem)', margin: '0 0 8px 0' }}>
                    More country guides
                  </h2>
            <p className="section-subtitle" style={{ maxWidth: '640px', margin: '0 auto' }}>
              Keep exploring how the model works in other markets.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            {others.map((item) => (
              <Link
                key={item.slug}
                to={`/global/${item.slug}/`}
                style={{
                  padding: '8px 14px',
                  borderRadius: '20px',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  color: '#0f172a',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                }}
              >
                {item.flag} {item.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
