// Homepage order of the articles, which is also the order of the article pages' dots island.
export const articles = [
  { slug: "figma-ai", icon: "sparkle" },
  { slug: "upskilling-designers", icon: "graduation-cap" },
  { slug: "influencing-product-decisions", icon: "cursor-click" },
  { slug: "article-four", icon: "file-text" },
] as const

export type ArticleSlug = (typeof articles)[number]["slug"]
export type ArticleIcon = (typeof articles)[number]["icon"]

export const articlePath = (slug: ArticleSlug) => `/articles/${slug}`

export function findArticle(slug: string) {
  return articles.find((article) => article.slug === slug)
}
