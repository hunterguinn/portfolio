"use client"

import { useCallback, useEffect, useLayoutEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { milliseconds } from "@/lib/motion"

export type CarouselItem = { href: string; label: string }

// Gesture thresholds: a drag commits past either distance or flick speed.
const DRAG_START = 8
const DRAG_COMMIT = 200
const FLICK_SPEED = 1.2
const FLICK_MIN = 80
const FLICK_WINDOW = 100
const EDGE_RESISTANCE = 0.3
/** Touches that start this close to a side edge are left to the browser, so iPhone back/forward swipes still work. */
const SYSTEM_EDGE = 28
// Trackpad swipes: horizontal travel needed, and the quiet time that ends a gesture.
const WHEEL_COMMIT = 200
const WHEEL_IDLE = 140
// After a swipe changes page, its momentum keeps arriving on the next page. Wheel input stays
// ignored until the trackpad has been quiet this long, so one swipe moves one page.
const WHEEL_SETTLE = 400

// Kept at module level so the lock outlives the page that set it.
const wheelLock = { locked: false, timer: 0 }
function holdWheelLock() {
  wheelLock.locked = true
  window.clearTimeout(wheelLock.timer)
  wheelLock.timer = window.setTimeout(() => { wheelLock.locked = false }, WHEEL_SETTLE)
}
// The page that is arriving reads its slide direction from here.
const DIRECTION_KEY = "carousel-direction"

const pageSelector = "[data-carousel-page]"
const fieldSelector = 'input, textarea, select, [contenteditable="true"], [role="slider"]'

function scrollsHorizontally(target: Element) {
  for (let node: Element | null = target; node && node !== document.body; node = node.parentElement) {
    if (node.scrollWidth > node.clientWidth && !["visible", "clip", "hidden"].includes(getComputedStyle(node).overflowX)) return true
  }
  return false
}

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Moves between sibling pages (articles or projects) with the dots island, the arrow keys,
 * click-hold-drag, touch swipes and two-finger trackpad swipes. The page content follows the
 * gesture, springs back short of the threshold, and slides across when it commits.
 */
export function PageCarousel({ items, index, label, noun }: {
  items: CarouselItem[]
  index: number
  /** Accessible name of the island, such as "Articles". */
  label: string
  /** Singular noun for each dot's name, such as "Article". */
  noun: string
}) {
  const router = useRouter()
  const busy = useRef(false)

  const page = () => document.querySelector<HTMLElement>(pageSelector)

  const setDrag = (offset: number | null) => {
    const element = page()
    if (!element) return
    if (offset === null) element.style.removeProperty("--carousel-drag")
    else element.style.setProperty("--carousel-drag", `${offset}px`)
  }

  const goTo = useCallback((target: number) => {
    const element = page()
    if (busy.current || target === index || target < 0 || target >= items.length) {
      element?.style.removeProperty("--carousel-drag")
      return
    }
    busy.current = true
    const direction = target > index ? 1 : -1
    const href = items[target].href
    if (!element || reducedMotion()) {
      router.replace(href)
      return
    }
    sessionStorage.setItem(DIRECTION_KEY, String(direction))
    element.style.setProperty("--carousel-direction", String(direction))
    element.dataset.phase = "out"
    const tokens = getComputedStyle(document.documentElement)
    window.setTimeout(() => router.replace(href), milliseconds(tokens, "--motion-carousel-out"))
  }, [index, items, router])

  useEffect(() => {
    items.forEach((item, itemIndex) => itemIndex !== index && router.prefetch(item.href))
  }, [items, index, router])

  // The arriving page slides in from the side it was asked for.
  useLayoutEffect(() => {
    const direction = Number(sessionStorage.getItem(DIRECTION_KEY))
    sessionStorage.removeItem(DIRECTION_KEY)
    const element = page()
    if (!element) return
    delete element.dataset.phase
    element.style.removeProperty("--carousel-drag")
    if (direction !== 1 && direction !== -1) return
    element.style.setProperty("--carousel-direction", String(direction))
    element.dataset.phase = "in"
    const tokens = getComputedStyle(document.documentElement)
    const timer = window.setTimeout(() => {
      if (element.dataset.phase === "in") delete element.dataset.phase
    }, milliseconds(tokens, reducedMotion() ? "--motion-carousel-reduced" : "--motion-carousel-in"))
    return () => window.clearTimeout(timer)
  }, [])

  // Arrow keys, unless a field, slider or dialog has them.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
      if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
      const target = event.target instanceof Element ? event.target : null
      if (target?.closest(`${fieldSelector}, [role="dialog"]`) || document.querySelector('[aria-modal="true"]')) return
      event.preventDefault()
      goTo(index + (event.key === "ArrowRight" ? 1 : -1))
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [goTo, index])

  // Two-finger trackpad swipes follow the fingers like a drag: past the threshold they
  // change page (once per gesture, ignoring its momentum tail), otherwise they spring back.
  useEffect(() => {
    let travel = 0
    let idle = 0
    const settle = () => {
      const element = page()
      if (element) delete element.dataset.dragging
      if (!wheelLock.locked) setDrag(null)
      travel = 0
    }
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      const target = event.target instanceof Element ? event.target : null
      if (!target?.closest(pageSelector) || scrollsHorizontally(target) || document.querySelector('[aria-modal="true"]')) return
      event.preventDefault()
      if (wheelLock.locked || busy.current) {
        holdWheelLock()
        return
      }
      window.clearTimeout(idle)
      idle = window.setTimeout(settle, WHEEL_IDLE)
      travel -= event.deltaX * (event.deltaMode === 1 ? 16 : 1)
      const element = page()
      if (Math.abs(travel) >= WHEEL_COMMIT) {
        const step = travel < 0 ? 1 : -1
        holdWheelLock()
        travel = 0
        if (element) delete element.dataset.dragging
        goTo(index + step)
        return
      }
      if (!element || reducedMotion()) return
      const atEdge = (travel > 0 && index === 0) || (travel < 0 && index === items.length - 1)
      element.dataset.dragging = ""
      setDrag(atEdge ? travel * EDGE_RESISTANCE : travel)
    }
    window.addEventListener("wheel", onWheel, { passive: false })
    return () => {
      window.removeEventListener("wheel", onWheel)
      window.clearTimeout(idle)
    }
  }, [goTo, index, items.length])

  // Click-hold-drag on desktop and swipe on touch share one pointer gesture.
  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const element = page()
      const target = event.target instanceof Element ? event.target : null
      if (!element || !target || !element.contains(target) || busy.current) return
      if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return
      if (target.closest(fieldSelector) || scrollsHorizontally(target)) return
      if (event.pointerType !== "mouse" && (event.clientX < SYSTEM_EDGE || event.clientX > window.innerWidth - SYSTEM_EDGE)) return
      const startX = event.clientX
      const startY = event.clientY
      const samples: [number, number][] = [[performance.now(), startX]]
      const pointerId = event.pointerId
      let dragging = false

      const move = (moveEvent: PointerEvent) => {
        if (moveEvent.pointerId !== pointerId) return
        const dx = moveEvent.clientX - startX
        const dy = moveEvent.clientY - startY
        const now = performance.now()
        samples.push([now, moveEvent.clientX])
        while (samples.length > 2 && now - samples[0][0] > FLICK_WINDOW) samples.shift()
        if (!dragging) {
          if (Math.abs(dy) > DRAG_START && Math.abs(dy) > Math.abs(dx)) return end()
          if (Math.abs(dx) <= DRAG_START) return
          dragging = true
          element.dataset.dragging = ""
          window.getSelection()?.removeAllRanges()
          try { element.setPointerCapture(pointerId) } catch {}
        }
        const atEdge = (dx > 0 && index === 0) || (dx < 0 && index === items.length - 1)
        if (!reducedMotion()) setDrag(atEdge ? dx * EDGE_RESISTANCE : dx)
      }
      const up = (upEvent: PointerEvent) => {
        if (upEvent.pointerId !== pointerId) return
        const wasDragging = dragging
        end()
        if (!wasDragging) return
        // Swallow the click that ends a drag so links and controls under the pointer stay put.
        const swallow = (click: MouseEvent) => { click.preventDefault(); click.stopPropagation() }
        window.addEventListener("click", swallow, { capture: true, once: true })
        window.setTimeout(() => window.removeEventListener("click", swallow, true), 0)
        const dx = upEvent.clientX - startX
        // Flick speed uses only recent movement, so a pause before letting go cancels it.
        const [sampleTime, sampleX] = samples[0]
        const speed = (upEvent.clientX - sampleX) / Math.max(1, performance.now() - sampleTime)
        const flick = Math.abs(dx) >= FLICK_MIN ? speed : 0
        const step = dx <= -DRAG_COMMIT || flick <= -FLICK_SPEED ? 1 : dx >= DRAG_COMMIT || flick >= FLICK_SPEED ? -1 : 0
        if (step) goTo(index + step)
        else setDrag(null)
      }
      const cancel = (cancelEvent: PointerEvent) => {
        if (cancelEvent.pointerId !== pointerId) return
        end()
        setDrag(null)
      }
      function end() {
        delete element!.dataset.dragging
        window.removeEventListener("pointermove", move)
        window.removeEventListener("pointerup", up)
        window.removeEventListener("pointercancel", cancel)
      }
      window.addEventListener("pointermove", move)
      window.addEventListener("pointerup", up)
      window.addEventListener("pointercancel", cancel)
    }
    const onDragStart = (event: DragEvent) => {
      if (event.target instanceof Node && page()?.contains(event.target)) event.preventDefault()
    }
    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("dragstart", onDragStart)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("dragstart", onDragStart)
    }
  }, [goTo, index, items.length])

  return (
    <nav aria-label={label} className="carousel-dots">
      {items.map((item, itemIndex) => (
        <button
          key={item.href}
          type="button"
          className="carousel-dot"
          aria-label={`${noun} ${itemIndex + 1} of ${items.length}: ${item.label}`}
          aria-current={itemIndex === index ? "true" : undefined}
          onClick={() => goTo(itemIndex)}
        />
      ))}
    </nav>
  )
}
