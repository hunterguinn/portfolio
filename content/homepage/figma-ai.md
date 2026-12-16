---
title: Leading our Figma AI transition
cardTitle: Leading our Figma AI transition
readMinutes: 4
author: Hunter Guinn
published: '2026-10-06'
updated: '2026-12-15'
tags:
  - label: Figma AI
    icon: sparkle
  - label: Design systems
    icon: layout
  - label: Human judgment
    icon: scales
sections:
  - heading: Scaling design through AI
    body: >-
      At Bank of America, I led the Figma AI rollout across our Experience Design organization. I developed multi-day learning sessions and hands-on practice files that gave designers an opportunity to experiment with AI using familiar project work.

      I structured my sessions around prompt demonstrations and practical applications throughout the design process:
    items:
      - 'Explore: Generate initial concepts from written requirements, explore alternative layouts, and compare different approaches to a workflow.'
      - 'Design: Apply repetitive edits across multiple screens, update components, and standardize layer naming.'
      - 'Deliver: Create additional screen states, account for error handling, and identify missing scenarios.'
    conclusion: I encouraged designers to be specific about what the agent should accomplish, which frames it should reference, and what should remain unchanged.
    image:
      src: /images/articles/figma-ai.png
      alt: Figma canvas showing AI-generated transfer screen error states alongside the Canvas Agent prompt and conversation.
      width: 1475
      height: 890
  - heading: Where the AI agent falls short
    body: >-
      One of the first things I discovered while experimenting with the Canvas Agent was how heavily the quality of its output depended on the context it received. Generating a screen in seconds offers little value if it takes longer to correct than it would have taken to design from scratch.

      Open-ended prompts often produced generic layouts, inconsistent component usage, and designs that required significant manual correction. Providing a requirements document, referencing specific design system components, or attaching a rough wireframe produced more useful starting points.
  - heading: Focusing on high-value tasks
    cards:
      - title: File hygiene
        body: >-
          Because AI relies on file structure and metadata rather than visual intent, clean source files lead to better results. The Canvas Agent can rename hundreds of frames, audit detached styles, and draft component-usage documentation.
      - title: Design exploration
        body: >-
          Generate high-fidelity concepts from a requirements document or simple wireframe to move past the blank page. Designers can then evaluate the strongest direction and develop it with greater intention.
      - title: Handoff support
        body: >-
          Use final screen designs to ask the agent to switch specific components into error states. Designers can also add the required error components and provide the copy for the agent to apply.
  - heading: Building our own tools
    body: >-
      Aside from this presentation, I’ve also used the Canvas Agent to build a Figma plugin called Design Hygiene, which helps designers identify inconsistencies in their files before handing them off to engineering.

      The plugin checks for four common issues.
    items:
      - 'Auto layout — Identifies frames where auto layout may be missing or inconsistently applied.'
      - 'Screen discrepancies — Flags inconsistencies across related screens.'
      - 'Layer naming — Identifies generic or poorly named layers that make files difficult to navigate.'
      - 'Token alignment — Flags design values that fall outside established design system tokens.'
    conclusion: >-
      I used the plugin as a practical example of how designers could identify a recurring problem in their workflow and build a tool to address it. It also opened up a broader conversation about where custom automation could improve design quality and consistency across the organization.

      [Image placeholder — Design Hygiene plugin interface]
  - heading: Delegate the assembly, keep the judgment
    body: >-
      Some of the most repetitive tasks in our design process are specific to how our organization works. These presented an opportunity to explore how designers could use AI to build their own tools.

      The greatest opportunities I found were in tasks with clear instructions, established patterns, and predictable outcomes. Spending less time assembling screens, wiring interactions, and checking files gives designers more time to evaluate solutions, challenge assumptions, and make informed product decisions.
---
