import { CaretRight } from "@phosphor-icons/react/dist/ssr/CaretRight"
import Image from "next/image"
import Link from "next/link"
import { IconBadge } from "@/components/site/icon-badge"
import { MetricValue } from "@/components/site/project-metrics"
import type { ProjectSummary } from "@/lib/content/types"

/** The one project preview shared by the homepage and every "Next project" section. */
export function ProjectPreview({
  project,
  titleId,
}: {
  project: ProjectSummary
  titleId?: string
}) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-6">
      <Link
        href={project.href}
        aria-label={`View project: ${project.title}`}
        data-cursor="View project"
        className="project-preview relative block aspect-[3/2] w-full min-w-0 overflow-hidden rounded-lg border border-border"
      >
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes="(min-width: 48rem) 740px, 90vw"
          className="project-preview-image object-cover"
        />
        <span className="absolute bottom-4 left-4 rounded-full border bg-background px-3 py-1 text-caption text-muted opacity-60">
          {project.category}
        </span>
        <span className="project-preview-caret absolute bottom-4 right-4 rounded-full bg-background opacity-60">
          <IconBadge>
            <CaretRight weight="regular" className="size-5 text-foreground" aria-hidden="true" />
          </IconBadge>
        </span>
      </Link>

      <div className="flex flex-col gap-2">
        <h3 id={titleId} className="text-display">
          {project.title}
        </h3>
        <p className="text-body text-muted">{project.description}</p>
      </div>

      <dl className="hidden grid-cols-2 gap-3 md:grid">
        {project.metrics.map((metric) => (
          <div key={metric.label} className="card-static flex flex-col gap-1 rounded-lg border p-5">
            <dt className="text-heading tabular-nums">
              <MetricValue metric={metric} />
            </dt>
            <dd className="text-caption text-muted">{metric.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
