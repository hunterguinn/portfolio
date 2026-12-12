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
    const owner = element.closest<HTMLElement>("[data-motion]")
    const preference = matchMedia("(prefers-reduced-motion: reduce)")
    let timer: ReturnType<typeof setTimeout> | undefined
    let ownerCheckFrame = 0
    let started = false
    let visible = false
    let visibleSince = 0
    let ownerComplete = !owner || (!owner.hasAttribute("data-motion-state") && owner.hasAttribute("data-motion-start"))
    let ownerSkipped = false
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
    const draw = (immediate = false) => {
      if (started) return
      if (immediate) {
        clearTimeout(timer)
        timer = undefined
        started = true
        measure()
        setDraw(true)
        return
      }
      if (!visible || !ownerComplete) return
      clearTimeout(timer)
      const delay = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--motion-highlight-delay"))
      const remaining = Math.max(0, delay - (performance.now() - visibleSince))
      timer = setTimeout(() => {
        timer = undefined
        if (started || !visible || !ownerComplete) return
        started = true
        measure()
        setDraw(true)
      }, remaining)
    }
    const onMotionComplete = (event: Event) => {
      const detail = (event as CustomEvent<{ element?: HTMLElement; skip?: boolean }>).detail
      if (!owner || detail?.element !== owner) return
      ownerComplete = true
      ownerSkipped = Boolean(detail.skip)
      if (visible) draw(ownerSkipped || preference.matches)
    }
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) {
        visible = true
        visibleSince = performance.now()
        draw(preference.matches || ownerSkipped)
      } else if (!entry.isIntersecting && visible) {
        visible = false
        if (!started) {
          clearTimeout(timer)
          timer = undefined
        }
      }
    }, { threshold: 0.1 })
    const reduced = () => {
      if (preference.matches && visible) draw(true)
    }
    const resize = new ResizeObserver(measure)
    resize.observe(element.parentElement ?? element)
    measure()
    document.addEventListener("motion-complete", onMotionComplete)
    visibility.observe(element)
    preference.addEventListener("change", reduced)
    if (owner && !ownerComplete) {
      ownerCheckFrame = requestAnimationFrame(() => {
        ownerCheckFrame = requestAnimationFrame(() => {
          ownerCheckFrame = 0
          if (!owner.hasAttribute("data-motion-state") && !owner.hasAttribute("data-motion-start")) {
            ownerComplete = true
            if (visible) draw(preference.matches)
          }
        })
      })
    }
    return () => {
      visibility.disconnect()
      resize.disconnect()
      clearTimeout(timer)
      cancelAnimationFrame(ownerCheckFrame)
      document.removeEventListener("motion-complete", onMotionComplete)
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
