import elsyAvatar from "@/assets/homepage/testimonials/elsy-avatar.webp"
import hunterAvatar from "@/assets/homepage/testimonials/hunter-avatar.webp"
import natashaAvatar from "@/assets/homepage/testimonials/natasha-avatar.webp"
import nateAvatar from "@/assets/homepage/testimonials/nate-avatar.webp"
import { cms } from "@/lib/cms"
import { home } from "@/lib/content/home"
import type { AiCard } from "@/lib/content/types"

const testimonialAvatars = {
  elsy: elsyAvatar,
  nate: nateAvatar,
  natasha: natashaAvatar,
  hunter: hunterAvatar,
}

const articleCards = [
  { slug: "figma-ai", icon: "sparkle" },
  { slug: "upskilling-designers", icon: "graduation-cap" },
  { slug: "influencing-product-decisions", icon: "cursor-click" },
] satisfies { slug: string; icon: AiCard["icon"] }[]

async function getArticleCard({ slug, icon }: (typeof articleCards)[number]): Promise<AiCard> {
  const entry = await cms.getEntry("articles", slug)
  if (!entry) throw new Error(`Missing CMS entry: .v0-cms/articles/${slug}.md`)

  const { title, cardTitle, sections, author, published, updated, tags, readMinutes } = entry.data
  return {
    icon,
    cardTitle: cardTitle || title,
    articleTitle: title,
    articleContent: sections,
    meta: { author, published, updated, tags, readMinutes },
  }
}

export async function getHomeContent() {
  const [entry, cards] = await Promise.all([
    cms.getEntry("homepage", "home"),
    Promise.all(articleCards.map(getArticleCard)),
  ])
  if (!entry) throw new Error("Missing CMS entry: .v0-cms/homepage/home.md")

  const copy = entry.data
  const projects = home.work.projects.map((project) => {
    const projectCopy = copy.projects.find((item) => item.slug === project.slug)
    if (!projectCopy) return project

    return {
      ...project,
      ...(projectCopy.description ? { description: projectCopy.description } : {}),
      metrics: project.metrics.map((metric, index) => {
        const metricCopy = projectCopy.metrics[index]
        return metricCopy ? { ...metric, ...metricCopy } : metric
      }),
    }
  })

  return {
    ...home,
    headline: copy.headline,
    work: { ...home.work, projects },
    ai: {
      ...home.ai,
      intro: copy.aiIntro,
      cards,
    },
    testimonials: {
      ...copy.testimonials,
      items: copy.testimonials.items.map(({ avatar, ...item }) => ({
        ...item,
        ...(avatar ? { avatar: testimonialAvatars[avatar] } : {}),
      })),
    },
  }
}
