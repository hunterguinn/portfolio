import { DirectionalCaret } from "@/components/site/directional-caret"
import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { MetricValue } from "@/components/site/project-metrics"
import type { ProjectSlug } from "@/lib/auth/protected-routes"
import { getPreview } from "@/lib/content/reader"
import merrill from "@/assets/merrill.png"
import pos from "@/assets/point-of-sale.png"
import unified from "@/assets/unified.png"
import { MotionHeading } from "@/components/site/motion-content"

const covers = { merrill, pos, unified }

export type PreviewCardProps = {
  href: string
  title: string
  description: string
  cover: StaticImageData
  coverAlt: string
  metrics: { value?: string; label: string }[]
  /** Button text, such as "View project". */
  action: string
  titleId: string
  /** Motion id prefix, such as "home.work". */
  motionScope: string
  headingLevel?: "h2" | "h3"
}

/** The cover, title, description, metrics and button layout shared by project and article previews. */
export function PreviewCard({ href, title, description, cover, coverAlt, metrics, action, titleId, motionScope, headingLevel = "h3" }: PreviewCardProps) {
  return (
    <div data-motion-group={`${motionScope}.project-card`} className="project-preview-card relative flex w-full min-w-0 flex-col gap-4 md:grid md:grid-cols-2 md:items-center md:gap-8">
      <Link
        href={href}
        aria-label={`${action}: ${title}`}
        data-motion="motion-reveal"
        data-motion-stage="cover"
        data-motion-id={`${motionScope}.project-cover`}
        className="project-preview project-preview-cover-link card-surface relative block w-fit max-w-full min-w-0 overflow-hidden rounded-lg"
      >
        <Image
          src={cover}
          alt={coverAlt}
          sizes="(min-width: 956px) 414px, (min-width: 768px) calc(45vw - 16px), 90vw"
          className="block h-auto w-auto max-w-full"
        />
      </Link>
      <div className="project-preview-body flex min-w-0 flex-1 flex-col items-start gap-4 text-left md:gap-5">
        <div className="flex flex-col gap-2">
          <MotionHeading as={headingLevel} id={titleId} motionId={`${motionScope}.project-title`} className="min-w-0 text-heading md:text-display [overflow-wrap:anywhere]">
            {title}
          </MotionHeading>
          <p data-motion="motion-body" data-motion-id={`${motionScope}.project-description`} className="project-preview-secondary text-body">{description}</p>
        </div>
        <dl className="project-preview-metrics hidden w-full grid-cols-2 gap-3 md:grid">
          {metrics.map((metric) => (
            <div key={metric.label} data-motion="motion-reveal" data-motion-id={`${motionScope}.project-metric`} className="card-static flex w-full min-w-0 flex-col gap-0 rounded-md p-5">
              <dt className="text-body tabular-nums"><MetricValue value={metric.value} animate /></dt>
              <dd className="project-preview-secondary text-caption">{metric.label}</dd>
            </div>
          ))}
        </dl>
        <Link
          href={href}
          data-motion="motion-reveal"
          data-motion-stage="actions"
          data-motion-id={`${motionScope}.project-action`}
          data-caret-trigger
          className="project-preview-link btn btn-primary pill-icon-end self-start text-caption"
          aria-label={`${action}: ${title}`}
        >
          {action} <DirectionalCaret direction="right" className="size-4" />
        </Link>
      </div>
    </div>
  )
}

export async function ProjectPreview({ slug, next = false }: { slug: ProjectSlug; next?: boolean }) {
  const project = await getPreview(slug)
  return (
    <PreviewCard
      href={`/${slug}`}
      title={project.title}
      description={project.description}
      cover={covers[slug]}
      coverAlt={project.coverAlt}
      metrics={project.metrics}
      action="View project"
      titleId={next ? "next-project-title" : `project-${slug}-title`}
      motionScope={next ? "project.next" : "home.work"}
      headingLevel={next ? "h2" : "h3"}
    />
  )
}
