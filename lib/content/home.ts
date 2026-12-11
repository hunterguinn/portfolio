import merrillCover from "@/assets/homepage/merrill.png"
import posCover from "@/assets/homepage/point-of-sale.png"
import unifiedCover from "@/assets/homepage/unified.png"
import type { ProjectSummary, StackTool } from "./types"

export const home = {
  headline:
    "Designing banking and investing experiences that simplify complexity, challenge assumptions, and improving the way people interact with products.",
  greeting: "Hey, I'm Hunter 👋",
  current: {
    role: "Vice President, Product Designer",
    company: "Bank of America",
    period: "2022 - Present",
  },
  stack: [
    { name: "Figma", src: "/images/stack/figma-replacement.png" },
    { name: "Codex", src: "/images/stack/codex.png" },
    { name: "Sketch", src: "/images/stack/sketch.png" },
    { name: "Adobe", src: "/images/stack/adobe.png" },
    { name: "Jira", src: "/images/stack/jira.png" },
    { name: "Vercel", src: "/images/stack/vercel.png" },
    { name: "Framer", src: "/images/stack/framer.png" },
  ] satisfies StackTool[],
  work: {
    title: "Selected Works",
    label: "Projects",
    projects: [
      {
        slug: "merrill",
        href: "/merrill",
        title: "Merrill Edge Asset Transfer",
        category: "Native app",
        year: "2027",
        description:
          "Redesigned how clients move investments into Merrill, handling new account type transfers, missing API data, and high security transfers.",
        team: ["Product Design (Lead) • Digital Product • Investment Operations • Engineers • API Tech Team"],
        cover: {
          src: merrillCover,
          alt: "Merrill Edge on a phone: finding a financial institution for an asset transfer",
        },
        metricIcons: ["landmark", "wallet"],
        insight: {
          icon: "database",
          title: "Data to Design",
          body: "I translated inconsistent API data and complex account requirements into clearer workflows.",
        },
        metrics: [
          {
            value: "$80B+",
            label: "Assets moved annually",
            counter: { to: 80, prefix: "$", suffix: "B+" },
          },
          {
            value: "4M+",
            label: "Accounts supported",
            counter: { to: 4, suffix: "M+" },
          },
        ],
      },
      {
        slug: "pos",
        href: "/pos",
        title: "Point-of-Sale Software",
        category: "Responsive web",
        year: "2026",
        description:
          "Brought an external software in-house, establishing design patterns across payment devices and protecting business continuity for merchants.",
        team: ["Product Design (Lead) • Merchant Services • Product Management • Engineers • Platform Architecture"],
        cover: {
          src: posCover,
          alt: "Point-of-sale tablet showing an order screen with menu items and a $63.98 total",
        },
        metricIcons: ["credit-card", "store"],
        insight: {
          icon: "blocks",
          title: "Building 1 to n",
          body: "I established reusable components to support consistent experiences across payment devices.",
        },
        metrics: [
          {
            value: "16.6B",
            label: "Annual transactions",
            counter: { to: 16.6, suffix: "B", decimals: 1 },
          },
          {
            value: "700K",
            label: "Merchants served",
            counter: { to: 700, suffix: "K" },
          },
        ],
      },
      {
        slug: "unified",
        href: "/unified",
        title: "Unified Client Application",
        category: "Responsive web",
        year: "2025",
        description:
          "Developed a multi-product application, balancing simpler onboarding with complex eligibility, risk, and compliance requirements.",
        team: ["Product Design (Lead) · Product Management · Small Business CXO · Risk & KYC • Sales"],
        cover: {
          src: unifiedCover,
          alt: "Business Advantage application on a laptop: selecting business credit card products",
        },
        metricIcons: ["layers", "briefcase"],
        insight: {
          icon: "workflow",
          title: "xFN Collaboration",
          body: "I aligned stakeholders around eligibility rules and competing scenarios to create a multi-product application.",
        },
        metrics: [
          {
            value: "50%",
            label: "Reduced submission time",
            counter: { to: 50, suffix: "%" },
          },
          {
            value: "3.4M+",
            label: "SMB clients served",
            counter: { to: 3.4, suffix: "M+", decimals: 1 },
          },
        ],
      },
    ] satisfies ProjectSummary[],
  },
  ai: {
    title: "Scaling design through AI",
    label: "Recently",
    intro:
      "I'm currently leading our Figma AI enablement through hands-on learning sessions and design mentorship across the organization. I'm also exploring how AI-assisted prototyping, reusable components, and automation can improve the way we design, communicate, and build products.",

  },
}
