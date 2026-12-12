---
title: Leading our Figma AI Transition
cardTitle: Leading our Figma AI transition
readMinutes: 4
author: Hunter Guinn
published: '2026-10-06'
updated: '2026-12-11'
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
      At Bank of America, I led the development of training for key parts of our Experience Design team’s Figma AI rollout. I created a hands-on playground where designers could try the tools on familiar work, compare results, and decide what was worth using. I wanted the training to answer a practical question: Where can AI speed up design work, and where do we still need to slow down and make a judgment?

      One of the clearest lessons came from testing Canvas Agent. I found that the quality of an AI-generated screen depended heavily on what I gave the agent to work with. A short requirements markdown file or rough wireframe greatly helped the agent produce a more useful starting point than asking it to design a screen from a broad description. Using it out of the box often produces generic layouts, detached components, and interface friction.
  - heading: Where unconstrained canvas agents fall short
    body: 'Without clear constraints, the canvas agent fails in four predictable ways:'
    items:
      - 'It amplifies messy files: Without strict naming and token hierarchies, the agent defaults to generic patterns and multiplies existing inconsistencies.'
      - 'System ties break: Even in organized files, it often ignores variables, detaches instances, or invents arbitrary padding—making cleanup slower than manual work.'
      - 'Complex layouts fall short: While passable on basic mobile screens, it struggles with dense desktop UI, data tables, and responsive breakpoints.'
      - 'UX and credit friction: Accidental triggers into agent mode interrupt flow, while re-prompting to fix basic alignment burns through monthly AI credits.'
  - heading: Make your design system agent-readable
    numbered: true
    body: 'Because AI reads metadata rather than visual intent, structural hygiene directly improves output:'
    items:
      - 'Align naming with code: Replace labels like Card v2 FINAL with clean component and prop names matching production code.'
      - 'Write component descriptions: Add plain-English usage rules so the agent knows when and how to pick each block.'
      - 'Use slots over hidden layers: Build containers with typed instance-swap slots and exposed properties instead of hidden layers that confuse AI layout logic.'
      - 'Attach living guidelines: Add a markdown rules file to block recurring habits, like inventing custom headers instead of using your standard navigation.'
  - heading: Focus on high-ROI chores
    numbered: true
    body: 'Use the built-in agent where speed matters more than open-ended layout decisions:'
    items:
      - 'Bulk file hygiene: Rename hundreds of layers, audit detached styles, or draft component docs in seconds.'
      - 'Realistic content: Replace “Lorem ipsum” with domain-specific copy or localized strings without breaking Auto Layout.'
      - 'Throwaway wireframes: Generate quick rough directions to beat blank-page syndrome before building the winner properly.'
  - heading: Guard scope and credits
    numbered: true
    body: 'Select only the specific frame you want to edit so hidden layers don’t skew outputs or waste credits. When a prompt works well for recurring chores like token audits, turn it into a lightweight generative plugin so future runs cost zero credits.'
  - heading: Delegate the assembly, keep the judgment
    body: >-
      The goal of bringing Figma’s canvas agent into a design workflow isn’t to automate every task. It is to spend less time assembling screens, wiring interactions, and applying repetitive edits—freeing up time to evaluate solutions, challenge assumptions, and make informed product decisions.

      When you pair an agent-readable library with external MCP workflows, the boundary becomes clear: delegate the bulk hygiene and assembly, verify the system ties, and keep layout hierarchy and product judgment firmly in human hands.
---
