import "server-only"
import { readFile } from "node:fs/promises"
import path from "node:path"
import matter from "gray-matter"
import { cache } from "react"
import type { z } from "zod"
import { hasProjectAccess } from "../auth/session"
import type { ProjectSlug } from "../auth/protected-routes"
import { articleSchema, contactSchema, homepageSchema, previewSchema, profileSchema } from "./schemas"
import { studySchema } from "./study-schema"
import { readMinutes } from "./read-time"
import type { Article } from "./types"

const contentDirectory = path.join(process.cwd(), "content")

async function readEntry<T extends z.ZodType>(collection: string, slug: string, schema: T): Promise<z.infer<T>> {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`Invalid content slug: ${slug}`)

  const filePath = path.join(contentDirectory, collection, `${slug}.md`)
  const source = await readFile(filePath, "utf8")
  const { data } = matter(source)
  return schema.parse(data)
}

export const getProfile = cache(() => readEntry("global", "profile", profileSchema))
export const getContact = () => readEntry("global", "footer", contactSchema)
export const getHomepage = () => readEntry("homepage", "home", homepageSchema)
export const getArticle = cache(async (slug: string): Promise<Article> => {
  const article = await readEntry("homepage", slug, articleSchema)
  return { ...article, readMinutes: readMinutes(article.title, article.sections) }
})
export const getPreview = (slug: ProjectSlug) => readEntry("global", slug, previewSchema)

// Metadata and page share this check and read only within the current request.
export const getStudy = cache(async (slug: ProjectSlug) => {
  if (!(await hasProjectAccess())) return null
  return readEntry("projects", slug, studySchema)
})
