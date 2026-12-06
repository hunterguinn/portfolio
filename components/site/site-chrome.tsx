"use client"

import Link from "next/link"
import { useEffect, useId, useRef, useState } from "react"
import { usePathname } from "next/navigation"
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
  { id: "intro", name: site.name },
  { id: "work", name: "Work" },
  { id: "ai", name: "Articles" },
  { id: "testimonials", name: "Testimonials" },
  { id: "contact", name: "Contact" },
]

/** Full-width homepage navigation reveals on upward scroll and keyboard focus. */
export function GlobalNavigation() {
  const pathname = usePathname()
  const onHome = pathname === "/"
  const current = useActiveSection(homeSections)
  const headerRef = useRef<HTMLElement>(null)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    setHidden(false)
    let previousY = Math.max(0, window.scrollY)
    let direction = 0
    let distance = 0
    let frame = 0
    const update = () => {
      frame = 0
      const y = Math.min(Math.max(0, window.scrollY), Math.max(0, document.documentElement.scrollHeight - window.innerHeight))
      const delta = y - previousY
      previousY = y
      const keyboardFocus = headerRef.current?.querySelector(":focus-visible")
      if (y <= 96 || keyboardFocus) {
        distance = 0
        setHidden(false)
        return
      }
      const nextDirection = Math.sign(delta)
      if (!nextDirection) return
      distance = nextDirection === direction ? distance + Math.abs(delta) : Math.abs(delta)
      direction = nextDirection
      if (distance >= 16) setHidden(direction > 0)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    window.addEventListener("scroll", schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
    }
  }, [pathname])

  const href = (id: string) => `${onHome ? "" : "/"}#${id}`
  return (
    <header ref={headerRef} className="global-header" data-hidden={hidden} onFocusCapture={() => setHidden(false)}>
      <nav aria-label="Main navigation" className="flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-3 md:flex-nowrap md:px-6">
        <Link href={href("intro")} aria-current={onHome && current === "intro" ? "location" : undefined} className="order-1 shrink-0 text-body font-medium text-foreground">
          {site.name}
        </Link>
        <div className="order-3 flex w-full items-center justify-between gap-3 md:order-2 md:ml-6 md:w-auto md:flex-1 md:justify-start md:gap-8">
          {homeSections.slice(1).map((section) => (
            <Link key={section.id} href={href(section.id)} aria-current={onHome && current === section.id ? "location" : undefined}
              className={`inline-flex h-8 shrink-0 items-center text-caption transition-colors hover:text-foreground ${onHome && current === section.id ? "text-foreground" : "text-muted"}`}
            >
              {section.name}
            </Link>
          ))}
        </div>
        <div className="order-2 shrink-0 md:order-3"><ThemeToggle /></div>
      </nav>
    </header>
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
    <div className="fixed bottom-6 left-6 z-40 max-w-[calc(100vw-9rem)] lg:hidden">
      <MobileSectionMenu sections={sections} active={active} />
    </div>
  )
}
