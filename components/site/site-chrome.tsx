"use client"

import Link from "next/link"
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { House } from "@phosphor-icons/react/dist/csr/House"
import { Briefcase } from "@phosphor-icons/react/dist/csr/Briefcase"
import { Sparkle } from "@phosphor-icons/react/dist/csr/Sparkle"
import { Quotes } from "@phosphor-icons/react/dist/csr/Quotes"
import { Envelope } from "@phosphor-icons/react/dist/csr/Envelope"
import { CaretDown } from "@phosphor-icons/react/dist/csr/CaretDown"
import { site } from "@/lib/content/site"
import { ThemeToggle } from "./theme-toggle"

export type SectionLink = { id: string; name: string }

function useActiveSection(sections: SectionLink[]) {
  const pathname = usePathname()
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    if (sections.length === 0) return
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      let current = sections[0].id
      for (const section of sections) {
        const el = document.getElementById(section.id)
        if (el && el.getBoundingClientRect().top <= line) current = section.id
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
  }, [sections, pathname])

  return active
}

const homeSections = [
  { id: "intro", name: site.name, Icon: House },
  { id: "work", name: "Work", Icon: Briefcase },
  { id: "ai", name: "Articles", Icon: Sparkle },
  { id: "testimonials", name: "Testimonials", Icon: Quotes },
  { id: "contact", name: "Contact", Icon: Envelope },
]

function GlobalNavItem({ section, active, expanded, budget, onHome, onHover, onFocus }: {
  section: typeof homeSections[number]
  active: boolean
  expanded: boolean
  budget: number
  onHome: boolean
  onHover: (id: string | null) => void
  onFocus: (id: string | null) => void
}) {
  const textRef = useRef<HTMLSpanElement>(null)
  const [labelWidth, setLabelWidth] = useState(0)
  useLayoutEffect(() => {
    const text = textRef.current
    if (!text) return
    const measure = () => setLabelWidth(text.getBoundingClientRect().width)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(text)
    return () => observer.disconnect()
  }, [])
  return (
    <Link
      href={`${onHome ? "" : "/"}#${section.id}`}
      aria-label={section.name}
      title={section.name}
      aria-current={active ? "location" : undefined}
      data-expanded={expanded}
      onMouseEnter={() => onHover(section.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onFocus(section.id)}
      onBlur={() => onFocus(null)}
      className={`global-section-link relative inline-flex h-8 shrink-0 items-center rounded-icon px-2 text-caption transition-colors ${active ? "bg-foreground text-background" : "text-muted hover:text-foreground"}`}
    >
      <section.Icon weight="regular" className="size-4 shrink-0" aria-hidden="true" />
      <span className="global-section-label" aria-hidden="true" style={{ width: expanded ? Math.min(labelWidth, budget) : 0, marginLeft: expanded ? 12 : 0, opacity: expanded ? 1 : 0 }}>
        <span ref={textRef} className="block w-max whitespace-nowrap">{section.name}{"\u00a0"}</span>
      </span>
    </Link>
  )
}

/** Visitor-local time, refreshed at the minute boundary without screen-reader announcements. */
function LocalTime() {
  const [value, setValue] = useState({ text: "--:-- --", iso: "", zone: "" })
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const update = () => {
      const now = new Date()
      const parts = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: true, timeZoneName: "short" }).formatToParts(now)
      const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((entry) => entry.type === type)?.value ?? ""
      const zone = part("timeZoneName")
      setValue({ text: `${part("hour")}:${part("minute")} ${part("dayPeriod")} ${zone}`, iso: now.toISOString(), zone })
      clearTimeout(timer)
      timer = setTimeout(update, 60000 - Date.now() % 60000 + 20)
    }
    const onVisible = () => { if (!document.hidden) update() }
    update()
    document.addEventListener("visibilitychange", onVisible)
    return () => {
      clearTimeout(timer)
      document.removeEventListener("visibilitychange", onVisible)
    }
  }, [])
  return <time className="local-time whitespace-nowrap text-right font-mono text-caption tabular-nums text-muted" title="Your local time" dateTime={value.iso || undefined} style={{ minWidth: `${9 + (value.zone.length || 3)}ch` }}>{value.text}</time>
}

/** Persistent homepage links remain available from every page. */
export function GlobalNavigation() {
  const onHome = usePathname() === "/"
  const current = useActiveSection(homeSections)
  const [hovered, setHovered] = useState<string | null>(null)
  const [focused, setFocused] = useState<string | null>(null)
  const [viewportWidth, setViewportWidth] = useState(320)
  useEffect(() => {
    const update = () => setViewportWidth(window.innerWidth)
    update()
    window.addEventListener("resize", update, { passive: true })
    return () => window.removeEventListener("resize", update)
  }, [])
  const expanded = new Set([onHome ? current : undefined, hovered, focused].filter(Boolean))
  const compact = viewportWidth < 768
  const reserved = compact ? 186 : 438
  const budget = Math.max(0, viewportWidth - (compact ? 24 : 48) - reserved - expanded.size * 12) / Math.max(1, expanded.size)
  return (
    <nav aria-label="Main navigation" className="floating-navigation">
      <div className="floating-navigation-links flex items-center justify-center gap-1 md:gap-2">
        {homeSections.map((section) => (
          <GlobalNavItem key={section.id} section={section} active={onHome && current === section.id} expanded={expanded.has(section.id)} budget={budget} onHome={onHome} onHover={setHovered} onFocus={setFocused} />
        ))}
      </div>
      <div className="floating-navigation-utilities flex items-center justify-between gap-4">
        <LocalTime />
        <ThemeToggle />
      </div>
    </nav>
  )
}

/** Text navigation stays in the project's left column and follows the visible chapter. */
export function ProjectSectionNav({ sections }: { sections: SectionLink[] }) {
  const active = useActiveSection(sections)
  return (
    <nav aria-label="Project sections" className="project-section-nav flex flex-col gap-3">
      <div className="flex flex-col gap-3">
        <p className="text-eyebrow text-muted">On this page</p>
        <ul className="flex flex-col">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={section.id === active ? "location" : undefined}
                className={`block py-2 text-caption transition-colors hover:text-foreground ${section.id === active ? "text-foreground" : "text-muted"}`}
              >
                {section.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

function MobileSectionMenu({ sections, active }: { sections: SectionLink[]; active?: string }) {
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
    <div ref={rootRef} className="relative min-w-0 flex-1">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className="btn-secondary flex h-10 max-w-full items-center gap-2 rounded-icon border px-3 text-caption text-muted transition-colors hover:text-foreground"
      >
        <span className="sr-only">Current section: </span>
        <span className="truncate">{current.name}</span>
        <CaretDown
          weight="regular"
          className={`size-3.5 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <nav
        id={menuId}
        aria-label="Sections"
        hidden={!open}
        className="card-surface modal-card absolute bottom-11 left-0 w-64 max-w-[calc(100vw-2.5rem)] rounded-md p-2"
      >
        <ul className="flex flex-col">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={section.id === active ? "location" : undefined}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-caption transition-colors hover:bg-foreground/10 ${
                  section.id === active ? "text-foreground" : "text-muted"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-3 w-1 rounded-full ${section.id === active ? "bg-foreground" : "bg-border"}`}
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

/** Compact section menu complements the project sidebar on small screens. */
export function SiteChrome({ sections }: { sections: SectionLink[] }) {
  const active = useActiveSection(sections)
  return (
    <div className="fixed bottom-6 left-6 z-40 max-w-[calc(100vw-3rem)] lg:hidden">
      <MobileSectionMenu sections={sections} active={active} />
    </div>
  )
}
