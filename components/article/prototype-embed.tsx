"use client"

import { useState } from "react"
import Link from "next/link"
import { Play } from "@phosphor-icons/react/dist/ssr/Play"
import { LockSimple } from "@phosphor-icons/react/dist/ssr/LockSimple"
import { ArrowSquareOut } from "@phosphor-icons/react/dist/ssr/ArrowSquareOut"
import { checkProjectAccess } from "@/app/actions/project-access"

type State = "idle" | "checking" | "open" | "locked"

/**
 * An HTML prototype from private/media, shown in-line. Nothing loads until the visitor asks for it,
 * so the article stays light; the prototype runs in its own frame, isolated from the site's scripts
 * and styles. Unless it is listed as public, it is served only with project access, and visitors
 * without access are pointed to unlock.
 */
export function PrototypeEmbed({ src, title, isPublic = false }: { src: string; title: string; isPublic?: boolean }) {
  const [state, setState] = useState<State>("idle")
  const url = `/media/${src}`

  const launch = () => {
    if (isPublic) return setState("open")
    setState("checking")
    checkProjectAccess()
      .catch(() => false)
      .then((ok) => setState(ok ? "open" : "locked"))
  }

  return (
    <figure data-motion="motion-reveal" data-motion-id="project.content.card" className="flex flex-col gap-3">
      <div className="relative h-[min(80vh,720px)] min-h-[520px] w-full overflow-hidden rounded-md border border-border bg-surface">
        {state === "open" ? (
          <iframe src={url} title={title} className="block size-full border-0" />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-4 px-6 text-center">
            {state === "locked" ? (
              <>
                <span className="project-card-icon inline-flex size-10 items-center justify-center rounded-icon text-blue lg:size-9">
                  <LockSimple weight="regular" className="size-4" aria-hidden="true" />
                </span>
                <p className="max-w-sm text-caption text-secondary">This prototype is password protected, like the Merrill case study.</p>
                <Link href="/merrill" className="btn-secondary rounded-full border px-4 py-2 text-caption text-foreground">Unlock to view</Link>
              </>
            ) : (
              <>
                <p className="text-body text-foreground">{title}</p>
                <button
                  type="button"
                  onClick={launch}
                  disabled={state === "checking"}
                  className="btn-secondary inline-flex items-center gap-2 rounded-full border px-4 py-2 text-caption text-foreground disabled:opacity-60"
                >
                  <Play weight="fill" className="size-3.5" aria-hidden="true" />
                  {state === "checking" ? "Loading…" : "Launch prototype"}
                </button>
              </>
            )}
          </div>
        )}
      </div>
      <figcaption className="flex items-center justify-between gap-3 text-caption text-secondary">
        <span>Interactive prototype: pick a flow and client type in the console.</span>
        {state === "open" ? (
          <a href={url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 whitespace-nowrap hover:text-foreground">
            Open full screen <ArrowSquareOut weight="regular" className="size-3.5" aria-hidden="true" />
          </a>
        ) : null}
      </figcaption>
    </figure>
  )
}
