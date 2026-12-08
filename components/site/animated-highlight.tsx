"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"

type Line = { left: number; top: number; width: number; height: number }

/** Wrap selected text; each wrapped line gets its own sequential, retained stroke. */
export function AnimatedHighlight({ children }: { children: string }) {
  const root = useRef<HTMLSpanElement>(null)
  const text = useRef<HTMLSpanElement>(null)
  const [lines, setLines] = useState<Line[]>([])
  const [draw, setDraw] = useState(false)
  useEffect(() => {
    const element = root.current
    const source = text.current
    if (!element || !source) return
    const preference = matchMedia("(prefers-reduced-motion: reduce)")
    let timer: ReturnType<typeof setTimeout> | undefined
    let started = false
    const measure = () => {
      const origin = element.querySelector<HTMLElement>(".highlight-lines")!.getBoundingClientRect()
      const range = document.createRange()
      range.selectNodeContents(source)
      const next = Array.from(range.getClientRects()).filter(r => r.width && r.height).map(r => ({
        left: r.left - origin.left, top: r.top - origin.top, width: r.width, height: r.height,
      }))
      setLines(previous => JSON.stringify(previous) === JSON.stringify(next) ? previous : next)
    }
    const start = (immediate = false) => {
      if (started) return
      started = true
      const delay = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--motion-highlight-delay"))
      timer = setTimeout(() => { measure(); setDraw(true) }, immediate ? 0 : delay)
    }
    const complete = (event: Event) => {
      const detail = (event as CustomEvent<{ element: HTMLElement; skip?: boolean }>).detail
      if (detail.element.contains(element)) start(Boolean(detail.skip) || preference.matches)
    }
    const reduced = () => {
      if (preference.matches) { clearTimeout(timer); started = true; measure(); setDraw(true) }
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element.parentElement ?? element)
    measure()
    document.addEventListener("motion-complete", complete)
    preference.addEventListener("change", reduced)
    // Effects may mount after a restored or already-complete entrance.
    const frame = requestAnimationFrame(() => {
      if (preference.matches) start(true)
      else if (!element.closest("[data-motion]")?.hasAttribute("data-motion-state")) start()
    })
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      document.removeEventListener("motion-complete", complete)
      preference.removeEventListener("change", reduced)
    }
  }, [children])
  return (
    <span ref={root} className="animated-highlight" data-draw={draw}>
      <span ref={text}>{children}</span>
      <span className="highlight-lines" aria-hidden="true">
        {lines.map((line, index) => <span key={index} className="highlight-line" style={{
          left: line.left, top: line.top, width: line.width, height: line.height,
          "--highlight-index": index,
        } as CSSProperties} />)}
      </span>
    </span>
  )
}
