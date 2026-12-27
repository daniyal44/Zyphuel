import { articles } from './articles.js'

const shortTitle = (article) => {
  const base = article.title.split(':')[0]
  return base.length > 90 ? `${base.slice(0, 87)}...` : base
}

// Two focused sub-articles per main article, generated from the same article data
// so the checklist/FAQ pages cannot drift from the parent article.
export function getArticleSubArticles(article) {
  return [
    {
      articleSlug: article.slug,
      slug: `${article.slug}-key-takeaways`,
      title: `${article.title}: Key Takeaways`,
      excerpt: `The short version of ${shortTitle(article)} — the points that matter most, kept as a quick reference.`,
      kind: 'sub-article',
      dateModified: '2026-12-27',
      sections: [
        { heading: 'The short version', bullets: article.keyTakeaways || [] },
        { heading: 'Why it matters', body: article.summary },
        {
          heading: 'Keep this in mind',
          body: `This summary reflects the article published ${article.date} (${article.readTime}). For the full context, read the original article.`,
        },
      ],
      faqs: [],
    },
    {
      articleSlug: article.slug,
      slug: `${article.slug}-faq`,
      title: `${article.title}: Frequently Asked Questions`,
      excerpt: `Direct answers to the most common questions about ${shortTitle(article)}.`,
      kind: 'sub-article',
      dateModified: '2026-12-27',
      sections: [
        {
          heading: 'Quick answers',
          body: (article.faqs || [])
            .map((item) => `Q: ${item.question}\nA: ${item.answer}`)
            .join('\n\n'),
        },
      ],
      faqs: (article.faqs || []).map((item) => ({ q: item.question, a: item.answer })),
    },
  ]
}

export function getArticleSubArticle(articleSlug, subSlug) {
  const article = articles.find((item) => item.slug === articleSlug)
  if (!article) return null
  return getArticleSubArticles(article).find((item) => item.slug === subSlug) || null
}
