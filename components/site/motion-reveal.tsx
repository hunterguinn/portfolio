"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

const target = "[data-motion]"
const groupSelector = "[data-motion-group]"
const rootSelector = "[data-motion-root]"
type Root = HTMLElement | null

const stages = {
  "motion-line-draw": "divider",
  "motion-typewriter": "eyebrow",
  "motion-mask-rise": "heading",
  "motion-body": "body",
  "motion-card": "content",
  "motion-media-curtain": "content",
} as const
const stageOrder = ["divider", "eyebrow", "heading", "body", "content", "caption"] as const
type Stage = typeof stageOrder[number]

function rootBounds(root: Root) {
  if (!root) return { top: 0, bottom: window.innerHeight }
  const top = root.getBoundingClientRect().top + root.clientTop
  return { top, bottom: top + root.clientHeight }
}

function mountHeadingMask(heading: HTMLElement, onComplete: () => void) {
  const source = heading.querySelector<HTMLElement>(":scope > [data-motion-source]")
  const overlay = heading.querySelector<HTMLElement>(":scope > [data-motion-overlay]")
  if (!source || !overlay) return false

  const { top, height } = heading.getBoundingClientRect()
  const range = document.createRange()
  range.selectNodeContents(source)
  const centers = Array.from(range.getClientRects(), (rect) => rect.top + rect.height / 2 - top).sort((a, b) => a - b)
  const lineHeight = Number.parseFloat(getComputedStyle(heading).lineHeight) || height
  const lines = centers.filter((center, index) => !index || center - centers[index - 1] > lineHeight / 2)
  if (!lines.length) return false

  // The semantic source keeps native wrapping; stationary windows clip inert copies.
  const cuts = [0, ...lines.slice(1).map((center, index) => (lines[index] + center) / 2), height]
  const fragment = document.createDocumentFragment()
  for (let index = 0; index < lines.length; index++) {
    const mask = document.createElement("span")
    mask.className = "motion-heading-mask"
    mask.style.setProperty("--mask-top", `${cuts[index]}px`)
    mask.style.setProperty("--mask-height", `${cuts[index + 1] - cuts[index]}px`)
    mask.style.setProperty("--mask-index", String(index))

    const line = document.createElement("span")
    line.className = "motion-heading-line"
    const copy = source.cloneNode(true) as HTMLElement
    copy.removeAttribute("data-motion-source")
    copy.className = "motion-heading-copy"
    copy.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"))
    line.append(copy)
    mask.append(line)
    fragment.append(mask)
    if (index === lines.length - 1) line.addEventListener("animationend", onComplete, { once: true })
  }

  overlay.replaceChildren(fragment)
  return true
}

export function MotionReveal() {
  const pathname = usePathname()

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const inset = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--motion-viewport-inset")) / 100
    const seen = new WeakSet<HTMLElement>()
    const active = new Set<HTMLElement>()
    const pending = new Map<HTMLElement, { root: Root; group: HTMLElement; stage: Stage }>()
    const roots = new Map<Root, { position: number; jump: boolean; cleanup: () => void }>()
    let frame = 0
    let restore = Boolean(location.hash) || window.scrollY > window.innerHeight * inset
    let viewportWidth = window.innerWidth

    function clear(element: HTMLElement) {
      active.delete(element)
      element.removeAttribute("data-motion-state")
      element.style.removeProperty("--motion-group-offset")
      element.style.removeProperty("--motion-index")
      if (element.hasAttribute("data-motion-masked")) {
        element.removeAttribute("data-motion-masked")
        element.querySelector(":scope > [data-motion-overlay]")?.replaceChildren()
      }
    }

    function skip(element: HTMLElement) {
      pending.delete(element)
      seen.add(element)
      clear(element)
    }

    function play(element: HTMLElement, offset: string, index: number) {
      if (element.matches(":focus-within")) return skip(element)
      if (element.dataset.motion === "motion-mask-rise") {
        if (!mountHeadingMask(element, () => clear(element))) return skip(element)
        element.dataset.motionMasked = ""
      }
      pending.delete(element)
      seen.add(element)
      active.add(element)
      element.style.setProperty("--motion-group-offset", offset)
      element.style.setProperty("--motion-index", String(index))
      element.dataset.motionState = "play"
    }

    function flush() {
      frame = 0
      const bounds = new Map<Root, ReturnType<typeof rootBounds>>()
      for (const root of roots.keys()) bounds.set(root, rootBounds(root))
      const batches = new Map<HTMLElement, { element: HTMLElement; stage: Stage; ready: boolean }[]>()
      const skipped: HTMLElement[] = []

      for (const [element, { group, root, stage }] of pending) {
        const { top, bottom } = bounds.get(root)!
        const height = bottom - top
        const rect = element.getBoundingClientRect()
        if (!rect.height || !height) continue
        const end = stage === "divider" ? rect.top + 1 : rect.bottom
        const visible = Math.min(end, bottom) - Math.max(rect.top, top)
        if (end <= top || (restore && !root && visible > 0)) {
          skipped.push(element)
          continue
        }
        if (visible <= 0) continue
        const ready = rect.top <= bottom - height * inset && visible >= Math.min((end - rect.top) / 2, height * inset)
        if (!batches.has(group)) batches.set(group, [])
        batches.get(group)!.push({ element, stage, ready })
      }

      for (const element of active) {
        const root = element.closest<HTMLElement>(rootSelector)
        const view = bounds.get(root)
        if (!view) continue
        if (restore && !root) skipped.push(element)
        else if (roots.get(root)?.jump) {
          const rect = element.getBoundingClientRect()
          if (rect.bottom <= view.top || rect.top >= view.bottom) skipped.push(element)
        }
      }
      skipped.forEach(skip)
      restore = false
      for (const entry of roots.values()) entry.jump = false

      for (const members of batches.values()) {
        if (!members.some(({ ready }) => ready)) continue
        members.sort((a, b) => a.element.compareDocumentPosition(b.element) & Node.DOCUMENT_POSITION_PRECEDING ? 1 : -1)
        const present = new Set(members.map(({ stage }) => stage))
        const offsets = new Map<Stage, string>()
        const intervals = ["0ms"]
        stageOrder.forEach((stage, index) => {
          if (!present.has(stage)) return
          if (stage === "caption") intervals.push("var(--motion-caption-delay)")
          else if (offsets.size) intervals.push(`var(--motion-stage-${stage}) - var(--motion-stage-${stageOrder[index - 1]})`)
          offsets.set(stage, `calc(${intervals.join(" + ")})`)
        })
        let contentIndex = 0
        const lastContentIndex = Math.max(0, members.filter(({ stage }) => stage === "content").length - 1)
        for (const { element, stage } of members) {
          const index = stage === "content" ? contentIndex++ : stage === "caption" ? lastContentIndex : 0
          play(element, offsets.get(stage)!, index)
        }
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(flush)
    }

    function watch(root: Root) {
      if (roots.has(root)) return
      const scroller = root ?? window
      const position = () => root ? root.scrollTop : window.scrollY
      const onScroll = () => {
        const next = position()
        if (Math.abs(next - entry.position) > (root?.clientHeight ?? window.innerHeight) / 2) entry.jump = true
        entry.position = next
        if (pending.size || (entry.jump && active.size)) schedule()
      }
      const entry = { position: position(), jump: false, cleanup: () => scroller.removeEventListener("scroll", onScroll) }
      roots.set(root, entry)
      scroller.addEventListener("scroll", onScroll, { passive: true })
    }

    function register(element: HTMLElement) {
      if (seen.has(element) || pending.has(element)) return
      const stage = element.hasAttribute("data-motion-caption") ? "caption" : stages[element.dataset.motion as keyof typeof stages]
      if (!stage) return
      if (preference.matches || element.parentElement?.closest('[data-motion="motion-card"], [data-motion="motion-media-curtain"]')) {
        seen.add(element)
        return
      }
      const root = element.closest<HTMLElement>(rootSelector)
      const group = element.closest<HTMLElement>(groupSelector) ?? element
      watch(root)
      pending.set(element, { root, group, stage })
      element.dataset.motionState = "pending"
    }

    function collect(node: ParentNode) {
      if (node instanceof HTMLElement && node.matches(target)) register(node)
      node.querySelectorAll<HTMLElement>(target).forEach(register)
    }

    const mounts = new MutationObserver((records) => {
      let changed = false
      for (const record of records) {
        if (record.target instanceof HTMLElement && record.target.closest("[data-motion-overlay]")) continue
        changed = true
        record.addedNodes.forEach((node) => { if (node instanceof HTMLElement) collect(node) })
      }
      if (!changed) return
      for (const element of [...pending.keys(), ...active]) if (!element.isConnected) skip(element)
      for (const [root, entry] of roots) {
        if (!root || root.isConnected) continue
        entry.cleanup()
        roots.delete(root)
      }
      schedule()
    })
    const showOnFocus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return
      let element = event.target.closest<HTMLElement>(target)
      while (element) {
        if (element.hasAttribute("data-motion-state") && element.dataset.motion !== "motion-line-draw") skip(element)
        element = element.parentElement?.closest<HTMLElement>(target) ?? null
      }
    }
    const onPreference = () => {
      if (preference.matches) [...pending.keys(), ...active].forEach(skip)
    }
    const onRestore = () => { restore = true; schedule() }
    const onPageShow = (event: PageTransitionEvent) => { if (event.persisted) onRestore() }
    const clearMasks = () => {
      for (const element of active) if (element.hasAttribute("data-motion-masked")) clear(element)
    }
    const onResize = () => {
      if (window.innerWidth !== viewportWidth) {
        clearMasks()
        viewportWidth = window.innerWidth
      }
      schedule()
    }
    const onEnd = (event: AnimationEvent) => {
      const element = event.target
      if (!(element instanceof HTMLElement) || event.pseudoElement) return
      if (event.animationName === "motion-media-inner" || event.animationName === "motion-typewriter") {
        const owner = element.closest<HTMLElement>(target)
        if (owner && active.has(owner)) clear(owner)
      } else if (active.has(element)) {
        // Keep the image animation alive after the frame has finished opening.
        if (event.animationName === "motion-media-curtain" && element.querySelector('[data-motion-part="media-inner"]')) return
        clear(element)
      }
    }
    const layout = new ResizeObserver(schedule)
    collect(document)
    layout.observe(document.body)
    schedule()
    mounts.observe(document.body, { childList: true, subtree: true })
    window.addEventListener("resize", onResize)
    window.addEventListener("hashchange", onRestore)
    window.addEventListener("pageshow", onPageShow)
    document.fonts.addEventListener("loadingdone", clearMasks)
    document.addEventListener("focusin", showOnFocus)
    document.addEventListener("animationend", onEnd)
    preference.addEventListener("change", onPreference)

    return () => {
      mounts.disconnect()
      layout.disconnect()
      cancelAnimationFrame(frame)
      roots.forEach(({ cleanup }) => cleanup())
      ;[...pending.keys(), ...active].forEach(clear)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("hashchange", onRestore)
      window.removeEventListener("pageshow", onPageShow)
      document.fonts.removeEventListener("loadingdone", clearMasks)
      document.removeEventListener("focusin", showOnFocus)
      document.removeEventListener("animationend", onEnd)
      preference.removeEventListener("change", onPreference)
    }
  }, [pathname])

  return null
}
