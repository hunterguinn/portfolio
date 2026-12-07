import { Quotes } from "@phosphor-icons/react/dist/ssr/Quotes"
import { home } from "@/lib/content/home"
import { SectionHeader, SectionShell, SectionTitle } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { stagger } from "@/components/site/motion-content"

export function TestimonialsSection() {
  const { testimonials } = home

  return (
    <SectionShell id="testimonials">
      <SectionHeader>
        <SectionEyebrow motionId="home.testimonials.eyebrow">{testimonials.label}</SectionEyebrow>
        <SectionTitle id="testimonials" motionId="home.testimonials.heading">{testimonials.title}</SectionTitle>
      </SectionHeader>
      <ul className="grid gap-3 md:grid-cols-2">
        {testimonials.items.map((item, index) => (
          <li key={`${item.name}-${index}`} data-motion="motion-slide-scale" data-motion-id="home.testimonials.card" style={stagger(index)}>
            <div className="card-static group flex h-full flex-col justify-between gap-10 rounded-lg border p-5 md:p-6">
              <span className="card-icon inline-flex size-8 items-center justify-center self-start rounded-md bg-surface text-muted transition-colors duration-200 group-hover:text-foreground">
                <Quotes weight="regular" className="size-4" aria-hidden="true" />
              </span>
              <figure className="flex flex-col gap-6">
                <blockquote>
                  <p className="text-body font-normal text-muted transition-colors duration-200">{`“${item.quote}”`}</p>
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <span className="flex flex-col gap-0">
                    <span className="text-body font-normal">{item.name}</span>
                    <span className="text-caption font-sans font-normal normal-case text-muted">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </li>
        ))}
      </ul>
    </SectionShell>
  )
}
