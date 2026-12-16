import { z } from "zod"
import { metricSchema, quoteSchema, studySchema } from "./study-schema"

const text = z.string().min(1)
const copy = z.string().min(1)

const heading = z.object({ label: text, title: text })

const testimonialSchema = quoteSchema.extend({
  avatar: z.enum(["elsy", "nate", "natasha", "hunter"]).optional(),
})

const articleCardSchema = z.object({
  title: text,
  body: copy,
})

const articleLanguagePairSchema = z.object({
  concept: text,
  translation: text,
  explanation: copy,
})

const articleSectionSchema = z.object({
  heading: text.optional(),
  body: copy.optional(),
  items: z.array(text).optional(),
  cards: z.array(articleCardSchema).optional(),
  comparisonTable: z.array(z.object({
    task: text,
    copilotRecommendation: z.enum(["Recommended", "Avoid"]),
    copilot: copy,
    canvasRecommendation: z.enum(["Recommended", "Avoid"]),
    canvasAgent: copy,
  })).optional(),
  imagePlaceholder: text.optional(),
  mapLabel: text.optional(),
  mapTitle: text.optional(),
  languageMap: z.array(articleLanguagePairSchema).optional(),
  conclusion: copy.optional(),
  image: z.object({
    src: text,
    alt: text,
    width: z.number().int().positive(),
    height: z.number().int().positive(),
  }).optional(),
  demonstration: z.enum(["figma-ai-workflows"]).optional(),
})

const articleTagSchema = z.object({
  label: text,
  icon: z.enum([
    "sparkle", "file-text", "flow-arrow", "layout", "code",
    "chalkboard-teacher", "pencil-simple", "users-three", "scales",
  ]),
})

export const profileSchema = z.object({
  name: text,
  email: z.email(),
  title: text,
  description: copy,
})

export const contactSchema = heading.extend({
  intro: copy,
  copyright: text,
  links: z.array(z.object({ label: text, handle: text, href: z.url().startsWith("https://") })),
})

export const previewSchema = z.object({
  title: text,
  description: copy,
  coverAlt: text,
  metrics: z.array(metricSchema.required()),
})

export const homepageSchema = z.object({
  title: text,
  eyebrow: text,
  headline: copy,
  current: z.object({ label: text, role: text, company: text, period: text }),
  toolsLabel: text,
  tools: z.array(text),
  work: heading,
  articles: heading.extend({ intro: copy }),
  testimonials: heading.extend({
    items: z.array(testimonialSchema),
  }),
})

export const articleSchema = z.object({
  title: text,
  cardTitle: text.optional(),
  readMinutes: z.number().int().positive(),
  author: text,
  published: z.iso.date(),
  updated: z.iso.date(),
  tags: z.array(articleTagSchema),
  sections: z.array(articleSectionSchema),
})

export { studySchema }
