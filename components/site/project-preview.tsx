import { CaretRight } from "@phosphor-icons/react/dist/ssr/CaretRight"
import Image from "next/image"
import Link from "next/link"
import { MetricValue } from "@/components/site/project-metrics"
import type { ProjectSummary } from "@/lib/content/types"
import { MotionHeading } from "@/components/site/motion-content"

/** The one project preview shared by the homepage and every "Next project" section. */
export function ProjectPreview({ project, titleId, motionScope = "home.work" }: { project: ProjectSummary; titleId?: string; motionScope?: string }) {
  return (
    <div data-motion-group={`${motionScope}.project-card`} className="project-preview-card card-hover flex w-full min-w-0 flex-col gap-7 rounded-lg border p-5 lg:p-6">
      <Link
        href={project.href}
        data-motion="motion-media-curtain"
        data-motion-stage="cover"
        data-motion-id={`${motionScope}.project-cover`}
        aria-label={`View project: ${project.title}`}
        data-cursor="View project"
        className="project-preview relative block aspect-[3/2] w-full min-w-0 overflow-hidden rounded-lg"
      >
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes="(min-width: 1024px) 850px, (min-width: 1000px) 860px, calc(90vw - 42px)"
          data-motion-part="media-inner"
          data-motion-id={`${motionScope}.project-image`}
          className="project-preview-image object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-col gap-3">
        <MotionHeading as="h3" id={titleId} motionId={`${motionScope}.project-title`} className="min-w-0 text-display [overflow-wrap:anywhere]">
          {project.title}
        </MotionHeading>
        <p data-motion="motion-body" data-motion-id={`${motionScope}.project-description`} className="text-body text-muted">{project.description}</p>
        <dl className="project-preview-metrics mt-1 hidden grid-cols-2 gap-3 md:grid">
          {project.metrics.map((metric) => (
            <div key={metric.label} data-motion="motion-card" data-motion-size="large" data-motion-id={`${motionScope}.project-metric`} className="card-static flex flex-col gap-1 rounded-lg bg-surface p-5">
              <dt className="text-body tabular-nums">
                <MetricValue metric={metric} />
              </dt>
              <dd className="text-caption text-muted">{metric.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div data-motion="motion-card" data-motion-stage="actions" data-motion-size="large" data-motion-id={`${motionScope}.project-actions`} className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-3">
          <span className="tag-pill pill-hover rounded-full border px-3 py-1 text-caption text-muted">Shipped</span>
          <span className="tag-pill pill-hover rounded-full border px-3 py-1 text-caption text-muted">{project.category}</span>
        </div>
        <Link
          href={project.href}
          aria-label={`View project: ${project.title}`}
          data-cursor="View project"
          className="btn btn-primary group text-caption"
        >
          View project
          <CaretRight weight="regular" className="arrow-nudge size-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
