"use client"

import { useEffect, useRef, useState } from "react"
import { milliseconds } from "@/lib/motion"

const MAX_TURNS = 3
const NUMBER = /^(.*?)(-?\d[\d,]*(?:\.\d+)?)(.*?)$/

type Part = { kind: "text"; text: string } | { kind: "reel"; digit: number; travel: number }

/** Each digit becomes a reel; reels further right make more full turns, like an odometer. */
function toParts(value: string): Part[] | null {
  const match = value.match(NUMBER)
  if (!match) return null
  const [, prefix, number, suffix] = match
  let reel = 0
  const parts: Part[] = [{ kind: "text", text: prefix }]
  for (const character of number) {
    if (/\d/.test(character)) {
      const digit = Number(character)
      parts.push({ kind: "reel", digit, travel: digit + 10 * Math.min(reel + 1, MAX_TURNS) })
      reel++
    } else {
      parts.push({ kind: "text", text: character })
    }
  }
  parts.push({ kind: "text", text: suffix })
  return parts
}

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const strips = useRef<(HTMLSpanElement | null)[]>([])
  const [rolling, setRolling] = useState(false)
  const parts = toParts(value)

  useEffect(() => {
    const node = ref.current
    const reels = toParts(value)?.filter((part) => part.kind === "reel")
    if (!node || !reels?.length) return
    const preference = matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let timer: ReturnType<typeof setTimeout> | undefined
    let started = false
    const finish = () => {
      started = true
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      setRolling(false)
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
      // Reels settle left to right; the last one lands at the full duration.
      const durations = reels.map((_, index) => duration * (0.6 + (0.4 * (index + 1)) / reels.length))
      setRolling(true)
      timer = setTimeout(() => {
        const cells = strips.current.map((strip, index) => (strip ? strip.offsetHeight / (reels[index].travel + 1) : 0))
        const beginning = performance.now()
        const tick = (now: number) => {
          let moving = false
          reels.forEach(({ travel }, index) => {
            const strip = strips.current[index]
            if (!strip) return
            const progress = Math.min(1, (now - beginning) / durations[index])
            if (progress < 1) moving = true
            const position = travel * (1 - Math.pow(1 - progress, power))
            strip.style.transform = `translate3d(0, ${-position * cells[index]}px, 0)`
          })
          if (moving) frame = requestAnimationFrame(tick)
          else setRolling(false)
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

  let reelIndex = 0
  return (
    <span ref={ref} className="metric-counter">
      {/* aria-label is not announced on a generic span, so screen readers get real text. */}
      <span className="sr-only">{value}</span>
      <span className="metric-counter-reserve" aria-hidden="true">{value}</span>
      <span aria-hidden="true">
        {rolling && parts
          ? parts.map((part, index) => {
              if (part.kind === "text") return part.text
              const slot = reelIndex++
              return (
                <span key={index} className="metric-reel">
                  <span className="metric-reel-size">{part.digit}</span>
                  <span className="metric-reel-window">
                    <span ref={(element) => { strips.current[slot] = element }} className="metric-reel-strip">
                      {Array.from({ length: part.travel + 1 }, (_, cell) => <span key={cell}>{cell % 10}</span>)}
                    </span>
                  </span>
                </span>
              )
            })
          : value}
      </span>
    </span>
  )
}
