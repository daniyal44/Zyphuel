import { Link, useParams } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useSEO } from '../hooks/useSEO'
import { GLOBAL_COUNTRIES } from '../data/globalGuides'
import { getSubPage, subPageFaqSchema } from '../data/globalSubPages'
import { APP_VERSION } from '../data/appVersion'

const BRAND = 'https://zyphuel.netlify.app'

export default function CountrySubPage() {
  const { slug, topic } = useParams()
  const country = GLOBAL_COUNTRIES.find((item) => item.slug === slug)
  const topicData = getSubPage(topic)

  useSEO({
    title: country && topicData
      ? `${topicData.title} in ${country.name} | Zyphuel`
      : 'Country Guide | Zyphuel',
    description: country && topicData
      ? topicData.description(country)
      : 'Zyphuel country guides for an international audience. Operations in Lahore, Pakistan.',
    keywords: country && topicData
      ? [
          `${topicData.title} ${country.shortName}`,
          `fuel delivery ${country.shortName}`,
          `Zyphuel ${country.shortName}`,
          `generator diesel ${country.shortName}`,
        ]
      : ['fuel delivery guide by country', 'Zyphuel global guides'],
    url: `${BRAND}/global/${country ? country.slug : ''}/${topic || ''}/`,
    canonicalPath: country && topicData ? `/global/${country.slug}/${topicData.slug}/` : '/global/',
    type: 'website',
    schema: country && topicData
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${BRAND}/global/${country.slug}/${topicData.slug}/#webpage`,
              url: `${BRAND}/global/${country.slug}/${topicData.slug}/`,
              name: `${topicData.title} in ${country.name} | Zyphuel`,
              description: topicData.description(country),
              inLanguage: 'en',
              isPartOf: { '@id': `${BRAND}/global/${country.slug}/#webpage` },
              about: { '@id': `${BRAND}/#localbusiness` },
              breadcrumb: {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${BRAND}/` },
                  { '@type': 'ListItem', position: 2, name: 'Global Guides', item: `${BRAND}/global/` },
                  { '@type': 'ListItem', position: 3, name: country.name, item: `${BRAND}/global/${country.slug}/` },
                  { '@type': 'ListItem', position: 4, name: topicData.title, item: `${BRAND}/global/${country.slug}/${topicData.slug}/` },
                ],
              },
            },
            subPageFaqSchema(`/global/${country.slug}/${topicData.slug}/`, topicData.faqs(country)),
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

  if (!country || !topicData) {
    return (
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '820px', textAlign: 'center' }}>
          <h1 className="section-title">Page not found</h1>
          <p className="section-subtitle">The guide you are looking for does not exist yet.</p>
          <Link to="/global/" className="btn btn-primary">
            Browse all country guides
          </Link>
        </div>
      </section>
    )
  }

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
              {country.flag} {country.name} · {topicData.shortName}
            </div>
            <h1 className="section-title" style={{ color: '#f8fafc', fontSize: 'clamp(1.8rem, 3.6vw, 2.7rem)', margin: '0 0 14px 0' }}>
              {topicData.title} in {country.name}
            </h1>
            <p
              className="section-subtitle"
              style={{ maxWidth: '860px', margin: '0 auto', color: '#cbd5e1', fontSize: '1.02rem', lineHeight: 1.7 }}
            >
              {topicData.intro(country)}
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
            page is informational for an international audience and is not a claim that Zyphuel
            delivers in {country.name}. It does not replace local advice on fuel, transport,
            insurance or tax.
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#f8fafc' }}>
        <div className="container" style={{ maxWidth: '1120px' }}>
          <div className="section-header fade-in-up" style={{ marginBottom: '20px' }}>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 2.6vw, 1.9rem)', margin: '0 0 8px 0' }}>
              What the model includes
            </h2>
            <p className="section-subtitle" style={{ maxWidth: '760px' }}>
              The same service model, explained in plain terms. Pakistan-specific numbers are marked.
            </p>
          </div>
          <ul style={{ margin: 0, paddingLeft: '22px', color: '#475569', fontSize: '0.98rem', lineHeight: 1.8 }}>
            {topicData.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '1120px' }}>
          <div className="section-header fade-in-up" style={{ marginBottom: '20px' }}>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 2.6vw, 1.9rem)', margin: '0 0 8px 0' }}>
              How an order would work
            </h2>
            <p className="section-subtitle" style={{ maxWidth: '760px' }}>
              The Pakistan flow, step by step. Outside Pakistan, use it as a comparison framework.
            </p>
          </div>
          <ol style={{ margin: 0, paddingLeft: '22px', color: '#475569', fontSize: '0.98rem', lineHeight: 1.8 }}>
            {topicData.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#f8fafc' }}>
        <div className="container" style={{ maxWidth: '1120px' }}>
          <div className="section-header fade-in-up" style={{ marginBottom: '20px' }}>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 2.6vw, 1.9rem)', margin: '0 0 8px 0' }}>
              What to check locally
            </h2>
            <p className="section-subtitle" style={{ maxWidth: '760px' }}>
              Verify these with a licensed local provider before relying on any doorstep service.
            </p>
          </div>
          <ul style={{ margin: 0, paddingLeft: '22px', color: '#475569', fontSize: '0.98rem', lineHeight: 1.8 }}>
            {topicData.localCheck.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p style={{ margin: '18px 0 0', color: '#475569', fontSize: '0.98rem', lineHeight: 1.75 }}>
            {topicData.different(country)}
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="section-header fade-in-up" style={{ marginBottom: '20px' }}>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 2.6vw, 1.9rem)', margin: '0 0 8px 0' }}>
              Frequently asked questions
            </h2>
          </div>
          <div style={{ display: 'grid', gap: '14px' }}>
            {topicData.faqs(country).map((faq) => (
              <details
                key={faq.q}
                style={{ background: '#f8fafc', borderRadius: '12px', padding: '16px 20px', border: '1px solid #e2e8f0' }}
              >
                <summary style={{ fontWeight: 700, cursor: 'pointer', fontSize: '1rem' }}>{faq.q}</summary>
                <p style={{ margin: '10px 0 0', lineHeight: 1.7, color: '#475569' }}>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#f8fafc' }}>
        <div className="container" style={{ maxWidth: '1120px', textAlign: 'center' }}>
          <div className="section-header fade-in-up" style={{ marginBottom: '20px' }}>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.3rem, 2.4vw, 1.8rem)', margin: '0 0 10px 0' }}>
              Continue with Zyphuel
            </h2>
            <p className="section-subtitle" style={{ maxWidth: '700px', margin: '0 auto' }}>
              Orders run from Lahore. The Android app is currently v{APP_VERSION}.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/order/" className="btn btn-primary" style={{ minHeight: '48px' }}>
              Open the order page
            </Link>
            <Link to={`/global/${country.slug}/`} className="btn btn-secondary" style={{ minHeight: '48px' }}>
              {country.name} guide
            </Link>
            <Link to="/global/" className="btn btn-secondary" style={{ minHeight: '48px' }}>
              All countries
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
