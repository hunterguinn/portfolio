---
title: Leading our Figma AI Transition
cardTitle: Leading our Figma AI transition
readMinutes: 4
cardYear: 2027
author: Hunter Guinn
published: '2026-10-06'
updated: '2026-12-13'
tags:
  - label: Figma AI
    icon: sparkle
  - label: Design systems
    icon: layout
  - label: Human judgment
    icon: scales
sections:
  - body: |-
      At Bank of America, I led the Figma AI rollout across our Experience Design organization. I developed multi-day learning sessions and hands-on practice files that gave designers an opportunity to experiment with AI using familiar design scenarios.

      I focused on three areas where I saw the greatest potential to improve our workflows — the Canvas Agent, rapid prototyping, and custom plugin creation.
    metrics:
      - value: 100+
        label: designers
  - body: |-
      One of the first things I discovered while experimenting with the Canvas Agent was how heavily the quality of its output depended on the context it received.

      Open-ended prompts often produced generic layouts, inconsistent component usage, and designs that required significant manual correction. Providing a requirements document, referencing specific design system components, or attaching a rough wireframe produced more useful starting points.
    image:
      alt: Canvas Agent demonstration
      width: 1600
      height: 900
  - body: >-
      I structured my sessions around practical applications throughout the design process.
    items:
      - 'Design exploration — Generate initial concepts from written requirements, explore alternative layouts, and compare different approaches to a workflow.'
      - 'Design production — Apply repetitive edits across multiple screens, update components, and standardize layer naming.'
      - 'Handoff preparation — Create additional screen states, account for error handling, and identify missing scenarios.'
    conclusion: I encouraged designers to be specific about what the agent should accomplish, which frames it should reference, and what should remain unchanged.
  - body: |-
      Building a prototype can become time-consuming when an experience involves conditional logic, multiple application states, or interactions that depend on user input.

      I showed designers how to use AI to translate existing designs into functional prototypes and explore behaviors that would otherwise require extensive manual setup.
    image:
      alt: AI-generated interactive prototype
      width: 1600
      height: 900
  - body: >-
      Some of the scenarios we explored included:
    items:
      - Form validation and contextual error handling.
      - Conditional workflows based on client selections.
      - Dynamic calculations and real-time interface updates.
      - Responsive layouts across different screen sizes.
    conclusion: The ability to quickly simulate these behaviors gives designers more opportunities to evaluate an interaction, communicate an idea to product partners, and identify gaps before development begins.
  - body: |-
      Some of the most repetitive tasks in our design process are specific to how our organization works. These presented an opportunity to explore how designers could use AI to build their own tools.

      One example was a custom Figma plugin I developed called Design Hygiene, which helps designers identify inconsistencies in their files before handing them off to engineering.
    image:
      alt: Design Hygiene plugin interface
      width: 1600
      height: 900
  - body: The plugin checks for four common issues.
    items:
      - 'Auto layout — Identifies frames where auto layout may be missing or inconsistently applied.'
      - 'Screen discrepancies — Flags inconsistencies across related screens.'
      - 'Layer naming — Identifies generic or poorly named layers that make files difficult to navigate.'
      - 'Token alignment — Flags design values that fall outside established design system tokens.'
    conclusion: I used the plugin as a practical example of how designers could identify a recurring problem in their workflow and build a tool to address it. It also opened up a broader conversation about where custom automation could improve design quality and consistency across the organization.
  - body: Throughout the rollout, I encouraged designers to evaluate AI based on how much time and effort it saved across the entire task, including the time spent reviewing and correcting its output.
    callout: Generating a screen in seconds offers little value if it takes longer to correct than it would have taken to design from scratch.
  - body: The greatest opportunities I found were in tasks with clear instructions, established patterns, and predictable outcomes. Spending less time assembling screens, wiring interactions, and checking files gives designers more time to evaluate solutions, challenge assumptions, and make more informed product decisions.
---
