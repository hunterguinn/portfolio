import Link from "next/link"
import { CaretDown } from "@phosphor-icons/react/dist/ssr/CaretDown"
import { home } from "@/lib/content/home"
import { site } from "@/lib/content/site"
import { MotionHeading, MotionLabel } from "@/components/site/motion-content"

const portfolioLabel = "Portfolio / 2027"

export function Hero() {
  return (
    <section id="intro" aria-labelledby="intro-title" data-motion-group="home.hero" className="page-band">
      <div className="page-container opening-section flex flex-col justify-center">
        <div className="grid w-full gap-10 md:grid-cols-[minmax(0,1fr)_9.375rem] md:gap-20">
          <div className="flex min-w-0 flex-col gap-12">
            <div className="flex flex-col gap-4">
              <p className="text-eyebrow text-muted">
                <MotionLabel text={portfolioLabel} motionId="home.hero.label" />
              </p>
              <MotionHeading as="h1" id="intro-title" motionId="home.hero.name" className="text-hero whitespace-nowrap">
                {site.name}
              </MotionHeading>
              <p data-motion="motion-body" data-motion-id="home.hero.headline" className="text-body text-muted">{home.headline}</p>
            </div>
            <dl className="flex flex-col gap-2">
              <dt className="text-eyebrow text-muted"><MotionLabel text="Currently" motionId="home.hero.current-label" stage="metadata" /></dt>
              <dd data-motion="motion-body" data-motion-stage="details" data-motion-id="home.hero.current" className="flex flex-col gap-1">
                <span className="text-body">{home.current.role}</span>
                <span className="text-body text-muted">{home.current.company}</span>
              </dd>
              <dd data-motion="motion-body" data-motion-stage="details" data-motion-id="home.hero.period" className="text-eyebrow normal-case text-muted">{home.current.period}</dd>
            </dl>
          </div>

          <dl className="flex flex-col gap-3 md:w-[9.375rem] md:shrink-0 md:pt-16">
            <dt className="text-eyebrow text-muted"><MotionLabel text="Tools" motionId="home.hero.tools-label" stage="tools" /></dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {home.stack.map((tool) => (
                  <li key={tool.name} data-motion="motion-card" data-motion-size="large" data-motion-id="home.hero.tool" className="tag-pill pill-hover rounded-full border px-3 py-1 text-caption text-muted">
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
          className="opening-caret absolute left-1/2 -translate-x-1/2 flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          <CaretDown weight="regular" className="size-5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
