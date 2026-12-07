"use client"

import { useState } from "react"
import { Sparkle } from "@phosphor-icons/react/dist/csr/Sparkle"
import { GraduationCap } from "@phosphor-icons/react/dist/csr/GraduationCap"
import { CursorClick } from "@phosphor-icons/react/dist/csr/CursorClick"
import { Stack } from "@phosphor-icons/react/dist/csr/Stack"
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight"
import { Clock } from "@phosphor-icons/react/dist/csr/Clock"
import { home } from "@/lib/content/home"
import type { AiCard } from "@/lib/content/types"
import { SectionHeader, SectionIntro, SectionShell, SectionTitle } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { ArticleModal } from "./article-modal"
import { MotionHighlight, stagger } from "@/components/site/motion-content"

const articleIcons = {
  sparkle: Sparkle,
  "graduation-cap": GraduationCap,
  "cursor-click": CursorClick,
  stack: Stack,
} satisfies Record<AiCard["icon"], typeof Sparkle>

const WORDS_PER_MINUTE = 200

function readMinutes(card: AiCard) {
  const words = card.articleContent
    .flatMap((section) => [
      section.heading, section.body, ...(section.items ?? []), section.conclusion,
      ...(section.blocks ?? []).flatMap((block) => {
        switch (block.type) {
          case "p": return [block.text]
          case "list": return block.items
          case "callout": return [block.text, block.attribution]
          case "metrics": return [block.note, ...block.metrics.map((metric) => `${metric.value ?? ""} ${metric.label}`)]
          case "figure": return [block.figure.title, block.figure.caption]
        }
      }),
    ])
    .filter(Boolean).join(" ").split(/\s+/).length
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
}

function AiCardView({ card, index, onOpen }: { card: AiCard; index: number; onOpen: (title: string, trigger: HTMLElement) => void }) {
  const Icon = articleIcons[card.icon]

  return (
    <li data-motion="motion-slide-scale" data-motion-id="home.articles.card" style={stagger(index)} className="flex">
      <button
        type="button"
        onClick={(event) => onOpen(card.articleTitle, event.currentTarget)}
        aria-haspopup="dialog"
        data-cursor="Read more"
        className="card-hover group flex min-w-0 w-full flex-col justify-between gap-7 lg:gap-10 rounded-lg border p-5 text-left md:p-6"
      >
        <span className="card-icon inline-flex size-8 items-center justify-center self-start rounded-md bg-surface text-muted transition-colors duration-200 group-hover:text-foreground group-focus-visible:text-foreground">
          <Icon weight="regular" className="size-4" aria-hidden="true" />
        </span>
        <span className="flex w-full flex-col gap-4">
          <span className="text-body font-medium">{card.articleTitle}</span>
          <span className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 text-caption">
            <span className="inline-flex items-center gap-2 whitespace-nowrap text-muted">
              <Clock weight="regular" className="size-4 shrink-0" aria-hidden="true" />
              {readMinutes(card)} min read
            </span>
            <span className="inline-flex items-center gap-2 whitespace-nowrap text-foreground">
              Read more
              <ArrowRight weight="regular" className="arrow-nudge size-3.5" aria-hidden="true" />
            </span>
          </span>
        </span>
      </button>
    </li>
  )
}

export function AiSection() {
  const { ai } = home
  const [open, setOpen] = useState<{ card: AiCard; trigger: HTMLElement } | null>(null)

  return (
    <SectionShell id="ai">
      <SectionHeader>
        <SectionEyebrow motionId="home.articles.eyebrow">{ai.label}</SectionEyebrow>
        <SectionTitle id="ai" motionId="home.articles.heading">{ai.title}</SectionTitle>
        <SectionIntro motionId="home.articles.intro">
          <MotionHighlight text={ai.intro} phrase="Figma AI enablement" motionId="home.articles.highlight" part />
        </SectionIntro>
      </SectionHeader>
      <ul className="grid gap-3 sm:grid-cols-2">
        {ai.cards.map((card, index) => (
          <AiCardView key={card.articleTitle} card={card} index={index} onOpen={(_, trigger) => setOpen({ card, trigger })} />
        ))}
      </ul>
      {open ? <ArticleModal title={open.card.articleTitle} content={open.card.articleContent} meta={open.card.meta} returnFocusTo={open.trigger} onClose={() => setOpen(null)} /> : null}
    </SectionShell>
  )
}
