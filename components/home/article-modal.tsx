"use client"

import { useCallback, useEffect, useId, useRef, useState } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { X } from "@phosphor-icons/react/dist/csr/X"
import { useModalBehavior } from "@/components/site/use-modal-behavior"
import type { ArticleBlock, ArticleMeta, ArticleSection } from "@/lib/content/types"
import { ProjectMetrics } from "@/components/site/project-metrics"
import { Callout } from "@/components/site/callout"
import { Figure } from "@/components/case-study/figure"
import { ContextualPromptDemo } from "./contextual-prompt-demo"
import { MotionHeading } from "@/components/site/motion-content"

/** Matches the longest exit animation (`sheet-drop`) in globals.css. */
const EXIT_MS = 280

function ArticleList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-body text-muted">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}

function ArticleBlockView({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "p":
      return <p className="text-body text-muted">{block.text}</p>
    case "list":
      return <ArticleList items={block.items} />
    case "metrics":
      return (
        <div data-motion-group="home.article.metrics" className="space-y-2">
          <ProjectMetrics metrics={block.metrics} />
          {block.note ? <p data-motion="motion-body" data-motion-caption data-motion-id="home.article.metric-note" className="text-body text-muted">{block.note}</p> : null}
        </div>
      )
    case "callout":
      return <Callout text={block.text} attribution={block.attribution} motionScope="home.article.callout" />
    case "figure":
      return <Figure figure={block.figure} motionScope="home.article.figure" />
  }
}

function ArticleBlocks({ blocks }: { blocks: ArticleBlock[] }) {
  const groups: { prose: boolean; blocks: ArticleBlock[] }[] = []
  for (const block of blocks) {
    const prose = block.type === "p" || block.type === "list"
    const last = groups.at(-1)
    if (prose && last?.prose) last.blocks.push(block)
    else groups.push({ prose, blocks: [block] })
  }

  return (
    <>
      {groups.map((group, groupIndex) => group.prose ? (
        <div key={groupIndex} data-motion="motion-body" data-motion-id="home.article.content-prose" className="flex flex-col gap-6">
          {group.blocks.map((block, index) => <ArticleBlockView key={index} block={block} />)}
        </div>
      ) : group.blocks.map((block, index) => <ArticleBlockView key={`${groupIndex}-${index}`} block={block} />))}
    </>
  )
}

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" })

function formatDate(iso: string) {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`))
}

function ArticleFooter({ meta }: { meta: ArticleMeta }) {
  const details = [
    { label: "Author", value: meta.author },
    { label: "Last updated", value: <time dateTime={meta.updated}>{formatDate(meta.updated)}</time> },
  ]
  return (
    <footer data-motion="motion-body" data-motion-id="home.article.metadata" className="flex flex-col gap-6 border-b pb-6">
      <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {details.map((detail) => (
          <div key={detail.label} className="flex flex-col gap-2">
            <dt className="text-eyebrow text-muted">{detail.label}</dt>
            <dd className="text-body text-foreground">{detail.value}</dd>
          </div>
        ))}
      </dl>
      <ul className="flex flex-wrap gap-2">
        {meta.tags.map((tag) => (
          <li key={tag} className="tag-pill pill-hover rounded-full border px-3 py-1 text-caption text-foreground">{tag}</li>
        ))}
      </ul>
    </footer>
  )
}

function ArticleContentSection({ section }: { section: ArticleSection }) {
  const paragraphs = section.body.split("\n\n")
  const prose = section.heading ? paragraphs.slice(1) : paragraphs
  return (
    <section data-motion-group="home.article.section" className="flex flex-col gap-6">
      {section.heading ? (
        <div className="flex flex-col gap-2">
          <MotionHeading as="h3" motionId="home.article.content-heading" className="text-body font-medium text-foreground">{section.heading}</MotionHeading>
          <div data-motion="motion-body" data-motion-id="home.article.content-intro">
            <p className="text-body text-muted">{paragraphs[0]}</p>
          </div>
        </div>
      ) : null}
      {prose.length || section.items || section.conclusion ? (
        <div data-motion="motion-body" data-motion-id="home.article.content-prose" className="flex flex-col gap-6">
          {prose.map((paragraph, index) => <p key={index} className="text-body text-muted">{paragraph}</p>)}
          {section.items ? <ArticleList items={section.items} /> : null}
          {section.conclusion ? <p className="text-body text-muted">{section.conclusion}</p> : null}
        </div>
      ) : null}
      {section.image ? (
        <Image {...section.image} sizes="(min-width: 945px) 800px, (min-width: 768px) calc(90vw - 50px), calc(90vw - 42px)" className="block h-auto w-full rounded-sm border" />
      ) : null}
      {section.demonstration === "contextual-prompt" ? <ContextualPromptDemo /> : null}
      {section.blocks?.length ? <ArticleBlocks blocks={section.blocks} /> : null}
    </section>
  )
}

export function ArticleModal({
  title,
  content,
  meta,
  onClose,
  returnFocusTo,
}: {
  title: string
  content: ArticleSection[]
  meta: ArticleMeta
  onClose: () => void
  returnFocusTo: HTMLElement | null
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const [closing, setClosing] = useState(false)
  const closingRef = useRef(false)
  const exitTimer = useRef<number | undefined>(undefined)

  const requestClose = useCallback(() => {
    if (closingRef.current) return
    closingRef.current = true
    setClosing(true)
    exitTimer.current = window.setTimeout(onClose, EXIT_MS)
  }, [onClose])

  useEffect(() => () => window.clearTimeout(exitTimer.current), [])

  useModalBehavior(dialogRef, { onClose: requestClose, canClose: true, returnFocusTo })

  return createPortal(
    <div
      data-state={closing ? "closed" : "open"}
      className="sheet-backdrop fixed inset-0 z-50 flex items-center justify-center"
      onClick={requestClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        className="sheet-panel modal-panel flex max-h-[calc(100dvh-2rem)] flex-col gap-8 outline-none"
      >
        <div className="flex shrink-0 items-start justify-between gap-4">
          <h2 id={titleId} className="text-heading font-medium">
            {title}
          </h2>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close article"
            className="modal-close"
          >
            <X weight="regular" className="size-4" aria-hidden="true" />
          </button>
        </div>
        <div data-motion-root className="flex min-h-0 flex-col gap-12 overflow-y-auto overscroll-contain">
          <ArticleFooter meta={meta} />
          {content.map((section, index) => (
            <ArticleContentSection key={`${section.heading ?? "intro"}-${index}`} section={section} />
          ))}
          <button type="button" onClick={requestClose} className="btn btn-secondary self-start">
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
