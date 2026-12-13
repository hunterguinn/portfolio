import type { EntryData } from "v0-cms"
import type config from "@/v0-cms.config"

export type Homepage = EntryData<typeof config, "homepage">
type Article = EntryData<typeof config, "articles">
export type ArticleSection = Article["sections"][number]
export type ArticleCard = Pick<Article, "title" | "cardTitle" | "tags" | "sections" | "readMinutes" | "cardYear"> & {
  slug: string
  icon: "sparkle" | "graduation-cap" | "cursor-click"
}
