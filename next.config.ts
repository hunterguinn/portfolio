import type { NextConfig } from "next"
import { projects, nextProject } from "./lib/auth/protected-routes"

// The CMS resolves Markdown paths at runtime, outside Next's static tracing.
const studyFiles = Object.fromEntries(projects.map(slug => [
  `/${slug}`,
  [
    `.v0-cms/studies/${slug}.md`,
    `.v0-cms/previews/${nextProject(slug)}.md`,
    ".v0-cms/site/profile.md",
    ".v0-cms/contact/footer.md",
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
