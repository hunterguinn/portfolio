# Hunter Guinn portfolio

Next.js 16 / React 19 / Tailwind CSS 4. Install with `pnpm install --frozen-lockfile`, run with `pnpm dev`, and validate with `pnpm exec tsc --noEmit` and `pnpm build`.

## Design system

[`styles/tokens.css`](styles/tokens.css) is the shared source for exactly four token categories: typography, colors, spacing, and border radius. [`app/globals.css`](app/globals.css) imports it and retains the site's layout, interactions, and animation rules. Each color role has one theme variable and one matching Tailwind utility name.

### Typography

Geist is the primary text family for navigation, controls, body copy, and figures. Eyebrows use self-hosted Geist Mono. The variable WOFF2 is self-hosted at `public/fonts/Geist-Variable.woff2`, preloaded by the root layout, and supports weights 100–900. Source: the `geist` package, version 1.9.2; its SIL Open Font License is retained in `public/fonts/OFL.txt`.

| Class | Size | Weight | Line height | Letter spacing |
| --- | --- | --- | --- | --- |
| `text-hero` | 52px; 44px below `md` | 500 | 1.2 | -0.04em |
| `text-display` | 36px at every breakpoint | 500 | 1.2 | -0.04em |
| `text-heading` | 26px | 500 | 1.2 | -0.025em |
| `text-body` | 16px | 400 | 1.5 | -0.01em |
| `text-caption` | 14px | 400 | 1.5 | normal |
| `text-eyebrow` | 12px | 500 | 1.4 | 0.04em |

Card titles and metric values use medium (500) weight; prose stays regular (400). `text-strong` supplies medium emphasis. All spacing remains in the shared roles rather than local font overrides. Font sizes and layout spacing are retained; the weight and tracking hierarchy takes inspiration from the supplied Geist references.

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

All motion uses the shared tokens in `styles/tokens.css`; `components/site/motion-reveal.tsx` mirrors the trigger offset and stagger values.

| Token | Value | Use |
| --- | --- | --- |
| `--motion-ease` | cubic-bezier(0.22, 1, 0.36, 1) | Every reveal and movement |
| `--motion-intro` / `--motion-intro-step` | 1,100ms / 110ms | Page introduction groups and the gap between them |
| `--motion-reveal` | 900ms | In-view text and card reveals |
| `--motion-media` | 1,200ms | Figure and cover reveals, including the inner image settle |
| `--motion-caption-delay` | 240ms | Caption follows its image |
| `--motion-distance` / `--motion-distance-media` | 1.5rem / 2rem | Text and card rise / media rise |
| `--motion-media-scale` | 1.05 | Image starts slightly enlarged inside its clipped frame and settles to 1 |
| `--motion-stagger` / `--motion-stagger-cap` | 120ms / 360ms | Reading-order stagger and its maximum delay |
| `--motion-trigger-offset` | 48px | Reveal when the leading edge passes 48px inside the viewport |
| `--motion-card` | 400ms | Card border and background changes |
| `--motion-card-lift-duration` / `--motion-card-lift` | 350ms / -0.125rem | Shared card hover lift |
| `--motion-cover-hover` / `--motion-cover-hover-scale` | 600ms / 1.035 | Clipped project cover zoom on hover |
| `--motion-arrow` / `--motion-arrow-distance` | 250ms / 0.25rem | Arrow travel on hover |
| `--motion-button` | 250ms | Button background and border transitions |

Rules:

- Mark a meaningful content unit with `data-reveal` (`""` text and cards, `"media"` figures and covers, `"fade"` small labels). Reveal a heading with its prose, a card, a figure with its caption, or a metric row. Never animate single paragraphs, lines or icons, or wrap a whole long section.
- Units entering together stagger in reading order: heading, then intro, then cards. Media wrap their image in `.media-settle` so it eases from 1.05 to 1 within the clipped frame; captions follow 240ms later.
- Units reveal once per page visit and never fade out. Content already on screen at load is never hidden; units skipped by fast scrolling appear instantly.
- Only the page introduction uses `data-intro` with `data-intro-step` 1–4 (name, statement, role, tools; 110ms apart, settled in about 1.5s). Persistent controls are never part of it.
- Hover feedback only on interactive elements and only for fine pointers: cards (`.card-surface`, `.card-static`, `.card-hover`) lift 2px using `transform` so they compose with the entrance `translate`; `.arrow-nudge` and `.arrow-nudge-diagonal` travel 4px; `.cover-zoom` uses `scale` so it composes with the entrance settle. All card lifts share the same duration and distance tokens.
- No bounce or overshoot. No blur, rotation, parallax, animated gradients, floating or looping decoration, typewriter or word-by-word effects, or count-up numbers. Reduced-motion users get no movement.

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

The shared content maximum is 900px. Large-screen project pages add a 192px sticky text navigation column separated by 48px; both columns together top out at 900px. Homepage pages have no desktop rail. Project subsection gaps use `subsection` (96px) and `subsection-lg` (128px). Project card icon badges use 36px dimensions and the `radius-icon` token (12px).

Global navigation is a persistent floating segmented bar centered 24px from the top. Active, hovered, and keyboard-focused icons reveal their title with 12px icon-to-label spacing and a literal trailing space. Labels use a smooth 520ms transition with restrained overshoot; reduced-motion mode disables the movement. Link gaps are 4px on small screens and 8px on larger screens. The visitor-local clock uses Geist Mono, a 12-hour time, and the browser's timezone abbreviation, updating at minute boundaries and when the tab becomes visible. The Sun/Moon theme toggle is the last item inside the bar. On small screens the clock and theme toggle occupy a second row. The bar does not hide during scrolling. Project navigation remains centered, and explicit homepage section links work across routes.
