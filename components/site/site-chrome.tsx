"use client"

import Link from "next/link"
import { useEffect, useId, useRef, useState } from "react"
import { ArrowLeft } from "@phosphor-icons/react/dist/csr/ArrowLeft"
import { CaretDown } from "@phosphor-icons/react/dist/csr/CaretDown"
import { ThemeToggle } from "./theme-toggle"

export type SectionLink = { id: string; name: string }

function useActiveSection(sections: SectionLink[]) {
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
  }, [sections])

  return active
}

function BackButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Back to portfolio"
      data-cursor="Go back"
      className={`btn-secondary inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-transparent ${className}`}
    >
      <ArrowLeft weight="regular" className="size-4" aria-hidden="true" />
    </Link>
  )
}

/** Text navigation stays in the project's left column and follows the visible chapter. */
export function ProjectSectionNav({ sections }: { sections: SectionLink[] }) {
  const active = useActiveSection(sections)
  return (
    <nav aria-label="Project sections" className="sticky top-6 flex max-h-[calc(100svh-3rem)] flex-col gap-6 overflow-y-auto">
      <BackButton />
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
        className="flex h-9 max-w-full items-center gap-2 rounded-full px-2 text-caption text-muted transition-colors hover:text-foreground"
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
        className="card-surface modal-card absolute left-0 top-11 w-64 max-w-[calc(100vw-2.5rem)] rounded-md p-2"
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

/** Persistent page chrome: theme toggle, back link on nested pages, and responsive section navigation. */
export function SiteChrome({ sections, back = false }: { sections: SectionLink[]; back?: boolean }) {
  const active = useActiveSection(sections)

  return (
    <>
      <div className="sticky top-0 z-40 lg:hidden">
        <div className="page-band border-b border-b-surface bg-background/85 backdrop-blur-md">
          <div className="page-container flex h-14 items-center gap-2">
            {back ? <BackButton /> : null}
            <MobileSectionMenu sections={sections} active={active} />
            <ThemeToggle />
          </div>
        </div>
      </div>

      <div className="fixed right-6 top-6 z-40 hidden lg:block">
        <ThemeToggle />
      </div>
    </>
  )
}
