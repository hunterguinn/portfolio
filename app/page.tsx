import { Hero } from "@/components/home/hero"
import { WorkSection } from "@/components/home/work-section"
import { AiSection } from "@/components/home/ai-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { ContactSection } from "@/components/home/contact-section"
import { HOME_SECTIONS, SiteChrome } from "@/components/site/site-chrome"
import { SectionStack } from "@/components/site/section-shell"
import { getArticle, getHomepage, getProfile } from "@/lib/cms"
import type { ArticleCard } from "@/lib/content/types"

const articles = [
  { slug: "figma-ai", icon: "sparkle" },
  { slug: "upskilling-designers", icon: "graduation-cap" },
  { slug: "influencing-product-decisions", icon: "cursor-click" },
] as const

async function loadCard({ slug, icon }: (typeof articles)[number]): Promise<ArticleCard> {
  const { title, cardTitle, tags, readMinutes, cardYear, sections } = await getArticle(slug)
  return { slug, icon, title, cardTitle, tags, readMinutes, cardYear, sections }
}

export default async function HomePage() {
  const [home, profile, cards] = await Promise.all([
    getHomepage(), getProfile(), Promise.all(articles.map(loadCard)),
  ])

  return (
    <>
      <SiteChrome sections={HOME_SECTIONS} />
      <div data-page-surface>
        <Hero home={home} name={profile.name} />
        <SectionStack>
          <WorkSection {...home.work} />
          <AiSection {...home.articles} cards={cards} />
          <TestimonialsSection testimonials={home.testimonials} />
          <ContactSection />
        </SectionStack>
      </div>
    </>
  )
}
