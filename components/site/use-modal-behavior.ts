"use client"

import { useCallback, useLayoutEffect, useRef, useState, type RefObject } from "react"
import { milliseconds } from "@/lib/motion"
import { preserveScrollGutter, syncInstantScroll } from "./smooth-scroll"

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), [tabindex]:not([tabindex="-1"])'
const IGNORED_TAGS = new Set(["SCRIPT", "STYLE", "NEXTJS-PORTAL"])

type Options = {
  /** Called on Escape. */
  onClose: () => void
  /** Escape is ignored while false, for example during a pending submission. */
  canClose: boolean
  /** Element that opened the dialog; receives focus again on close. */
  returnFocusTo?: HTMLElement | null
  initialFocus?: RefObject<HTMLElement | null>
}

/** Keep the dialog modal until the exit finishes, then restore focus without moving the page. */
export function useModalBehavior(dialogRef: RefObject<HTMLElement | null>, { onClose, canClose, returnFocusTo, initialFocus }: Options) {
  const latest = useRef({ onClose, canClose })
  latest.current = { onClose, canClose }
  const [closing, setClosing] = useState(false)
  const exitTimer = useRef<number | null>(null)
  const requestClose = useCallback(() => {
    if (!latest.current.canClose || exitTimer.current !== null) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return latest.current.onClose()
    const root = document.documentElement
    root.dataset.modalMotion = "closing"
    setClosing(true)
    exitTimer.current = window.setTimeout(() => latest.current.onClose(), milliseconds(getComputedStyle(root), "--motion-sheet-exit"))
  }, [])

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const previousFocus = returnFocusTo ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null)

    const root = document.documentElement
    syncInstantScroll()
    root.style.setProperty("--modal-origin", `${window.scrollY + window.innerHeight / 2}px`)
    preserveScrollGutter()
    root.dataset.modalMotion = "open"

    const madeInert: Element[] = []
    for (const element of Array.from(document.body.children)) {
      if (IGNORED_TAGS.has(element.tagName) || element.contains(dialog) || element.hasAttribute("inert")) continue
      element.setAttribute("inert", "")
      madeInert.push(element)
    }

    if (!dialog.contains(document.activeElement)) (initialFocus?.current ?? dialog).focus({ preventScroll: true })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (!latest.current.canClose) return
        event.preventDefault()
        requestClose()
        return
      }
      if (event.key !== "Tab") return

      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (focusable.length === 0) {
        event.preventDefault()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (!dialog.contains(active)) {
        event.preventDefault()
        first.focus()
      } else if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      if (exitTimer.current !== null) window.clearTimeout(exitTimer.current)
      exitTimer.current = null
      delete root.dataset.modalMotion
      root.style.removeProperty("--modal-origin")
      madeInert.forEach((element) => element.removeAttribute("inert"))
      const active = document.activeElement
      if (previousFocus?.isConnected && (!active || active === document.body || dialog.contains(active))) {
        previousFocus.focus({ preventScroll: true })
      }
      syncInstantScroll()
    }
  }, [dialogRef, initialFocus, requestClose, returnFocusTo])

  return { closing, requestClose }
}
