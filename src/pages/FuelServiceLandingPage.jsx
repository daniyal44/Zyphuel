import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import { DOORSTEP_FEE_ROWS, FUEL_SERVICE_BY_PATH } from '../data/seoServicePages'
import './FuelServiceLandingPage.css'

const DOMAIN = 'https://zyphuel.netlify.app'
const WHATSAPP = 'https://wa.me/923230112464'
const PHONE_TEL = 'tel:+923230112464'

/**
 * Renders one of the three commercial service landing pages defined in
 * `src/data/seoServicePages.js`.
 *
 * The same data object builds the prerendered <title>/<meta>/JSON-LD in
 * prerender.js, so visible copy and structured data cannot drift apart.
 */
export default function FuelServiceLandingPage({ pagePath }) {
  const page = FUEL_SERVICE_BY_PATH[pagePath]

  // Hook must run unconditionally, so fall back to a harmless object if a bad
  // path ever reaches this component (App also guards with a not-found route).
  const page_ = page || {
    title: 'Fuel Delivery in Lahore | Zyphuel',
    metaDescription: 'Doorstep petrol and diesel delivery in Lahore.',
    keywords: 'fuel delivery Lahore',
    h1: 'Fuel Delivery in Lahore',
    answer: '',
    intro: [],
    sections: [],
    pricing: null,
    coverage: null,
    faqs: [],
    related: [],
    path: '/',
    slug: '',
    serviceType: 'Fuel delivery',
    cta: null,
  }

  useSEO({
    title: page_.title,
    description: page_.metaDescription,
    keywords: page_.keywords,
    url: `${DOMAIN}${page_.path}`,
    canonicalPath: page_.path,
    type: 'website',
    schema: {
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${DOMAIN}${page_.path}#webpage`,
          url: `${DOMAIN}${page_.path}`,
          name: page_.title,
          description: page_.metaDescription,
          inLanguage: 'en-PK',
          isPartOf: { '@id': `${DOMAIN}/#website` },
          about: { '@id': `${DOMAIN}/#localbusiness` },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: `${DOMAIN}${page_.image || '/images/og-social-card.webp'}`,
          },
        },
        {
          '@type': 'Service',
          '@id': `${DOMAIN}${page_.path}#service`,
          name: page_.serviceType,
          serviceType: page_.serviceType,
          description: page_.metaDescription,
          provider: { '@id': `${DOMAIN}/#organization` },
          areaServed: {
            '@type': 'City',
            name: 'Lahore',
            sameAs: 'https://en.wikipedia.org/wiki/Lahore',
          },
          availableChannel: {
            '@type': 'ServiceChannel',
            serviceUrl: `${DOMAIN}/order/`,
            servicePhone: '+923230112464',
          },
          ...(page_.audience ? { audience: { '@type': page_.audience } } : {}),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${DOMAIN}${page_.path}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${DOMAIN}/services/` },
            { '@type': 'ListItem', position: 3, name: page_.shortName || page_.h1, item: `${DOMAIN}${page_.path}` },
          ],
        },
        ...(page_.faqs.length
          ? [
              {
                '@type': 'FAQPage',
                '@id': `${DOMAIN}${page_.path}#faq`,
                mainEntity: page_.faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.q,
                  acceptedAnswer: { '@type': 'Answer', text: faq.a },
                })),
              },
            ]
          : []),
      ],
    },
  })

  if (!page) {
    return (
      <main className="fsl-main">
        <div className="container fsl-container">
          <h1>Fuel Delivery in Lahore</h1>
          <p>
            This page could not be found. <Link to="/services/">See all Zyphuel services</Link> or{' '}
            <Link to="/order/">place an order</Link>.
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="fsl-main" id="main-content">
      <div className="container fsl-container">
        <nav className="fsl-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/services/">Services</Link>
            </li>
            <li aria-current="page">{page.shortName}</li>
          </ol>
        </nav>

        <header className="fsl-header">
          <h1>{page.h1}</h1>
          <p className="fsl-standfirst">{page.intro[0]}</p>
          <div className="fsl-cta-row">
            <Link to={page.cta?.primaryTo || '/order/'} className="fsl-btn fsl-btn-primary">
              <i className="fa-solid fa-gas-pump" aria-hidden="true"></i>{' '}
              {page.cta?.primaryLabel || 'Order fuel now'}
            </Link>
            <a
              className="fsl-btn fsl-btn-secondary"
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp +92 3230-112464
            </a>
            <a className="fsl-btn fsl-btn-ghost" href={PHONE_TEL}>
              <i className="fa-solid fa-phone" aria-hidden="true"></i> Call dispatch
            </a>
          </div>
        </header>

        {/* Direct answer block — the paragraph an answer engine can quote without
            reading the rest of the page. */}
        <section className="fsl-answer" aria-labelledby="fsl-answer-heading">
          <h2 id="fsl-answer-heading">Quick answer</h2>
          <p>{page.answer}</p>
        </section>

        {page.intro.slice(1).map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="fsl-paragraph">
            {paragraph}
          </p>
        ))}

        {page.sections.map((section) => (
          <section key={section.heading} className="fsl-section">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="fsl-paragraph">
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="fsl-list">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
            {section.steps && (
              <ol className="fsl-steps">
                {section.steps.map((step, index) => (
                  <li key={step.title}>
                    <span className="fsl-step-number" aria-hidden="true">
                      {index + 1}
                    </span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </section>
        ))}

        {page.pricing && (
          <section className="fsl-section" id="charges">
            <h2>{page.pricing.heading}</h2>
            <p className="fsl-paragraph">{page.pricing.intro}</p>
            <div className="fsl-table-wrap">
              <table className="fsl-table">
                <caption>Doorstep delivery fee by order volume (Lahore)</caption>
                <thead>
                  <tr>
                    <th scope="col">Order volume</th>
                    <th scope="col">Delivery fee</th>
                  </tr>
                </thead>
                <tbody>
                  {DOORSTEP_FEE_ROWS.map(([volume, fee]) => (
                    <tr key={volume}>
                      <th scope="row">{volume}</th>
                      <td>{fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {page.pricing.note && <p className="fsl-note">{page.pricing.note}</p>}
          </section>
        )}

        {page.coverage && (
          <section className="fsl-section">
            <h2>{page.coverage.heading}</h2>
            {page.coverage.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="fsl-paragraph">
                {paragraph}
              </p>
            ))}
            <ul className="fsl-areas">
              {page.coverage.areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </section>
        )}

        {page.faqs.length > 0 && (
          <section className="fsl-section" id="faq">
            <h2>Frequently asked questions</h2>
            <div className="fsl-faq">
              {page.faqs.map((faq) => (
                <details key={faq.q} className="fsl-faq-item">
                  <summary>
                    <h3>{faq.q}</h3>
                  </summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {page.related.length > 0 && (
          <section className="fsl-section">
            <h2>Related fuel services</h2>
            <ul className="fsl-related">
              {page.related.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>
                    <strong>{link.label}</strong>
                    <span>{link.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="fsl-section fsl-final-cta">
          <h2>{page.cta?.finalHeading || 'Place a doorstep fuel order in Lahore'}</h2>
          {page.cta?.finalParagraph ? (
            <p className="fsl-paragraph">
              {page.cta.finalParagraph}{' '}
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                WhatsApp dispatch
              </a>
            </p>
          ) : (
            <p className="fsl-paragraph">
                             Order online subject to the live 10:00 PM – 8:00 AM PKT cutoff; the Complete Order action is hidden during cutoff. Desk support: Monday–Thursday 10:00 AM – 8:00 PM, Friday 10:00 AM – 1:00 PM & 2:00 PM – 4:00 PM (Friday break 1:00 PM – 2:00 PM), Saturday–Sunday 10:00 AM – 2:00 PM. Outside cutoff hours the order button is
              disabled and the server rejects new orders — use the 24/7 WhatsApp helpline on{' '}
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                +92 3230-112464
              </a>{' '}
              instead.
            </p>
          )}
          <div className="fsl-cta-row">
            <Link to={page.cta?.primaryTo || '/order/'} className="fsl-btn fsl-btn-primary">
              {page.cta?.primaryLabel || 'Order fuel'}
            </Link>
            {page.cta ? (
              <a
                className="fsl-btn fsl-btn-secondary"
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
              >
                {page.cta.secondaryLabel || 'WhatsApp dispatch'}
              </a>
            ) : (
              <Link to="/download/" className="fsl-btn fsl-btn-secondary">
                Download the Android app
              </Link>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
