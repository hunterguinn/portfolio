"use client"

import { useCallback, useEffect, useId, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { milliseconds } from "@/lib/motion"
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
import { useModalBehavior } from "@/components/site/use-modal-behavior"
import type { ArticleCard, ArticleSection } from "@/lib/content/types"
import { Cards } from "@/components/case-study/content-primitives"
import { DesignLanguageMap } from "./design-language-map"
import { FigmaAiWorkflowVisual } from "./figma-ai-workflow-visual"
import { BrowserWindow } from "@/components/site/browser-window"

function ArticleList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col list-disc gap-2 pl-5 text-body text-muted">
      {items.map((item) => (
          <li key={item}>
            {item.split(/\*\*([^*]+)\*\*/).map((part, index) => index % 2 ? <strong key={index} className="font-medium text-foreground">{part}</strong> : part)}
          </li>
        ))}
    </ul>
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
} satisfies Record<ArticleCard["tags"][number]["icon"], typeof Sparkle>

function ArticleComparisonTable({ rows }: { rows: NonNullable<ArticleSection["comparisonTable"]> }) {
  const recommendation = (label: "Recommended" | "Avoid") => (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-caption ${label === "Recommended" ? "bg-green/10 text-green" : "bg-red/10 text-red"}`}>
      {label}
    </span>
  )

  return (
    <div className="w-full overflow-x-auto rounded-md border border-border">
      <table className="w-full min-w-[42rem] table-fixed text-left text-caption">
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="w-[20%] px-4 py-3 font-medium text-foreground">Task</th>
            <th scope="col" className="w-[40%] px-4 py-3 font-medium text-foreground">Use Copilot</th>
            <th scope="col" className="w-[40%] px-4 py-3 font-medium text-foreground">Use Canvas Agent</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.task} className="border-b border-border last:border-0">
              <th scope="row" className="px-4 py-4 align-top font-medium text-foreground">{row.task}</th>
              <td className="px-4 py-4 align-top text-muted">
                <div className="flex flex-col items-start gap-0.5">
                  {recommendation(row.copilotRecommendation)}
                  <span>{row.copilot}</span>
                </div>
              </td>
              <td className="px-4 py-4 align-top text-muted">
                <div className="flex flex-col items-start gap-0.5">
                  {recommendation(row.canvasRecommendation)}
                  <span>{row.canvasAgent}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ArticleCopy({ section, withBrowserFrame = false }: { section: ArticleSection; withBrowserFrame?: boolean }) {
  const hasCopy = Boolean(section.heading || section.body || section.items)

  return (
    <div className="flex flex-col gap-8">
      {hasCopy ? (
        <div className="flex flex-col gap-2">
          {section.heading ? <h3 className="text-body font-medium text-foreground">{section.heading}</h3> : null}
          {section.body?.split("\n\n").map((paragraph, index) => (
            <p key={index} data-motion="motion-body" data-motion-id="home.article.content-prose" className="text-body text-muted">
              {paragraph}
            </p>
          ))}
          {section.items ? <ArticleList items={section.items} /> : null}
        </div>
      ) : null}
      {section.cards?.length ? <Cards cards={section.cards} headingLevel={4} /> : null}
      {section.comparisonTable?.length ? <ArticleComparisonTable rows={section.comparisonTable} /> : null}
      {section.demonstration === "figma-ai-workflows" && section.cards?.length ? (
        <FigmaAiWorkflowVisual cards={section.cards} />
      ) : null}
      {section.languageMap?.length ? <DesignLanguageMap pairs={section.languageMap} label={section.mapLabel} title={section.mapTitle} /> : null}
      {section.imagePlaceholder ? (
        <div role="img" aria-label={section.imagePlaceholder} className="flex aspect-[16/9] w-full items-center justify-center rounded-md border border-border bg-surface px-4 text-center text-caption text-muted">
          {section.imagePlaceholder}
        </div>
      ) : null}
      {section.conclusion ? section.conclusion.split("\\n\\n").map((paragraph, index) => (
        <p key={index} data-motion="motion-body" data-motion-id="home.article.content-prose" className="text-body text-muted">{paragraph}</p>
      )) : null}
      {section.image ? (
        withBrowserFrame ? (
          <BrowserWindow>
            <Image {...section.image} sizes="(min-width: 956px) 810px, (min-width: 768px) calc(90vw - 50px), calc(90vw - 42px)" className="block h-auto w-full" />
          </BrowserWindow>
        ) : (
          <Image {...section.image} sizes="(min-width: 956px) 810px, (min-width: 768px) calc(90vw - 50px), calc(90vw - 42px)" className="block h-auto w-full rounded-sm border bg-surface" />
        )
      ) : null}
    </div>
  )
}

function ArticleContent({ article, titleId, onClose }: {
  article: ArticleCard
  titleId: string
  onClose: () => void
}) {
  return (
    <>
      <header className="flex shrink-0 items-start justify-between gap-4">
        <h2 id={titleId} className="text-heading font-medium">{article.title}</h2>
        <button type="button" onClick={onClose} aria-label="Close article" className="icon-control modal-close article-modal-close">
          <X weight="regular" className="size-4" aria-hidden="true" />
        </button>
      </header>
      <article data-motion-root className="flex min-h-0 flex-col gap-8 overflow-y-auto overscroll-contain text-foreground">
        <ul className="flex flex-wrap gap-2">
          {article.tags.map(({ label, icon }) => {
            const Icon = tagIcons[icon]
            return (
              <li key={label} className="tag-pill pill-hover gap-1.5 rounded-full border px-3 py-1 text-caption text-foreground">
                <Icon weight="fill" className="size-3.5 shrink-0" aria-hidden="true" />
                {label}
              </li>
            )
          })}
        </ul>
        {article.sections.map((section, index) => <ArticleCopy key={index} section={section} withBrowserFrame={article.slug === "figma-ai"} />)}
      </article>
    </>
  )
}

export function ArticleModal({
  article,
  onClose,
  returnFocusTo,
}: {
  article: ArticleCard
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
    const tokens = getComputedStyle(document.documentElement)
    exitTimer.current = window.setTimeout(onClose, milliseconds(tokens, "--motion-sheet-exit"))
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
        <ArticleContent article={article} titleId={titleId} onClose={requestClose} />
      </div>
    </div>,
    document.body,
  )
}
