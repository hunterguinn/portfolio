import { Hero } from "@/components/home/hero"
import { WorkSection } from "@/components/home/work-section"
import { getHomeContent } from "@/lib/content/home-page"
import { AiSection } from "@/components/home/ai-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { ContactSection } from "@/components/home/contact-section"
import { HOME_SECTIONS, SiteChrome } from "@/components/site/site-chrome"

export default async function HomePage() {
  const content = await getHomeContent()

  return (
    <>
      <SiteChrome sections={HOME_SECTIONS} />
      <Hero headline={content.headline} />
      <WorkSection projects={content.work.projects} />
      <AiSection intro={content.ai.intro} cards={content.ai.cards} />
      <TestimonialsSection testimonials={content.testimonials} />
      <ContactSection />
    </>
  )
}
