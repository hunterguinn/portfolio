import { PreviewBorderTrace } from "./preview-border-trace"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr/ArrowRight"
import Image from "next/image"
import { RouteLink } from "./route-motion"
import { DirectionalIcon } from "./directional-icon"
import { MetricValue } from "@/components/site/project-metrics"
import type { ProjectSlug } from "@/lib/auth/protected-routes"
import { getPreview } from "@/lib/cms"
import merrill from "@/assets/homepage/merrill.png"
import pos from "@/assets/homepage/point-of-sale.png"
import unified from "@/assets/homepage/unified.png"
import { MotionHeading } from "@/components/site/motion-content"

const covers = { merrill, pos, unified }

export async function ProjectPreview({ slug, next = false }: { slug: ProjectSlug; next?: boolean }) {
  const project = await getPreview(slug)
  const motionScope = next ? "project.next" : "home.work"
  const titleId = next ? "next-project-title" : `project-${slug}-title`

  return (
    <div data-motion-group={`${motionScope}.project-card`} className="project-preview-card relative flex w-full min-w-0 flex-col gap-4 md:grid md:grid-cols-2 md:items-center md:gap-8">
      <div
        data-motion="motion-reveal"
        data-motion-stage="cover"
        data-motion-id={`${motionScope}.project-cover`}
        className="project-preview relative w-fit max-w-full min-w-0 overflow-hidden rounded-lg"
      >
        <Image
          src={covers[slug]}
          alt={project.coverAlt}
          sizes="(min-width: 956px) 414px, (min-width: 768px) calc(45vw - 16px), 90vw"
          className="project-preview-image block h-auto w-auto max-w-full"
        />
        <PreviewBorderTrace />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-2">
          <MotionHeading as={next ? "h2" : "h3"} id={titleId} motionId={`${motionScope}.project-title`} className="min-w-0 text-heading md:text-display [overflow-wrap:anywhere]">
            {project.title}
          </MotionHeading>
          <p data-motion="motion-body" data-motion-id={`${motionScope}.project-description`} className="project-preview-secondary text-body">{project.description}</p>
        </div>
        <dl className="project-preview-metrics hidden grid-cols-2 gap-3 md:grid">
          {project.metrics.map((metric) => (
            <div key={metric.label} data-motion="motion-reveal" data-motion-stagger="metric" data-motion-id={`${motionScope}.project-metric`} className="card-static flex min-w-0 flex-col gap-0 rounded-lg bg-surface p-5">
              <dt className="text-body tabular-nums"><MetricValue value={metric.value} animate /></dt>
              <dd className="project-preview-secondary text-caption">{metric.label}</dd>
            </div>
          ))}
        </dl>
        <RouteLink
          href={`/${slug}`}
          prefetch={false}
          data-motion="motion-reveal"
          data-motion-stage="actions"
          data-motion-id={`${motionScope}.project-action`}
          className="project-preview-link btn btn-primary group self-end text-caption md:mt-2 md:self-start"
          aria-label={`View project: ${project.title}`}
        >
          View project <DirectionalIcon size="medium"><ArrowRight weight="regular" className="size-4" /></DirectionalIcon>
        </RouteLink>
      </div>
    </div>
  )
}
