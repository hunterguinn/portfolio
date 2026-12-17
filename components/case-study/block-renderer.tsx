import type { Block, CaseStudy, Section } from "@/lib/content/study-schema"
import { MotionHeading } from "@/components/site/motion-content"
import { TransferSteps } from "@/components/figures/transfer-steps"
import { TransferDemo } from "@/components/figures/transfer-demo"
import { ApplicationFlow } from "@/components/figures/application-flow"
import { DecisionMatrix } from "@/components/figures/decision-matrix"
import { DeliveryTimeline } from "@/components/figures/delivery-timeline"
import { ResearchSummary } from "@/components/figures/research-summary"
import { CitizenshipForm } from "@/components/figures/citizenship-form"
import { PrototypeSlots } from "@/components/figures/prototype-slots"
import { SelectionLimit } from "@/components/figures/selection-limit"
import { Figure, FigureFrame } from "./figure"
import { Cards, Metrics, Paragraph, TestimonialQuote } from "./content-primitives"

export const stack = "flex min-w-0 flex-col gap-8 md:gap-10"
export const headingStack = "flex min-w-0 flex-col gap-3 lg:gap-5"

// A blank line inside a folded (`>-`) YAML block parses as one line break, so any break starts a paragraph.
export function Prose({ text, lead = false }: { text: string; lead?: boolean }) {
  return (
    <div data-motion-group={lead ? undefined : "project.content.prose"} data-motion="motion-body" data-motion-id="project.content.prose" className={stack}>
      {text.split(/\n+/).map((paragraph, index) => <Paragraph key={index}>{paragraph}</Paragraph>)}
    </div>
  )
}

export function Callout({ children }: { children: string }) {
  return (
    <blockquote data-motion-group="project.callout" data-motion="motion-line-draw" data-motion-line="vertical" data-motion-id="project.callout.border" className="text-heading border-l-2 border-foreground py-1 pl-5">
      <p data-motion="motion-body" data-motion-id="project.callout.copy">{children}</p>
    </blockquote>
  )
}

export function SectionContent({ section, study, showTitle, first }: {
  section: Section
  study: CaseStudy
  showTitle: boolean
  first: boolean
}) {
  const heading = showTitle && (
    <MotionHeading as="h3" id={first ? undefined : section.id} motionId="project.content.heading" className="text-heading">
      {section.title}
    </MotionHeading>
  )
  const blocks = section.blocks.map((block, index) => <BlockView key={index} block={block} study={study} />)
  const lead = section.lead && <Prose text={section.lead} lead={showTitle || first} />

  // A heading shares its entrance timeline with the lead, but not subsequent prose.
  if (!heading) return <div className={stack}>{lead}{blocks}</div>
  if (!lead) {
    return (
      <div data-motion-group="project.content.lead" className={headingStack}>
        {heading}
        <div className={stack}>{blocks}</div>
      </div>
    )
  }
  return (
    <div data-motion-group="project.content.lead" className={stack}>
      <div className={headingStack}>{heading}{lead}</div>
      {blocks}
    </div>
  )
}

function BlockView({ block, study }: { block: Block; study: CaseStudy }) {
  if (block.prose) return <Prose text={block.prose} />
  if (block.cards) return <Cards cards={block.cards} />
  if (block.figure) return <Figure figure={block.figure} />
  if (block.metrics) return <Metrics metrics={block.metrics} />
  if (block.testimonial) return <TestimonialQuote testimonial={block.testimonial} />
  if (block.callout) return <Callout>{block.callout}</Callout>

  switch (block.demo) {
    case "transfer-steps":
      if (study.steps) return <FigureFrame separateItems><TransferSteps steps={study.steps} /></FigureFrame>
      break
    case "selection-limit":
      if (study.selectionLimit) return <FigureFrame><SelectionLimit limit={study.selectionLimit} /></FigureFrame>
      break
    case "synchronized":
    case "amount-only": {
      const rules = block.demo === "synchronized" ? study.synchronizedRules : study.amountRules
      if (study.securities && rules) {
        return <FigureFrame><TransferDemo mode={block.demo} rows={study.securities} rules={rules} /></FigureFrame>
      }
      break
    }
    case "application-flow":
      if (study.application) return <FigureFrame separateItems><ApplicationFlow {...study.application} /></FigureFrame>
      break
    case "decision-matrix":
      if (study.decisions) return <FigureFrame><DecisionMatrix rows={study.decisions} /></FigureFrame>
      break
    case "delivery-timeline":
      if (study.delivery) return <FigureFrame><DeliveryTimeline {...study.delivery} /></FigureFrame>
      break
    case "research-summary":
      if (study.research) return <ResearchSummary {...study.research} />
      break
    case "citizenship-form":
      if (study.citizenship) return <FigureFrame><CitizenshipForm copy={study.citizenship} /></FigureFrame>
      break
    case "prototype":
      if (study.prototype) return <FigureFrame separateItems><PrototypeSlots {...study.prototype} /></FigureFrame>
  }
  throw new Error(`Missing case study data for ${block.demo}`)
}
