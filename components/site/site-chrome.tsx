"use client"

import Link from "next/link"
import { useEffect, useId, useRef, useState } from "react"
import { DirectionalCaret } from "@/components/site/directional-caret"

export type RailSection = { id: string; name: string }

export const HOME_SECTIONS: RailSection[] = [
  { id: "intro", name: "Intro" },
  { id: "work", name: "Selected Work" },
  { id: "ai", name: "Articles" },
  { id: "testimonials", name: "Testimonials" },
  { id: "contact", name: "Contact" },
]

function useActiveSection(sections: RailSection[]) {
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    if (sections.length === 0) return
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      let current = sections[0].id
      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element && element.getBoundingClientRect().top <= line) current = section.id
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) current = sections[sections.length - 1].id
      setActive(current)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [sections])

  return active
}

function BackButton() {
  return (
    <Link
      href="/"
      aria-label="Portfolio"
      title="Portfolio"
      data-caret-trigger
      className="icon-control"
    >
      <DirectionalCaret direction="left" className="size-4" />
      <span className="sr-only">Portfolio</span>
    </Link>
  )
}

const LINE_BASE = 16
const LINE_ACTIVE = 24
const LINE_BOOST = 20
const PROXIMITY_FALLOFF = 32
const PROXIMITY_REACH = 120
const WIDTH_SMOOTHING = 14
// The rail rests compact and grows past its old size while hovered or keyboard-focused.
const RAIL_REST = 0.6
const RAIL_OPEN = 1.15

function DesktopRail({ sections, active }: { sections: RailSection[]; active?: string }) {
  const navRef = useRef<HTMLElement>(null)
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const widths = useRef<number[]>([])
  const centers = useRef<number[]>([])
  const pointer = useRef({ y: 0, reach: 0 })
  const focused = useRef(-1)
  const hovered = useRef(false)
  const scale = useRef(RAIL_REST)
  const wake = useRef<() => void>(() => {})

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let lastTime = 0

    const targetWidth = (index: number) => {
      const base = (sections[index].id === active ? LINE_ACTIVE : LINE_BASE) * scale.current
      let boost = 0
      const center = centers.current[index]
      if (pointer.current.reach > 0 && Number.isFinite(center)) {
        const distance = pointer.current.y - center
        boost =
          LINE_BOOST *
          pointer.current.reach *
          Math.exp(-(distance * distance) / (2 * PROXIMITY_FALLOFF * PROXIMITY_FALLOFF))
      }
      if (focused.current === index) boost = Math.max(boost, LINE_BOOST)
      return base + boost
    }

    const step = (time: number) => {
      const elapsed = Math.min((time - lastTime) / 1000, 0.05)
      lastTime = time
      const ease = reducedMotion.matches ? 1 : 1 - Math.exp(-WIDTH_SMOOTHING * elapsed)
      const open = hovered.current || focused.current >= 0
      const scaleTarget = open ? RAIL_OPEN : RAIL_REST
      scale.current += (scaleTarget - scale.current) * ease
      let moving = Math.abs(scaleTarget - scale.current) >= 0.002
      if (!moving) scale.current = scaleTarget
      sections.forEach((_, index) => {
        const line = lineRefs.current[index]
        if (!line) return
        const target = targetWidth(index)
        const from = widths.current[index] ?? target
        let next = from + (target - from) * ease
        if (Math.abs(target - next) < 0.1) next = target
        else moving = true
        widths.current[index] = next
        line.style.width = `${next}px`
      })
      frame = moving ? requestAnimationFrame(step) : 0
    }

    const start = () => {
      if (frame) return
      lastTime = performance.now()
      frame = requestAnimationFrame(step)
    }

    const release = () => {
      if (pointer.current.reach === 0 && !hovered.current) return
      pointer.current.reach = 0
      hovered.current = false
      start()
    }

    const onPointerMove = (event: PointerEvent) => {
      const nav = navRef.current
      const rect = nav?.getBoundingClientRect()
      if (event.pointerType !== "mouse" || !rect || rect.width === 0) {
        release()
        return
      }
      const gap = Math.max(rect.left - event.clientX, event.clientX - rect.right, 0)
      const inside = gap === 0 && event.clientY >= rect.top && event.clientY <= rect.bottom
      if (inside !== hovered.current) {
        hovered.current = inside
        start()
      }
      if (reducedMotion.matches) return
      const closeness = Math.max(0, 1 - gap / PROXIMITY_REACH)
      centers.current = linkRefs.current.map((link) => {
        const box = link?.getBoundingClientRect()
        return box ? box.top + box.height / 2 : Number.NaN
      })
      pointer.current = { y: event.clientY, reach: closeness * closeness * (3 - 2 * closeness) }
      start()
    }

    wake.current = start
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("blur", release)
    document.documentElement.addEventListener("pointerleave", release)
    start()

    return () => {
      cancelAnimationFrame(frame)
      frame = 0
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("blur", release)
      document.documentElement.removeEventListener("pointerleave", release)
    }
  }, [sections, active])

  return (
    <nav
      ref={navRef}
      aria-label="Sections"
      className="section-rail fixed left-3 top-1/2 z-30 hidden -translate-y-1/2 lg:block xl:left-5"
    >
      <ul className="flex flex-col">
        {sections.map((section, index) => {
          const current = section.id === active
          return (
            <li key={section.id}>
              <a
                ref={(element) => {
                  linkRefs.current[index] = element
                }}
                href={`#${section.id}`}
                aria-label={section.name}
                aria-current={current ? "location" : undefined}
                onFocus={(event) => {
                  if (!event.currentTarget.matches(":focus-visible")) return
                  focused.current = index
                  wake.current()
                }}
                onBlur={() => {
                  if (focused.current !== index) return
                  focused.current = -1
                  wake.current()
                }}
                className="section-rail-link group relative flex w-[4.75rem] items-center px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <span
                  ref={(element) => {
                    lineRefs.current[index] = element
                  }}
                  aria-hidden="true"
                  className={`section-rail-line block w-4 rounded-full transition-[background-color,height] duration-(--motion-control) ${
                    current ? "bg-foreground" : "bg-[var(--border-hover)] group-hover:bg-[var(--border-hover)] group-focus-visible:bg-[var(--border-hover)]"
                  }`}
                />
                <span className="pointer-events-none absolute left-[4.75rem] whitespace-nowrap rounded-md border border-border bg-surface px-3 py-1 text-caption text-foreground opacity-0 shadow-sm transition-opacity duration-(--motion-feedback) group-hover:opacity-100 group-focus-visible:opacity-100">
                  {section.name}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function MobileSectionMenu({ sections, active }: { sections: RailSection[]; active?: string }) {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const current = sections.find((section) => section.id === active) ?? sections[0]

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointer)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointer)
    }
  }, [open])

  if (!current) return null

  return (
    <div ref={rootRef} className="relative min-w-0">
      <button
        type="button"
        data-caret-trigger
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className="icon-control section-menu-trigger max-w-full gap-2 px-3 text-caption text-muted hover:text-foreground"
      >
        <span className="sr-only">Current section: </span>
        <span className="truncate">{current.name}</span>
        <DirectionalCaret direction="down" className="size-3.5" disclosure />
      </button>
      <nav
        id={menuId}
        aria-label="Sections"
        hidden={!open}
        className="card-surface absolute left-0 top-12 w-64 max-w-[calc(100vw-2rem)] rounded-md p-2"
      >
        <ul className="flex flex-col">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={section.id === active ? "location" : undefined}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-caption transition-colors hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${
                  section.id === active ? "text-foreground" : "text-muted"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-3 w-1 rounded-full ${section.id === active ? "bg-foreground" : "bg-[var(--border-hover)]"}`}
                />
                {section.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export function SiteChrome({ sections, back = false }: { sections: RailSection[]; back?: boolean }) {
  const active = useActiveSection(sections)

  return (
    <>
      <div className="page-chrome top-6 flex items-center gap-2 lg:hidden">
        {back ? <BackButton /> : null}
        <MobileSectionMenu sections={sections} active={active} />
      </div>
      {back ? <div className="page-chrome chrome-back top-6 hidden lg:flex"><BackButton /></div> : null}
      <DesktopRail sections={sections} active={active} />
    </>
  )
}
