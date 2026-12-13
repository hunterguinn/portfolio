# Hunter Guinn portfolio

Next.js 16, React 19, TypeScript and Tailwind CSS 4. Use Node 24 and pnpm 11.

## Local setup

Run `pnpm install --frozen-lockfile` and `pnpm dev`. Open [localhost:3000](http://localhost:3000). Run `pnpm exec tsc --noEmit` and `pnpm build` before shipping. Use `pnpm start` to preview the production build.

To test project access, set `PROJECT_PASSWORD_HASH` (a bcrypt hash, base64-encoded to avoid dollar-sign expansion) and `PROJECT_SESSION_SECRET` (a random secret of at least 32 characters) in `.env.local` and in the deployment environment. Never commit secrets. Configure `KV_REST_API_URL` and `KV_REST_API_TOKEN` for shared rate limiting. Otherwise limits apply per server instance.

## Edit content

Run `pnpm exec v0-cms start` to open the local editor. Save and commit the changed Markdown in [`.v0-cms/`](.v0-cms/). Rebuild to publish. Keep existing slugs and section IDs stable.

- **Site and contact** hold metadata, the shared email address, footer copy and links.
- **Homepage and articles** hold the hero, tools, section headings, testimonials and article dialogs. Use an exact quote substring for a testimonial highlight.
- **Previews** are public on the homepage and at the end of each project. Enter metrics exactly as displayed, including prefixes and suffixes.
- **Studies** contain chapters and sections in reading order. Separate paragraphs with a blank line, wrap emphasis in single asterisks and use one field per block. Keep figure references in the copy up to date. Demo blocks use the corresponding structured fields in the same entry.

Place study media in `private/media/` and reference it with `/media/…`. The CMS image uploader writes to `public/` and is for public images only. The website checks the session before reading studies or serving media. Anyone with repository access can read committed files and history.

## Code and design

- `app/` contains routes, metadata, server actions and the authenticated media handler.
- `components/` groups homepage sections, study layouts, interactive figures and shared site controls.
- `lib/cms.ts` reads entries server-side. [CMS config](v0-cms.config.ts) and [study schemas](lib/content/study-schema.ts) define the fields. [Project order](lib/auth/protected-routes.ts) drives previews, navigation and deployment file tracing.
- `assets/` holds imported covers and portraits. `public/` holds fonts, their license and public article images.
- [Design tokens](styles/tokens.css) define typography, theme colors, spacing, radii and motion. Use the shared Tailwind roles in components. [Global styles](app/globals.css) handle layout, interactions and keyframes. Preserve motion groups and check desktop, mobile, both themes and reduced motion after visual changes.
