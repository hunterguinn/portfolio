import type { NextConfig } from "next"
import { projects } from "./lib/auth/protected-routes"

// Markdown files are read at runtime, outside Next's static tracing.
const studyFiles = Object.fromEntries(projects.map(slug => [
  `/${slug}`,
  [
    `content/projects/${slug}.md`,
    // Every preview: the next-project card and the dots island's names.
    ...projects.map(project => `content/global/${project}.md`),
    "content/global/profile.md",
    "content/global/footer.md",
  ],
]))

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    ...studyFiles,
    "/media/[...path]": ["./private/media/**/*"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ]
  },
}

export default nextConfig
