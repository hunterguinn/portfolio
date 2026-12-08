"use client"

import { useLayoutEffect, useRef, useState } from "react"

/** Two continuous half-perimeters; CSS transitions retain progress when reversed. */
export function PreviewBorderTrace() {
  const ref = useRef<SVGSVGElement>(null)
  const [shape, setShape] = useState({ width: 0, height: 0, right: "", left: "" })
  useLayoutEffect(() => {
    const card = ref.current?.parentElement
    if (!card) return
    const measure = () => {
      const { width: w, height: h } = card.getBoundingClientRect()
      const style = getComputedStyle(card)
      const r = Math.min(parseFloat(style.borderTopLeftRadius) || 0, w / 2, h / 2)
      const k = style.getPropertyValue("corner-shape").includes("squircle") ? 0.9 : 0.55228475
      const x = w - 0.5, y = h - 0.5, a = Math.max(0, r - 0.5), c = a * k
      const right = `M ${w / 2} .5 H ${x-a} C ${x-a+c} .5 ${x} ${.5+a-c} ${x} ${.5+a} V ${y-a} C ${x} ${y-a+c} ${x-a+c} ${y} ${x-a} ${y} H ${w / 2}`
      const left = `M ${w / 2} .5 H ${.5+a} C ${.5+a-c} .5 .5 ${.5+a-c} .5 ${.5+a} V ${y-a} C .5 ${y-a+c} ${.5+a-c} ${y} ${.5+a} ${y} H ${w / 2}`
      setShape(previous => previous.width === w && previous.height === h && previous.right === right ? previous : { width: w, height: h, right, left })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(card)
    measure()
    return () => observer.disconnect()
  }, [])
  return (
    <svg ref={ref} className="preview-border-trace" viewBox={`0 0 ${shape.width} ${shape.height}`} aria-hidden="true" focusable="false">
      <path d={shape.right} pathLength="1" />
      <path d={shape.left} pathLength="1" />
    </svg>
  )
}
