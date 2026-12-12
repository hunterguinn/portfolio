# Hunter Guinn portfolio

Next.js 16 / React 19 / Tailwind CSS 4. Install with `pnpm install --frozen-lockfile`, run with `pnpm dev`, and validate with `pnpm exec tsc --noEmit` and `pnpm build`.

## Design system

[`styles/tokens.css`](styles/tokens.css) is the shared source for five token categories: typography, colors, spacing, border radius, and motion. [`app/globals.css`](app/globals.css) imports it and retains the site's layout, interactions, and animation rules. Each color role has one theme variable and one matching Tailwind utility name.

### Typography

Geist is the primary text family for navigation, controls, body copy, and figures. Eyebrows use self-hosted Geist Mono. The variable WOFF2 is self-hosted at `public/fonts/Geist-Variable.woff2`, preloaded by the root layout, and supports weights 100–900. Source: the `geist` package, version 1.9.2; its SIL Open Font License is retained in `public/fonts/OFL.txt`.

| Class | Size | Weight | Line height | Letter spacing |
| --- | --- | --- | --- | --- |
| `text-hero` | 44px below `md`; 52px from `md` (48rem) | 500 | 1.2 | -0.06em |
| `text-display` | 36px at every breakpoint | 500 | 1.2 | -0.04em |
| `text-heading` | 26px | 500 | 1.2 | 0em |
| `text-body` | 16px | 400 | 1.5 | 0em |
| `text-caption` | 14px | 400 | 1.5 | 0em |
| `text-eyebrow` | 12px | 500 | 1.4 | 0em |

Card titles and metric values use medium (500) weight; prose stays regular (400). `text-strong` supplies medium emphasis. All spacing remains in the shared roles rather than local font overrides. Font sizes and layout spacing are retained; the weight hierarchy takes inspiration from the supplied Geist references.

### Colors

The palette has **12 color tokens**, down from 25. Each is used by a component or the global stylesheet.

| Utility / variable | Dark | Light |
| --- | --- | --- |
| `bg-background` / `--background` | #0a0a0a | #EAEAEA |
| `bg-surface` / `--surface` | #141414 | #E0E0E0 |
| `text-foreground` / `--foreground` | #f0f0f0 | #1d1d1f |
| `text-muted` / `--muted` | #6a6a6a | #606060 |
| `border-border` / `--border` | #202020 | #C4C4C4 |
| `--overlay-white` | #ffffff | #ffffff |
| `--overlay-black` | #000000 | #000000 |
| `bg-media-canvas` / `--media-canvas` | #ecebe7 | #ecebe7 |
| `text-blue` / `--blue` | #0A84FF | #0066CC |
| `text-red` / `--red` | #FF453A | #D70015 |
| `text-yellow` / `--yellow` | #FFD60A | #946200 |
| `text-green` / `--green` | #30D158 | #248A3D |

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
| `radius-md` / `rounded-md` | 1.5rem (24px) | Cards, inputs, metric tiles, and menu items |
| `radius-lg` / `rounded-lg` | 1.5rem (24px) | Larger cards, modals, figures, and image-level containers (project covers, media frames) |
| `radius-full` / `rounded-full` | fully rounded | Only for circles and pills that must stay round: avatars, status dots, buttons, tags, toasts |

Rules:

- Use the shared card radius for card surfaces. Icon badges and icon controls use `radius-icon` (12px) and a 36px visible container. Icon controls keep a 44px touch target.
- Nested rounded elements use the same token as their parent, or `rounded-md` inside a `rounded-lg` parent.
- Continuous corners (squircles) and pill behavior are applied by the site stylesheet.

### Motion

Entrance tokens live in `styles/tokens.css`; keyframes and reveal states live in `app/globals.css`. Text entrances and masked heading rises use `--motion-text-ease` (`cubic-bezier(0.22, 1, 0.36, 1)`) so they glide into place and settle gradually. Other content reveals and slide-up panels retain `--motion-ease` (`cubic-bezier(0.4, 0, 0.2, 1)`); non-mask durations and initial trigger delays are unchanged. Hover, focus, navigation, and demo controls retain their responsive interaction timings.

| Role | Variant | Timing and behavior |
| --- | --- | --- |
| Heading | `motion-mask-rise` / `MotionHeading` | `--motion-mask`: 1000ms per line, with `--motion-mask-stagger` (200ms) between lines. Inert copies rise through clipped line windows; semantic text keeps its native wrapping. |
| Body copy | `motion-body` | `--motion-body`: 500ms. The complete paragraph or related copy group fades in while rising 16px (`--motion-body-rise`). |
| Eyebrow | `motion-typewriter` / `MotionLabel` | `--motion-character`: 80ms per character. The label reserves its full width and the caret disappears on completion. |
| Cards, imagery, and supporting surfaces | `motion-reveal` | `--motion-reveal`: 500ms. A clipped vertical mask travels upward from a 30px offset below its final position; there is no entrance scaling or curtain layer. Animate the surface as one unit, not its child text. |
| Divider | `motion-line-draw` | `--motion-line`: 800ms. Only the border draws: horizontally on sections and vertically on callouts. |
| Caption | `motion-body` with `data-motion-caption` | Same 500ms body reveal; starts at least 150ms (`--motion-caption-delay`) after the preceding visible beat. |

#### Group choreography and viewport

- `MotionReveal` waits **300ms** after a target enters its viewport trigger area. A target must be at least 16% inside the scroll viewport and at least halfway visible (capped at the inset); dividers use their leading edge. Reaching the end of a scroller allows remaining visible content to reveal. The page and article scroll root use the same rules.
- Each `data-motion-group` owns a timeline. The default stages are **0ms** for opening dividers and eyebrows, **300ms** for headings, **500ms** for body copy, and **800ms** for supporting content. Related siblings stagger **200ms** in natural reading order; primary stages are separated by **300ms**, with **300ms** between heading/body phases, and can overlap while earlier effects finish.
- `data-motion-stage` changes position without changing the effect: use `cover` before a project title, `metadata` and `details` for supporting information, and `actions` after metrics or other content. Missing stages are omitted. Use one `motion-body` wrapper around related paragraphs or metadata instead of animating each line or child independently. Keep prominent eyebrows and primary headings as individual targets. Do not nest reveal targets inside an already animated card, media frame, or text group.
- Entrances play once per visit. Skipped, keyboard-focused, anchor/restored, and reduced-motion content remains immediately readable. Without JavaScript, content is visible in its final state.

#### Motion IDs and component assignments

| Components | `data-motion-id` assignments |
| --- | --- |
| `Hero` | `home.hero.label` and `.tools-label` type; `.name` masks; `.headline` and `.current` use body motion; `.tools` reveals the tool list as one unit. |
| `SectionShell`, `SectionEyebrow`, `SectionTitle`, `SectionIntro` | `{work,ai,testimonials,contact,next-project}.divider` and `project.chapter.divider` draw. `home.work.*`, `home.articles.*`, `home.testimonials.*`, and `global.contact.*` use `.eyebrow`, `.heading`, and, where present, `.intro` or grouped `.copy` in semantic order. |
| `AiSection`, `TestimonialsSection`, `ContactSection` | `home.articles.card`, `home.testimonials.card`, and `global.contact.link` reveal as sibling surfaces; `global.contact.copy` groups the supporting copy and copyright. |
| `ProjectPreview` | `{home.work,project.next}.project-cover` uses the shared vertical mask, followed by `.project-title`, `.project-description`, two staggered `.project-metric` surfaces (when visible), and the primary “View project” link (`.project-action`) in the `actions` stage using the same vertical mask. |
| `CaseStudyPage`, `Blocks`, `Paragraph` | `project.overview.eyebrow` and `project.chapter.number` type; `.title`, `.chapter.heading`, `.outcome.heading`, and `.content.heading` mask; `.description`, grouped `.metadata`, and grouped `.content.prose` use body motion. `project.next.eyebrow` types. |
| `Cards`, `Metrics`, `TestimonialQuote` | `project.content.card`, `project.outcome.metric`, and `project.outcome.quote` use the shared clipped reveal. Metrics display their final values. |
| `Figure`, `FigureFrame`, `MediaSlot` | `{project,home.article}.figure` scopes `.title`, `.media`, `.comparison`, `.caption`, `.interactive`, and `.fallback`. `project.figure.application-step`, `.transfer-step`, and `.research-card` use the clipped reveal; `.transfer-caption` uses body motion. |
| `Callout` | `{project,home.article}.callout.border` draws; `.copy` reveals the quote and attribution as one body group. |
| `ArticleContentSection`, `ProjectMetrics`, `ContextualPromptDemo` | `home.article.metadata`, `.content-heading`, `.content-intro`, `.content-prose`, `.metric`, `.metric-note`, and `.demo.{prompt,source,validation,review,caption}` use the same roles inside the article scroll root. |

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

## Section navigation

`components/site/site-chrome.tsx` provides the shared section navigation. At desktop widths (1024px and above), it renders a fixed, vertically centered rail whose 16px inactive and 24px active marks expand with cursor proximity; section labels appear on hover and keyboard focus. Below desktop, the same section list is available through a compact, keyboard-accessible menu. Both use the page's section IDs and update the active location while scrolling. Anchor scrolling is smooth unless the visitor requests reduced motion.

The homepage list is defined by `HOME_SECTIONS` and points to `intro`, `work`, `ai`, `testimonials`, and `contact`. Case-study lists are derived from each study's overview, chapter, next-project, and contact sections. The project rail also keeps a Portfolio link for returning home. The theme toggle remains an independent upper-right control in `app/layout.tsx`. On compact screens, the fixed section menu and theme toggle sit 4px from the top and side edges; their 36px visible icon containers match project-card badges, with expanded 44px touch targets.

### Reading width and project covers

The shared `--content-max-width` is **860px** for page content and article panels. Only the password protection modal is capped at **700px**. Homepage project previews pair a 4px-padded, auto-width cover frame with a details column of equal width from `md`, and use `text-caption` (14px) for descriptions. Next Project covers keep their 40% desktop width. Both layouts stack below `md` and preserve the source image aspect ratios.

### Smooth scrolling

`SmoothScroll` owns one Lenis 1.3.17 instance per route. Tuning lives in `styles/tokens.css`:

| Token | Default | Purpose |
| --- | --- | --- |
| `--scroll-lerp` | 0.1 | Gentle interpolation and deceleration |
| `--scroll-wheel-multiplier` | 1 | Preserve input distance |

Touch stays native (`syncTouch: false`); wheel/trackpad input is not amplified. Nested scrollers, article sheets, dialogs, and explicit `data-lenis-prevent` containers retain native scrolling. No scroll snapping, locking, or artificial scroll containers are introduced. Lenis drives real window scroll events, preserving section tracking and all existing reveal viewport thresholds, delays, and stage sequencing.

Same-page anchors use Lenis with the target's existing scroll margin, hash/history updates, and focus on completion. Cross-page and history scroll resets remain instant through `ScrollToTop`, which also discards pending inertia. CSS `scroll-behavior` stays `auto` to avoid competing animation. Reduced-motion preferences are observed live: the Lenis instance is destroyed and scrolling stays native.

### Preview metric count-ups

`MetricValue` opts into `CountUp` only in the shared `ProjectPreview`, including Next Project. It listens to the existing motion scheduler's per-surface reveal start rather than adding another viewport observer. Counters run once per mounted page visit; skipped/restored/keyboard-focused surfaces show final values. Reduced-motion users see final values immediately, including when the preference changes mid-animation. Server/no-JavaScript output is the final value.

| Motion token | Default |
| --- | --- |
| `--motion-counter-duration-min` | 2000ms |
| `--motion-counter-duration-max` | 4000ms |
| `--motion-counter-delay-min` | 100ms |
| `--motion-counter-delay-max` | 250ms |
| `--motion-counter-ease-power` | 3 |

Each counter independently samples its duration and delay, starting after its metric surface's scheduled reveal. Cubic ease-out (`1 - (1 - t)^power`) settles gradually. Prefixes, suffixes, decimal precision, grouping, and percentages stay intact. An invisible final-value copy reserves space, tabular digits stabilize increments, and assistive technology receives a single final value rather than repeated announcements.

### Preview metadata and icon controls

Homepage and Next Project previews show two animated metric tiles side by side from `md`. Tiles use surface fill, 20px horizontal / 16px vertical padding, and a 2px internal gap.

Surface is #141414 in dark mode and #E0E0E0 in light mode. The light border token is #C4C4C4, shared by dividers, outlines, and inactive rail marks. In light mode, the page uses background (#EAEAEA), top-level cards use surface (#E0E0E0), and inset cards, blocks, and icon badges inside those cards use background (#EAEAEA). Standalone icon controls use surface.

Icon badges and icon controls use 36px dimensions and a 12px radius. The theme toggle and icon-only Portfolio return link share `icon-control` with surface fill and color-only hover feedback. The return link uses Phosphor ArrowRight and keeps an accessible Portfolio label. Avatars and status dots retain their circular geometry.

### Reading width, chrome, and reveal refinements

Below `lg`, chrome shares the **860px** cap and remains aligned with the reading column. From `lg` (1024px), the 40×40px theme and Portfolio controls sit 24px from the right and left viewport edges respectively. The Portfolio return control is visible on project pages at both sizes. Rail marks are 3px thick.

SectionEyebrow dots use a 16px blur with a 2px glow spread in dark mode; light mode removes the shadow entirely.

#### Mask and divider timing

Text mask duration (`--motion-mask`) is 1000ms, and clipped surface duration (`--motion-reveal`) is 500ms. Masks move **upward** into place from below the clipping boundary. Text travel (`--motion-mask-travel`) is 1.65 line heights; surface travel (`--motion-reveal-rise`) is 30px, both 50% farther. Body fades, typewriter effects, easing curves, viewport thresholds, trigger delays, and existing hover effects are unchanged. Divider duration (`--motion-line`) is 800ms.

#### Hierarchical pacing

Related siblings and masked lines stagger by 200ms (`--motion-stagger`, `--motion-mask-stagger`). Primary content groups use 300ms separation (`--motion-stage-gap`); heading/body phase changes use 300ms (`--motion-heading-gap`). Stage offsets are opening 0ms, heading 300ms, body 500ms, and supporting content 800ms. Caption-specific spacing is retained. Newly eligible batches cap their scheduled lead at the initial trigger delay (300ms) plus `--motion-sequence-cap` (1200ms), allowing large groups to overlap rather than accumulate long waits. Existing reveal thresholds and once-per-visit behavior remain intact.

#### Project preview border tracing

`PreviewBorderTrace` is reused inside the shared ProjectPreview for homepage and Next Project cards. Two SVG paths start at top center, follow opposite half-perimeters, and meet at bottom center. ResizeObserver updates the geometry to the cover frame's measured dimensions and radius, with cubic corners matching the browser's round/squircle treatment. The overlay leaves the default border, layout, and card interactions intact.

| Token | Value |
| --- | --- |
| `--motion-border-trace` | 500ms |
| `--motion-border-trace-ease` | cubic-bezier(0.4, 0, 0.6, 1) |
| `--motion-border-trace-width` | 1px |

The stroke uses `muted`: lighter in dark mode and darker in light mode. Normalized path lengths animate stroke-dashoffset between 1 and 0. Hover exit reverses from the current transition progress; keyboard focus within the card also reveals the trace. Reduced-motion mode switches states immediately. Preview titles use text-heading below md and text-display from md.

### Card interaction, borders, and testimonials

In light mode, lighter surface cards and standalone icon controls retain a 1px shared border. Darker background-filled inset cards, blocks, and icon controls use transparent borders (preserving geometry). The back and theme controls follow the same rule.

The custom cursor stays a dot over interactive elements; hover labels, arrows, and pill morphing are removed. Native text-entry cursors remain available. On press, the dot scales to 45%.

The primary “View project” link is the only interactive element in each preview. Hovering the preview or focusing the link still zooms the cover and traces its frame; the cover, title, and metrics do not activate navigation.

Testimonials stack full-width with an 8px gap; quote text uses text-heading (26px). One word in each quote is wrapped in the reusable AnimatedHighlight component: exceptional, expertise, faster, and leadership.

### Live text highlighting

AnimatedHighlight measures text fragments with Range.getClientRects so wrapped text draws in natural line order. Each line is revealed left-to-right behind the text with a mask, retaining its completed state once per mount. The draw waits until the owning entrance emits motion-complete and begins 2,000ms after the word has remained in view; if the entrance finishes later, drawing starts as soon as it completes. Restored/skipped content and reduced-motion preferences reveal highlights immediately. ResizeObserver updates fragment geometry when wrapping changes without replaying the entrance.

| Token | Value |
| --- | --- |
| `--motion-highlight-delay` | 2,000ms after entering view |
| `--motion-highlight-duration` | 500ms per line |
| `--motion-highlight-ease` | cubic-bezier(0.4, 0, 0.2, 1) |
| `--highlight-fill` | yellow at 20% opacity |

Typewriter character timing is doubled to 80ms (--motion-character); other entrance effects retain their existing timing and behavior.
