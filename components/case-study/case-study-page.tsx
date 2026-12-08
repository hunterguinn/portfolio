import { ContactSection } from "@/components/home/contact-section"
import type { CaseStudy, Section } from "@/lib/content/types"
import { home } from "@/lib/content/home"
import { nextProject } from "@/lib/content/site"
import { ProjectPreview } from "@/components/site/project-preview"
import { SectionShell, SectionTitle } from "@/components/site/section-shell"
import { SiteChrome, ProjectSectionNav, type SectionLink } from "@/components/site/site-chrome"
import { Blocks, numberFiguresInSection } from "./block-renderer"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { MotionHeading, MotionLabel } from "@/components/site/motion-content"

function MetaList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <dt className="text-eyebrow text-muted"><MotionLabel text={title} motionId="project.overview.metadata-label" stage="metadata" /></dt>
      <dd data-motion="motion-body" data-motion-stage="details" data-motion-id="project.overview.metadata">
        <ul className="flex flex-col gap-1 text-caption">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </dd>
    </div>
  )
}

type ResolvedChapter = { id: string; name: string; sections: Section[] }

function resolveChapters(study: CaseStudy): ResolvedChapter[] {
  const byId = new Map(study.sections.map((section) => [section.id, section]))
  const used = new Set<string>()
  const chapters = study.chapters.map((chapter) => {
    const sections = chapter.sections.flatMap((id) => {
      const section = byId.get(id)
      if (!section) return []
      used.add(id)
      return [section]
    })
    return { id: sections[0]?.id ?? chapter.name, name: chapter.name, sections }
  })
  for (const section of study.sections) {
    if (!used.has(section.id)) chapters.push({ id: section.id, name: section.title, sections: [section] })
  }
  return chapters.filter((chapter) => chapter.sections.length > 0)
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const next = nextProject[study.slug]
  const nextSummary = home.work.projects.find((project) => project.href === next.href)
  const chapters = resolveChapters(study)
  const navigationSections: SectionLink[] = [
    { id: "overview", name: "Overview" },
    ...chapters.map((chapter) => ({ id: chapter.id, name: chapter.name })),
    { id: "next-project", name: "Next project" },
    { id: "contact", name: "Let's connect" },
  ]

  return (
    <>
      <SiteChrome sections={navigationSections} />
      <div className="project-layout">
      <aside className="project-navigation-rail">
        <ProjectSectionNav sections={navigationSections} />
      </aside>
      <article className="case-study min-w-0">
        <SectionShell
          id="overview"
          bordered={false}
          className="opening-section flex flex-col justify-center"
        >
          <div className="flex flex-col gap-4 md:gap-6">
            <p className="text-eyebrow text-muted">
              <MotionLabel text={study.eyebrow} motionId="project.overview.eyebrow" />
            </p>
            <MotionHeading as="h1" id="overview-title" motionId="project.overview.title" className="text-display">
              {study.title}
            </MotionHeading>
            <p data-motion="motion-body" data-motion-id="project.overview.description" className="text-body text-muted">
              {study.intro}
            </p>
          </div>
          <dl className="grid gap-6 sm:grid-cols-2">
            <MetaList title="The Team" items={study.team} />
            <MetaList title="The Timeline" items={study.timeline} />
          </dl>

        </SectionShell>

        <div className="flex flex-col gap-28 md:gap-40 lg:gap-48">
        {chapters.map((chapter, chapterIndex) => (
          <SectionShell key={chapter.id} id={chapter.id} dividerMotionId="project.chapter.divider">
            <div className="flex flex-col gap-4">
              <SectionEyebrow motionId="project.chapter.number">{`Section ${String(chapterIndex + 1).padStart(2, "0")}`}</SectionEyebrow>
              <SectionTitle id={chapter.id} motionId={chapter.id === "the-result" ? "project.outcome.heading" : "project.chapter.heading"}>{chapter.name}</SectionTitle>
            </div>
            <div className="flex flex-col gap-subsection lg:gap-subsection-lg">
              {chapter.sections.map((section, sectionIndex) => (
                <Blocks
                  key={section.id}
                  inheritLead={sectionIndex === 0 && section.title === chapter.name}
                  blocks={numberFiguresInSection(
                    section.blocks,
                    study.sections.findIndex((studySection) => studySection.id === section.id) + 1,
                  )}
                  heading={
                    section.title !== chapter.name ? (
                      <MotionHeading as="h3" id={sectionIndex === 0 ? undefined : section.id} motionId="project.content.heading" className="text-heading">
                        {section.title}
                      </MotionHeading>
                    ) : undefined
                  }
                />
              ))}
            </div>
          </SectionShell>
        ))}

        <SectionShell id="next-project">
          <div className="flex flex-col gap-4 md:gap-6">
            <SectionEyebrow motionId="project.next.eyebrow">Next project</SectionEyebrow>
            {nextSummary ? <ProjectPreview project={nextSummary} titleId="next-project-title" motionScope="project.next" /> : null}
          </div>
        </SectionShell>
        <ContactSection />
        </div>
      </article>
      </div>
    </>
  )
}
