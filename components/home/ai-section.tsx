"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight"
import { Clock } from "@phosphor-icons/react/dist/csr/Clock"
import { home } from "@/lib/content/home"
import type { AiCard } from "@/lib/content/types"
import { SectionHeader, SectionIntro, SectionShell, SectionTitle } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { ArticleModal } from "./article-modal"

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

function AiCardView({ card, index, onOpen }: { card: AiCard & { cover: NonNullable<AiCard["cover"]> }; index: number; onOpen: (trigger: HTMLElement) => void }) {
  return (
    <li data-reveal="media" style={{ "--reveal-delay": `${index * 120}ms` } as React.CSSProperties} className="flex min-w-0">
      <button
        type="button"
        onClick={(event) => onOpen(event.currentTarget)}
        aria-haspopup="dialog"
        data-cursor="Read more"
        className="card-hover group flex w-full min-w-0 flex-col gap-6 rounded-lg border p-5 text-left md:p-6"
      >
        <span className="project-preview relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-surface">
          <Image
            src={card.cover.src}
            alt={card.cover.alt}
            fill
            sizes="(min-width: 1024px) 28vw, (min-width: 768px) 30vw, 90vw"
            className="project-preview-image object-cover"
          />
        </span>
        <span className="flex w-full flex-1 flex-col gap-3">
          <span className="text-heading">{card.articleTitle}</span>
          <span className="text-body text-muted text-pretty">{card.body}</span>
        </span>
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
      </button>
    </li>
  )
}

export function AiSection() {
  const { ai } = home
  const highlights = ai.cards.flatMap((card) => (card.cover ? [{ ...card, cover: card.cover }] : []))
  const [open, setOpen] = useState<{ card: AiCard; trigger: HTMLElement } | null>(null)

  return (
    <SectionShell id="ai">
      <SectionHeader>
        <SectionEyebrow>{ai.label}</SectionEyebrow>
        <SectionTitle id="ai">{ai.title}</SectionTitle>
        <SectionIntro>{ai.intro}</SectionIntro>
      </SectionHeader>
      <ul className="grid gap-3 md:grid-cols-3">
        {highlights.map((card, index) => (
          <AiCardView key={card.articleTitle} card={card} index={index} onOpen={(trigger) => setOpen({ card, trigger })} />
        ))}
      </ul>
      {open ? <ArticleModal title={open.card.articleTitle} content={open.card.articleContent} meta={open.card.meta} returnFocusTo={open.trigger} onClose={() => setOpen(null)} /> : null}
    </SectionShell>
  )
}
