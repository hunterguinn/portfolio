"use client"

import { useState } from "react"
import { Sparkle } from "@phosphor-icons/react/dist/csr/Sparkle"
import { GraduationCap } from "@phosphor-icons/react/dist/csr/GraduationCap"
import { CursorClick } from "@phosphor-icons/react/dist/csr/CursorClick"
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight"
import { Clock } from "@phosphor-icons/react/dist/csr/Clock"
import type { ArticleCard, Homepage } from "@/lib/content/types"
import { SectionShell, SectionTitle } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { ArticleModal } from "./article-modal"
import { DirectionalIcon } from "@/components/site/directional-icon"

const articleIcons = {
  sparkle: Sparkle,
  "graduation-cap": GraduationCap,
  "cursor-click": CursorClick,
} satisfies Record<ArticleCard["icon"], typeof Sparkle>

function ArticleCardView({ card, onOpen }: { card: ArticleCard; onOpen: (trigger: HTMLElement) => void }) {
  const Icon = articleIcons[card.icon]

  return (
    <li data-motion="motion-reveal" data-motion-id="home.articles.card" className="flex">
      <button
        type="button"
        onClick={(event) => onOpen(event.currentTarget)}
        aria-haspopup="dialog"
        className="article-card card-hover group flex min-w-0 w-full flex-col justify-between gap-6 rounded-lg border p-5 text-left md:gap-10 md:p-6 lg:gap-15"
      >
        <span className="card-icon inline-flex size-9 items-center justify-center self-start rounded-icon bg-blue/16 text-blue">
          <Icon weight="regular" className="size-4" aria-hidden="true" />
        </span>
        <span className="flex w-full flex-col gap-3">
          <span className="text-body font-medium">{card.cardTitle || card.title}</span>
          <span className="flex w-full items-center justify-between gap-3 text-caption text-secondary transition-colors duration-(--motion-feedback) group-hover:text-foreground group-focus-visible:text-foreground">
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <Clock weight="regular" className="size-3.5" aria-hidden="true" />
              {card.readMinutes} min read
            </span>
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              Read more
              <DirectionalIcon><ArrowRight weight="regular" className="size-3.5" /></DirectionalIcon>
            </span>
          </span>
        </span>
      </button>
    </li>
  )
}

export function AiSection({ label, title, intro, cards }: Homepage["articles"] & { cards: ArticleCard[] }) {
  const [open, setOpen] = useState<{ card: ArticleCard; trigger: HTMLElement } | null>(null)

  return (
    <SectionShell id="ai">
      <SectionEyebrow motionId="home.articles.eyebrow">{label}</SectionEyebrow>
      <div className="flex flex-col gap-4">
        <SectionTitle id="ai" motionId="home.articles.heading">{title}</SectionTitle>
        <p data-motion="motion-body" data-motion-id="home.articles.intro" className="text-body text-muted">{intro}</p>
      </div>
      <ul className="grid gap-3 md:grid-cols-3">
        {cards.map((card) => (
          <ArticleCardView key={card.slug} card={card} onOpen={(trigger) => setOpen({ card, trigger })} />
        ))}
      </ul>
      {open ? <ArticleModal article={open.card} returnFocusTo={open.trigger} onClose={() => setOpen(null)} /> : null}
    </SectionShell>
  )
}
