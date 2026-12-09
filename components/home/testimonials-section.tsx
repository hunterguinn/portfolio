import { AnimatedHighlight } from "@/components/site/animated-highlight"
import { home } from "@/lib/content/home"
import { SectionHeader, SectionShell, SectionTitle } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"

export function TestimonialsSection() {
  const { testimonials } = home

  return (
    <SectionShell id="testimonials">
      <SectionHeader>
        <SectionEyebrow motionId="home.testimonials.eyebrow">{testimonials.label}</SectionEyebrow>
        <SectionTitle id="testimonials" motionId="home.testimonials.heading">{testimonials.title}</SectionTitle>
      </SectionHeader>
      <ul className="flex flex-col gap-2">
        {testimonials.items.map((item, index) => {
          const word = ["exceptional", "expertise", "faster", "leadership"][index]
          const position = item.quote.indexOf(word)
          return (
          <li key={`${item.name}-${index}`} data-motion="motion-reveal" data-motion-id="home.testimonials.card">
            <div className="card-static flex w-full h-full flex-col rounded-lg border p-5 md:p-6">
              <figure className="flex flex-col gap-6">
                <blockquote>
                  <p className="text-heading font-normal text-muted transition-colors duration-200">{`“${item.quote.slice(0, position)}`}<AnimatedHighlight>{word}</AnimatedHighlight>{`${item.quote.slice(position + word.length)}”`}</p>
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
        )})}
      </ul>
    </SectionShell>
  )
}
