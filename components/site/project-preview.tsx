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
    <div data-motion-group={`${motionScope}.project-card`} className="project-preview-card relative card-hover flex w-full min-w-0 flex-col gap-5 rounded-lg border p-3 md:gap-7 md:p-4 lg:p-5">
      <PreviewBorderTrace />
      <Link href={project.href} className="project-preview-link absolute inset-0 z-10 rounded-lg" aria-label={`View project: ${project.title}`} />
      <div
        data-motion="motion-reveal"
        data-motion-stage="cover"
        data-motion-id={`${motionScope}.project-cover`}
        className="project-preview relative block aspect-[3/2] w-full min-w-0 overflow-hidden rounded-lg"
      >
        <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width: 1024px) 760px, (min-width: 889px) 768px, calc(90vw - 32px)" className="project-preview-image object-cover" />
      </div>
      <div className="flex min-w-0 flex-col gap-3 p-1 sm:p-3">
        <MotionHeading as="h3" id={titleId} motionId={`${motionScope}.project-title`} className="min-w-0 text-heading md:text-display [overflow-wrap:anywhere]">
          {project.title}
        </MotionHeading>
        <p data-motion="motion-body" data-motion-id={`${motionScope}.project-description`} className="text-body text-muted">{project.description}</p>
        <dl className="project-preview-metrics mt-1 hidden grid-cols-3 gap-3 md:grid">
          {project.metrics.map((metric) => (
            <div key={metric.label} data-motion="motion-reveal" data-motion-id={`${motionScope}.project-metric`} className="card-static flex flex-col gap-0.5 rounded-lg bg-surface px-5 py-4">
              <dt className="text-body tabular-nums"><MetricValue metric={metric} animate /></dt>
              <dd className="text-caption text-muted">{metric.label}</dd>
            </div>
          ))}
          <div data-motion="motion-reveal" data-motion-id={`${motionScope}.project-metric`} className="card-static flex flex-col gap-0.5 rounded-lg bg-surface px-5 py-4">
            <dt className="text-body font-medium tabular-nums">{project.year}</dt>
            <dd className="text-caption text-muted">{project.year === "2027" ? "In development" : "Shipped"}</dd>
          </div>
        </dl>
        <span className="project-preview-cta btn btn-primary ml-auto text-caption" aria-hidden="true">View project <ArrowRight weight="regular" className="size-4" aria-hidden="true" /></span>
      </div>
    </div>
  )
}
