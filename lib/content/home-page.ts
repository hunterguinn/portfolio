import { cms } from "@/lib/cms"
import { home } from "@/lib/content/home"

export async function getHomeContent() {
  const [entry, figmaAiArticle] = await Promise.all([
    cms.getEntry("homepage", "home"),
    cms.getEntry("articles", "figma-ai"),
  ])
  if (!entry) throw new Error("Missing CMS entry: .v0-cms/homepage/home.md")
  if (!figmaAiArticle) throw new Error("Missing CMS entry: .v0-cms/articles/figma-ai.md")

  const copy = entry.data
  const article = figmaAiArticle.data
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
      cards: home.ai.cards.map((card, index) => index === 0 ? {
        ...card,
        articleTitle: article.title,
        articleContent: article.sections,
        meta: {
          author: article.author,
          published: article.published,
          updated: article.updated,
          tags: article.tags,
        },
      } : card),
    },
    testimonials: copy.testimonials,
  }
}
