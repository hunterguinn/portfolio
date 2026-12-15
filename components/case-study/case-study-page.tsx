import { ContactSection } from "@/components/home/contact-section"
import type { CaseStudy } from "@/lib/content/study-schema"
import { nextProject, type ProjectSlug } from "@/lib/auth/protected-routes"
import { ProjectPreview } from "@/components/site/project-preview"
import { SectionShell, SectionStack, SectionTitle } from "@/components/site/section-shell"
import { SiteChrome, type RailSection } from "@/components/site/site-chrome"
import { SectionContent } from "./block-renderer"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { MotionHeading } from "@/components/site/motion-content"
import { ScrollCue } from "@/components/site/scroll-cue"

function MetaList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <dt className="text-eyebrow text-muted">{title}</dt>
      <dd>
        <ul className="flex flex-col gap-1 text-caption">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </dd>
    </div>
  )
}

export function CaseStudyPage({ slug, study }: { slug: ProjectSlug; study: CaseStudy }) {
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
      <article className="project-layout case-study min-w-0">
        <SectionShell
          id="overview"
          bordered={false}
          className="opening-section flex flex-col justify-center"
        >
          <div className="flex flex-col gap-4 md:gap-6">
            <SectionEyebrow
              motionId="project.overview.eyebrow"
              variant="portfolio"
              dotTone={slug === "merrill" ? "yellow" : "green"}
            >
              {study.eyebrow}
            </SectionEyebrow>
            <MotionHeading as="h1" id="overview-title" motionId="project.overview.title" className="text-display">
              {study.title}
            </MotionHeading>
            <p data-motion="motion-body" data-motion-id="project.overview.description" className="text-body text-muted">
              {study.intro}
            </p>
          </div>
          <dl data-motion="motion-body" data-motion-stage="details" data-motion-id="project.overview.metadata" className="grid gap-6 sm:grid-cols-2">
            <MetaList title="The Team" items={study.team} />
            <MetaList title="The Timeline" items={study.timeline} />
          </dl>
          <ScrollCue href={`#${chapters[0].id}`} label={`Continue to ${chapters[0].name}`} />
        </SectionShell>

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
    </>
  )
}
