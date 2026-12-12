"use client"

import { Fragment, useCallback, useEffect, useId, useRef, useState } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { ChalkboardTeacher } from "@phosphor-icons/react/dist/csr/ChalkboardTeacher"
import { Code } from "@phosphor-icons/react/dist/csr/Code"
import { FileText } from "@phosphor-icons/react/dist/csr/FileText"
import { FlowArrow } from "@phosphor-icons/react/dist/csr/FlowArrow"
import { Layout } from "@phosphor-icons/react/dist/csr/Layout"
import { PencilSimple } from "@phosphor-icons/react/dist/csr/PencilSimple"
import { Scales } from "@phosphor-icons/react/dist/csr/Scales"
import { Sparkle } from "@phosphor-icons/react/dist/csr/Sparkle"
import { UsersThree } from "@phosphor-icons/react/dist/csr/UsersThree"
import { X } from "@phosphor-icons/react/dist/csr/X"
import { EnvelopeSimple } from "@phosphor-icons/react/dist/csr/EnvelopeSimple"
import { site } from "@/lib/content/site"
import { useModalBehavior } from "@/components/site/use-modal-behavior"
import type { ArticleBlock, ArticleMeta, ArticleSection } from "@/lib/content/types"
import { ProjectMetrics } from "@/components/site/project-metrics"
import { Callout } from "@/components/site/callout"
import { Figure } from "@/components/case-study/figure"
import { ContextualPromptDemo } from "./contextual-prompt-demo"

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

const tagIcons = {
  sparkle: Sparkle,
  "file-text": FileText,
  "flow-arrow": FlowArrow,
  layout: Layout,
  code: Code,
  "chalkboard-teacher": ChalkboardTeacher,
  "pencil-simple": PencilSimple,
  "users-three": UsersThree,
  scales: Scales,
} satisfies Record<ArticleMeta["tags"][number]["icon"], typeof Sparkle>

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" })

function formatDate(iso: string) {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`))
}

function ArticleSectionContent({ section }: { section: ArticleSection }) {
  return (
    <section className="flex flex-col gap-4">
      {section.heading ? <h3 className="text-body font-medium text-foreground">{section.heading}</h3> : null}
      {section.body.split("\n\n").map((paragraph, index) => (
        <p key={index} data-motion="motion-body" data-motion-id="home.article.content-prose" className="text-body text-muted">
          {paragraph}
        </p>
      ))}
      {section.items ? <ArticleList items={section.items} /> : null}
      {section.conclusion ? <p data-motion="motion-body" data-motion-id="home.article.content-prose" className="text-body text-muted">{section.conclusion}</p> : null}
      {section.image ? (
        <Image {...section.image} sizes="(min-width: 956px) 810px, (min-width: 768px) calc(90vw - 50px), calc(90vw - 42px)" className="block h-auto w-full rounded-sm border" />
      ) : null}
      {section.demonstration === "contextual-prompt" ? <ContextualPromptDemo /> : null}
      {section.blocks?.length ? <ArticleBlocks blocks={section.blocks} /> : null}
    </section>
  )
}

function ArticleSections({ content }: { content: ArticleSection[] }) {
  const groups: { numbered: boolean; sections: { section: ArticleSection; index: number }[] }[] = []
  content.forEach((section, index) => {
    const lastGroup = groups.at(-1)
    if (section.numbered && lastGroup?.numbered) lastGroup.sections.push({ section, index })
    else groups.push({ numbered: section.numbered ?? false, sections: [{ section, index }] })
  })

  return (
    <>
      {groups.map((group, groupIndex) => group.numbered ? (
        <ol key={groupIndex} className="list-decimal space-y-6 pl-5 marker:text-foreground">
          {group.sections.map(({ section, index }) => (
            <li key={index} className="pl-1"><ArticleSectionContent section={section} /></li>
          ))}
        </ol>
      ) : group.sections.map(({ section, index }) => (
        <ArticleSectionContent key={index} section={section} />
      )))}
    </>
  )
}

function ArticleContent({ title, titleId, meta, content, onClose }: {
  title: string
  titleId: string
  meta: ArticleMeta
  content: ArticleSection[]
  onClose: () => void
}) {
  const details = [
    { label: "Author", value: meta.author },
    { label: "Last updated", value: <time dateTime={meta.updated}>{formatDate(meta.updated)}</time> },
    { label: "Article length", value: `${meta.readMinutes} minute read` },
  ]
  return (
    <>
      <header className="flex shrink-0 items-start justify-between gap-4">
        <h2 id={titleId} className="text-heading font-medium">{title}</h2>
        <button type="button" onClick={onClose} aria-label="Close article" className="icon-control modal-close article-modal-close">
          <X weight="regular" className="size-4" aria-hidden="true" />
        </button>
      </header>
      <article data-motion-root className="flex min-h-0 flex-col gap-6 overflow-y-auto overscroll-contain text-foreground">
        <header data-motion="motion-body" data-motion-id="home.article.metadata" className="flex flex-col gap-6 border-b pb-6">
          <dl className="hidden grid-cols-1 gap-6 md:grid md:grid-cols-3">
            {details.map((detail) => (
              <div key={detail.label} className="flex flex-col gap-1">
                <dt className="text-eyebrow font-mono text-foreground/65">{detail.label}</dt>
                <dd className="text-body">{detail.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="flex flex-wrap gap-2">
            {meta.tags.map(({ label, icon }) => {
              const Icon = tagIcons[icon]
              return (
                <li key={label} className="tag-pill pill-hover gap-1.5 rounded-full border px-3 py-1 text-caption text-foreground">
                  <Icon weight="fill" className="size-3.5 shrink-0" aria-hidden="true" />
                  {label}
                </li>
              )
            })}
          </ul>
        </header>
        <ArticleSections content={content} />
        <div className="grid grid-cols-2 gap-3 border-t pt-6">
          <button type="button" onClick={onClose} className="btn btn-secondary text-caption">
            Back
          </button>
          <a href={`mailto:${site.email}`} className="btn btn-primary text-caption">
            Contact me <EnvelopeSimple weight="regular" className="size-4" aria-hidden="true" />
          </a>
        </div>
      </article>
    </>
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
      className="sheet-backdrop article-modal-backdrop fixed inset-0 z-50 flex items-center justify-center"
      onClick={requestClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        className="sheet-panel modal-panel article-modal-panel flex max-h-[calc(100dvh-2rem)] flex-col gap-8 outline-none"
      >
        <ArticleContent title={title} titleId={titleId} meta={meta} content={content} onClose={requestClose} />
      </div>
    </div>,
    document.body,
  )
}
