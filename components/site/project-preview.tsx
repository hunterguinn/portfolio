import { CaretRight } from "@phosphor-icons/react/dist/ssr/CaretRight"
import Image from "next/image"
import Link from "next/link"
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
    <div className="flex w-full min-w-0 flex-col gap-7">
      <Link
        href={project.href}
        aria-label={`View project: ${project.title}`}
        data-cursor="View project"
        className="project-preview group relative block aspect-[3/2] w-full min-w-0 overflow-hidden rounded-lg border border-border"
      >
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes="(min-width: 48rem) 700px, 90vw"
          className="project-preview-image object-cover"
        />
        <span
          className="project-preview-caret absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full bg-background/60"
          aria-hidden="true"
        >
          <CaretRight weight="regular" className="size-5 text-foreground" aria-hidden="true" />
        </span>
      </Link>

      <div className="flex flex-col gap-3">
        <div className="flex min-w-0 flex-col items-start gap-1 md:flex-row md:items-center md:justify-between md:gap-6">
          <h3 id={titleId} className="min-w-0 text-display [overflow-wrap:anywhere]">
            {project.title}
          </h3>
          <span className="tag-pill pill-hover shrink-0 rounded-full border px-3 py-1 text-caption text-muted">
            {project.category}
          </span>
        </div>
        <p className="text-body text-muted">{project.description}</p>
        <dl className="project-preview-metrics mt-1 hidden grid-cols-2 gap-3 md:grid">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="card-static flex flex-col gap-1 rounded-lg border p-5">
              <dt className="text-body tabular-nums">
                <MetricValue metric={metric} animate />
              </dt>
              <dd className="text-caption text-muted">{metric.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
