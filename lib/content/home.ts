import merrillCoverOne from "@/assets/homepage/merrillCover-1.png"
import merrillCoverTwo from "@/assets/homepage/merrillCover-2.png"
import posCoverOne from "@/assets/homepage/POScover-1.png"
import posCoverTwo from "@/assets/homepage/POScover-2.png"
import unifiedCover from "@/assets/homepage/unifiedCover-1.png"
import type { AiCard, ProjectSummary, StackTool, Testimonial } from "./types"

export const home = {
  headline:
    "I design financial experiences by connecting customer needs, business priorities, and technical realities, turning complex requirements into interfaces that are easier to use and build.",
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
          "I helped redesign how clients move investments into Merrill, simplifying external account connections, asset selection, and complex transfer requirements into a more manageable digital experience.",
        team: ["Product Design (Lead) • Digital Product • Investment Operations • Engineers • API Tech Team"],
        background: "/images/home/merrill-bg.webp",
        mockups: {
          layout: "phones",
          images: [
            { src: merrillCoverOne, alt: "Merrill Edge on a phone: finding a financial institution for an asset transfer" },
            { src: merrillCoverTwo, alt: "Merrill Edge on a phone: selecting assets and transfer amounts" },
          ],
        },
        metricIcons: ["landmark", "wallet"],
        insight: {
          icon: "database",
          title: "Data to Design",
          body: "I translated inconsistent API data and complex account requirements into clearer workflows.",
        },
        metrics: [
          {
            value: "$19B",
            label: "Annual net client flows",
            counter: { to: 19, prefix: "$", suffix: "B" },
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
          "Following a vendor exit, I helped bring a critical point-of-sale platform in-house, establishing reusable design patterns across payment devices while supporting business continuity for merchants.",
        team: ["Product Design (Lead) • Merchant Services • Product Management • Engineers • Platform Architecture"],
        background: "/images/home/pos-bg.webp",
        mockups: {
          layout: "terminals",
          images: [
            { src: posCoverOne, alt: "PAX payment terminal showing a $32.54 purchase and accepted payment methods" },
            { src: posCoverTwo, alt: "PAX A800 handheld terminal showing a $200 pre-authorization and keypad" },
          ],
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
            label: "Annual payment transactions processed",
            counter: { to: 16.6, suffix: "B", decimals: 1 },
          },
          {
            value: "700K",
            label: "Merchant locations served",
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
          "I helped consolidate applications for business checking, credit cards, and payment services into a single experience, balancing simpler onboarding with complex eligibility, risk, and compliance requirements.",
        team: ["Product Design (Lead) · Product Management · Small Business CXO · Risk & KYC • Sales"],
        background: "/images/home/unified-bg.webp",
        mockups: {
          layout: "browser",
          images: [
            { src: unifiedCover, alt: "Business Advantage application in a browser: selecting business credit card products" },
          ],
        },
        metricIcons: ["layers", "briefcase"],
        insight: {
          icon: "workflow",
          title: "xFN Collaboration",
          body: "I aligned stakeholders around eligibility rules and competing scenarios to create a multi-product application.",
        },
        metrics: [
          {
            value: "8-in-1",
            label: "Multi-product experience",
            counter: { to: 8, suffix: "-in-1" },
          },
          {
            value: "3.4M+",
            label: "Small business clients served",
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
      "At Bank of America, I'm leading Figma AI enablement through hands-on learning sessions, designer mentorship, and practical tooling. Alongside this work, I'm exploring how AI-assisted prototyping, reusable components, and automation can improve the way teams design, communicate, and build products.",
    cards: [
      {
        body: "Supporting designers as they strengthen their Figma skills, adopt more consistent practices, and discover opportunities to improve their workflows.",
        articleTitle: "Leading Figma AI Adoption",
        articleContent: [
          {
            body: "Since adopting Figma AI, I’ve led learning sessions across our design organization to help designers, researchers, and content strategists connect emerging capabilities to everyday product work.\n\nThe sessions covered the canvas AI agent, AI-assisted prototyping, design-to-code workflows, and plugin creation. I focused on where these capabilities could reduce repetitive work, accelerate exploration, and support product delivery—not simply how to use a new feature.",
          },
          {
            heading: "Structuring the learning experience",
            body: "I structured the sessions around three stages of the product design process: discovery, design, and delivery.\n\nTo support hands-on learning, I created a shared Figma playground with prepared screens where participants could experiment with prompts, compare approaches, and learn alongside one another. This gave people with different levels of experience a low-risk environment to ask questions and develop their own judgment about where AI could be useful.",
          },
          {
            heading: "Exploring AI across the design process",
            body: "During discovery, I demonstrated how written requirements and our internal design system could provide context for early design concepts.\n\nSimple wireframes helped establish layout direction before moving into higher-fidelity exploration. Existing screens provided a starting point for exploring alternative approaches while retaining familiar components and interaction patterns.\n\nThe purpose was to make ideas concrete sooner, giving designers something to evaluate, question, and refine. Generating an interface was a starting point for discussion, rather than evidence that the underlying problem had been solved.",
          },
          {
            heading: "Building repeatable practices",
            body: "The quality of AI-generated output depends heavily on the context and guidance it receives. I demonstrated practical techniques for making prompts more specific and keeping the resulting designs aligned with our existing work:",
            items: [
              "Attach written requirements and reference relevant designs.",
              "Identify which frames to use, what to change, and what must remain unchanged.",
              "Establish layout direction through simple wireframes.",
              "Reference existing design system components rather than generating new ones.",
            ],
            conclusion: "I emphasized reviewing the output against those instructions. A plausible-looking screen still needs to be evaluated for consistency, completeness, and whether it addresses the intended scenario. To make these practices repeatable, I distributed shared instructions, prepared examples, and prompt templates tailored to our organization’s work.",
          },
          {
            heading: "Applying AI with judgment",
            body: "For delivery, I demonstrated how contextual prompts could extend an existing design into interactive prototypes, validation states, and recovery paths.\n\nThese examples focused on the behavior between screens: what changes when a client enters an unexpected value, encounters an error, or needs to review a decision before continuing.\n\nThe most valuable application of AI isn’t automating every design task. It’s recognizing which tasks can be accelerated and which decisions still require human judgment.\n\nI see AI as a way to spend less time producing design artifacts and more time evaluating solutions, challenging requirements, and making informed product decisions.\n\nMy role in leading this work is to help people build both practical capability and the judgment to use it thoughtfully. The opportunity is to reach meaningful design milestones sooner without compromising the quality of the thinking behind them.",
          },
        ],
        meta: { author: "Hunter Guinn", published: "2026-10-06", updated: "2026-11-18", tags: ["Figma AI", "Learning", "Mentorship"] },
      },
      {
        body: "Strengthening Figma skills, component practices, and shared workflows to help designers work more consistently and effectively across teams.",
        articleTitle: "Helping designers grow",
        articleContent: [
          {
            heading: "Starting with everyday design problems",
            body: "Alongside leading our Figma AI transition, I host monthly training sessions where designers can explore tooling topics, ask questions, and troubleshoot challenges in their current work.\n\nThe sessions focus on problems designers encounter regularly: layouts that break when content changes, uncertainty about how to configure a component, or repetitive tasks that could be handled more efficiently. These questions give the learning a practical purpose and help connect technical concepts to familiar situations.",
          },
          {
            heading: "Teaching the reasoning behind the technique",
            body: "My approach emphasizes understanding why something works, alongside knowing how to do it.\n\nFor example, a layout might look right until a label gets longer or the screen gets smaller. I use situations like these to explain how sizing and layout settings work together, helping designers identify the cause of a problem rather than repeatedly adjusting individual elements.\n\nI also connect design-tool concepts to how interfaces are built. Understanding these relationships helps designers make more deliberate decisions about structure, responsiveness, and reuse.",
          },
          {
            heading: "Supporting different experience levels",
            body: "I structure sessions around foundational and advanced topics so designers can participate at different stages of their development.\n\nFoundational sessions cover layout, responsive sizing, component usage, and file organization. Advanced sessions explore component properties, variables, prototyping logic, and more complex interface patterns.\n\nThe open Q&A format gives people room to bring their own questions. Someone building confidence with auto layout can get support with the fundamentals, while a more experienced designer can work through a complex component or workflow challenge.",
          },
        ],
        meta: { author: "Hunter Guinn", published: "2026-09-15", updated: "2026-11-04", tags: ["Figma", "Design Systems", "Craft"] },
      },
      {
        body: "Building interactive prototypes that bring complex workflows, application states, and design decisions to life beyond static mockups.",
        articleTitle: "AI-powered prototypes",
        articleContent: [
          {
            heading: "Beyond the ideal flow",
            body: "A screen can look finished while important questions are still open. What happens when data arrives late? If a request fails, can someone retry without losing their work? Does the same flow work for people with different permissions or account types?\n\nThese are common questions in financial products, and they’re hard to answer by reviewing screens one at a time. I use prototypes to show how those conditions affect what people can see, do, and recover from.",
          },
          {
            heading: "Making product decisions testable",
            body: "I use AI-assisted development to build HTML and JavaScript prototypes that respond to inputs, business rules, and simulated system responses. A team can walk through a flow, trigger an error, and see which information carries over when they try again.\n\nBuilding the prototype also exposes gaps in the requirements. A rule like “let the user retry” still leaves a design decision: should retrying repeat the entire step or just the part that failed? Working through that behavior gives design, product, and engineering something concrete to discuss before implementation.",
          },
          {
            heading: "Choosing the right level of fidelity",
            body: "I use Figma to explore layouts, compare directions, and collaborate. I move into code when the decision depends on how an experience changes over time or across conditions.\n\nI pair the prototype with requirements and component references so teammates can trace what they see back to the decisions behind it. I also document the process and share reusable resources so other designers can apply it to their own work.",
          },
        ],
        meta: { author: "Hunter Guinn", published: "2026-08-11", updated: "2026-10-27", tags: ["Prototyping", "Workflows", "Interaction"] },
      },
      {
        body: "Exploring how shared tokens, reusable components, and AI-assisted tooling can connect design decisions with implementation.",
        articleTitle: "Connecting design systems to code with AI",
        articleContent: [
          {
            heading: "Start with what repeats",
            body: "When I start a project, I look for decisions the team will make repeatedly. Which actions need the same treatment? Which layouts share a structure? Where does the experience need to vary?\n\nThose questions help me decide what belongs in the system. The goal is to give designers and engineers a shared starting point so they can spend more time on the decisions specific to each feature.",
          },
          {
            heading: "Build the foundation",
            body: "I define recurring choices for typography, color, spacing, and corner radius as shared tokens. For example, a form can use one spacing token between a label and its input. If that spacing changes, the team can update it in one place and see which layouts use it.\n\nI apply the same thinking to components. For a form field, I define how it handles helper text, errors, and disabled states. Documenting those details gives designers and engineers a shared reference for how the component looks and behaves.",
          },
          {
            heading: "Make the system easier to extend",
            body: "As a product grows, I use new work to test where the system holds up and where it needs to evolve. When a new workflow needs a variation, I check whether an existing component can support it and whether other workflows would benefit from the same change.\n\nThat’s what makes a design system valuable to me. It carries decisions forward, so each project can build on what the team has already learned.",
          },
        ],
        meta: { author: "Hunter Guinn", published: "2026-11-02", updated: "2026-11-24", tags: ["Design Systems", "Code", "AI"] },
      },
    ] satisfies AiCard[],
  },
  testimonials: {
    label: "Testimonials",
    title: "Hear it from others",
    items: [
      {
        quote:
          "Hunter is an exceptional design leader and educator. His learning and development sessions have raised design skills across the organization.",
        name: "Natasha McMichael",
        role: "Digital Executive, Bank of America",
      },
      {
        quote:
          "Hunter took the lead the Figma routine, identifying the needs of the team and creating opportunities for designers to continuously learn, collaborate, and deepen their expertise.",
        name: "Elsy Lao",
        role: "Design Leadership, Bank of America",
      },
      {
        quote:
          "Hunter's direction helped all associated teams get to final requirements, make decisions, and deliver so much faster than they possibly could have in any other circumstance.",
        name: "Nate Ernst",
        role: "Senior Design Principal, Bank of America",
      },
      {
        quote:
          "Hunter demonstrates leadership with a diverse range of stakeholders. He is the most sought-after and productive member of the team.",
        name: "Hunter Priester",
        role: "Design Director, Wells Fargo",
      },
    ] satisfies Testimonial[],
  },
}
