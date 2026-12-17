import { ViewTransition } from "react"
import { ContactSection } from "@/components/home/contact-section"
import type { CaseStudy } from "@/lib/content/study-schema"
import { nextProject, projects, type ProjectSlug } from "@/lib/auth/protected-routes"
import { ProjectPreview } from "@/components/site/project-preview"
import { SectionShell, SectionStack, SectionTitle } from "@/components/site/section-shell"
import { SiteChrome, type RailSection } from "@/components/site/site-chrome"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { PageMasthead } from "@/components/site/page-masthead"
import { PageCarousel } from "@/components/site/page-carousel"
import { carouselTransition } from "@/components/site/carousel-transition"
import { SectionContent } from "./block-renderer"

export function CaseStudyPage({ slug, study, projectTitles }: {
  slug: ProjectSlug
  study: CaseStudy
  projectTitles: Record<ProjectSlug, string>
}) {
  const chapters = study.chapters.map(chapter => ({ ...chapter, id: chapter.sections[0].id }))
  const navigationSections: RailSection[] = [
    { id: "overview", name: "Overview" },
    ...chapters.map((chapter) => ({ id: chapter.id, name: chapter.name })),
    { id: "next-project", name: "Next Project" },
    { id: "contact", name: "Contact" },
  ]

  return (
    <>
      <SiteChrome sections={navigationSections} back />
      <ViewTransition key={slug} {...carouselTransition}>
      <article data-carousel-page className="project-layout case-study min-w-0">
        <PageMasthead
          scope="project"
          eyebrow={study.eyebrow}
          dotTone={slug === "merrill" ? "yellow" : "green"}
          title={study.title}
          intro={study.intro}
          meta={[{ title: "The Team", items: study.team }, { title: "The Timeline", items: study.timeline }]}
          next={chapters[0]}
        />

        <SectionStack>
          {chapters.map((chapter, chapterIndex) => (
            <SectionShell key={chapter.id} id={chapter.id} dividerMotionId="project.chapter.divider">
              <div className="flex flex-col gap-4">
                <SectionEyebrow motionId="project.chapter.number">{`Section ${String(chapterIndex + 1).padStart(2, "0")}`}</SectionEyebrow>
                <SectionTitle id={chapter.id} motionId={chapter.id === "the-result" ? "project.outcome.heading" : "project.chapter.heading"}>{chapter.name}</SectionTitle>
              </div>
              <div className="flex flex-col gap-subsection lg:gap-subsection-lg">
                {chapter.sections.map((section, sectionIndex) => (
                  <SectionContent
                    key={section.id}
                    section={section}
                    study={study}
                    showTitle={section.title !== chapter.name}
                    first={sectionIndex === 0}
                  />
                ))}
              </div>
            </SectionShell>
          ))}

          <SectionShell id="next-project">
            <div className="flex flex-col gap-4 md:gap-6">
              <SectionEyebrow motionId="project.next.eyebrow">Next project</SectionEyebrow>
              <ProjectPreview slug={nextProject(slug)} next />
            </div>
          </SectionShell>
          <ContactSection />
        </SectionStack>
      </article>
      </ViewTransition>
      <PageCarousel
        label="Projects"
        noun="Project"
        index={projects.indexOf(slug)}
        items={projects.map((project) => ({ href: `/${project}`, label: projectTitles[project] }))}
      />
    </>
  )
}
