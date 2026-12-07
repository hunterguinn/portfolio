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

`--spacing: 0.25rem` is the 4px base at the default root size. Tailwind's numeric utilities derive from it: `p-1` = 4px, `gap-3` = 12px, `px-5` = 20px, `gap-7` = 28px, and `gap-x-42` = 168px. Use whole-number multiples for layout padding, margins, and gaps.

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

#### Principles

Motion establishes reading order: introduce a heading, follow with supporting material, then settle artifacts and actions. The homepage has an overlapping editorial introduction; case studies give prose and figures smaller, quieter entrances. Keep paragraphs, cards, and interactive examples coherent. Avoid loops, parallax, bounce, and repeated emphasis in long copy. Existing interaction feedback has its own timing and is not driven by scroll.

Entrances are visible without JavaScript. The existing `MotionReveal` client component enables one-shot CSS animations for marked nodes, reads the offset from CSS, watches newly mounted content, and uses the article's scroll container when present. Ordinary startup-visible units are left alone; intro units opt into choreography at the top. Focused, skipped, and restored content is shown without waiting. Reduced motion shows final content immediately, without draws, highlights, character masking, or stagger.

#### Tokens

| Token | Value | Purpose |
| --- | --- | --- |
| `--motion-micro` | 150ms | Quick interaction timing role |
| `--motion-fast` | 250ms | Fades, quick masks, line draws and interaction aliases |
| `--motion-reveal` | 480ms | Standard slide, scale and word highlight |
| `--motion-mask` | 520ms | Prominent heading mask |
| `--motion-media` | 600ms | Media entrance and clipped image settle |
| `--motion-delay` | 100ms | Base reveal delay |
| `--motion-stagger` | 70ms | Sequence interval |
| `--motion-stagger-cap` | 280ms | Maximum added item stagger |
| `--motion-caption-delay` | 100ms | Caption lag after a single figure; extra delay after entry for comparison captions |
| `--motion-character` | 22ms | One typewriter step |
| `--motion-distance` | 16px | Standard content/card rise |
| `--motion-distance-text` | 12px | Headings and quieter prose rise |
| `--motion-distance-media` | 24px | Media frame rise |
| `--motion-card-scale` | 0.90 | Compact card start scale |
| `--motion-subtle-scale` | 0.97 | Larger surfaces, tools and metric cards |
| `--motion-media-scale` | 1.05 | Clipped image start scale |
| `--motion-trigger-offset` | 48px | Bottom inset for the page or modal observer; keep in pixels |
| `--motion-ease` | cubic-bezier(0.22, 1, 0.36, 1) | Entrance deceleration (`E` below) |
| `--motion-hover-ease` | cubic-bezier(0.33, 1, 0.68, 1) | Interaction deceleration (`H` below) |
| `--motion-card` | 400ms | Card and pill colors, and cover caret |
| `--motion-card-lift-duration` | 350ms | Card hover travel |
| `--motion-card-lift` | -0.125rem | Card hover offset |
| `--motion-cover-hover` | 400ms | Cover zoom on hover or focus |
| `--motion-cover-hover-scale` | 1.035 | Hover/focus zoom endpoint |
| `--motion-arrow` | `--motion-fast` | Link arrow nudge |
| `--motion-arrow-distance` | 0.25rem | Link arrow offset; diagonal arrows use 75% on each axis |
| `--motion-button` | `--motion-fast` | Button and nav color transitions |
| `--motion-navigation` | 520ms | Navigation label width and margin |
| `--motion-navigation-ease` | cubic-bezier(0.22, 1.08, 0.36, 1) | Preserved navigation label easing |

#### Variants

| Variant | Behavior |
| --- | --- |
| `motion-mask-rise` | A descending clip edge reveals the original line boxes in reading order as the heading rises 12px. The text still wraps naturally, and the mask gives ascenders and descenders room. |
| `motion-typewriter` | A stepped horizontal clip reveals a short monospace label at 22ms per character. The full text remains in the layout and accessible tree; no cursor. |
| `motion-word-highlight` | An inline, theme-aware tint sweeps across a chosen phrase and retracts without changing text color or metrics. |
| `motion-slide-up` | Fade from zero opacity and rise 16px (12px for case-study prose). |
| `motion-slide-scale` | Slide-up with 0.90 → 1 scale; use 0.97 for larger or quieter content. |
| `motion-stagger` | A stationary shared trigger for sequenced descendants. Independent siblings can also use `stagger(index)` with their own viewport triggers. |
| `motion-media-reveal` | Frame fades and rises; optional `media-inner` part scales 1.05 → 1 inside the clipped frame. Preserve existing media geometry. |
| `motion-line-draw` | A temporary paint layer draws an existing divider or border without changing its layout. |
| `motion-fade` | Opacity only; used for secondary labels and metadata. |

#### Motion inventory

IDs are stable selectors (`data-motion-id`) for entrances and reference names for existing interactions. `project.*` means Merrill, POS, and Unified unless stated otherwise. `P` = page viewport, `M` = article scroll viewport, `I` = initial top-of-page introduction. Times are milliseconds. `S` = 70ms per item, capped at 280ms. `Final` means immediately visible in normal layout under reduced motion. Paths in this table are relative to the repo root.

| Motion ID | Page / section | Component / file | Variant | Trigger | Duration | Delay | Stagger | Ease | Initial → final | Reduced motion |
| --- | --- | --- | --- | --- | ---: | ---: | --- | --- | --- | --- |
| `home.hero.label` | Home / Hero | `Hero` · `components/home/hero.tsx` | Typewriter | I | 22 × 16 | 100 | — | Steps | Clipped → full label | Final |
| `home.hero.name` | Home / Hero | `Hero` · `components/home/hero.tsx` | Mask rise | I | 520 | 170 | — | E | Clipped, +12px → visible | Final |
| `home.hero.headline`, `home.hero.highlight` | Home / Hero | `Hero`, `MotionHighlight` · `components/home/hero.tsx`, `components/site/motion-content.tsx` | Slide-up; word highlight | I | 480, 300 | 240, 720 | — | E | +16px / 0 opacity → visible; tint sweeps and retracts | Final |
| `home.hero.current`, `home.hero.current-label`, `home.hero.role`, `home.hero.company`, `home.hero.period` | Home / Currently | `Hero` · `components/home/hero.tsx` | Stagger; fade; slide-up | I | 250 / 480 | 310 | S (role, company, period) | E | Metadata fades or rises into place | Final |
| `home.hero.tools`, `home.hero.tools-label`, `home.hero.tool` | Home / Tools | `Hero` · `components/home/hero.tsx` | Stagger; fade; slide-scale | I | 250 / 320 | 380 | S (pills) | E | Label fades; pills rise from 0.97 | Final |
| `home.hero.scroll-cue` | Home / Hero | `Hero` · `components/home/hero.tsx` | Fade | I | 250 | 730 | — | E | Transparent → visible | Final |
| `home.work.eyebrow`, `home.work.heading`, `project.next.eyebrow` | Home / Work; projects / Next | `WorkSection`, `CaseStudyPage` · `components/home/work-section.tsx`, `components/case-study/case-study-page.tsx` | Fade; mask rise | P | 250 / 520 | 100 | — | E | Transparent or clipped → visible | Final |
| `{home.work,project.next}.project-card`, `.project-cover` | Home / Work; projects / Next | `ProjectPreview` · `components/site/project-preview.tsx` | Slide-scale; media inner | P (card) | 480 / 600 | 100 | — | E | Card +16px / 0.97 / 0 opacity → rest; clipped image 1.05 → 1 | Final |
| `{home.work,project.next}.project-title`, `.project-description` | Home / Work; projects / Next | `ProjectPreview` · `components/site/project-preview.tsx` | Mask rise; slide-up | P | 250 / 480 | 100 | — | E | Clipped +12px or faded +16px → visible | Final |
| `{home.work,project.next}.project-metric`, `.project-tag`, `.project-action` | Home / Work; projects / Next | `ProjectPreview` · `components/site/project-preview.tsx` | Slide-scale; short slide-up | P | 480 / 250 | 100 | S by group | E | Metrics fade/rise from 0.97; actions fade/rise 12px | Final |
| `home.articles.eyebrow`, `.heading`, `.intro`, `.highlight`, `.card` | Home / AI | `AiSection` · `components/home/ai-section.tsx` | Fade; mask rise; slide-up; word highlight; slide-scale | P | 250 / 520 / 480 / 480 / 480 | 100; highlight 580 | S for cards | E | Label, heading and copy settle; tint sweeps/retracts; cards rise from 0.90 | Final |
| `home.article.content-heading`, `.content-prose`, `.metric` | Home / Article dialog | `ArticleContentSection`, `ProjectMetrics` · `components/home/article-modal.tsx`, `components/site/project-metrics.tsx` | Slide-up; slide-scale | M | 480 | 100 | S for metrics | E | 12px prose rise / metrics rise from 0.97 → settled | Final |
| `home.article.demo`, `.demo.source`, `.demo.prompt`, `.demo.validation`, `.demo.review` | Home / Contextual prompt | `ContextualPromptDemo` · `components/home/contextual-prompt-demo.tsx` | Stagger; slide-up; fade | M | 900 per stage | 0 / 360 / 720 / 840 | Authored stage offsets | E | Source, prompt, validation, review reveal in sequence | Final |
| `home.testimonials.eyebrow`, `.heading`, `.card` | Home / Testimonials | `TestimonialsSection` · `components/home/testimonials-section.tsx` | Fade; mask rise; slide-scale | P | 250 / 520 / 480 | 100 | S for cards | E | Heading and whole cards settle; quotations and attributions are not split | Final |
| `global.contact.eyebrow`, `.heading`, `.copy`, `.copyright`, `.link` | All / Contact | `ContactSection` · `components/home/contact-section.tsx` | Fade; mask rise; slide-up; slide-scale | P | 250 / 520 / 480 / 250 / 480 | 100 | S for links | E | Heading unmasks; copy and labels fade in; cards rise from 0.90 | Final |
| `project.overview.eyebrow`, `.title`, `.description`, `.metadata` | Projects / Overview | `CaseStudyPage` · `components/case-study/case-study-page.tsx` | Fade; mask rise; slide-up | I | 250 / 520 / 480 / 250 | 100 / 170 / 240 / 310 | S for Team and Timeline | E | Multiline title unmasks; copy rises 12px; metadata fades | Final |
| `project.chapter.divider`, `.number`, `.heading`, `project.outcome.heading` | Projects / Chapters | `CaseStudyPage`, `SectionShell` · `components/case-study/case-study-page.tsx`, `components/site/section-shell.tsx` | Line draw; fade; mask rise | P | 250 / 250 / 520 | 100 | — | E | Existing rule draws left to right; number and headings appear | Final |
| `project.content.heading`, `.prose`, `.insight`, `.card` | Projects / Subsections | `Blocks`, `Cards`, `Paragraph` · `components/case-study/block-renderer.tsx`, `components/case-study/content-primitives.tsx` | Short mask; slide-up; highlight; slide-scale | P | 250 / 480 / 480 / 480 | 100; insight 580 | S for cards | E | Heading/prose rise 12px; selected tint sweeps/retracts; cards rise from 0.90 | Final |
| `{project,home.article}.figure.media`, `.figure.image`, `.figure.comparison`, `.figure.title`, `.figure.caption` | All / Figures | `Figure`, `FigureFrame`, `MediaSlot` · `components/case-study/figure.tsx` | Media; inner scale; fade | P / M | 600 / 250 | 100; caption 200 | Comparison 40ms, capped at 100ms | E | Frame rises 24px, images settle 1.05 → 1; titles/captions fade | Final |
| `project.figure.interactive`, `.application-step`, `.transfer-step`, `.research-card` | Projects / Interactive figures | `FigureFrame`, `ApplicationFlow`, `TransferSteps`, `ResearchSummary` · `components/case-study/figure.tsx`, `components/figures/{application-flow,transfer-steps,research-summary}.tsx` | Media; slide-up; slide-scale | P | 600 / 480 | 100 | S for steps/research | E | Figure or step rises 12px (research cards 16px / 0.90); internal state unchanged | Final |
| `{project,home.article}.callout.border`, `.callout.copy`, `.callout.attribution` | All / Callouts | `Callout` · `components/site/callout.tsx` | Line draw; slide-up; fade | P / M | 250 / 480 / 250 | 100 / 170 / 240 | — | E | Existing border draws top-down; copy rises 12px and attribution fades | Final |
| `project.outcome.quote`, `.metric` | Projects / Outcomes | `TestimonialQuote`, `Metrics` · `components/case-study/content-primitives.tsx` | Slide-up; slide-scale | P | 480 | 100 | S for metrics | E | Quote rises 12px; static metrics rise from 0.97 | Final |
| `global.metrics.count-up` | Home / Work; projects / Next | `CountUp` · `components/site/count-up.tsx` | Numeric count-up | 60% in view | 2000 or 3000 | 400 | — | Cubic out | Eligible values 0 → final only; static/nonnumeric values not newly animated | Final number |
| `global.card.hover`, `global.pill.hover` | All / Cards, pills and media panels | Card/pill selectors · `app/globals.css`; icon/quote accents in `components/home/{ai-section,testimonials-section}.tsx` | Interaction transition | Hover; button focus border | 350 lift / 400 color / 200 accents | 0 | — | H; utility easing for accents | Rest → 2px card lift and color feedback; pills color only | Color only |
| `global.preview.cover-hover`, `global.preview.caret` | Home / Work; projects / Next | `ProjectPreview` · `components/site/project-preview.tsx`, `app/globals.css` | Zoom; slide | Hover or focus | 400 | 0 | — | E / H | Image 1 → 1.035; desktop caret rises into frame | No zoom; caret snaps |
| `global.link.arrow`, `global.button.hover` | All / Links and buttons | Arrow/button selectors · `app/globals.css` | Nudge; color transition | Hover | 250 | 0 | — | E | Horizontal or diagonal nudge; button color changes | No arrow travel; color remains |
| `global.navigation`, `global.navigation.menu`, `global.navigation.anchor` | All / Navigation | `GlobalNavigation`, `ProjectSectionNav`, `ScrollToTop` · `components/site/{site-chrome,scroll-to-top}.tsx`, `app/globals.css` | Label expansion; caret rotation; native scroll | Active/hover/focus; menu toggle; anchor | 520 geometry / 250 opacity / 200 menu; browser scroll | 0 | — | Navigation curve / ease / browser | Label collapses or expands; caret rotates; scroll reaches anchor | Label snaps; native scroll is instant; existing menu caret transition retained |
| `global.cursor` | All / Fine-pointer cursor | `CustomCursor` · `components/site/custom-cursor.tsx`, `app/globals.css` | Pointer tracking, shape and label | Move, hover, press | 150–420 | Label 100 | — | Cursor-specific overshoot, E and ease | Dot ↔ label pill; press scale 0.9 | No transition; tracking remains |
| `global.modal` | Home / Article dialog | `ArticleModal` · `components/home/article-modal.tsx`, `app/globals.css` | Sheet slide and backdrop fade | Open/close | Panel 400/280; backdrop 320/260 | 0 | — | E on entry; exit cubic-in; backdrop ease-out/in | Offscreen/transparent ↔ visible | 200ms fade instead |
| `global.password.feedback` | All / Password gate | `PasswordModal` · `components/site/password-modal.tsx`, `app/globals.css` | Shake; input colors | Invalid password; focus | 360 shake | 0 | — | Ease-in-out | Short horizontal shake → rest | No shake |
| `global.toast` | All / Notifications | `ToastHost` · `components/site/toast.tsx`, `app/globals.css` | Fade and travel | Show/dismiss | 250 | 0 | — | Ease | Transparent/+12px ↔ visible | Existing toast transition retained |
| `project.merrill.transfer-controls`, `.asset-controls` | Merrill / Demos | `TransferSteps`, `TransferDemo`, `SelectionLimit` · `components/figures/{transfer-steps,transfer-demo,selection-limit}.tsx` | Interaction transitions | Scenario/selection change | 300 | 0 | — | Existing cubic / utility easing | Selector moves; status colors or row/fieldset opacity change | Existing motion-reduce rules snap selector and row/fieldset opacity |

#### Implementation guide

1. Add `data-motion="motion-slide-up"` (or another variant) and a descriptive `data-motion-id` to an existing content unit. Use `data-motion-trigger="intro"` only for the main intro; all other nodes are viewport-triggered. For sibling groups, apply `style={stagger(index)}` from `components/site/motion-content.tsx`, using source reading order.
2. For synchronized parts, use `data-motion-part` on an inner layer instead of giving it a second observer target. `media-inner` and `caption` are helper parts of the media variant. Keep the media image inside its existing clipped frame. Place `data-motion-root` on the actual overflow container for a dialog or similar surface.
3. Change defaults only in `styles/tokens.css`. To adjust a single inventory entry, target its exact ID in `app/globals.css` and set `--motion-duration`, `--motion-rise`, `--motion-scale`, `--motion-sequence`, or `--motion-base-delay`. These local overrides inherit into synchronized parts unless a part overrides them. For a single instance of a shared component, qualify its ID with the enclosing section or project instead of changing the shared rule.
4. Add variants in `app/globals.css` using the existing activation and reduced-motion gate. Prefer individual `translate`/`scale` or opacity so hover transforms stay independent. Keep content readable without the animation, verify focus and rapid jumps, and add the ID, timing and final state to this inventory.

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

The token file is independent of Next.js and requires no dependencies beyond the existing Tailwind v4 setup. Site-specific animation and layout classes remain in `app/globals.css`.

## Icons

All UI icons use `@phosphor-icons/react` with explicit `weight="regular"`, default `currentColor`, and the existing Tailwind `size-*` classes. Lucide has been removed. Tool logos, images, custom cursor graphics, and illustrations remain intact.

Use direct SSR imports in Server Components and direct CSR imports in Client Components:

```tsx
import { CaretRight } from "@phosphor-icons/react/dist/ssr/CaretRight"
// In a "use client" file: @phosphor-icons/react/dist/csr/CaretRight

<CaretRight weight="regular" className="size-4 text-muted" aria-hidden="true" />
```

Keep icon weight explicit and preserve the accessible label on the surrounding control. Do not override stroke width or add alternative weights.

## Validation of the migration

- `pnpm build` passes, including TypeScript and static generation of all four routes.
- Before/after browser comparisons cover `/`, `/merrill`, `/pos`, and `/unified` in dark and light mode at 390px, 768px, and 1440px (24 scenarios). All return HTTP 200, with no browser runtime errors and identical icon dimensions, text metrics, and rendered text/background/border colors.
- Theme persistence, email clipboard confirmation, anchor links, project navigation, arrow hover animation, page curtain transitions, and synchronized transfer controls were checked in Chrome.
- Content and image/logo files are unchanged. Existing page-level horizontal overflow on `/merrill` and `/pos` at 390px is present in both the source and migrated versions and is outside this styling migration.

The 16px `text-body` role uses regular (400) weight across pages. Card title-to-description gaps increase by 4px at the large breakpoint; smaller breakpoint gaps are retained.

Project-page metric values use the 16px body size at medium (500) weight, including metrics in Next project previews.

The shared content maximum is 900px. Project content is centered at the same width as the homepage. From 1440px, an absolutely positioned 192px rail sits 32px outside the reading column and holds viewport-centered sticky section links. Narrower screens use the existing section menu. Project subsection gaps use `subsection` (96px) and `subsection-lg` (128px). Project card icon badges use 36px dimensions and the `radius-icon` token (12px).

Global navigation is a persistent floating segmented bar centered 12px from the top. Its 8px padding and 20px outer radius nest evenly around 32px-high controls with 12px inner radii. Home, Work, Articles, and Testimonials reveal titles on active, hovered, and keyboard-focused states, with 8px icon-to-label spacing and a literal trailing space. Labels use a smooth 520ms transition with restrained overshoot; reduced-motion mode disables the movement. Link gaps are 4px on small screens and 8px on larger screens. A Contact email link uses the same address as the footer, followed by a single theme button showing the current theme's Sun or Moon icon. On small screens these utilities occupy a second row. The bar stays visible during scrolling, and explicit homepage section links work across routes.
