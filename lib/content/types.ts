import type { z } from "zod"
import type { articleSchema, homepageSchema } from "./schemas"

export type Homepage = z.infer<typeof homepageSchema>
// Read time is worked out from the copy when the article is loaded.
type Article = z.infer<typeof articleSchema> & { readMinutes: number }
export type ArticleSection = Article["sections"][number]
export type ArticleCard = Pick<Article, "title" | "cardTitle" | "tags" | "sections" | "readMinutes"> & {
  slug: string
  icon: "sparkle" | "graduation-cap" | "cursor-click" | "file-text"
}
