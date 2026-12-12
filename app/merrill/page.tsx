import { ProtectedStudy, studyMetadata } from "@/components/case-study/protected-study"

export const generateMetadata = () => studyMetadata("merrill")

export default function Page() {
  return <ProtectedStudy slug="merrill" />
}
