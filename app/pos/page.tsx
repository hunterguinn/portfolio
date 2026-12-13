import { ProtectedStudy, studyMetadata } from "@/components/case-study/protected-study"

export const generateMetadata = () => studyMetadata("pos")

export default function Page() {
  return <ProtectedStudy slug="pos" />
}
