---
title: Leading our Figma AI rollout
cardTitle: Leading our Figma AI rollout
author: Hunter Guinn
published: '2026-10-06'
updated: '2026-12-16'
preview:
  description: "Rolled out Figma AI across our Experience Design org, teaching designers where AI saves time and when human judgment matters more."
  coverAlt: "Figma file titled Welcome to Figma AI, charting the estimated credit cost of each AI task"
  metrics:
    - value: "3"
      label: "Rollout phases: explore, design, deliver"
    - value: "12%"
      label: "Monthly credits to generate one screen"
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
      At Bank of America, I led the Figma AI rollout across our Experience Design organization. The goal was to help designers understand how AI could reduce repetitive production work, improve design efficiency, and support faster delivery.

      I developed multi-day training sessions and hands-on practice files, organizing the learning experience around three stages of the design process:
    cards:
      - title: Explore
        body: Generate initial concepts from product requirements, explore alternative layouts, and develop early design directions.
      - title: Design
        body: Apply batch edits, update components, and identify inconsistencies across existing design files.
      - title: Deliver
        body: Create additional screen states, account for error handling, and identify missing scenarios before engineering handoff.
    conclusion: Rather than focusing on what AI could generate, the training emphasized where it could meaningfully improve existing workflows.
  - heading: Applying AI where it creates value
    body: >-
      One of the biggest lessons from the rollout was understanding where Canvas Agent performed best. I found Canvas Agent most useful for extending and modifying work instead of creating entirely new experiences, such as creating additional screens for different scenarios, introducing error states, updating copy, and applying batch edits that can affect dozens of screens.

      Despite being a prompt-to-design tool, open-ended prompts created layouts and patterns that required lots of manual correction. Output quality improved when I supplied a PRD, referenced specific design system components, or attached a rough wireframe, but UI results heavily depended on the quality of context.

      I also incorporated credit consumption into the training. Creating one screen from scratch used about 12% of monthly allowance. I encouraged designers to prioritize Canvas Agent only when really needed.
    comparisonTable:
      - task: Brainstorming & ideation
        recommendedTool: Copilot
        detail: Explore concepts, directions, and alternative approaches.
      - task: Image generation
        recommendedTool: Copilot
        detail: Generate visual assets and references.
      - task: Content generation
        recommendedTool: Copilot
        detail: Develop copy, messaging, and content variations.
      - task: Early UI exploration
        recommendedTool: Copilot
        detail: Explore layout ideas and develop initial design direction.
      - task: Existing UI modifications
        recommendedTool: Canvas Agent
        detail: Update components, modify screens, and apply batch edits.
      - task: Screen variations & states
        recommendedTool: Canvas Agent
        detail: Generate additional scenarios, error states, and screen variations.
      - task: Design file cleanup
        recommendedTool: Canvas Agent
        detail: Identify inconsistencies and standardize existing files.
    conclusion: >-
      The distinction was simple: use Copilot to explore ideas and develop inputs; use Canvas Agent to make changes directly within the design canvas.
    image:
      src: /images/articles/figma-ai.png
      alt: Figma canvas showing AI-generated transfer screen error states alongside the Canvas Agent prompt and conversation.
      width: 1475
      height: 890
  - heading: Extending AI beyond design production
    body: >-
      Beyond training, I used Canvas Agent to build a Figma plugin called Design Hygiene, addressing recurring inconsistencies in design files before engineering handoff.

      The plugin checks for four common issues.
    items:
      - '**Auto layout:** Identifies frames where auto layout may be missing or inconsistently applied.'
      - '**Screen discrepancies:** Flags inconsistencies across related screens.'
      - '**Layer naming:** Identifies generic or poorly named layers.'
      - '**Token alignment:** Flags design values that fall outside established design system tokens.'
    imagePlaceholder: Design Hygiene plugin interface
    conclusion: >-
      The plugin demonstrated another application of AI: rather than simply generating design deliverables, designers could use it to build lightweight tools that address recurring workflow problems.

      Together, the training and plugin helped establish a broader approach to AI adoption: automate repetitive work, apply AI where it delivers practical value, and preserve designer judgment where it matters most.
---
