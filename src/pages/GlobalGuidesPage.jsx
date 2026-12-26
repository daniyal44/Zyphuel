import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useSEO } from '../hooks/useSEO'
import { GLOBAL_COUNTRIES, GLOBAL_FAQS, globalFaqSchema } from '../data/globalGuides'
import { APP_VERSION } from '../data/appVersion'

const BRAND = 'https://zyphuel.netlify.app'

export default function GlobalGuidesPage() {
  const pageRef = useScrollReveal()

  useSEO({
    title: 'Global Fuel Delivery Guides | Zyphuel Country-by-Country',
    description:
      'How Zyphuel’s metered doorstep fuel delivery, emergency dispatch, generator refueling and app work, explained country by country for an international audience. Operations in Lahore, Pakistan.',
    keywords: [
      'fuel delivery guide by country',
      'on-demand fuel delivery international',
      'generator diesel delivery abroad',
      'fuel delivery app global',
      'Zyphuel global guides',
      'doorstep fuel delivery UAE',
      'fuel delivery Saudi Arabia',
      'fuel delivery UK',
      'fuel delivery USA',
      'fuel delivery Canada',
      'fuel delivery Australia',
      'fuel delivery Germany',
    ],
    url: `${BRAND}/global/`,
    canonicalPath: '/global/',
    type: 'website',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${BRAND}/global/#webpage`,
          url: `${BRAND}/global/`,
          name: 'Global Fuel Delivery Guides | Zyphuel',
          description:
            'Country-by-country explanations of Zyphuel’s metered doorstep fuel delivery, emergency dispatch, generator refueling and app model for an international audience.',
          inLanguage: 'en',
          isPartOf: { '@id': `${BRAND}/#website` },
          about: { '@id': `${BRAND}/#localbusiness` },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${BRAND}/global/#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BRAND}/` },
            { '@type': 'ListItem', position: 2, name: 'Global Guides', item: `${BRAND}/global/` },
          ],
        },
        globalFaqSchema(),
      ],
    },
  })

  return (
    <div ref={pageRef}>
      <section
        className="section-padding"
        style={{
          background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
          color: '#f8fafc',
        }}
      >
        <div className="container" style={{ maxWidth: '1120px' }}>
          <div className="section-header fade-in-up" style={{ textAlign: 'center', marginBottom: '28px' }}>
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
              Global guides
            </div>
            <h1 className="section-title" style={{ color: '#f8fafc', fontSize: 'clamp(1.9rem, 4vw, 3rem)', margin: '0 0 14px 0' }}>
              Fuel delivery, explained country by country
            </h1>
            <p
              className="section-subtitle"
              style={{ maxWidth: '820px', margin: '0 auto', color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.7 }}
            >
              Zyphuel’s model is built for Lahore, Pakistan. For an international audience — students,
              expatriates, travelling professionals, fleet buyers and partners — these guides explain how
              each feature works and what is different in your market, without promising delivery where
              we do not operate.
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
            <strong>Please read:</strong> Zyphuel’s physical operations are in Lahore, Pakistan. These
            pages are informational for an international audience. They are not a claim that Zyphuel
            delivers in any other country, and they do not replace local advice on fuel, transport,
            insurance or tax.
          </div>
        </div>
      </section>

      <div style={{ background: '#f8fafc' }}>
        <div className="container" style={{ maxWidth: '1120px', padding: '28px 20px 0' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {GLOBAL_COUNTRIES.map((country) => (
              <a
                key={country.slug}
                href={`#${country.slug}`}
                style={{
                  padding: '8px 14px',
                  borderRadius: '20px',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  color: '#0f172a',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                }}
              >
                {country.flag} {country.shortName}
              </a>
            ))}
          </div>
        </div>

        {GLOBAL_COUNTRIES.map((country, index) => (
          <section
            key={country.slug}
            id={country.slug}
            className="section-padding"
            style={{
              backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8fafc',
              borderTop: '1px solid #e2e8f0',
            }}
          >
            <div className="container" style={{ maxWidth: '1120px' }}>
              <div className="section-header fade-in-up" style={{ marginBottom: '28px' }}>
                <div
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
                    marginBottom: '12px',
                  }}
                >
                  {country.flag} {country.region}
                </div>
                <h2 className="section-title" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', margin: '0 0 10px 0' }}>
                  {country.name}
                </h2>
                <p
                  className="section-subtitle"
                  style={{ maxWidth: '820px', margin: '0 auto', color: 'var(--text-secondary)' }}
                >
                  {country.intro}
                </p>
              </div>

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
                    <h3 style={{ fontSize: '1.05rem', margin: '0 0 8px 0', color: '#0f172a' }}>{feature.title}</h3>
                    <p style={{ margin: 0, fontSize: '0.94rem', lineHeight: 1.7, color: '#475569' }}>{feature.text}</p>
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
            </div>
          </section>
        ))}
      </div>

      <section className="section-padding" style={{ backgroundColor: '#0f172a', color: '#f8fafc' }}>
        <div className="container" style={{ maxWidth: '1120px' }}>
          <div className="section-header fade-in-up" style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h2 className="section-title" style={{ color: '#f8fafc', fontSize: 'clamp(1.5rem, 3vw, 2rem)', margin: '0 0 10px 0' }}>
              Frequently asked questions
            </h2>
            <p className="section-subtitle" style={{ color: '#cbd5e1', maxWidth: '760px', margin: '0 auto' }}>
              Straight answers about where we operate, how the app works, and what you can order.
            </p>
          </div>
          <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gap: '14px' }}>
            {GLOBAL_FAQS.map((faq) => (
              <details
                key={faq.q}
                style={{
                  background: '#ffffff',
                  color: '#0f172a',
                  borderRadius: '12px',
                  padding: '16px 20px',
                  border: '1px solid #e2e8f0',
                }}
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
            <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 2.6vw, 1.9rem)', margin: '0 0 10px 0' }}>
              Need the order flow or the app?
            </h2>
            <p className="section-subtitle" style={{ maxWidth: '720px', margin: '0 auto' }}>
              Orders, delivery windows and support run from Lahore. The Android app is currently v{APP_VERSION}.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/order/" className="btn btn-primary" style={{ minHeight: '48px' }}>
              Open the order page
            </Link>
            <Link to="/download/" className="btn btn-secondary" style={{ minHeight: '48px' }}>
              Download the Android app
            </Link>
            <a
              href="https://wa.me/923230112464"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
              style={{ minHeight: '48px' }}
            >
              WhatsApp helpline
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
