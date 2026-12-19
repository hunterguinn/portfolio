# Hunter Guinn portfolio

Next.js 16, React 19, TypeScript and Tailwind CSS 4. Use Node 24 and pnpm 11.

## Local setup

Run `pnpm install --frozen-lockfile` and `pnpm dev`. Open [localhost:3000](http://localhost:3000). Run `pnpm exec tsc --noEmit` and `pnpm build` before shipping. Use `pnpm start` to preview the production build.

To test project access, set `PROJECT_PASSWORD_HASH` (a bcrypt hash, base64-encoded to avoid dollar-sign expansion) and `PROJECT_SESSION_SECRET` (a random secret of at least 32 characters) in `.env.local` and in the deployment environment. Never commit secrets. Configure `KV_REST_API_URL` and `KV_REST_API_TOKEN` for shared rate limiting. Otherwise limits apply per server instance.

## Edit content

Edit the Markdown files in [`content/`](content/) directly and rebuild to publish. Keep existing slugs and section IDs stable. v0 remains available for project setup and deployment.

- `content/homepage/` holds the homepage and the articles, which render as pages at `/articles/<slug>` in the order set in [`lib/content/articles.ts`](lib/content/articles.ts). Use an exact quote substring for a testimonial highlight.
- `content/global/` holds site metadata, footer copy and links, and project previews. Previews are public on the homepage and at the end of each project; enter metrics exactly as displayed, including prefixes and suffixes.
- `content/projects/` holds studies with chapters and sections in reading order. Separate paragraphs with a blank line, wrap emphasis in single asterisks and use one field per block. Keep figure references in the copy up to date. Demo blocks use the corresponding structured fields in the same entry.

Place study media in `private/` (for example `private/merrill/`) and reference it with `/media/…`. The website checks the session before reading studies or serving media. Anyone with repository access can read committed files and history.

## Code and design

- `app/` contains routes, metadata, server actions and the authenticated media handler.
- `components/` groups homepage sections, study layouts, interactive figures and shared site controls.
- [`lib/content/reader.ts`](lib/content/reader.ts) reads and validates Markdown frontmatter server-side. [Content schemas](lib/content/schemas.ts) and [study schemas](lib/content/study-schema.ts) define the fields. [Project order](lib/auth/protected-routes.ts) drives previews, navigation and deployment file tracing.
- `assets/` holds project preview covers and, in `assets/testimonials/`, testimonial portraits used throughout the site. `public/` holds fonts, their license and public article images.
- [Design tokens](styles/tokens.css) define typography, theme colors, spacing, radii and motion. Use the shared Tailwind roles in components. [Global styles](app/globals.css) handle layout, interactions and keyframes. Preserve motion groups and check desktop, mobile, both themes and reduced motion after visual changes.
