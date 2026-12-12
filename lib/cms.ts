import "server-only"
import { cache } from "react"
import { createCms, type CollectionName } from "v0-cms"
import config from "@/v0-cms.config"
import { hasProjectAccess } from "./auth/session"
import type { ProjectSlug } from "./auth/protected-routes"

const cms = createCms({ config })

async function readEntry<K extends CollectionName<typeof config>>(collection: K, slug: string) {
  const entry = await cms.getEntry(collection, slug)
  if (!entry) throw new Error(`Missing CMS entry: ${collection}/${slug}`)
  return entry.data
}

export const getProfile = cache(() => readEntry("site", "profile"))
export const getContact = () => readEntry("contact", "footer")
export const getHomepage = () => readEntry("homepage", "home")
export const getArticle = (slug: string) => readEntry("articles", slug)
export const getPreview = (slug: ProjectSlug) => readEntry("previews", slug)

// Metadata and page share this check and read only within the current request.
export const getStudy = cache(async (slug: ProjectSlug) => {
  if (!(await hasProjectAccess())) return null
  return readEntry("studies", slug)
})
