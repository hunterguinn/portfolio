"use client"

import { useId, useRef } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { ChalkboardTeacher } from "@phosphor-icons/react/dist/csr/ChalkboardTeacher"
import { Code } from "@phosphor-icons/react/dist/csr/Code"
import { FileText } from "@phosphor-icons/react/dist/csr/FileText"
import { FlowArrow } from "@phosphor-icons/react/dist/csr/FlowArrow"
import { Layout } from "@phosphor-icons/react/dist/csr/Layout"
import { Image as ImageIcon } from "@phosphor-icons/react/dist/csr/Image"
import { PencilSimple } from "@phosphor-icons/react/dist/csr/PencilSimple"
import { Scales } from "@phosphor-icons/react/dist/csr/Scales"
import { Sparkle } from "@phosphor-icons/react/dist/csr/Sparkle"
import { UsersThree } from "@phosphor-icons/react/dist/csr/UsersThree"
import { X } from "@phosphor-icons/react/dist/csr/X"
import { useModalBehavior } from "@/components/site/use-modal-behavior"
import type { ArticleCard, ArticleSection } from "@/lib/content/types"
import { Cards } from "@/components/case-study/content-primitives"
import { DesignLanguageMap } from "./design-language-map"

function ArticleList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col list-disc gap-2 pl-5 text-body text-muted">
      {items.map((item) => <li key={item}>{item}</li>)}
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

function ArticleCopy({ section }: { section: ArticleSection }) {
  const hasCopy = Boolean(section.heading || section.body || section.items || section.conclusion)

  return (
    <>
      {hasCopy ? (
        <div className="flex flex-col gap-2">
          {section.heading ? <h3 className="text-body font-medium text-foreground">{section.heading}</h3> : null}
          {section.body?.split("\n\n").map((paragraph, index) => (
            <p key={index} data-motion="motion-body" data-motion-id="home.article.content-prose" className="text-body text-muted">
              {paragraph}
            </p>
          ))}
          {section.items ? <ArticleList items={section.items} /> : null}
          {section.conclusion ? <p data-motion="motion-body" data-motion-id="home.article.content-prose" className="text-body text-muted">{section.conclusion}</p> : null}
        </div>
      ) : null}
      {section.metrics?.length ? (
        <dl className="grid gap-3">
          {section.metrics.map((metric, index) => (
            <div key={`${metric.value}-${index}`} className="card-surface flex flex-col-reverse gap-3 rounded-lg p-5 md:p-6">
              <dt className="text-caption text-muted">{metric.label}</dt>
              <dd className="text-heading font-medium text-foreground">{metric.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {section.cards?.length ? <Cards cards={section.cards} headingLevel={4} /> : null}
      {section.languageMap?.length ? <DesignLanguageMap pairs={section.languageMap} label={section.mapLabel} title={section.mapTitle} /> : null}
      {section.image ? (
        section.image.src ? (
          <Image {...section.image} src={section.image.src} sizes="(min-width: 956px) 810px, (min-width: 768px) calc(90vw - 50px), calc(90vw - 42px)" className="block h-auto w-full shrink-0 rounded-sm border" />
        ) : (
          <div role="img" aria-label={`Image placeholder: ${section.image.alt}`} className="image-card flex w-full shrink-0 items-center justify-center overflow-hidden rounded-sm border bg-surface" style={{ aspectRatio: "16 / 9" }}>
            <ImageIcon weight="regular" className="size-6 text-muted" aria-hidden="true" />
          </div>
        )
      ) : null}
      {section.callout ? (
        <blockquote data-motion-group="project.callout" data-motion="motion-line-draw" data-motion-line="vertical" data-motion-id="project.callout.border" className="text-heading border-l-2 border-foreground py-1 pl-5">
          <p data-motion="motion-body" data-motion-id="project.callout.copy">{section.callout}</p>
        </blockquote>
      ) : null}
    </>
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
        <h2 id={titleId} data-modal-step="1" className="text-heading font-medium">{article.title}</h2>
        <button type="button" onClick={onClose} aria-label="Close article" className="icon-control modal-close article-modal-close">
          <X weight="regular" className="size-4" aria-hidden="true" />
        </button>
      </header>
      <article data-motion-root className="flex min-h-0 flex-col gap-8 overflow-y-auto overscroll-contain text-foreground">
        <ul data-modal-step="2" className="flex flex-wrap gap-2">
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
        {article.sections.map((section, index) => <ArticleCopy key={index} section={section} />)}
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
  const { closing, requestClose } = useModalBehavior(dialogRef, { onClose, canClose: true, returnFocusTo })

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
