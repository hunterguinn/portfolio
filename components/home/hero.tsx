import Link from "next/link"
import { CaretDown } from "@phosphor-icons/react/dist/ssr/CaretDown"
import { home } from "@/lib/content/home"
import { site } from "@/lib/content/site"
import { MotionHighlight, stagger } from "@/components/site/motion-content"
import type { CSSProperties } from "react"

const portfolioLabel = "Portfolio / 2027"

export function Hero() {
  return (
    <section id="intro" aria-labelledby="intro-title" className="page-band">
      <div className="page-container opening-section flex flex-col justify-center">
        <div className="grid w-full gap-10 md:grid-cols-[minmax(0,1fr)_9.375rem] md:gap-20">
          <div className="flex min-w-0 flex-col gap-12">
            <div className="flex flex-col gap-4">
              <p className="text-eyebrow text-muted">
                <span data-motion="motion-typewriter" data-motion-id="home.hero.label" data-motion-trigger="intro" style={{ "--motion-characters": portfolioLabel.length } as CSSProperties}>
                  {portfolioLabel}
                </span>
              </p>
              <h1 id="intro-title" data-motion="motion-mask-rise" data-motion-id="home.hero.name" data-motion-trigger="intro" className="text-hero whitespace-nowrap">
                {site.name}
              </h1>
              <p data-motion="motion-slide-up" data-motion-id="home.hero.headline" data-motion-trigger="intro" className="text-body text-muted">
                <MotionHighlight text={home.headline} phrase="simplify complexity" motionId="home.hero.highlight" part />
              </p>
            </div>
            <dl data-motion="motion-stagger" data-motion-id="home.hero.current" data-motion-trigger="intro" className="flex flex-col gap-2">
              <dt data-motion-part="motion-fade" data-motion-id="home.hero.current-label" className="text-eyebrow text-muted">Currently</dt>
              <dd className="flex flex-col gap-1">
                <span data-motion-part="motion-slide-up" data-motion-id="home.hero.role" className="text-body">{home.current.role}</span>
                <span data-motion-part="motion-slide-up" data-motion-id="home.hero.company" style={stagger(1)} className="text-body text-muted">{home.current.company}</span>
              </dd>
              <dd data-motion-part="motion-fade" data-motion-id="home.hero.period" style={stagger(2)} className="text-eyebrow normal-case text-muted">{home.current.period}</dd>
            </dl>
          </div>

          <dl data-motion="motion-stagger" data-motion-id="home.hero.tools" data-motion-trigger="intro" className="flex flex-col gap-3 md:w-[9.375rem] md:shrink-0 md:pt-16">
            <dt data-motion-part="motion-fade" data-motion-id="home.hero.tools-label" className="text-eyebrow text-muted">Tools</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {home.stack.map((tool, index) => (
                  <li key={tool.name} data-motion-part="motion-slide-scale" data-motion-id="home.hero.tool" style={stagger(index)} className="tag-pill pill-hover rounded-full border px-3 py-1 text-caption text-muted">
                    {tool.name}
                  </li>
                ))}
              </ul>
            </dd>
          </dl>
        </div>
        <Link
          href="#work"
          aria-label="Continue to selected work"
          data-motion="motion-fade"
          data-motion-id="home.hero.scroll-cue"
          data-motion-trigger="intro"
          className="opening-caret absolute left-1/2 -translate-x-1/2 flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          <CaretDown weight="regular" className="size-5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
