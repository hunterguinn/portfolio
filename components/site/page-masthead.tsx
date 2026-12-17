import type { ReactNode } from "react"
import { SectionShell } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { MotionHeading } from "@/components/site/motion-content"
import { ScrollCue } from "@/components/site/scroll-cue"

export type MetaGroup = { title: string; items: string[] }

function MetaList({ title, items }: MetaGroup) {
  return (
    <div className="flex flex-col gap-2">
      <dt className="text-eyebrow text-muted">{title}</dt>
      <dd>
        <ul className="flex flex-col gap-1 text-caption">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </dd>
    </div>
  )
}

/** The opening band shared by project and article pages: eyebrow, title, intro, details and a scroll cue. */
export function PageMasthead({ scope, eyebrow, dotTone, title, intro, meta, next }: {
  /** Motion id prefix, such as "project" or "article". */
  scope: string
  eyebrow: string
  dotTone?: "green" | "yellow" | "blue"
  title: string
  intro: ReactNode
  meta: [MetaGroup, MetaGroup]
  next: { id: string; name: string }
}) {
  return (
    <SectionShell id="overview" bordered={false} className="opening-section flex flex-col justify-center">
      <div className="flex flex-col gap-3 md:gap-5">
        <SectionEyebrow motionId={`${scope}.overview.eyebrow`} variant="portfolio" dotTone={dotTone}>
          {eyebrow}
        </SectionEyebrow>
        <MotionHeading as="h1" id="overview-title" motionId={`${scope}.overview.title`} className="text-display">
          {title}
        </MotionHeading>
        <p data-motion="motion-body" data-motion-id={`${scope}.overview.description`} className="text-body text-muted">
          {intro}
        </p>
      </div>
      <dl data-motion="motion-body" data-motion-stage="details" data-motion-id={`${scope}.overview.metadata`} className="grid gap-6 sm:grid-cols-2">
        <MetaList {...meta[0]} />
        <MetaList {...meta[1]} />
      </dl>
      <ScrollCue href={`#${next.id}`} label={`Continue to ${next.name}`} />
    </SectionShell>
  )
}
