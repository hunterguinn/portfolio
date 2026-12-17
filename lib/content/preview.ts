import type { Article } from "./types"

/**
 * The card preview: the article's first paragraph, as plain text. It comes straight from the
 * article copy, so editing that paragraph updates the Homepage card too.
 */
export function articlePreview(article: Article) {
  const body = article.sections.find((section) => section.body)?.body ?? ""
  const paragraph = body.split(/\n+/).map((line) => line.trim()).find(Boolean) ?? ""
  return paragraph
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]+/g, "")
    .replace(/\s+/g, " ")
    .trim()
}
