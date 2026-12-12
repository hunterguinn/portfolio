import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

const metricCopySchema = z.object({
  value: fields.text().optional(),
  label: fields.text().optional(),
  counter: z.object({
    to: z.number(),
    prefix: z.string().optional(),
    suffix: z.string().optional(),
    decimals: z.number().int().nonnegative().optional(),
  }).optional(),
})

const projectCopySchema = z.object({
  slug: z.enum(["merrill", "pos", "unified"]),
  description: fields.textarea().optional(),
  metrics: z.array(metricCopySchema),
})

const testimonialSchema = z.object({
  quote: fields.textarea(),
  highlight: fields.text().optional(),
  name: fields.text(),
  role: fields.text(),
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
  numbered: z.boolean().optional(),
  body: fields.textarea().optional(),
  items: z.array(fields.text()).optional(),
  cards: z.array(articleCardSchema).optional(),
  languageMap: z.array(articleLanguagePairSchema).optional(),
  conclusion: fields.textarea().optional(),
  image: z.object({
    src: fields.image(),
    alt: fields.text(),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
  }).optional(),
  demonstration: z.enum(["contextual-prompt", "figma-ai-workflows"]).optional(),
})

const articleTagSchema = z.object({
  label: fields.text(),
  icon: z.enum([
    "sparkle", "file-text", "flow-arrow", "layout", "code",
    "chalkboard-teacher", "pencil-simple", "users-three", "scales",
  ]),
})

export type ArticleTag = z.infer<typeof articleTagSchema>

export default defineConfig({
  collections: {
    homepage: defineCollection({
      label: "Homepage",
      body: false,
      titleField: "title",
      schema: z.object({
        title: fields.text(),
        headline: fields.textarea(),
        aiIntro: fields.textarea(),
        projects: z.array(projectCopySchema),
        testimonials: z.object({
          label: fields.text(),
          title: fields.text(),
          items: z.array(testimonialSchema),
        }),
      }),
    }),
    articles: defineCollection({
      label: "Articles",
      body: false,
      titleField: "title",
      schema: z.object({
        title: fields.text(),
        cardTitle: fields.text().optional(),
        readMinutes: z.number().int().positive(),
        author: fields.text(),
        published: fields.date(),
        updated: fields.date(),
        tags: z.array(articleTagSchema),
        sections: z.array(articleSectionSchema),
      }),
    }),
  },
})
