"use client"

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react"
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
import { CaretRight } from "@phosphor-icons/react/dist/csr/CaretRight"
import { useModalBehavior } from "@/components/site/use-modal-behavior"
import type { ArticleCard, ArticleSection } from "@/lib/content/types"
import { Cards } from "@/components/case-study/content-primitives"
import { BrowserWindow } from "@/components/site/browser-window"
import { ReadTime } from "./read-time"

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
  return (
    <div className="w-full overflow-x-auto rounded-md border border-border">
      <table className="w-full min-w-[34rem] table-fixed text-left text-caption">
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="w-[32%] px-4 py-3 font-medium text-foreground">Task</th>
            <th scope="col" className="w-[68%] px-4 py-3 font-medium text-foreground">Recommended tool</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.task} className="border-b border-border last:border-0">
              <th scope="row" className="px-4 py-4 align-top font-medium text-foreground">{row.task}</th>
              <td className="px-4 py-4 align-top text-muted">
                <strong className="font-medium text-foreground">{row.recommendedTool}</strong> — {row.detail}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const imageSizes = "(min-width: 956px) 810px, (min-width: 768px) calc(90vw - 50px), calc(90vw - 42px)"

// A blank line inside a folded (`>-`) YAML block parses as one line break, so any break starts a paragraph.
function ArticleParagraphs({ text }: { text: string }) {
  return text.split(/\n+/).map((paragraph, index) => (
    <p key={index} data-motion="motion-body" data-motion-id="home.article.content-prose" className="text-body text-muted">
      {paragraph}
    </p>
  ))
}

// A process shown as a sequence of steps; the carets are decoration, the list order carries the sequence.
function ArticleFlow({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
      {steps.map((step, stepIndex) => (
        <li key={`${stepIndex}-${step}`} className="flex items-center gap-1.5">
          <span className="tag-pill rounded-full border px-3 py-1 text-caption text-foreground">{step}</span>
          {stepIndex < steps.length - 1 ? <CaretRight weight="regular" className="size-3.5 shrink-0 text-muted" aria-hidden="true" /> : null}
        </li>
      ))}
    </ol>
  )
}

function ArticleCopy({ section, withBrowserFrame = false }: { section: ArticleSection; withBrowserFrame?: boolean }) {
  const hasCopy = Boolean(section.heading || section.body || section.items)

  return (
    <div className="flex flex-col gap-8">
      {hasCopy ? (
        <div className="flex flex-col gap-2">
          {section.heading ? <h3 className="text-body font-medium text-foreground">{section.heading}</h3> : null}
          {section.body ? <ArticleParagraphs text={section.body} /> : null}
          {section.items ? <ArticleList items={section.items} /> : null}
        </div>
      ) : null}
      {section.flow?.length ? <ArticleFlow steps={section.flow} /> : null}
      {section.cards?.length ? <Cards cards={section.cards} headingLevel={4} /> : null}
      {section.comparisonTable?.length ? <ArticleComparisonTable rows={section.comparisonTable} /> : null}
      {section.imagePlaceholder ? (
        <div role="img" aria-label={section.imagePlaceholder} className="flex aspect-[16/9] w-full items-center justify-center rounded-md border border-border bg-surface px-4 text-center text-caption text-muted">
          {section.imagePlaceholder}
        </div>
      ) : null}
      {section.conclusion ? (
        <div className="flex flex-col gap-2">
          <ArticleParagraphs text={section.conclusion} />
        </div>
      ) : null}
      {section.callout ? (
        <blockquote className="card-surface rounded-md border-l-2 border-l-foreground p-5 text-body font-medium text-foreground">
          {section.callout}
        </blockquote>
      ) : null}
      {section.image ? (
        withBrowserFrame ? (
          <BrowserWindow>
            <Image {...section.image} sizes={imageSizes} className="block h-auto w-full" />
          </BrowserWindow>
        ) : (
          <Image {...section.image} sizes={imageSizes} className="block h-auto w-full rounded-sm border bg-surface" />
        )
      ) : null}
    </div>
  )
}

type Phase = "idle" | "out" | "in"

// Gesture thresholds: a drag commits past either distance or flick speed.
const DRAG_START = 8
const DRAG_COMMIT = 200
const FLICK_SPEED = 1.2
const FLICK_MIN = 80
const FLICK_WINDOW = 100
const EDGE_RESISTANCE = 0.3
// Trackpad swipes: horizontal travel needed, and the quiet time that ends a gesture.
const WHEEL_COMMIT = 200
const WHEEL_IDLE = 140

function scrollsHorizontally(target: Element, boundary: Element) {
  for (let node: Element | null = target; node && node !== boundary; node = node.parentElement) {
    if (node.scrollWidth > node.clientWidth && getComputedStyle(node).overflowX !== "visible") return true
  }
  return false
}

export function ArticleModal({
  articles,
  initialIndex,
  onClose,
  returnFocusTo,
}: {
  articles: ArticleCard[]
  initialIndex: number
  onClose: () => void
  returnFocusTo: HTMLElement | null
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLElement>(null)
  const titleId = useId()
  const [closing, setClosing] = useState(false)
  const closingRef = useRef(false)
  const exitTimer = useRef<number | undefined>(undefined)
  const [index, setIndex] = useState(initialIndex)
  const [phase, setPhase] = useState<Phase>("idle")
  const [direction, setDirection] = useState(1)
  const indexRef = useRef(initialIndex)
  const phaseTimer = useRef<number | undefined>(undefined)
  const previousHeight = useRef<number | null>(null)
  const article = articles[index]

  const requestClose = useCallback(() => {
    if (closingRef.current) return
    closingRef.current = true
    setClosing(true)
    const tokens = getComputedStyle(document.documentElement)
    exitTimer.current = window.setTimeout(onClose, milliseconds(tokens, "--motion-sheet-exit"))
  }, [onClose])

  const setDrag = (offset: number | null) => {
    const panel = dialogRef.current
    if (!panel) return
    if (offset === null) panel.style.removeProperty("--article-drag")
    else panel.style.setProperty("--article-drag", `${offset}px`)
  }

  const goTo = useCallback((target: number) => {
    const from = indexRef.current
    if (closingRef.current || target === from || target < 0 || target >= articles.length) {
      setDrag(null)
      return
    }
    const tokens = getComputedStyle(document.documentElement)
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    indexRef.current = target
    window.clearTimeout(phaseTimer.current)
    setDirection(target > from ? 1 : -1)
    const swap = () => {
      previousHeight.current = dialogRef.current?.offsetHeight ?? null
      setIndex(target)
      setPhase("in")
      setDrag(null)
      phaseTimer.current = window.setTimeout(() => setPhase("idle"),
        milliseconds(tokens, reduced ? "--motion-sheet-reduced" : "--motion-article-in"))
    }
    if (reduced) return swap()
    setPhase("out")
    phaseTimer.current = window.setTimeout(swap, milliseconds(tokens, "--motion-article-out"))
  }, [articles.length])

  useEffect(() => () => {
    window.clearTimeout(exitTimer.current)
    window.clearTimeout(phaseTimer.current)
  }, [])

  // Each article opens at its top; the panel eases between article heights.
  useLayoutEffect(() => {
    const panel = dialogRef.current
    const from = previousHeight.current
    previousHeight.current = null
    bodyRef.current?.scrollTo({ top: 0 })
    if (!panel || from === null || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const to = panel.offsetHeight
    if (Math.abs(to - from) < 1) return
    const tokens = getComputedStyle(document.documentElement)
    panel.animate([{ height: `${from}px` }, { height: `${to}px` }], {
      duration: milliseconds(tokens, "--motion-article-in"),
      easing: tokens.getPropertyValue("--motion-text-ease").trim() || "ease-out",
    })
  }, [index])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
      if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
      const target = event.target instanceof Element ? event.target : null
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return
      event.preventDefault()
      goTo(indexRef.current + (event.key === "ArrowRight" ? 1 : -1))
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [goTo])

  // Two-finger trackpad swipes follow the fingers like a drag: past the threshold they
  // change article (once per gesture, ignoring its momentum tail), otherwise they spring back.
  useEffect(() => {
    const panel = dialogRef.current
    if (!panel) return
    let travel = 0
    let locked = false
    let idle = 0
    const settle = () => {
      if (!locked) setDrag(null)
      delete panel.dataset.dragging
      travel = 0
      locked = false
    }
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      const target = event.target instanceof Element ? event.target : null
      if (target && scrollsHorizontally(target, panel)) return
      event.preventDefault()
      window.clearTimeout(idle)
      idle = window.setTimeout(settle, WHEEL_IDLE)
      if (locked) return
      travel -= event.deltaX * (event.deltaMode === 1 ? 16 : 1)
      if (Math.abs(travel) >= WHEEL_COMMIT) {
        locked = true
        delete panel.dataset.dragging
        goTo(indexRef.current + (travel < 0 ? 1 : -1))
        return
      }
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
      const atEdge = (travel > 0 && indexRef.current === 0) || (travel < 0 && indexRef.current === articles.length - 1)
      panel.dataset.dragging = ""
      setDrag(atEdge ? travel * EDGE_RESISTANCE : travel)
    }
    panel.addEventListener("wheel", onWheel, { passive: false })
    return () => { panel.removeEventListener("wheel", onWheel); window.clearTimeout(idle) }
  }, [goTo, articles.length])

  // Click-hold-drag on desktop and swipe on touch share one pointer gesture.
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const panel = dialogRef.current
    const target = event.target instanceof Element ? event.target : null
    if (!panel || !target || !event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return
    if (target.closest(".article-dots") || scrollsHorizontally(target, panel)) return
    const startX = event.clientX
    const startY = event.clientY
    const samples: [number, number][] = [[performance.now(), startX]]
    const pointerId = event.pointerId
    let dragging = false

    const move = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== pointerId) return
      const dx = moveEvent.clientX - startX
      const dy = moveEvent.clientY - startY
      const now = performance.now()
      samples.push([now, moveEvent.clientX])
      while (samples.length > 2 && now - samples[0][0] > FLICK_WINDOW) samples.shift()
      if (!dragging) {
        if (Math.abs(dy) > DRAG_START && Math.abs(dy) > Math.abs(dx)) return end()
        if (Math.abs(dx) <= DRAG_START) return
        dragging = true
        panel.dataset.dragging = ""
        window.getSelection()?.removeAllRanges()
        try { panel.setPointerCapture(pointerId) } catch {}
      }
      const atEdge = (dx > 0 && indexRef.current === 0) || (dx < 0 && indexRef.current === articles.length - 1)
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setDrag(atEdge ? dx * EDGE_RESISTANCE : dx)
    }
    const up = (upEvent: PointerEvent) => {
      if (upEvent.pointerId !== pointerId) return
      const wasDragging = dragging
      end()
      if (!wasDragging) return
      // Swallow the click that ends a drag so links and cards under the pointer stay put.
      const swallow = (click: MouseEvent) => { click.preventDefault(); click.stopPropagation() }
      window.addEventListener("click", swallow, { capture: true, once: true })
      window.setTimeout(() => window.removeEventListener("click", swallow, true), 0)
      const dx = upEvent.clientX - startX
      // Flick speed uses only recent movement, so a pause before letting go cancels it.
      const [sampleTime, sampleX] = samples[0]
      const speed = (upEvent.clientX - sampleX) / Math.max(1, performance.now() - sampleTime)
      const flick = Math.abs(dx) >= FLICK_MIN ? speed : 0
      const step = dx <= -DRAG_COMMIT || flick <= -FLICK_SPEED ? 1 : dx >= DRAG_COMMIT || flick >= FLICK_SPEED ? -1 : 0
      if (step) goTo(indexRef.current + step)
      else setDrag(null)
    }
    const cancel = (cancelEvent: PointerEvent) => {
      if (cancelEvent.pointerId !== pointerId) return
      end()
      setDrag(null)
    }
    function end() {
      delete panel!.dataset.dragging
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", cancel)
    }
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", cancel)
  }

  useModalBehavior(dialogRef, { onClose: requestClose, canClose: true, returnFocusTo })

  const slide = { "data-phase": phase === "idle" ? undefined : phase, className: "article-slide" }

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
        onPointerDown={onPointerDown}
        onDragStart={(event) => event.preventDefault()}
        style={{ "--article-direction": direction } as React.CSSProperties}
        className="sheet-panel modal-panel article-modal-panel relative flex max-h-[calc(100dvh-2rem)] flex-col gap-8 outline-none"
      >
        <header className="flex shrink-0 items-start justify-between gap-4">
          <div {...slide} className="article-slide min-w-0">
            <h2 id={titleId} className="text-heading font-medium">{article.title}</h2>
            <ReadTime minutes={article.readMinutes} className="mt-1 text-caption text-secondary" />
          </div>
          <button type="button" onClick={requestClose} aria-label="Close article" className="icon-control modal-close article-modal-close">
            <X weight="regular" className="size-4" aria-hidden="true" />
          </button>
        </header>
        <article
          key={article.slug}
          ref={bodyRef}
          data-motion-root
          {...slide}
          className="article-slide article-modal-body flex min-h-0 flex-col gap-8 overflow-y-auto overscroll-contain text-foreground"
        >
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
          {article.sections.map((section, sectionIndex) => (
            <ArticleCopy key={sectionIndex} section={section} withBrowserFrame={article.slug === "figma-ai"} />
          ))}
        </article>
        <nav aria-label="Articles" className="article-dots">
          {articles.map((item, itemIndex) => (
            <button
              key={item.slug}
              type="button"
              aria-label={`Article ${itemIndex + 1} of ${articles.length}: ${item.cardTitle || item.title}`}
              aria-current={itemIndex === index ? "true" : undefined}
              onClick={() => goTo(itemIndex)}
              className="article-dot"
            />
          ))}
        </nav>
        <p className="sr-only" aria-live="polite">{`Article ${index + 1} of ${articles.length}: ${article.title}`}</p>
      </div>
    </div>,
    document.body,
  )
}
