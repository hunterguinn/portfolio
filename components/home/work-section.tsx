import { home } from "@/lib/content/home"
import type { ProjectSummary } from "@/lib/content/types"
import { SectionHeader, SectionShell, SectionTitle } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { ProjectPreview } from "@/components/site/project-preview"

function ProjectEntry({ project, index }: { project: ProjectSummary; index: number }) {
  const titleId = `project-${project.slug}-title`

  return (
    <li
      aria-labelledby={titleId}
      data-reveal="media"
      style={{ "--reveal-delay": `${(index % 2) * 120}ms` } as React.CSSProperties}
      className="flex min-w-0"
    >
      <ProjectPreview project={project} titleId={titleId} />
    </li>
  )
}

export function WorkSection() {
  return (
    <SectionShell id="work">
      <SectionHeader>
        <SectionEyebrow>{home.work.label}</SectionEyebrow>
        <SectionTitle id="work">{home.work.title}</SectionTitle>
      </SectionHeader>
      <ul className="grid gap-3 md:grid-cols-2">
        {home.work.projects.map((project, index) => (
          <ProjectEntry key={project.slug} project={project} index={index} />
        ))}
      </ul>
    </SectionShell>
  )
}
