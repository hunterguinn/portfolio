import type { ReactNode } from "react"
import { SectionShell } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { MotionHeading } from "@/components/site/motion-content"
import { ScrollCue } from "@/components/site/scroll-cue"

export type MetaGroup = {
  title: string
  items: ReactNode[]
  /** Pills match the Homepage's Tools list; the default is a plain stacked list. */
  variant?: "list" | "pills"
}

function PillRow({ items, label }: { items: ReactNode[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <li key={index} className="tag-pill pill-hover pill-icon-start inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-caption text-foreground">
          {item}
        </li>
      ))}
    </ul>
  )
}

function MetaList({ title, items, variant = "list" }: MetaGroup) {
  return (
    // On desktop a pill group moves under the title, so it leaves the details grid.
    <div className={`flex flex-col gap-2 ${variant === "pills" ? "sm:col-span-full lg:hidden" : ""}`}>
      <dt className="text-eyebrow text-secondary">{title}</dt>
      <dd>
        {variant === "pills" ? (
          <PillRow items={items} />
        ) : (
          <ul className="flex flex-col gap-1 text-caption">
            {items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )}
      </dd>
    </div>
  )
}

/** The opening band shared by project and article pages: eyebrow, title, optional intro, details and a scroll cue. */
export function PageMasthead({ scope, eyebrow, dotTone, title, intro, meta, next }: {
  /** Motion id prefix, such as "project" or "article". */
  scope: string
  eyebrow: string
  dotTone?: "green" | "yellow" | "blue"
  title: string
  intro?: ReactNode
  meta: MetaGroup[]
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
        {meta.filter((group) => group.variant === "pills").map((group) => (
          <div key={group.title} data-motion="motion-body" data-motion-id={`${scope}.overview.pills`} className="hidden lg:block">
            <PillRow items={group.items} label={group.title} />
          </div>
        ))}
        {intro ? (
          <p data-motion="motion-body" data-motion-id={`${scope}.overview.description`} className="text-body text-secondary">
            {intro}
          </p>
        ) : null}
      </div>
      <dl data-motion="motion-body" data-motion-stage="details" data-motion-id={`${scope}.overview.metadata`} className="grid gap-6 sm:grid-cols-2">
        {meta.map((group) => (
          <MetaList key={group.title} {...group} />
        ))}
      </dl>
      <ScrollCue href={`#${next.id}`} label={`Continue to ${next.name}`} />
    </SectionShell>
  )
}
