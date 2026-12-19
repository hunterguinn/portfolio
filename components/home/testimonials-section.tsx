import { SectionHeader, SectionShell } from "@/components/site/section-shell"
import { TestimonialCarousel } from "@/components/home/testimonial-carousel"
import type { Homepage } from "@/lib/content/types"

export function TestimonialsSection({ testimonials }: { testimonials: Homepage["testimonials"] }) {
  return (
    <SectionShell id="testimonials">
      <SectionHeader id="testimonials" scope="home.testimonials" label={testimonials.label} title={testimonials.title} />
      <div data-motion="motion-reveal" data-motion-id="home.testimonials.carousel">
        <TestimonialCarousel items={testimonials.items} label={testimonials.title} />
      </div>
    </SectionShell>
  )
}
