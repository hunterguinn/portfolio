"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import elsyAvatar from "@/assets/testimonials/elsy-avatar.webp"
import hunterAvatar from "@/assets/testimonials/hunter-avatar.webp"
import natashaAvatar from "@/assets/testimonials/natasha-avatar.webp"
import nateAvatar from "@/assets/testimonials/nate-avatar.webp"
import type { Homepage } from "@/lib/content/types"

const testimonialAvatars = {
  elsy: elsyAvatar,
  nate: nateAvatar,
  natasha: natashaAvatar,
  hunter: hunterAvatar,
}

type Testimonial = Homepage["testimonials"]["items"][number]

/**
 * A scroll-snapping row of testimonials. The one card that is fully in view gets primary text,
 * so two quotes are never primary at once. On phones it shows one card at a time and advances
 * itself; the active dot fills over each dwell, and any swipe or tap stops the autoplay for good.
 */
export function TestimonialCarousel({ items, label }: { items: Testimonial[]; label: string }) {
  const trackRef = useRef<HTMLUListElement>(null)
  const sectionVisible = useRef(false)
  const [current, setCurrent] = useState(0)
  const [inView, setInView] = useState<number | null>(0)
  const [autoplay, setAutoplay] = useState(false)
  const [running, setRunning] = useState(false)

  const cards = () => Array.from(trackRef.current?.children ?? []) as HTMLElement[]

  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const box = track.getBoundingClientRect()
    const start = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0
    let nearest = 0
    let nearestDistance = Infinity
    let full: number | null = null
    cards().forEach((card, index) => {
      const rect = card.getBoundingClientRect()
      const distance = Math.abs(rect.left - (box.left + start))
      if (distance < nearestDistance) {
        nearestDistance = distance
        nearest = index
      }
      if (full === null && rect.left >= box.left - 1 && rect.right <= box.right + 1) full = index
    })
    setCurrent(nearest)
    setInView(full)
  }, [])

  const goTo = useCallback((index: number) => {
    const track = trackRef.current
    const card = cards()[index]
    if (!track || !card) return
    const start = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    track.scrollTo({ left: card.offsetLeft - start, behavior: reduce ? "auto" : "smooth" })
  }, [])

  // Autoplay only on phones, only with motion allowed.
  useEffect(() => {
    const phone = window.matchMedia("(max-width: 47.99rem)")
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setAutoplay(phone.matches && !reduce.matches)
    update()
    phone.addEventListener("change", update)
    reduce.addEventListener("change", update)
    return () => {
      phone.removeEventListener("change", update)
      reduce.removeEventListener("change", update)
    }
  }, [])

  // The timer runs only while the row is on screen and the tab is visible.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const sync = () => setRunning(sectionVisible.current && document.visibilityState === "visible")
    const observer = new IntersectionObserver(([entry]) => {
      sectionVisible.current = entry.isIntersecting
      sync()
    }, { threshold: 0.5 })
    observer.observe(track)
    document.addEventListener("visibilitychange", sync)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", sync)
    }
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    measure()
    track.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [measure])

  const stop = () => setAutoplay(false)

  return (
    <div className="flex flex-col gap-2">
      <ul
        ref={trackRef}
        className="testimonial-track"
        tabIndex={0}
        aria-label={label}
        onPointerDown={stop}
        onWheel={(event) => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) stop() }}
      >
        {items.map((item, index) => (
          <li
            key={`${item.name}-${index}`}
            className="testimonial-slide"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${items.length}`}
          >
            <div className="card-static flex h-full w-full flex-col justify-between gap-8 rounded-lg border p-5 md:p-6">
              <blockquote>
                <p
                  className="text-heading transition-colors duration-(--motion-feedback)"
                  data-active={inView === index ? "true" : undefined}
                >
                  “{item.quote}”
                </p>
              </blockquote>
              <div className="flex items-center gap-3 text-secondary">
                {item.avatar ? (
                  <Image
                    src={testimonialAvatars[item.avatar]}
                    alt=""
                    aria-hidden="true"
                    width={36}
                    height={36}
                    sizes="36px"
                    className="size-9 shrink-0 rounded-full object-cover grayscale"
                  />
                ) : null}
                <div className="flex flex-col gap-0">
                  <span className="text-body text-foreground">{item.name}</span>
                  <span className="text-caption font-sans normal-case">{item.role}</span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <nav aria-label={`${label} slides`} className="carousel-dots carousel-dots-inline">
        {items.map((item, index) => (
          <button
            key={`${item.name}-dot`}
            type="button"
            className="carousel-dot"
            aria-label={`Show testimonial ${index + 1}: ${item.name}`}
            aria-current={current === index ? "true" : undefined}
            onClick={() => {
              stop()
              goTo(index)
            }}
          >
            {autoplay && current === index ? (
              <span
                key={`fill-${index}`}
                className="carousel-dot-fill"
                data-paused={running ? undefined : "true"}
                onAnimationEnd={() => goTo((index + 1) % items.length)}
              />
            ) : null}
          </button>
        ))}
      </nav>
    </div>
  )
}
