import { z } from "zod"
import { fields } from "v0-cms/config"

const text = fields.text()
const copy = fields.textarea()
const list = z.array(text)
const positiveInt = z.number().int().positive()

export const quoteSchema = z.object({ quote: copy, name: text, role: text })
export const metricSchema = z.object({ label: text, value: text.optional() })

const card = z.object({
  title: text,
  body: copy,
  icon: z.enum([
    "shield-check", "shield-alert", "unplug", "transfer", "list-checks", "split",
    "message", "timer", "repeat", "target", "pointer", "minimize", "route",
    "smartphone", "users", "user-check", "life-buoy",
  ]).optional(),
})

// Never use the CMS's public uploader for protected media.
const mediaPath = text.startsWith("/media/").optional()
const slot = z.object({
  kind: z.enum(["image", "video"]),
  src: mediaPath,
  widths: z.array(positiveInt).optional(),
  poster: mediaPath,
  alt: text,
  placeholder: text,
  aspect: text,
  fallback: z.enum(["order-screen"]).optional(),
})
const figure = z.object({
  title: text.optional(),
  layout: z.enum(["three-column", "two-column"]).optional(),
  slots: z.array(slot),
})

const demo = z.enum([
  "transfer-steps", "selection-limit", "synchronized", "amount-only",
  "delivery-timeline", "research-summary", "application-flow", "decision-matrix",
  "citizenship-form", "prototype",
])

// Use grouped fields the CMS can edit, with one content kind per block.
const block = z.object({
  prose: copy.optional(),
  callout: copy.optional(),
  cards: z.array(card).optional(),
  figure: figure.optional(),
  demo: demo.optional(),
  testimonial: quoteSchema.optional(),
  metrics: z.array(metricSchema).optional(),
}).refine(value => Object.values(value).filter(item => item !== undefined).length === 1,
  "Choose exactly one field per block.")

const section = z.object({
  id: text.regex(/^[a-z0-9-]+$/),
  title: text,
  lead: copy.optional(),
  blocks: z.array(block),
})

const step = z.object({
  step: text,
  title: text,
  requirement: z.enum(["Required", "Conditional"]),
  items: z.array(z.object({
    label: text,
    source: z.enum(["api", "you", "conditional", "api-on-success"]),
  })),
})
const security = z.object({ symbol: text, name: text, shares: z.number(), amount: z.number() })
const transferRules = z.object({
  zeroDeselects: text,
  deselectZeroes: text.optional(),
  amountReselects: text.optional(),
  reselectRequiresAmount: text.optional(),
})
const event = z.object({ label: text, detail: list.optional(), milestone: z.boolean().optional() })
const lane = z.object({ track: text, cells: z.array(z.object({ items: z.array(event) })) })
const finding = z.object({ text: copy, status: z.enum(["Confirmed", "Unconfirmed"]) })
const stage = z.object({ label: text, title: text, items: list })
const decision = z.object({
  category: text, trigger: copy, reason: copy, decision: z.enum(["Sales", "Stop"]),
})

export const studySchema = z.object({
  title: text,
  eyebrow: text,
  description: copy,
  intro: copy,
  team: list,
  timeline: list,
  chapters: z.array(z.object({ name: text, sections: z.array(section).min(1) })),
  steps: z.array(step).optional(),
  selectionLimit: positiveInt.optional(),
  securities: z.array(security).optional(),
  synchronizedRules: transferRules.optional(),
  amountRules: transferRules.optional(),
  delivery: z.object({ periods: list, lanes: z.array(lane) }).optional(),
  research: z.object({
    questions: z.object({ title: text, items: list }),
    findings: z.object({ title: text, items: z.array(finding) }),
  }).optional(),
  application: z.object({
    once: stage,
    selection: z.object({
      label: text, title: text, products: z.array(z.object({ name: text, count: positiveInt })),
    }),
    paths: z.array(z.object({ label: text, items: list, appliesTo: list })),
    review: stage,
  }).optional(),
  decisions: z.array(decision).optional(),
  citizenship: z.object({
    heading: text, required: text, countryLabel: text, countryValue: text, countryHint: copy,
    statusLabel: text, statusValue: text, statusHelpLabel: text, statusHelp: copy,
    ssnLabel: text, ssnPlaceholder: text,
  }).optional(),
  prototype: z.object({
    title: text, status: text,
    slots: z.array(z.object({ device: z.enum(["Desktop", "Mobile"]), placeholder: text, aspect: text })),
  }).optional(),
})

export type CaseStudy = z.infer<typeof studySchema>
export type Section = z.infer<typeof section>
export type Block = z.infer<typeof block>
export type Card = z.infer<typeof card>
export type MediaSlot = z.infer<typeof slot>
export type FigureData = z.infer<typeof figure>
export type Metric = z.infer<typeof metricSchema>
export type TransferRow = z.infer<typeof security>
export type TransferRules = z.infer<typeof transferRules>
