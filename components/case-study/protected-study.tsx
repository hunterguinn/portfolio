import type { Metadata } from "next"
import { getPreview, getProfile, getStudy } from "@/lib/content/reader"
import { projects, type ProjectSlug } from "@/lib/auth/protected-routes"
import { DirectPasswordModal } from "@/components/site/direct-password-modal"
import { CaseStudyPage } from "./case-study-page"

export async function studyMetadata(slug: ProjectSlug): Promise<Metadata> {
  const study = await getStudy(slug)
  return {
    title: study?.title ?? "Protected Page",
    ...(study && { description: study.description }),
    robots: { index: false, follow: false },
  }
}

export async function ProtectedStudy({ slug }: { slug: ProjectSlug }) {
  const [study, { email }] = await Promise.all([getStudy(slug), getProfile()])
  if (study) {
    const previews = await Promise.all(projects.map(getPreview))
    const projectTitles = Object.fromEntries(projects.map((project, index) => [project, previews[index].title])) as Record<ProjectSlug, string>
    return <CaseStudyPage slug={slug} study={study} projectTitles={projectTitles} />
  }

  return (
    <>
      <div className="min-h-dvh bg-background" aria-hidden="true" />
      <DirectPasswordModal email={email} next={`/${slug}`} />
    </>
  )
}
