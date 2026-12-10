import { PreviewBorderTrace } from "./preview-border-trace"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr/ArrowRight"
import Image from "next/image"
import Link from "next/link"
import { MetricValue } from "@/components/site/project-metrics"
import type { ProjectSummary } from "@/lib/content/types"
import { MotionHeading } from "@/components/site/motion-content"

/** Shared by the homepage and every Next Project section. */
export function ProjectPreview({ project, titleId, motionScope = "home.work" }: { project: ProjectSummary; titleId?: string; motionScope?: string }) {
  return (
    <div data-motion-group={`${motionScope}.project-card`} className="project-preview-card relative flex w-full min-w-0 flex-col gap-5 md:flex-row md:items-center md:gap-8">
      <Link href={project.href} className="project-preview-link absolute inset-0 z-10 rounded-lg" aria-label={`View project: ${project.title}`} />
      <div className="relative w-full rounded-lg border p-3 md:w-2/5 md:shrink-0">
        <PreviewBorderTrace />
        <div
          data-motion="motion-reveal"
          data-motion-stage="cover"
          data-motion-id={`${motionScope}.project-cover`}
          className="project-preview relative aspect-[3/2] w-full overflow-hidden rounded-lg"
        >
          <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width: 1000px) 334px, (min-width: 768px) calc(36vw - 26px), calc(90vw - 26px)" className="project-preview-image object-cover" />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <MotionHeading as="h3" id={titleId} motionId={`${motionScope}.project-title`} className="min-w-0 text-heading md:text-display [overflow-wrap:anywhere]">
          {project.title}
        </MotionHeading>
        <p data-motion="motion-body" data-motion-id={`${motionScope}.project-description`} className="project-preview-secondary text-body">{project.description}</p>
        <dl className="project-preview-metrics hidden grid-cols-2 gap-3 md:grid">
          {project.metrics.map((metric) => (
            <div key={metric.label} data-motion="motion-reveal" data-motion-id={`${motionScope}.project-metric`} className="card-static flex min-w-0 flex-col gap-0.5 rounded-lg bg-surface px-5 py-4">
              <dt className="text-body tabular-nums"><MetricValue metric={metric} animate /></dt>
              <dd className="project-preview-secondary text-caption">{metric.label}</dd>
            </div>
          ))}
        </dl>
        <span className="btn btn-primary self-end text-caption md:mt-2 md:self-start" aria-hidden="true">View project <ArrowRight weight="regular" className="size-4" aria-hidden="true" /></span>
      </div>
    </div>
  )
}
