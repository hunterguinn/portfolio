import { PreviewBorderTrace } from "./preview-border-trace"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr/ArrowRight"
import Image from "next/image"
import Link from "next/link"
import { MetricValue } from "@/components/site/project-metrics"
import type { ProjectSummary } from "@/lib/content/types"
import { MotionHeading } from "@/components/site/motion-content"

/** Shared by the homepage and every Next Project section. */
export function ProjectPreview({ project, titleId, motionScope = "home.work" }: { project: ProjectSummary; titleId?: string; motionScope?: string }) {
  const coverSizes = "(min-width: 956px) 376px, (min-width: 768px) calc(40.5vw - 11px), calc(90vw - 48px)"

  return (
    <div
      data-motion-group={`${motionScope}.project-card`}
      className="project-preview-card card-hover relative flex w-full min-w-0 flex-col gap-4 rounded-lg border bg-background p-3 text-2xl md:flex-row md:items-center md:gap-8"
    >
      <div className="order-last flex min-w-0 flex-1 flex-col gap-2 p-3 md:order-first">
        <MotionHeading as="h3" id={titleId} motionId={`${motionScope}.project-title`} className="min-w-0 text-heading md:text-display [overflow-wrap:anywhere]">
          {project.title}
        </MotionHeading>
        <p data-motion="motion-body" data-motion-id={`${motionScope}.project-description`} className="project-preview-secondary text-body">{project.description}</p>
        <dl className="project-preview-metrics hidden grid-cols-2 gap-3 py-1 md:grid">
          {project.metrics.map((metric) => (
            <div key={metric.label} data-motion="motion-reveal" data-motion-id={`${motionScope}.project-metric`} className="card-static flex min-w-0 flex-col gap-0 rounded-lg bg-surface px-5 py-5">
              <dt className="text-body tabular-nums"><MetricValue metric={metric} animate /></dt>
              <dd className="project-preview-secondary text-caption">{metric.label}</dd>
            </div>
          ))}
        </dl>
        <Link
          href={project.href}
          data-motion="motion-reveal"
          data-motion-stage="actions"
          data-motion-id={`${motionScope}.project-action`}
          className="project-preview-link btn btn-primary self-end text-caption md:mt-2 md:self-start"
          aria-label={`View project: ${project.title}`}
        >
          View project <ArrowRight weight="regular" className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div
        data-motion="motion-reveal"
        data-motion-stage="cover"
        data-motion-id={`${motionScope}.project-cover`}
        className="project-preview relative order-first w-full min-w-0 overflow-hidden rounded-lg md:order-last md:w-[45%] md:shrink-0"
      >
        <Image src={project.cover.src} alt={project.cover.alt} sizes={coverSizes} className="project-preview-image block h-auto w-full" />
      </div>
      <PreviewBorderTrace />
    </div>
  )
}
