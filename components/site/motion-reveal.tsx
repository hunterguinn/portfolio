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
const stageOrder = ["divider", "eyebrow", "cover", "heading", "body", "metadata", "details", "tools", "content", "actions", "caption"] as const
 type Stage = typeof stageOrder[number]
type Timeline = { anchor: number; lastStart: number; lastStage: Stage }

const phase: Record<Stage, "opening" | "heading" | "body" | "secondary"> = {
  divider: "opening",
  eyebrow: "opening",
  cover: "opening",
  heading: "heading",
  body: "body",
  metadata: "secondary",
  details: "secondary",
  tools: "secondary",
  content: "secondary",
  actions: "secondary",
  caption: "secondary",
}

function milliseconds(tokens: CSSStyleDeclaration, property: string) {
  const value = tokens.getPropertyValue(property).trim()
  return Number.parseFloat(value) * (value.endsWith("ms") ? 1 : 1000)
}

function inDocumentOrder(a: HTMLElement, b: HTMLElement) {
  const relation = a.compareDocumentPosition(b)
  if (relation & Node.DOCUMENT_POSITION_FOLLOWING) return -1
  if (relation & Node.DOCUMENT_POSITION_PRECEDING) return 1
  return 0
}

function rootBounds(root: Root) {
  const scroller = root ?? document.scrollingElement
  const top = root ? root.getBoundingClientRect().top + root.clientTop : 0
  const height = root ? root.clientHeight : window.innerHeight
  const atEnd = scroller ? scroller.scrollTop + height >= scroller.scrollHeight - 1 : false
  return { top, bottom: top + height, atEnd }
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
    const tokens = getComputedStyle(document.documentElement)
    const inset = Number.parseFloat(tokens.getPropertyValue("--motion-viewport-inset")) / 100
    const base = milliseconds(tokens, "--motion-delay")
    const stagger = milliseconds(tokens, "--motion-stagger")
    const gap = milliseconds(tokens, "--motion-stage-gap")
    const captionGap = milliseconds(tokens, "--motion-caption-delay")
    const offsets = Object.fromEntries(stageOrder.map((stage) => [stage, milliseconds(tokens, `--motion-stage-${phase[stage]}`)])) as Record<Stage, number>
    const seen = new WeakSet<HTMLElement>()
    const active = new Map<HTMLElement, { start: number; stage: Stage }>()
    const pending = new Map<HTMLElement, { root: Root; group: HTMLElement; stage: Stage }>()
    const timelines = new WeakMap<HTMLElement, Timeline>()
    const roots = new Map<Root, { position: number; jump: boolean; cleanup: () => void }>()
    let frame = 0
    let restore = Boolean(location.hash) || window.scrollY > window.innerHeight * inset
    let viewportWidth = window.innerWidth

    function clear(element: HTMLElement) {
      active.delete(element)
      element.removeAttribute("data-motion-state")
      element.style.removeProperty("--motion-start-delay")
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

    function play(element: HTMLElement, stage: Stage, start: number, now: number) {
      if (element.matches(":focus-within")) return skip(element)
      if (element.dataset.motion === "motion-mask-rise") {
        if (!mountHeadingMask(element, () => clear(element))) return skip(element)
        element.dataset.motionMasked = ""
      }
      pending.delete(element)
      seen.add(element)
      active.set(element, { start, stage })
      element.style.setProperty("--motion-start-delay", `${Math.max(0, start - now)}ms`)
      element.dataset.motionState = "play"
    }

    function flush(now: number) {
      frame = 0
      const bounds = new Map<Root, ReturnType<typeof rootBounds>>()
      for (const root of roots.keys()) bounds.set(root, rootBounds(root))
      const batches = new Map<HTMLElement, { element: HTMLElement; stage: Stage }[]>()
      const skipped: HTMLElement[] = []
      const deferred: HTMLElement[] = []

      for (const [element, { group, root, stage }] of pending) {
        const { top, bottom, atEnd } = bounds.get(root)!
        const height = bottom - top
        const rect = element.getBoundingClientRect()
        if (!rect.height || !height) continue
        const end = stage === "divider" ? rect.top + 1 : rect.bottom
        const visible = Math.min(end, bottom) - Math.max(rect.top, top)
        if (end <= top || (restore && !root && visible > 0)) {
          skipped.push(element)
          continue
        }
        if (visible <= 0 || (!atEnd && (rect.top > bottom - height * inset || visible < Math.min((end - rect.top) / 2, height * inset)))) continue
        const batch = batches.get(group) ?? []
        batch.push({ element, stage })
        batches.set(group, batch)
      }

      for (const [element, { start, stage }] of active) {
        const root = element.closest<HTMLElement>(rootSelector)
        const view = bounds.get(root)
        if (!view) continue
        const rect = element.getBoundingClientRect()
        const end = stage === "divider" ? rect.top + 1 : rect.bottom
        if ((restore && !root) || end <= view.top || (roots.get(root)?.jump && rect.top >= view.bottom)) skipped.push(element)
        else if (now < start && rect.top >= view.bottom) deferred.push(element)
      }
      skipped.forEach(skip)
      for (const element of deferred) {
        clear(element)
        seen.delete(element)
        register(element)
      }
      restore = false
      for (const entry of roots.values()) entry.jump = false

      for (const [group, members] of [...batches].sort(([a], [b]) => inDocumentOrder(a, b))) {
        members.sort((a, b) => stageOrder.indexOf(a.stage) - stageOrder.indexOf(b.stage) || inDocumentOrder(a.element, b.element))
        const firstStage = members[0].stage
        let timeline = timelines.get(group)
        if (!timeline || timeline.lastStart < now) {
          let firstStart = now + base
          const root = group.closest(rootSelector)
          let parent = group.parentElement?.closest<HTMLElement>(groupSelector)
          while (parent && parent.closest(rootSelector) === root) {
            const parentTimeline = timelines.get(parent)
            if (parentTimeline && parentTimeline.lastStart >= now) {
              const separation = firstStage === "caption" ? captionGap : Math.max(gap, offsets[firstStage] - offsets[parentTimeline.lastStage])
              firstStart = Math.max(firstStart, parentTimeline.lastStart + separation)
            }
            parent = parent.parentElement?.closest<HTMLElement>(groupSelector)
          }
          timeline = { anchor: firstStart - offsets[firstStage], lastStart: -Infinity, lastStage: firstStage }
          timelines.set(group, timeline)
        }
        // Schedule only eligible members; later viewport entries append without retiming existing entrances.
        for (const { element, stage } of members) {
          const separation = stage === timeline.lastStage ? stagger : stage === "caption" ? captionGap : gap
          const start = Math.max(now, timeline.anchor + offsets[stage], timeline.lastStart + separation)
          timeline.lastStage = stage
          timeline.lastStart = start
          play(element, stage, start, now)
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
        if (pending.size || active.size) schedule()
      }
      const entry = { position: position(), jump: false, cleanup: () => scroller.removeEventListener("scroll", onScroll) }
      roots.set(root, entry)
      scroller.addEventListener("scroll", onScroll, { passive: true })
    }

    function register(element: HTMLElement) {
      if (seen.has(element) || pending.has(element)) return
      const authored = element.dataset.motionStage as Stage | undefined
      const stage = authored && stageOrder.includes(authored) ? authored : element.hasAttribute("data-motion-caption") ? "caption" : stages[element.dataset.motion as keyof typeof stages]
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
      for (const element of [...pending.keys(), ...active.keys()]) if (!element.isConnected) skip(element)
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
      if (preference.matches) [...pending.keys(), ...active.keys()].forEach(skip)
    }
    const onRestore = () => { restore = true; schedule() }
    const onPageShow = (event: PageTransitionEvent) => { if (event.persisted) onRestore() }
    const clearMasks = () => {
      for (const element of active.keys()) if (element.hasAttribute("data-motion-masked")) clear(element)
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
      ;[...pending.keys(), ...active.keys()].forEach(clear)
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
