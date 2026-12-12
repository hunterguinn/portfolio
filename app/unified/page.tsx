import { ProtectedStudy, studyMetadata } from "@/components/case-study/protected-study"

export const generateMetadata = () => studyMetadata("unified")

export default function Page() {
  return <ProtectedStudy slug="unified" />
}
