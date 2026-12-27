import { Link, useParams } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useSEO } from '../hooks/useSEO'
import { GLOBAL_COUNTRIES } from '../data/globalGuides'
import { getCountryPost, getCountryPosts } from '../data/countryPosts'
import { APP_VERSION, BUILD_NUMBER } from '../data/appVersion'
import AppGuide from '../components/AppGuide'

const BRAND = 'https://zyphuel.netlify.app'

function postSchema(post, country) {
  const path = `/global/${country.slug}/blog/${post.slug}/`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${BRAND}${path}#article`,
        url: `${BRAND}${path}`,
        headline: post.title,
        description: post.excerpt,
        dateModified: post.dateModified,
        inLanguage: 'en',
        isPartOf: { '@id': `${BRAND}/global/${country.slug}/blog/#webpage` },
        author: { '@type': 'Organization', name: 'Zyphuel' },
        publisher: { '@id': `${BRAND}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BRAND}/` },
          { '@type': 'ListItem', position: 2, name: 'Global Guides', item: `${BRAND}/global/` },
          { '@type': 'ListItem', position: 3, name: country.name, item: `${BRAND}/global/${country.slug}/` },
          { '@type': 'ListItem', position: 4, name: 'Blog', item: `${BRAND}/global/${country.slug}/blog/` },
          { '@type': 'ListItem', position: 5, name: post.title, item: `${BRAND}${path}` },
        ],
      },
    ],
  }
}

export default function CountryBlogPage() {
  const { slug, post: postSlug } = useParams()
  const country = GLOBAL_COUNTRIES.find((item) => item.slug === slug)
  const post = postSlug ? getCountryPost(slug, postSlug) : null
  const posts = country ? getCountryPosts(slug) : []

  useSEO({
    title: !country
      ? 'Country Blog | Zyphuel'
      : post
        ? `${post.title} | Zyphuel`
        : `${country.name} Blog | Zyphuel`,
    description: !country
      ? 'Zyphuel country blog posts for an international audience. Operations in Lahore, Pakistan.'
      : post
        ? post.excerpt
        : `Articles and sub-articles about Zyphuel’s fuel delivery model, explained for readers in ${country.name}. Operations in Lahore, Pakistan.`,
    keywords: country
      ? [
          post ? post.title : `${country.name} fuel delivery blog`,
          `Zyphuel ${country.shortName}`,
          'fuel delivery guide',
          'generator diesel',
          'fuel delivery app',
        ]
      : ['Zyphuel blog', 'fuel delivery guide'],
    url: `${BRAND}/global/${country ? country.slug : ''}${postSlug ? `/blog/${postSlug}/` : '/blog/'}`,
    canonicalPath: country
      ? post
        ? `/global/${country.slug}/blog/${post.slug}/`
        : `/global/${country.slug}/blog/`
      : '/global/',
    type: post ? 'article' : 'website',
    schema: !country
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${BRAND}/global/#webpage`,
              url: `${BRAND}/global/`,
              name: 'Country Blog | Zyphuel',
              inLanguage: 'en',
            },
          ],
        }
      : post
        ? postSchema(post, country)
        : {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'CollectionPage',
                '@id': `${BRAND}/global/${country.slug}/blog/#webpage`,
                url: `${BRAND}/global/${country.slug}/blog/`,
                name: `${country.name} Blog | Zyphuel`,
                description: `Articles and sub-articles about Zyphuel’s fuel delivery model, explained for readers in ${country.name}.`,
                inLanguage: 'en',
                isPartOf: { '@id': `${BRAND}/global/${country.slug}/#webpage` },
                hasPart: posts.map((item) => ({
                  '@type': 'BlogPosting',
                  url: `${BRAND}/global/${country.slug}/blog/${item.slug}/`,
                  name: item.title,
                })),
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${BRAND}/` },
                  { '@type': 'ListItem', position: 2, name: 'Global Guides', item: `${BRAND}/global/` },
                  { '@type': 'ListItem', position: 3, name: country.name, item: `${BRAND}/global/${country.slug}/` },
                  { '@type': 'ListItem', position: 4, name: 'Blog', item: `${BRAND}/global/${country.slug}/blog/` },
                ],
              },
            ],
          },
  })

  const pageRef = useScrollReveal()

  if (!country) {
    return (
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '820px', textAlign: 'center' }}>
          <h1 className="section-title">Country blog not found</h1>
          <p className="section-subtitle">The country you are looking for does not exist yet.</p>
          <Link to="/global/" className="btn btn-primary">
            Browse all country guides
          </Link>
        </div>
      </section>
    )
  }

  if (postSlug && !post) {
    return (
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '820px', textAlign: 'center' }}>
          <h1 className="section-title">Post not found</h1>
          <p className="section-subtitle">The blog post you are looking for does not exist yet.</p>
          <Link to={`/global/${country.slug}/blog/`} className="btn btn-primary">
            {country.name} blog
          </Link>
        </div>
      </section>
    )
  }

  if (posts.length === 0) {
    return (
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '820px', textAlign: 'center' }}>
          <h1 className="section-title">{country.name} blog — coming soon</h1>
          <p className="section-subtitle">
            No posts yet for this country. The country guide explains the service model in the meantime.
          </p>
          <Link to={`/global/${country.slug}/`} className="btn btn-primary">
            {country.name} guide
          </Link>
        </div>
      </section>
    )
  }

  if (!post) {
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
                {country.flag} {country.name} · Blog
              </div>
              <h1 className="section-title" style={{ color: '#f8fafc', fontSize: 'clamp(1.8rem, 3.6vw, 2.7rem)', margin: '0 0 14px 0' }}>
                {country.name} blog
              </h1>
              <p
                className="section-subtitle"
                style={{ maxWidth: '820px', margin: '0 auto', color: '#cbd5e1', fontSize: '1.02rem', lineHeight: 1.7 }}
              >
                Articles and sub-articles about Zyphuel’s fuel delivery model, written for an
                international audience. Operations are in Lahore, Pakistan.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '24px' }}>
                <Link to={`/global/${country.slug}/`} className="btn btn-secondary" style={{ minHeight: '48px' }}>
                  {country.name} guide
                </Link>
                <Link to="/order/" className="btn btn-primary" style={{ minHeight: '48px' }}>
                  Order in Lahore
                </Link>
              </div>
            </div>
            <div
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
              <strong>Please read:</strong> this blog is informational. Zyphuel’s physical operations
              are in Lahore, Pakistan; these posts do not claim delivery in {country.name}.
            </div>
          </div>
        </section>

        <section className="section-padding" style={{ backgroundColor: '#f8fafc' }}>
          <div className="container" style={{ maxWidth: '1120px' }}>
            <div className="section-header fade-in-up" style={{ marginBottom: '20px' }}>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 2.6vw, 1.9rem)', margin: '0 0 8px 0' }}>
                Latest posts
              </h2>
              <p className="section-subtitle">Articles first, with short sub-articles for focused questions.</p>
            </div>
            <div style={{ display: 'grid', gap: '16px' }}>
              {posts.map((item) => (
                <Link
                  key={item.slug}
                  to={`/global/${country.slug}/blog/${item.slug}/`}
                  style={{
                    padding: '20px',
                    borderRadius: '14px',
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    textDecoration: 'none',
                    color: 'inherit',
                  }}
                >
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#0369a1', marginBottom: '6px' }}>
                    {item.kind === 'sub-article' ? 'Sub-article' : 'Article'} · Updated {item.dateModified}
                  </div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>{item.title}</div>
                  <div style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.65 }}>{item.excerpt}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
          <div className="container" style={{ maxWidth: '1120px', textAlign: 'center' }}>
            <div className="section-header fade-in-up" style={{ marginBottom: '20px' }}>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.3rem, 2.4vw, 1.8rem)', margin: '0 0 10px 0' }}>
                Need the order flow or the app?
              </h2>
              <p className="section-subtitle" style={{ maxWidth: '700px', margin: '0 auto' }}>
                Orders run from Lahore. The Android app is currently v{APP_VERSION} (build {BUILD_NUMBER}).
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/order/" className="btn btn-primary" style={{ minHeight: '48px' }}>
                Open the order page
              </Link>
              <Link to="/download/" className="btn btn-secondary" style={{ minHeight: '48px' }}>
                Download the Android app
              </Link>
            </div>
          </div>
        </section>
      </div>
    )
  }

  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 3)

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
              {country.flag} {country.name} · {post.kind === 'sub-article' ? 'Sub-article' : 'Article'}
            </div>
            <h1 className="section-title" style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.6rem)', margin: '0 0 14px 0' }}>
              {post.title}
            </h1>
            <p className="section-subtitle" style={{ maxWidth: '780px', margin: '0 auto', color: 'var(--text-secondary)' }}>
              {post.excerpt}
            </p>
            <div style={{ marginTop: '16px', fontSize: '0.9rem', color: '#64748b' }}>
              Updated {post.dateModified} · App v{APP_VERSION} (build {BUILD_NUMBER}) · Operations in Lahore, Pakistan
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
            <strong>Please read:</strong> this post is informational for an international audience.
            Zyphuel’s physical operations are in Lahore, Pakistan; it is not a claim that Zyphuel
            delivers in {country.name}.
          </div>

          {post.sections.map((section) => (
            <div key={section.heading} style={{ maxWidth: '900px', margin: '0 auto 28px' }}>
              <h2 style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.6rem)', margin: '0 0 10px 0', color: '#0f172a' }}>
                {section.heading}
              </h2>
              <p style={{ margin: 0, color: '#475569', fontSize: '1rem', lineHeight: 1.8 }}>{section.body}</p>
            </div>
          ))}

          <div style={{ maxWidth: '900px', margin: '0 auto 32px' }}>
            <h2 style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.6rem)', margin: '0 0 14px 0', color: '#0f172a' }}>
              Frequently asked questions
            </h2>
            <div style={{ display: 'grid', gap: '14px' }}>
              {post.faqs.map((faq) => (
                <details key={faq.q} style={{ background: '#f8fafc', borderRadius: '12px', padding: '16px 20px', border: '1px solid #e2e8f0' }}>
                  <summary style={{ fontWeight: 700, cursor: 'pointer' }}>{faq.q}</summary>
                  <p style={{ margin: '10px 0 0', lineHeight: 1.7, color: '#475569' }}>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>

          <AppGuide />

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '36px' }}>
            <Link to={`/global/${country.slug}/blog/`} className="btn btn-secondary" style={{ minHeight: '48px' }}>
              {country.name} blog
            </Link>
            <Link to={`/global/${country.slug}/`} className="btn btn-secondary" style={{ minHeight: '48px' }}>
              {country.name} guide
            </Link>
            <Link to="/order/" className="btn btn-primary" style={{ minHeight: '48px' }}>
              Order in Lahore
            </Link>
          </div>

          {related.length > 0 && (
            <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
              <h2 style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.6rem)', margin: '0 0 16px 0', color: '#0f172a' }}>
                More from {country.name} blog
              </h2>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/global/${country.slug}/blog/${item.slug}/`}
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
