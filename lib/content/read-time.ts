import type { ArticleSection } from "./types"

const WORDS_PER_MINUTE = 200

// Only the copy a reader sees counts: image paths, alt text and placeholders are skipped.
const HIDDEN_KEYS = new Set(["image", "imagePlaceholder", "prototype"])

function collectText(value: unknown, into: string[]) {
  if (typeof value === "string") into.push(value)
  else if (Array.isArray(value)) value.forEach((item) => collectText(item, into))
  else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) if (!HIDDEN_KEYS.has(key)) collectText(item, into)
  }
}

/** Minutes to read an article's title and section copy, rounded up. */
export function readMinutes(title: string, sections: ArticleSection[]) {
  const text: string[] = [title]
  collectText(sections, text)
  const words = text.join(" ").split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
}
