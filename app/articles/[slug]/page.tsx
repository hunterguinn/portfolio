import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArticlePage } from "@/components/article/article-page"
import { getArticle } from "@/lib/content/reader"
import { articles, findArticle, type ArticleSlug } from "@/lib/content/articles"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = findArticle((await params).slug)
  if (!entry) return {}
  const article = await getArticle(entry.slug)
  return { title: article.title }
}

export default async function Page({ params }: Props) {
  const entry = findArticle((await params).slug)
  if (!entry) notFound()
  const [article, all] = await Promise.all([getArticle(entry.slug), Promise.all(articles.map(({ slug }) => getArticle(slug)))])
  const articleTitles = Object.fromEntries(articles.map(({ slug }, index) => [slug, all[index].title])) as Record<ArticleSlug, string>
  return <ArticlePage slug={entry.slug} article={article} articleTitles={articleTitles} />
}
