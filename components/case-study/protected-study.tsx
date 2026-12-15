import type { Metadata } from "next"
import { getProfile, getStudy } from "@/lib/content/reader"
import type { ProjectSlug } from "@/lib/auth/protected-routes"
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
  if (study) return <CaseStudyPage slug={slug} study={study} />

  return (
    <>
      <div className="min-h-dvh bg-background" aria-hidden="true" />
      <DirectPasswordModal email={email} next={`/${slug}`} />
    </>
  )
}
