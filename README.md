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

Content entrance tokens live in `styles/tokens.css`. Reusable keyframes and data-attribute styles live in `app/globals.css`. All physical entrances use `--motion-ease` (`cubic-bezier(0.33, 1, 0.68, 1)`); typing uses discrete steps. Hover, focus, navigation, dialogs, and demo controls retain their separate interaction timings.

| Role | Variant | Timing and behavior |
| --- | --- | --- |
| Heading | `motion-mask-rise` / `MotionHeading` | `--motion-mask`: 1,000ms per line. Inert copies rise from 110% of their line window to rest, with actual `overflow: hidden` clipping and a `--motion-mask-stagger` of 120ms. Semantic text stays in the original layout. |
| Body copy | `motion-body` | `--motion-body`: 800ms. Each paragraph fades from 0 to 1 while rising 16px (`--motion-body-rise`); inline emphasis is static. |
| Eyebrow | `motion-typewriter` / `MotionLabel` | `--motion-character`: 35ms per character. The label reserves its full width and the caret disappears on completion. |
| Card or interactive panel | `motion-card` | `--motion-card-entrance`: 900ms. Fade and rise 24px (`--motion-card-rise`), scaling 0.90 → 1.00, or 0.97 → 1.00 with `data-motion-size="large"`. Child text is part of the surface, not a second entrance. |
| Media curtain and settle | `motion-media-curtain`, with `data-motion-part="media-inner"` | The curtain opens over 1,200ms (`--motion-media`) in the authored direction; image scale settles from 1.08 → 1.00 over 1,400ms (`--motion-image`) on the same clock. |
| Divider | `motion-line-draw` | `--motion-line`: 900ms, left to right for section dividers and top to bottom for callouts. Only the border animates. |
| Caption | `motion-body` with `data-motion-caption` | Same 800ms body reveal, beginning 350ms (`--motion-caption-delay`) after the final media or card entrance in its visible group. |

#### Group choreography and viewport

- Mark logical groups with `data-motion-group`. From the group trigger, there is a shared 200ms base delay (`--motion-delay`), then the `--motion-stage-*` offsets: divider **0ms**, eyebrow **150ms**, heading **350ms**, body **600ms**, content **850ms**. Missing stages and their lead-in are omitted. Content siblings in the same viewport batch stagger by 150ms (`--motion-stagger`) in DOM order. Stages overlap instead of waiting on preceding animation ends.
- `MotionReveal` starts a group when an eligible member reaches 12% inside the viewport and at least half its height (capped at the 12% inset) is visible. A divider uses its own edge rather than the full section height. Visible siblings join that timeline; below-fold members wait for their own batch. Give long sections explicit subgroups such as a project preview, a heading with its opening prose, or a figure. The same calculation applies to the page and to an article's scroll container (`data-motion-root`).
- Each entrance plays once per page visit. Jumped-past, focused, anchor/restored, and reduced-motion content is shown without waiting. Mouse-wheel and touch flings still reveal newly visible content. Without JavaScript, content is visible in its final state. Do not put entrance targets inside a moving card or curtain; the only animated media child is the intentional image-settle layer.

#### Motion IDs and component assignments

| Components | `data-motion-id` assignments |
| --- | --- |
| `Hero` | `home.hero.label`, `.current-label`, and `.tools-label` type; `.name` masks; `.headline`, `.current`, and `.period` use body motion; `.tool` uses cards. |
| `SectionShell`, `SectionEyebrow`, `SectionTitle`, `SectionIntro` | `{work,ai,testimonials,contact,next-project}.divider` and `project.chapter.divider` draw. `home.work.*`, `home.articles.*`, `home.testimonials.*`, and `global.contact.*` use `.eyebrow`, `.heading`, and, where present, `.intro` or `.copy` in semantic order. |
| `AiSection`, `TestimonialsSection`, `ContactSection` | `home.articles.card`, `home.testimonials.card`, and `global.contact.link` stagger; `global.contact.copyright` uses body motion. |
| `ProjectPreview` | `{home.work,project.next}.project-cover` and `.project-image` pair curtain and settle; `.project-title` masks, `.project-description` uses body motion, and `.project-metric` staggers. Tags and actions keep their ordinary interactions. |
| `CaseStudyPage`, `Blocks`, `Paragraph` | `project.overview.eyebrow` and `.metadata-label` type, `.title` masks, `.description` and `.metadata` use body motion. `project.chapter.number` types; `project.chapter.heading`, `project.outcome.heading`, and `project.content.heading` mask; `project.content.prose` reveals one paragraph at a time. `project.next.eyebrow` types. |
| `Cards`, `Metrics`, `TestimonialQuote` | `project.content.card`, `project.outcome.metric`, and `project.outcome.quote` use the card entrance. Metrics display their final values. |
| `Figure`, `FigureFrame`, `MediaSlot` | `{project,home.article}.figure` scopes `.title`, `.curtain`, `.comparison`, `.image`, `.caption`, `.interactive`, and `.fallback`. `project.figure.application-step`, `.transfer-step`, and `.research-card` are cards; `.transfer-caption` is delayed body copy. |
| `Callout` | `{project,home.article}.callout.border` draws, `.copy` and `.attribution` use body motion. |
| `ArticleContentSection`, `ProjectMetrics`, `ContextualPromptDemo` | `home.article.content-heading`, `.content-intro`, `.content-prose`, `.metric`, and `.demo.{prompt,source,validation,review,caption}` use the same roles inside the article scroll root. |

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
