import { ContactSection } from "@/components/home/contact-section"
import { ReadTime } from "@/components/home/read-time"
import { Sparkle } from "@phosphor-icons/react/dist/ssr/Sparkle"
import { FileText } from "@phosphor-icons/react/dist/ssr/FileText"
import { FlowArrow } from "@phosphor-icons/react/dist/ssr/FlowArrow"
import { Layout } from "@phosphor-icons/react/dist/ssr/Layout"
import { Code } from "@phosphor-icons/react/dist/ssr/Code"
import { ChalkboardTeacher } from "@phosphor-icons/react/dist/ssr/ChalkboardTeacher"
import { PencilSimple } from "@phosphor-icons/react/dist/ssr/PencilSimple"
import { UsersThree } from "@phosphor-icons/react/dist/ssr/UsersThree"
import { Scales } from "@phosphor-icons/react/dist/ssr/Scales"
import type { Article } from "@/lib/content/types"
import { articlePath, articles, type ArticleSlug } from "@/lib/content/articles"
import { SectionShell, SectionStack } from "@/components/site/section-shell"
import { SiteChrome, type RailSection } from "@/components/site/site-chrome"
import { PageMasthead } from "@/components/site/page-masthead"
import { PageCarousel } from "@/components/site/page-carousel"
import { ArticleSubsection } from "./article-content"

const sectionId = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

const tagIcons = {
  sparkle: Sparkle,
  "file-text": FileText,
  "flow-arrow": FlowArrow,
  layout: Layout,
  code: Code,
  "chalkboard-teacher": ChalkboardTeacher,
  "pencil-simple": PencilSimple,
  "users-three": UsersThree,
  scales: Scales,
} satisfies Record<Article["tags"][number]["icon"], typeof Sparkle>

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })

/** An article laid out like a project page, without chapters: the masthead leads straight into its sections. */
export function ArticlePage({ slug, article, articleTitles }: {
  slug: ArticleSlug
  article: Article
  articleTitles: Record<ArticleSlug, string>
}) {
  const sections = article.sections.map((section, index) => ({
    section,
    id: section.heading ? sectionId(section.heading) || `section-${index + 1}` : undefined,
  }))
  const headed = sections.filter((entry): entry is typeof entry & { id: string } => Boolean(entry.id))
  const first = headed[0] ?? { id: "article", section: { heading: "Article" } }
  const navigationSections: RailSection[] = [
    { id: "overview", name: "Overview" },
    ...headed.map(({ id, section }) => ({ id, name: section.heading! })),
    { id: "contact", name: "Contact" },
  ]
  const index = articles.findIndex((entry) => entry.slug === slug)

  return (
    <>
      <SiteChrome sections={navigationSections} back />
      <article data-carousel-page className="project-layout case-study min-w-0">
        <PageMasthead
          scope="article"
          eyebrow={`Article / ${article.published.slice(0, 4)}`}
          dotTone="blue"
          title={article.title}
          intro={article.description}
          meta={[
            {
              title: "Topics",
              variant: "pills",
              items: article.tags.map((tag) => {
                const Icon = tagIcons[tag.icon]
                return <><Icon weight="regular" className="size-3.5 shrink-0" aria-hidden="true" />{tag.label}</>
              }),
            },
            { title: "Last updated", items: [formatDate(article.updated)] },
            { title: "Read time", items: [<ReadTime key="read" minutes={article.readMinutes} />] },
          ]}
          next={{ id: first.id, name: first.section.heading ?? "Article" }}
        />

        <SectionStack>
          <SectionShell id="article" labelledBy={null} dividerMotionId="article.divider">
            <div className="flex flex-col gap-subsection lg:gap-subsection-lg">
              {sections.map(({ id, section }, sectionIndex) => (
                <ArticleSubsection key={sectionIndex} id={id} section={section} withBrowserFrame={slug === "figma-ai"} />
              ))}
            </div>
          </SectionShell>
          <ContactSection />
        </SectionStack>
      </article>
      <PageCarousel
        label="Articles"
        noun="Article"
        index={index}
        items={articles.map((entry) => ({ href: articlePath(entry.slug), label: articleTitles[entry.slug] }))}
      />
    </>
  )
}
