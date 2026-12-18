import { ScrollCue } from "@/components/site/scroll-cue"
import type { Homepage } from "@/lib/content/types"
import { MotionHeading, MotionLabel } from "@/components/site/motion-content"
import { SectionEyebrow } from "@/components/site/section-eyebrow"

export function Hero({ home, name }: { home: Homepage; name: string }) {
  return (
    <section id="intro" aria-labelledby="intro-title" data-motion-group="home.hero" className="page-band">
      <div className="page-container opening-section flex flex-col justify-center">
        <div className="grid w-full gap-10 md:grid-cols-[minmax(0,1fr)_9.375rem] md:gap-20">
          <div className="flex min-w-0 flex-col gap-12">
            <div className="flex flex-col gap-3">
              <SectionEyebrow motionId="home.hero.label" variant="portfolio">{home.eyebrow}</SectionEyebrow>
              <MotionHeading as="h1" id="intro-title" motionId="home.hero.name" className="text-hero whitespace-nowrap">
                {name}
              </MotionHeading>
              <p data-motion="motion-body" data-motion-id="home.hero.headline" className="text-body text-secondary">{home.headline}</p>
            </div>
            <dl data-motion="motion-body" data-motion-stage="details" data-motion-id="home.hero.current" className="flex flex-col gap-4">
              <dt className="text-eyebrow text-secondary">{home.current.label}</dt>
              <dd className="flex flex-col gap-1">
                <span className="text-body">{home.current.role}</span>
                <span className="text-body text-secondary">{home.current.company}</span>
                <span className="text-eyebrow normal-case text-secondary">{home.current.period}</span>
              </dd>
            </dl>
          </div>

          <dl className="flex flex-col gap-3 md:w-[9.375rem] md:shrink-0 md:pt-16">
            <dt className="text-eyebrow text-secondary"><MotionLabel text={home.toolsLabel} motionId="home.hero.tools-label" stage="tools" /></dt>
            <dd>
              <ul data-motion="motion-reveal" data-motion-id="home.hero.tools" className="flex flex-wrap gap-2">
                {home.tools.map((tool) => (
                  <li key={tool} className="tag-pill pill-hover rounded-full border px-3 py-1 text-caption text-foreground">
                    {tool}
                  </li>
                ))}
              </ul>
            </dd>
          </dl>
        </div>
        <ScrollCue href="#work" label="Continue to selected work" />
      </div>
    </section>
  )
}
