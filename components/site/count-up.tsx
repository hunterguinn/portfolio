"use client"

import { useEffect, useRef, useState } from "react"

const START_DELAY_MS = 400
const DURATIONS_MS = [2000, 3000] as const

const easeOutCubic = (progress: number) => 1 - Math.pow(1 - progress, 3)

function format(value: number, decimals: number, grouped: boolean) {
  const fixed = value.toFixed(decimals)
  if (!grouped) return fixed
  const [whole, fraction] = fixed.split(".")
  const withCommas = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
  return fraction ? `${withCommas}.${fraction}` : withCommas
}

/** Splits a metric string such as "$19B" or "3.4M+" into its animatable number and surrounding text. */
export function parseMetric(value: string) {
  const match = value.match(/^(\D*)(\d[\d,]*)(\.\d+)?(.*)$/)
  if (!match) return null
  const [, prefix, whole, fraction = "", suffix] = match
  return {
    to: Number.parseFloat(`${whole.replace(/,/g, "")}${fraction}`),
    prefix,
    suffix,
    decimals: fraction ? fraction.length - 1 : 0,
    grouped: whole.includes(","),
  }
}

/**
 * Counts up to its final value once it scrolls into view, after a 0.4s delay.
 * Each instance randomly lasts 2s or 3s so a row of metrics feels natural rather than synchronized.
 * Server-rendered and reduced-motion output is the final value.
 */
export function CountUp({
  to,
  prefix = "",
  suffix = "",
  decimals = 0,
  grouped = false,
  className,
}: {
  to: number
  prefix?: string
  suffix?: string
  decimals?: number
  grouped?: boolean
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(to)

  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      return
    }

    setValue(0)
    let timer = 0
    let frame = 0

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const duration = DURATIONS_MS[Math.random() < 0.5 ? 0 : 1]
        timer = window.setTimeout(() => {
          const start = performance.now()
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            setValue(to * easeOutCubic(progress))
            if (progress < 1) frame = requestAnimationFrame(tick)
          }
          frame = requestAnimationFrame(tick)
        }, START_DELAY_MS)
      },
      { threshold: 0.6 },
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [to])

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{`${prefix}${format(to, decimals, grouped)}${suffix}`}</span>
      <span aria-hidden="true">{`${prefix}${format(value, decimals, grouped)}${suffix}`}</span>
    </span>
  )
}
