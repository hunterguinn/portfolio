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
  const { mockups } = project

  return (
    <div className="flex w-full min-w-0 flex-col gap-6">
      <Link
        href={project.href}
        aria-label={`View project: ${project.title}`}
        data-cursor="View project"
        className="project-preview relative block aspect-[4/3] w-full min-w-0 overflow-hidden rounded-lg border border-border"
      >
        <Image
          src={project.background}
          alt=""
          fill
          sizes="(min-width: 48rem) 740px, 90vw"
          className="object-cover"
        />
        <div className="project-preview-scrim absolute inset-0" aria-hidden="true" />
        <div className={`absolute inset-0 flex ${mockups.layout === "browser" ? "px-5 pt-12 md:px-6" : "p-5"}`}>
          <div data-layout={mockups.layout} className="project-preview-mockups flex h-full w-full min-w-0 items-center justify-center gap-4">
            {mockups.images.map((image) => (
              <Image
                key={image.src.src}
                src={image.src}
                alt={image.alt}
                sizes={mockups.layout === "browser" ? "(min-width: 48rem) 700px, 90vw" : "(min-width: 48rem) 360px, 45vw"}
                className="block h-full w-auto shrink-0 object-contain"
              />
            ))}
          </div>
        </div>
        <span className="project-preview-caret absolute bottom-5 right-5 flex size-12 items-center justify-center rounded-full bg-surface text-foreground">
          <CaretRight weight="regular" className="size-5" aria-hidden="true" />
        </span>
      </Link>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2">
          <h3 id={titleId} className="text-heading">
            {project.title}
          </h3>
          <p className="text-body text-muted">{project.description}</p>
        </div>
        <div className="flex items-center justify-between text-caption text-muted">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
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
