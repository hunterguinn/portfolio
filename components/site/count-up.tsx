"use client"

import { useEffect, useRef, useState } from "react"
import { milliseconds } from "@/lib/motion"

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [text, setText] = useState(value)
  useEffect(() => {
    const node = ref.current
    const match = value.match(/^(.*?)(-?\d[\d,]*(?:\.\d+)?)(.*?)$/)
    if (!node || !match) return
    const [, prefix, number, suffix] = match
    const to = Number(number.replaceAll(",", ""))
    if (!Number.isFinite(to)) return
    const decimals = number.split(".")[1]?.length ?? 0
    const formatter = new Intl.NumberFormat("en-US", {
      useGrouping: number.includes(","), minimumFractionDigits: decimals, maximumFractionDigits: decimals,
    })
    const format = (n: number) => prefix + formatter.format(n) + suffix
    const preference = matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let timer: ReturnType<typeof setTimeout> | undefined
    let started = false
    const finish = () => {
      started = true
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      setText(value)
    }
    const start = (scheduled: number) => {
      if (started) return
      if (preference.matches) return finish()
      started = true
      const tokens = getComputedStyle(document.documentElement)
      const random = (min: string, max: string) => {
        const low = milliseconds(tokens, min)
        return low + Math.random() * (milliseconds(tokens, max) - low)
      }
      const duration = random("--motion-counter-duration-min", "--motion-counter-duration-max")
      const delay = random("--motion-counter-delay-min", "--motion-counter-delay-max")
      const power = Number.parseFloat(tokens.getPropertyValue("--motion-counter-ease-power"))
      setText(format(0))
      timer = setTimeout(() => {
        const beginning = performance.now()
        const tick = (now: number) => {
          const progress = Math.min(1, (now - beginning) / duration)
          setText(progress === 1 ? value : format(to * (1 - Math.pow(1 - progress, power))))
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      }, Math.max(0, scheduled - performance.now()) + delay)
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
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      document.removeEventListener("metric-reveal", onReveal)
      preference.removeEventListener("change", onPreference)
    }
  }, [value])
  return (
    <span ref={ref} className="metric-counter" aria-label={value}>
      <span className="metric-counter-reserve" aria-hidden="true">{value}</span>
      <span aria-hidden="true">{text}</span>
    </span>
  )
}
