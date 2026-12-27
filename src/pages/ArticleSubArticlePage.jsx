import { Link, useParams } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useSEO } from '../hooks/useSEO'
import { articles } from '../data/articles'
import { getArticleSubArticle, getArticleSubArticles } from '../data/articleSubArticles'
import { APP_VERSION, BUILD_NUMBER } from '../data/appVersion'
import AppGuide from '../components/AppGuide'

const BRAND = 'https://zyphuel.netlify.app'

export default function ArticleSubArticlePage() {
  const { articleSlug, sub: subSlug } = useParams()
  const article = articles.find((item) => item.slug === articleSlug)
  const sub = article ? getArticleSubArticle(articleSlug, subSlug) : null
  const path = article && sub ? `/blog/${article.slug}/sub/${subSlug}/` : '/blog/'

  useSEO({
    title: !article || !sub ? 'Sub-article not found | Zyphuel' : `${sub.title} | Zyphuel`,
    description:
      !article || !sub
        ? 'The sub-article you are looking for does not exist.'
        : `${sub.excerpt} Read the full article for context. Operations in Lahore, Pakistan.`,
    keywords: article
      ? [sub ? sub.title : 'fuel delivery sub-article', article.title, 'Zyphuel', 'Lahore fuel']
      : ['fuel delivery sub-article'],
    url: `${BRAND}${path}`,
    canonicalPath: path,
    type: 'article',
    schema:
      article && sub
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Article',
                '@id': `${BRAND}${path}#article`,
                url: `${BRAND}${path}`,
                headline: sub.title,
                description: sub.excerpt,
                dateModified: sub.dateModified,
                inLanguage: 'en',
                isPartOf: { '@id': `${BRAND}/blog/${article.slug}/#article` },
                author: { '@type': 'Organization', name: 'Zyphuel' },
                publisher: { '@id': `${BRAND}/#organization` },
              },
              {
                '@type': 'BreadcrumbList',
                '@id': `${BRAND}${path}#breadcrumb`,
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${BRAND}/` },
                  { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BRAND}/blog/` },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: article.title,
                    item: `${BRAND}/blog/${article.slug}/`,
                  },
                  { '@type': 'ListItem', position: 4, name: sub.title, item: `${BRAND}${path}` },
                ],
              },
            ],
          }
        : {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebPage',
                '@id': `${BRAND}/blog/#webpage`,
                url: `${BRAND}/blog/`,
                name: 'Sub-article not found | Zyphuel',
                inLanguage: 'en',
              },
            ],
          },
  })

  const pageRef = useScrollReveal()

  if (!article || !sub) {
    return (
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '820px', textAlign: 'center' }}>
          <h1 className="section-title">Sub-article not found</h1>
          <p className="section-subtitle">The sub-article you are looking for does not exist yet.</p>
          <Link to="/blog/" className="btn btn-primary">
            Browse the blog
          </Link>
        </div>
      </section>
    )
  }

  const siblings = article ? getArticleSubArticles(article).filter((item) => item.slug !== sub.slug) : []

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
              Sub-article · {article.category}
            </div>
            <h1 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.4rem)', margin: '0 0 14px 0' }}>
              {sub.title}
            </h1>
            <p className="section-subtitle" style={{ maxWidth: '780px', margin: '0 auto', color: 'var(--text-secondary)' }}>
              {sub.excerpt}
            </p>
            <div style={{ marginTop: '16px', fontSize: '0.9rem', color: '#64748b' }}>
              Updated {sub.dateModified} · App v{APP_VERSION} (build {BUILD_NUMBER}) · Operations in Lahore, Pakistan
            </div>
          </div>

          {sub.sections.map((section) => (
            <div key={section.heading} style={{ maxWidth: '900px', margin: '0 auto 28px' }}>
              <h2 style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.6rem)', margin: '0 0 10px 0', color: '#0f172a' }}>
                {section.heading}
              </h2>
              {section.bullets ? (
                <ul style={{ margin: 0, paddingLeft: '22px', color: '#475569', fontSize: '1rem', lineHeight: 1.8 }}>
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p style={{ margin: 0, color: '#475569', fontSize: '1rem', lineHeight: 1.8 }}>{section.body}</p>
              )}
            </div>
          ))}

          {sub.faqs.length > 0 && (
            <div style={{ maxWidth: '900px', margin: '0 auto 32px' }}>
              <h2 style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.6rem)', margin: '0 0 14px 0', color: '#0f172a' }}>
                Frequently asked questions
              </h2>
              <div style={{ display: 'grid', gap: '14px' }}>
                {sub.faqs.map((faq) => (
                  <details
                    key={faq.q}
                    style={{ background: '#f8fafc', borderRadius: '12px', padding: '16px 20px', border: '1px solid #e2e8f0' }}
                  >
                    <summary style={{ fontWeight: 700, cursor: 'pointer' }}>{faq.q}</summary>
                    <p style={{ margin: '10px 0 0', lineHeight: 1.7, color: '#475569' }}>{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          )}

          <AppGuide />

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '36px' }}>
            <Link to={`/blog/${article.slug}/`} className="btn btn-primary" style={{ minHeight: '48px' }}>
              Full article
            </Link>
            <Link to="/blog/" className="btn btn-secondary" style={{ minHeight: '48px' }}>
              All articles
            </Link>
            <Link to="/order/" className="btn btn-secondary" style={{ minHeight: '48px' }}>
              Order in Lahore
            </Link>
          </div>

          {siblings.length > 0 && (
            <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
              <h2 style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.6rem)', margin: '0 0 16px 0', color: '#0f172a' }}>
                More sub-articles
              </h2>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                {siblings.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/blog/${article.slug}/sub/${item.slug}/`}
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
