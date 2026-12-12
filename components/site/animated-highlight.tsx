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
    let visible = false
    const measure = () => {
      const origin = element.querySelector<HTMLElement>(".highlight-lines")!.getBoundingClientRect()
      const range = document.createRange()
      range.selectNodeContents(source)
      const next = Array.from(range.getClientRects()).filter(r => r.width && r.height).map(r => ({
        left: r.left - origin.left - 4,
        top: r.top - origin.top,
        width: r.width + 8,
        height: r.height,
      }))
      setLines(previous => JSON.stringify(previous) === JSON.stringify(next) ? previous : next)
    }
    const start = (immediate = false) => {
      if (started) return
      if (immediate) {
        started = true
        measure()
        setDraw(true)
        return
      }
      const delay = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--motion-highlight-delay"))
      timer = setTimeout(() => {
        started = true
        measure()
        setDraw(true)
      }, delay)
    }
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start(preference.matches)
      else if (!started) clearTimeout(timer)
    }, { threshold: 0.1 })
    const reduced = () => {
      if (preference.matches && visible) start(true)
    }
    const resize = new ResizeObserver(measure)
    resize.observe(element.parentElement ?? element)
    measure()
    visibility.observe(element)
    preference.addEventListener("change", reduced)
    return () => {
      visibility.disconnect()
      resize.disconnect()
      clearTimeout(timer)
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
