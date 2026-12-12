import { projects } from "@/lib/auth/protected-routes"
import type { Homepage } from "@/lib/content/types"
import { SectionHeader, SectionShell } from "@/components/site/section-shell"
import { ProjectPreview } from "@/components/site/project-preview"

export function WorkSection({ label, title }: Homepage["work"]) {
  return (
    <SectionShell id="work">
      <SectionHeader id="work" scope="home.work" label={label} title={title} />
      <div className="flex flex-col gap-10 md:gap-24">
        {projects.map(slug => (
          <article key={slug} aria-labelledby={`project-${slug}-title`} className="min-w-0">
            <ProjectPreview slug={slug} />
          </article>
        ))}
      </div>
    </SectionShell>
  )
}
