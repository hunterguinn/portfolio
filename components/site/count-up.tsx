"use client"

import { useEffect, useRef, useState } from "react"
import { milliseconds } from "@/lib/motion"

function cubicBezier(progress: number, curve: [number, number, number, number]) {
  const [x1, y1, x2, y2] = curve
  const sample = (t: number, first: number, second: number) =>
    3 * (1 - t) ** 2 * t * first + 3 * (1 - t) * t ** 2 * second + t ** 3

  let low = 0
  let high = 1
  for (let iteration = 0; iteration < 14; iteration++) {
    const middle = (low + high) / 2
    if (sample(middle, x1, x2) < progress) low = middle
    else high = middle
  }
  return sample((low + high) / 2, y1, y2)
}

function readCurve(value: string): [number, number, number, number] {
  const values = value.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(",").map(Number)
  return values?.length === 4 && values.every(Number.isFinite)
    ? values as [number, number, number, number]
    : [0.22, 1, 0.36, 1]
}

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const match = value.match(/^(.*?)(-?\d[\d,]*(?:\.\d+)?)(.*?)$/)
  const [, prefix = "", number = value, suffix = ""] = match ?? []
  const [text, setText] = useState(number)

  useEffect(() => {
    const node = ref.current
    const parts = value.match(/^(.*?)(-?\d[\d,]*(?:\.\d+)?)(.*?)$/)
    if (!node || !parts) return

    const number = parts[2]
    const to = Number(number.replaceAll(",", ""))
    if (!Number.isFinite(to)) return

    const decimals = number.split(".")[1]?.length ?? 0
    const formatter = new Intl.NumberFormat("en-US", {
      useGrouping: number.includes(","),
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
    const preference = matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let started = false

    const finish = () => {
      started = true
      cancelAnimationFrame(frame)
      setText(number)
    }

    const start = (scheduled: number) => {
      if (started) return
      if (preference.matches) return finish()
      started = true
      const startAt = Math.max(scheduled, performance.now())

      const tokens = getComputedStyle(document.documentElement)
      const durationMin = milliseconds(tokens, "--motion-counter-duration-min")
      const durationMax = milliseconds(tokens, "--motion-counter-duration-max")
      const duration = durationMin + Math.random() * (durationMax - durationMin)
      const curve = readCurve(tokens.getPropertyValue("--motion-entrance-ease"))
      let began = false

      const tick = (now: number) => {
        if (preference.matches) return finish()
        if (now < startAt) {
          frame = requestAnimationFrame(tick)
          return
        }
        if (!began) {
          began = true
          setText(formatter.format(0))
        }

        const progress = Math.min(1, (now - startAt) / duration)
        setText(progress === 1 ? number : formatter.format(to * cubicBezier(progress, curve)))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }

      frame = requestAnimationFrame(tick)
    }

    const onReveal = (event: Event) => {
      const detail = (event as CustomEvent<{ element: HTMLElement; start: number; skip: boolean }>).detail
      if (!detail.element.contains(node)) return
      if (detail.skip) finish()
      else start(detail.start)
    }
    const onPreference = () => { if (preference.matches) finish() }

    document.addEventListener("metric-reveal", onReveal)
    preference.addEventListener("change", onPreference)

    // Covers a parent already scheduled before this effect mounted.
    const owner = node.closest<HTMLElement>("[data-motion]")
    if (owner?.dataset.motionState === "play") {
      start(Number(owner.dataset.motionStart) || performance.now())
    }
    if (preference.matches) finish()

    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("metric-reveal", onReveal)
      preference.removeEventListener("change", onPreference)
    }
  }, [value])

  if (!match) return <span>{value}</span>

  return (
    <span ref={ref} className="metric-counter" aria-label={value}>
      <span className="metric-counter-reserve" aria-hidden="true">{value}</span>
      <span className="metric-counter-display" aria-hidden="true">
        {prefix}
        <span className="metric-counter-number">
          <span className="metric-counter-number-reserve">{number}</span>
          <span>{text}</span>
        </span>
        {suffix}
      </span>
    </span>
  )
}
