import { Quotes } from "@phosphor-icons/react/dist/ssr/Quotes"
import { AnimatedHighlight } from "@/components/site/animated-highlight"
import { SectionHeader, SectionShell, SectionTitle } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import type { Testimonial } from "@/lib/content/types"

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: { label: string; title: string; items: Testimonial[] }
}) {
  return (
    <SectionShell id="testimonials">
      <SectionHeader>
        <SectionEyebrow motionId="home.testimonials.eyebrow">{testimonials.label}</SectionEyebrow>
        <SectionTitle id="testimonials" motionId="home.testimonials.heading">{testimonials.title}</SectionTitle>
      </SectionHeader>
      <ul className="grid gap-2">
        {testimonials.items.map((item, index) => {
          const highlight = item.highlight ?? ""
          const position = highlight ? item.quote.indexOf(highlight) : -1
          return (
            <li key={`${item.name}-${index}`} data-motion="motion-reveal" data-motion-id="home.testimonials.card">
              <div className="card-static flex h-full w-full flex-col rounded-lg border p-5 md:p-6">
                <figure className="flex flex-col gap-6 text-[color:color-mix(in_srgb,var(--muted)_74%,var(--foreground))]">
                  <span className="project-card-icon inline-flex size-9 items-center justify-center self-start rounded-icon bg-blue/16 text-blue">
                    <Quotes weight="regular" className="size-4" aria-hidden="true" />
                  </span>
                  <blockquote>
                    <p className="text-body transition-colors duration-200">
                      “
                      {position >= 0 ? (
                        <>
                          {item.quote.slice(0, position)}
                          <AnimatedHighlight>{highlight}</AnimatedHighlight>
                          {item.quote.slice(position + highlight.length)}
                        </>
                      ) : item.quote}
                      ”
                    </p>
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    <span className="flex flex-col gap-0">
                      <span className="text-body text-foreground">{item.name}</span>
                      <span className="text-caption font-sans normal-case">{item.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </div>
            </li>
          )
        })}
      </ul>
    </SectionShell>
  )
}
