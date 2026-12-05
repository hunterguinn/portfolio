import { home } from "@/lib/content/home"
import { SectionHeader, SectionShell, SectionTitle } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { Bento } from "@/components/site/bento"

export function TestimonialsSection() {
  const { testimonials } = home
  const [feature] = testimonials.items

  return (
    <SectionShell id="testimonials">
      <SectionHeader>
        <SectionEyebrow>{testimonials.label}</SectionEyebrow>
        <SectionTitle id="testimonials">{testimonials.title}</SectionTitle>
      </SectionHeader>
      <Bento feature={feature} entries={testimonials.items.map((quote) => ({ kind: "quote", quote }))} />
    </SectionShell>
  )
}
