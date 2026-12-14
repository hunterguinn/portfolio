import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"
import { metricSchema, quoteSchema, studySchema } from "./lib/content/study-schema"

const heading = z.object({ label: fields.text(), title: fields.text() })

const testimonialSchema = quoteSchema.extend({
  highlight: fields.text().optional(),
  avatar: z.enum(["elsy", "nate", "natasha", "hunter"]).optional(),
})

const articleCardSchema = z.object({
  title: fields.text(),
  body: fields.textarea(),
})

const articleLanguagePairSchema = z.object({
  concept: fields.text(),
  translation: fields.text(),
  explanation: fields.textarea(),
})

const articleSectionSchema = z.object({
  heading: fields.text().optional(),
  body: fields.textarea().optional(),
  items: z.array(fields.text()).optional(),
  cards: z.array(articleCardSchema).optional(),
  mapLabel: fields.text().optional(),
  mapTitle: fields.text().optional(),
  languageMap: z.array(articleLanguagePairSchema).optional(),
  conclusion: fields.textarea().optional(),
  metrics: z.array(z.object({ value: fields.text(), label: fields.text() })).optional(),
  callout: fields.textarea().optional(),
  image: z.object({
    src: fields.image().optional(),
    alt: fields.text(),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
  }).optional(),
  demonstration: z.enum(["figma-ai-workflows"]).optional(),
})

const articleTagSchema = z.object({
  label: fields.text(),
  icon: z.enum([
    "sparkle", "file-text", "flow-arrow", "layout", "code",
    "chalkboard-teacher", "pencil-simple", "users-three", "scales",
  ]),
})

const config = defineConfig({
  collections: {
    site: defineCollection({
      label: "Site metadata",
      body: false,
      schema: z.object({ name: fields.text(), email: fields.email(), title: fields.text(), description: fields.textarea() }),
    }),
    contact: defineCollection({
      label: "Contact",
      body: false,
      schema: heading.extend({
        intro: fields.textarea(),
        copyright: fields.text(),
        links: z.array(z.object({ label: fields.text(), handle: fields.text(), href: fields.url().startsWith("https://") })),
      }),
    }),
    previews: defineCollection({
      label: "Public project previews",
      body: false,
      schema: z.object({
        title: fields.text(),
        description: fields.textarea(),
        coverAlt: fields.text(),
        metrics: z.array(metricSchema.required()),
      }),
    }),
    studies: defineCollection({
      label: "Protected case studies",
      body: false,
      schema: studySchema,
    }),
    homepage: defineCollection({
      label: "Homepage",
      body: false,
      schema: z.object({
        title: fields.text(),
        eyebrow: fields.text(),
        headline: fields.textarea(),
        current: z.object({ label: fields.text(), role: fields.text(), company: fields.text(), period: fields.text() }),
        toolsLabel: fields.text(),
        tools: z.array(fields.text()),
        work: heading,
        articles: heading.extend({ intro: fields.textarea() }),
        testimonials: heading.extend({
          items: z.array(testimonialSchema),
        }),
      }),
    }),
    articles: defineCollection({
      label: "Articles",
      body: false,
      schema: z.object({
        title: fields.text(),
        cardTitle: fields.text().optional(),
        readMinutes: z.number().int().positive(),
        cardYear: z.number().int().min(1900).max(2100),
        author: fields.text(),
        published: fields.date(),
        updated: fields.date(),
        tags: z.array(articleTagSchema),
        sections: z.array(articleSectionSchema),
      }),
    }),
  },
})

export default config
