"use client"

import { useState } from "react"
import { Sparkle } from "@phosphor-icons/react/dist/csr/Sparkle"
import { GraduationCap } from "@phosphor-icons/react/dist/csr/GraduationCap"
import { CursorClick } from "@phosphor-icons/react/dist/csr/CursorClick"
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight"
import { Clock } from "@phosphor-icons/react/dist/csr/Clock"
import { home } from "@/lib/content/home"
import type { AiCard } from "@/lib/content/types"
import { SectionIntro, SectionTitle } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { ArticleModal } from "./article-modal"

const articleIcons = {
  sparkle: Sparkle,
  "graduation-cap": GraduationCap,
  "cursor-click": CursorClick,
} satisfies Record<AiCard["icon"], typeof Sparkle>

function AiCardView({ card, onOpen }: { card: AiCard; onOpen: (title: string, trigger: HTMLElement) => void }) {
  const Icon = articleIcons[card.icon]

  return (
    <li data-motion="motion-reveal" data-motion-id="home.articles.card" className="flex">
      <button
        type="button"
        onClick={(event) => onOpen(card.articleTitle, event.currentTarget)}
        aria-haspopup="dialog"
        data-cursor="Read more"
        className="card-hover group flex min-w-0 w-full flex-col justify-between gap-6 rounded-lg border p-5 text-left md:gap-10 md:p-6 lg:gap-15"
      >
        <span className="card-icon inline-flex size-9 items-center justify-center self-start rounded-icon bg-blue/16 text-blue">
          <Icon weight="regular" className="size-4" aria-hidden="true" />
        </span>
        <span className="flex w-full flex-col gap-3">
          <span className="text-body font-medium">{card.cardTitle}</span>
          <span className="block w-full text-caption text-[color:color-mix(in_srgb,var(--muted)_74%,var(--foreground))] transition-colors duration-200 group-hover:text-foreground group-focus-visible:text-foreground">
            <span className="mr-3 inline-flex items-center gap-1 whitespace-nowrap">
              <Clock weight="regular" className="size-3.5" aria-hidden="true" />
              {card.meta.readMinutes} min read
            </span>
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              Read more
              <ArrowRight weight="regular" className="arrow-nudge size-3.5" aria-hidden="true" />
            </span>
          </span>
        </span>
      </button>
    </li>
  )
}

export function AiSection({ intro, cards }: { intro: string; cards: AiCard[] }) {
  const { ai } = home
  const [open, setOpen] = useState<{ card: AiCard; trigger: HTMLElement } | null>(null)

  return (
    <div
      id="ai"
      role="region"
      aria-labelledby="ai-title"
      data-motion-group="ai"
      data-motion="motion-line-draw"
      data-motion-line="horizontal"
      data-motion-id="ai.divider"
      className="page-band page-container mx-auto flex w-full flex-col gap-10 border-t md:gap-12"
    >
      <SectionEyebrow motionId="home.articles.eyebrow">{ai.label}</SectionEyebrow>
      <div className="flex flex-col gap-4">
        <SectionTitle id="ai" motionId="home.articles.heading">{ai.title}</SectionTitle>
        <SectionIntro motionId="home.articles.intro">{intro}</SectionIntro>
      </div>
      <ul className="grid gap-3 md:grid-cols-3">
        {cards.map((card) => (
          <AiCardView key={card.articleTitle} card={card} onOpen={(_, trigger) => setOpen({ card, trigger })} />
        ))}
      </ul>
      {open ? <ArticleModal title={open.card.articleTitle} content={open.card.articleContent} meta={open.card.meta} returnFocusTo={open.trigger} onClose={() => setOpen(null)} /> : null}
    </div>
  )
}
