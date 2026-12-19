import { Lifebuoy } from "@phosphor-icons/react/dist/ssr/Lifebuoy"
import { ListChecks } from "@phosphor-icons/react/dist/ssr/ListChecks"
import { ChatText } from "@phosphor-icons/react/dist/ssr/ChatText"
import { ArrowsIn } from "@phosphor-icons/react/dist/ssr/ArrowsIn"
import { CursorClick } from "@phosphor-icons/react/dist/ssr/CursorClick"
import { Repeat } from "@phosphor-icons/react/dist/ssr/Repeat"
import { Path } from "@phosphor-icons/react/dist/ssr/Path"
import { ShieldWarning } from "@phosphor-icons/react/dist/ssr/ShieldWarning"
import { ShieldCheck } from "@phosphor-icons/react/dist/ssr/ShieldCheck"
import { DeviceMobile } from "@phosphor-icons/react/dist/ssr/DeviceMobile"
import { GitFork } from "@phosphor-icons/react/dist/ssr/GitFork"
import { Target } from "@phosphor-icons/react/dist/ssr/Target"
import { Timer } from "@phosphor-icons/react/dist/ssr/Timer"
import { Plugs } from "@phosphor-icons/react/dist/ssr/Plugs"
import { ArrowsLeftRight } from "@phosphor-icons/react/dist/ssr/ArrowsLeftRight"
import { UserCheck } from "@phosphor-icons/react/dist/ssr/UserCheck"
import { Users } from "@phosphor-icons/react/dist/ssr/Users"
import type { Icon } from "@phosphor-icons/react"
import type { Card, Metric, Block } from "@/lib/content/study-schema"
import { Avatar } from "@/components/site/avatar"
import { MetricValue } from "@/components/site/project-metrics"
import { Pending } from "@/components/site/pending"

const cardIcons: Record<NonNullable<Card["icon"]>, Icon> = {
  "shield-check": ShieldCheck,
  "shield-alert": ShieldWarning,
  unplug: Plugs,
  transfer: ArrowsLeftRight,
  "list-checks": ListChecks,
  split: GitFork,
  message: ChatText,
  timer: Timer,
  repeat: Repeat,
  target: Target,
  pointer: CursorClick,
  minimize: ArrowsIn,
  route: Path,
  smartphone: DeviceMobile,
  users: Users,
  "user-check": UserCheck,
  "life-buoy": Lifebuoy,
}

/** Words wrapped in single asterisks in case-study copy render in the primary foreground color. */
function emphasize(text: string) {
  return text.split(/\*([^*]+)\*/).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="text-foreground">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

export function Paragraph({ children }: { children: string }) {
  return <p className="text-body text-secondary">{emphasize(children)}</p>
}

type CardWithPills = Card & { pills?: string[] }

export function Cards({ cards, headingLevel = 3 }: { cards: CardWithPills[]; headingLevel?: 3 | 4 }) {
  const Heading = headingLevel === 4 ? "h4" : "h3"
  const grid = cards.length >= 3 ? "md:grid-cols-3" : cards.length === 2 ? "md:grid-cols-2" : ""
  return (
    <ul data-motion-group="project.content.cards" className={`grid gap-3 ${grid}`}>
      {cards.map((card, index) => {
        const Icon = card.icon ? cardIcons[card.icon] : null
        return (
          <li
            key={`${card.title}-${index}`}
            data-motion="motion-reveal"
            data-motion-id="project.content.card"
            className={`card-surface flex flex-col justify-between gap-3 ${cards.length >= 3 ? "rounded-md" : "rounded-lg"} p-5 md:gap-7 lg:gap-10 lg:p-6`}
          >
            {Icon ? (
              <span className="project-card-icon inline-flex size-10 items-center lg:size-9 justify-center self-start rounded-icon text-blue">
                <Icon weight="regular" className="size-4" aria-hidden="true" />
              </span>
            ) : null}
            <div className="flex flex-col gap-title-desc md:gap-1 lg:gap-2">
              <Heading className="text-body font-medium">{card.title}</Heading>
              <p className="text-caption text-secondary">{card.body}</p>
            </div>
            {card.pills?.length ? (
              <ul className="flex flex-wrap gap-2">
                {card.pills.map((pill) => (
                  <li key={pill} className="tag-pill pill-hover gap-1.5 rounded-full border px-3 py-1 text-caption text-secondary">
                    {pill}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}

export function TestimonialQuote({ testimonial }: { testimonial: NonNullable<Block["testimonial"]> }) {
  return (
    <figure data-motion="motion-reveal" data-motion-id="project.outcome.quote" className="flex h-full flex-col justify-between gap-10 card-surface rounded-lg p-5 md:p-8 lg:p-6">
      <blockquote>
        <p className="text-body text-secondary">{`“${testimonial.quote}”`}</p>
      </blockquote>
      <figcaption className="flex items-center gap-3 border-t pt-5">
        <Avatar name={testimonial.name} />
        <span className="flex flex-col gap-title-desc">
          <span className="text-caption font-normal">{testimonial.name}</span>
          <span className="text-eyebrow block text-secondary">{testimonial.role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

export function Metrics({ metrics }: { metrics: Metric[] }) {
  return (
    <dl data-motion-group="project.outcome.metrics" className="grid gap-3 md:grid-cols-3">
      {metrics.map((metric, index) => (
        <div key={`${metric.label}-${index}`} data-motion="motion-reveal" data-motion-id="project.outcome.metric" className="card-surface flex flex-col-reverse gap-3 rounded-lg p-5 md:p-6">
          <dt className="flex flex-wrap items-center gap-2 text-caption text-secondary">
            {metric.label}
            {/* The value slot announces the pending state; this badge is visual only. */}
            {metric.value === undefined ? <Pending aria-hidden="true">Metric pending</Pending> : null}
          </dt>
          <dd>
            <MetricValue value={metric.value} />
          </dd>
        </div>
      ))}
    </dl>
  )
}
