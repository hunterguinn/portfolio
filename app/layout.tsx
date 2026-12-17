import type { Metadata, Viewport } from "next"
import { ThemeProvider } from "next-themes"
import { SmoothScroll } from "@/components/site/smooth-scroll"
import { ScrollToTop } from "@/components/site/scroll-to-top"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { ThemeColor } from "@/components/site/theme-color"
import { CustomCursor } from "@/components/site/custom-cursor"
import { GridBackground } from "@/components/site/grid-background"
import { ContextMenuGuard } from "@/components/site/context-menu-guard"
import { MotionReveal } from "@/components/site/motion-reveal"
import { getProfile } from "@/lib/content/reader"
import { ProjectAccessGate } from "@/components/site/project-access-gate"
import "./globals.css"

export async function generateMetadata(): Promise<Metadata> {
  const { title, name, description } = await getProfile()
  return { title: { default: title, template: `%s · ${name}` }, description }
}

// The site opens in the dark theme regardless of the system setting; ThemeColor follows later changes.
export const viewport: Viewport = {
  themeColor: "#0d0d0d", // Dark --background in styles/tokens.css
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { email } = await getProfile()
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/GeistMono-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: "history.scrollRestoration='manual'" }} />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="theme">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
          >
            Skip to content
          </a>
          <div className="page-chrome chrome-theme top-6 flex items-center justify-end">
            <ThemeToggle />
          </div>
          <ThemeColor />
          <ScrollToTop />
          <SmoothScroll />
          <GridBackground />
          <main id="main">{children}</main>
          <MotionReveal />
          <ProjectAccessGate email={email} />
          <CustomCursor />
          <ContextMenuGuard />
        </ThemeProvider>
      </body>
    </html>
  )
}
