import { z } from "zod"
import { metricSchema, quoteSchema } from "./study-schema"

const text = z.string().min(1)
const copy = z.string().min(1)

const heading = z.object({ label: text, title: text })

const testimonialSchema = quoteSchema.extend({
  avatar: z.enum(["elsy", "nate", "natasha", "hunter"]).optional(),
})

const articleCardSchema = z.object({
  title: text,
  body: copy,
  pills: z.array(text).optional(),
})

const articleSectionSchema = z.object({
  heading: text.optional(),
  body: copy.optional(),
  items: z.array(text).optional(),
  flow: z.array(text).min(2).optional(),
  cards: z.array(articleCardSchema).optional(),
  comparisonTable: z.array(z.object({
    task: text,
    recommendedTool: z.enum(["Copilot", "Canvas Agent"]),
    detail: copy,
  })).optional(),
  imagePlaceholder: text.optional(),
  // An HTML prototype under private/, shown in-line to visitors with project access.
  prototype: z.object({ src: text, title: text }).optional(),
  callout: copy.optional(),
  conclusion: copy.optional(),
  image: z.object({
    src: text,
    alt: text,
    width: z.number().int().positive(),
    height: z.number().int().positive(),
  }).optional(),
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
  /** Homepage preview: same shape as a project preview. Not shown on the article page. */
  preview: z.object({ description: copy, coverAlt: text, metrics: z.array(metricSchema.required()) }),
  /** Optional line under the article title in its masthead. */
  description: copy.optional(),
  author: text,
  published: z.iso.date(),
  updated: z.iso.date(),
  tags: z.array(articleTagSchema),
  sections: z.array(articleSectionSchema),
})
