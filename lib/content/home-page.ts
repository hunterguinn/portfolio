import { cms } from "@/lib/cms"
import { home } from "@/lib/content/home"

export async function getHomeContent() {
  const entry = await cms.getEntry("homepage", "home")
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
    ai: { ...home.ai, intro: copy.aiIntro },
    testimonials: copy.testimonials,
  }
}
