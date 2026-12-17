import { Hero } from "@/components/home/hero"
import { WorkSection } from "@/components/home/work-section"
import { AiSection } from "@/components/home/ai-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { ContactSection } from "@/components/home/contact-section"
import { HOME_SECTIONS, SiteChrome } from "@/components/site/site-chrome"
import { SectionStack } from "@/components/site/section-shell"
import { getArticle, getHomepage, getProfile } from "@/lib/content/reader"
import { articles } from "@/lib/content/articles"
import { articlePreview } from "@/lib/content/preview"
import type { ArticleCard } from "@/components/home/ai-section"

async function loadCard({ slug }: (typeof articles)[number]): Promise<ArticleCard> {
  const article = await getArticle(slug)
  return { slug, title: article.cardTitle || article.title, preview: articlePreview(article), readMinutes: article.readMinutes }
}

export default async function HomePage() {
  const [home, profile, cards] = await Promise.all([
    getHomepage(), getProfile(), Promise.all(articles.map(loadCard)),
  ])

  return (
    <>
      <SiteChrome sections={HOME_SECTIONS} />
      <Hero home={home} name={profile.name} />
      <SectionStack>
        <WorkSection {...home.work} />
        <AiSection {...home.articles} cards={cards} />
        <TestimonialsSection testimonials={home.testimonials} />
        <ContactSection />
      </SectionStack>
    </>
  )
}
