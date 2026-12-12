import { home } from "@/lib/content/home"
import type { ProjectSummary } from "@/lib/content/types"
import { SectionHeader, SectionTitle } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { ProjectPreview } from "@/components/site/project-preview"

function ProjectEntry({ project }: { project: ProjectSummary }) {
  const titleId = `project-${project.slug}-title`

  return (
    <article aria-labelledby={titleId} className="min-w-0">
      <ProjectPreview project={project} titleId={titleId} />
    </article>
  )
}

export function WorkSection({ projects }: { projects: ProjectSummary[] }) {
  return (
    <div
      id="work"
      role="region"
      aria-labelledby="work-title"
      data-motion-group="work"
      data-motion="motion-line-draw"
      data-motion-line="horizontal"
      data-motion-id="work.divider"
      className="page-band page-container mx-auto flex w-full flex-col gap-10 border-t md:gap-12"
    >
      <SectionHeader>
        <SectionEyebrow motionId="home.work.eyebrow">{home.work.label}</SectionEyebrow>
        <SectionTitle id="work" motionId="home.work.heading">{home.work.title}</SectionTitle>
      </SectionHeader>
      <div className="flex flex-col gap-10 md:gap-24">
        {projects.map((project) => (
          <ProjectEntry key={project.slug} project={project} />
        ))}
      </div>
    </div>
  )
}
