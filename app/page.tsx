import { Hero } from "@/components/home/hero"
import { WorkSection } from "@/components/home/work-section"
import { AiSection } from "@/components/home/ai-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { ContactSection } from "@/components/home/contact-section"
import { HOME_SECTIONS, SiteChrome } from "@/components/site/site-chrome"

export default function HomePage() {
  return (
    <>
      <SiteChrome sections={HOME_SECTIONS} />
      <Hero />
      <div className="flex flex-col gap-28 md:gap-40 lg:gap-48">
        <WorkSection />
        <AiSection />
        <TestimonialsSection />
        <ContactSection />
      </div>
    </>
  )
}
