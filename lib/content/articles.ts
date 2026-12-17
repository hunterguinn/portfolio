// Homepage order of the articles, which is also the order of the article pages' dots island.
export const articles = [
  { slug: "figma-ai" },
  { slug: "upskilling-designers" },
  { slug: "influencing-product-decisions" },
  { slug: "article-four" },
] as const

export type ArticleSlug = (typeof articles)[number]["slug"]

export const articlePath = (slug: ArticleSlug) => `/articles/${slug}`

export function findArticle(slug: string) {
  return articles.find((article) => article.slug === slug)
}
