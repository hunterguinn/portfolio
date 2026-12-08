# Hunter Guinn portfolio

Next.js 16 / React 19 / Tailwind CSS 4. Install with `pnpm install --frozen-lockfile`, run with `pnpm dev`, and validate with `pnpm exec tsc --noEmit` and `pnpm build`.

## Design system

[`styles/tokens.css`](styles/tokens.css) is the shared source for five token categories: typography, colors, spacing, border radius, and motion. [`app/globals.css`](app/globals.css) imports it and retains the site's layout, interactions, and animation rules. Each color role has one theme variable and one matching Tailwind utility name.

### Typography

Geist is the primary text family for navigation, controls, body copy, and figures. Eyebrows use self-hosted Geist Mono. The variable WOFF2 is self-hosted at `public/fonts/Geist-Variable.woff2`, preloaded by the root layout, and supports weights 100–900. Source: the `geist` package, version 1.9.2; its SIL Open Font License is retained in `public/fonts/OFL.txt`.

| Class | Size | Weight | Line height |
| --- | --- | --- | --- |
| `text-hero` | 52px; 44px below `md` | 500 | 1.2 |
| `text-display` | 36px at every breakpoint | 500 | 1.2 |
| `text-heading` | 26px | 500 | 1.2 |
| `text-body` | 16px | 400 | 1.5 |
| `text-caption` | 14px | 400 | 1.5 |
| `text-eyebrow` | 12px | 500 | 1.4 |

Card titles and metric values use medium (500) weight; prose stays regular (400). `text-strong` supplies medium emphasis. All spacing remains in the shared roles rather than local font overrides. Font sizes and layout spacing are retained; the weight hierarchy takes inspiration from the supplied Geist references.

### Colors

The palette has **12 color tokens**, down from 25. Each is used by a component or the global stylesheet.

| Utility / variable | Dark | Light |
| --- | --- | --- |
| `bg-background` / `--background` | #0a0a0a | #ebebef |
| `bg-surface` / `--surface` | #1a1a1a | #f5f5f7 |
| `text-foreground` / `--foreground` | #f0f0f0 | #1d1d1f |
| `text-muted` / `--muted` | #6a6a6a | #606060 |
| `border-border` / `--border` | #202020 | #d2d2d7 |
| `--overlay-white` | #ffffff | #ffffff |
| `--overlay-black` | #000000 | #000000 |
| `bg-media-canvas` / `--media-canvas` | #ecebe7 | #ecebe7 |
| `text-blue` / `--blue` | #66b3ff | #0066cc |
| `text-red` / `--red` | #ff6961 | #c22b32 |
| `text-yellow` / `--yellow` | #ffd60a | #805b00 |
| `text-green` / `--green` | #5ddb7d | #1a7336 |

The small intentional visual changes are unified muted text/button hover in light mode, quote hover using foreground in dark mode, and the article sheet using the shared dark grays (#6a6a6a text and #121212 hover surface) instead of near-duplicates. Background, surface, raised surface, and border remain distinct to retain depth. Fixed white/black overlays and the warm media canvas retain their separate roles. The toast shadow uses the existing black overlay token rather than the disabled Tailwind default `black` color.

`.dark` and `.light` select the palettes; the default is dark. `.sheet-panel` selects the same dark palette even inside a light page, with no separate hardcoded colors. The browser `themeColor` metadata in `app/layout.tsx` repeats the two background values because browser metadata cannot reference CSS custom properties.

### Spacing

`--spacing: 0.25rem` is the 4px base at the default root size. Tailwind's numeric utilities derive from it: `p-1` = 4px, `gap-3` = 12px, `gap-7` = 28px, and `gap-x-42` = 168px. Use whole-number multiples for layout padding, margins, and gaps.

| Semantic spacing | Value | Usage |
| --- | --- | --- |
| `gutter` | 1.25rem (20px) | mobile page padding |
| `gutter-desktop` | 2.5rem (40px) | desktop page padding |
| `section` | 3.5rem (56px) | section padding |
| `section-lg` | 5rem (80px) | larger / desktop sections |
| `section-xl` | 6rem (96px) | desktop case-study intro |

### Border radius

| Token / Tailwind utility | Radius | Use for |
| --- | --- | --- |
| `radius-md` / `rounded-md` | 1.5rem (24px) | Small cards, inputs, metric tiles, menu items, icon buttons and badges |
| `radius-lg` / `rounded-lg` | 1.5rem (24px) | Larger cards, modals, figures, and image-level containers (project covers, media frames) |
| `radius-full` / `rounded-full` | fully rounded | Only for circles and pills that must stay round: avatars, status dots, buttons, tags, toasts |

Rules:

- Pick the radius by size: 16px for small cards, 24px for larger cards and image-level containers. Never add arbitrary values such as `rounded-[20px]`, and do not reintroduce `xs`, `sm`, `xl`, `2xl`, `3xl`, `4xl`, or `icon` tokens; they are removed from `styles/tokens.css`.
- Nested rounded elements use the same token as their parent, or `rounded-md` inside a `rounded-lg` parent.
- Continuous corners (squircles) and pill behavior are applied by the site stylesheet.

### Motion

Content entrance tokens live in `styles/tokens.css`; keyframes and reveal states live in `app/globals.css`. Physical entrances use `--motion-ease` (`cubic-bezier(0.25, 0.46, 0.45, 0.94)`); typing uses discrete steps. Hover, focus, navigation, dialogs, and demo controls keep their own timings.

| Role | Variant | Timing and behavior |
| --- | --- | --- |
| Heading | `motion-mask-rise` / `MotionHeading` | `--motion-mask`: 650ms per line, with `--motion-mask-stagger` (100ms) between lines. Inert copies rise through clipped line windows; semantic text keeps its native wrapping. |
| Body copy | `motion-body` | `--motion-body`: 450ms. Copy fades in while rising 16px (`--motion-body-rise`); inline emphasis is static. |
| Eyebrow | `motion-typewriter` / `MotionLabel` | `--motion-character`: 25ms per character. The label reserves its full width and the caret disappears on completion. |
| Card or interactive panel | `motion-card` | `--motion-card-entrance`: 600ms. The surface fades and rises 24px, scaling from 0.90 (0.97 with `data-motion-size="large"`) to 1. Child text has no second entrance. |
| Media curtain and settle | `motion-media-curtain`, with `data-motion-part="media-inner"` | Curtain: 800ms (`--motion-media`). Image settle: 900ms (`--motion-image`), from 1.08 to 1 on the same clock. |
| Divider | `motion-line-draw` | `--motion-line`: 500ms. Only the border draws: horizontally on sections and vertically on callouts. |
| Caption | `motion-body` with `data-motion-caption` | Same 450ms body reveal; starts at least 150ms (`--motion-caption-delay`) after the preceding visible beat. |

#### Group choreography and viewport

- Each `data-motion-group` owns a timeline. The default viewport starts are **200ms** for the opening (divider or eyebrow), **400ms** for the heading, **650ms** for body copy, and **850ms** for secondary content: `--motion-delay` plus phase offsets of **0 / 200 / 450 / 650ms**. Missing leading stages are omitted. Related siblings stagger **125ms** in reading order; distinct stages sharing the same offset get at least **100ms** of separation. Entrances overlap without waiting for earlier animations to finish.
- `data-motion-stage` changes the position without changing the effect: use `cover` before a project title; `metadata`, `details`, and `tools` for later text and controls; and `actions` after metrics or other supporting cards. When a divider and eyebrow are both visible, the divider starts first. Nested figures, prose groups, and project previews follow the queued lead-in of their parent group when they enter together.
- `MotionReveal` only schedules targets at least 12% inside their scroll viewport and at least halfway visible (capped at the inset). Dividers use their top edge, and reaching the end of a scroller allows its remaining visible content to reveal. Below-fold members wait for their own entry; if their group still has queued beats they append without changing earlier start times. A later scroll into a settled group starts the next visible portion with the base delay. The page and article scroll root use the same rules.
- Entrances play once per visit. Skipped, keyboard-focused, anchor/restored, and reduced-motion content remains immediately readable. Without JavaScript, content is visible in its final state. Do not nest reveal targets inside a moving card or curtain; the deliberate media image settle is the exception.

#### Motion IDs and component assignments

| Components | `data-motion-id` assignments |
| --- | --- |
| `Hero` | `home.hero.label`, `.current-label`, and `.tools-label` type; `.name` masks; `.headline`, `.current`, and `.period` use body motion; `.tool` uses cards. |
| `SectionShell`, `SectionEyebrow`, `SectionTitle`, `SectionIntro` | `{work,ai,testimonials,contact,next-project}.divider` and `project.chapter.divider` draw. `home.work.*`, `home.articles.*`, `home.testimonials.*`, and `global.contact.*` use `.eyebrow`, `.heading`, and, where present, `.intro` or `.copy` in semantic order. |
| `AiSection`, `TestimonialsSection`, `ContactSection` | `home.articles.card`, `home.testimonials.card`, and `global.contact.link` stagger; `global.contact.copyright` uses body motion. |
| `ProjectPreview` | `{home.work,project.next}.project-cover` and `.project-image` pair curtain and settle, followed by `.project-title`, `.project-description`, staggered `.project-metric` cards, and `.project-actions` (tags and CTA). Hover and focus on the individual controls are unchanged. |
| `CaseStudyPage`, `Blocks`, `Paragraph` | `project.overview.eyebrow` and `.metadata-label` type, `.title` masks, `.description` and `.metadata` use body motion. `project.chapter.number` types; `project.chapter.heading`, `project.outcome.heading`, and `project.content.heading` mask; `project.content.prose` reveals one paragraph at a time. `project.next.eyebrow` types. |
| `Cards`, `Metrics`, `TestimonialQuote` | `project.content.card`, `project.outcome.metric`, and `project.outcome.quote` use the card entrance. Metrics display their final values. |
| `Figure`, `FigureFrame`, `MediaSlot` | `{project,home.article}.figure` scopes `.title`, `.curtain`, `.comparison`, `.image`, `.caption`, `.interactive`, and `.fallback`. `project.figure.application-step`, `.transfer-step`, and `.research-card` are cards; `.transfer-caption` is delayed body copy. |
| `Callout` | `{project,home.article}.callout.border` draws, `.copy` and `.attribution` use body motion. |
| `ArticleContentSection`, `ProjectMetrics`, `ContextualPromptDemo` | `home.article.content-heading`, `.content-intro`, `.content-prose`, `.metric`, `.metric-note`, and `.demo.{prompt,source,validation,review,caption}` use the same roles inside the article scroll root. |

## Reuse in Vercel v0

Copy `styles/tokens.css` into a Tailwind CSS v4 project and import it from the global stylesheet after Tailwind:

```css
@import "tailwindcss";
@import "../styles/tokens.css";
```

Apply `font-sans` to the root/body and select `.dark` or `.light` on the root (or use `next-themes` as this site does). Use the roles and tokens directly:

```tsx
<article className="rounded-lg bg-surface p-5 text-foreground">
  <h2 className="text-heading">Project title</h2>
  <p className="mt-3 text-body text-muted">Project description</p>
</article>
```
