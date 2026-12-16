---
title: Leading our Figma AI rollout
cardTitle: Leading our Figma AI rollout
readMinutes: 5
author: Hunter Guinn
published: '2026-10-06'
updated: '2026-12-16'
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
      One of the biggest lessons from the rollout was understanding where Canvas Agent performed best.

      Despite the promise of prompt-to-design workflows, generating production-ready UI from an open-ended prompt remained inconsistent. Without sufficient context, outputs often included generic layouts, incorrect component usage, and patterns that required significant manual correction.

      The quality of the output improved considerably when designers supplied structured inputs, such as a PRD, references to established design system components, or a rough wireframe. These constraints gave the agent a clearer direction and reduced the amount of rework required.

      I found Canvas Agent most useful for extending and modifying existing work rather than creating entirely new experiences. Tasks like duplicating screens, introducing error states, updating copy, and applying changes across multiple screens were particularly well suited to automation. Designers could spend more time evaluating solutions, challenging assumptions, and making informed product decisions.

      I also incorporated credit consumption into the training. Larger generations could consume significant resources without necessarily producing usable results. I demonstrated approximate credit usage across common tasks and encouraged designers to prioritize work with a stronger return on investment.

      For example, generating a 10-screen flow from scratch could require substantial refinement, while applying a standardized component or token update across hundreds of existing screens offered a more practical use of AI.
    comparisonTable:
      - task: Brainstorming & ideation
        copilotRecommendation: Recommended
        copilot: Explore concepts, directions, and alternative approaches.
        canvasRecommendation: Avoid
        canvasAgent: Unnecessary for open-ended exploration.
      - task: Image generation
        copilotRecommendation: Recommended
        copilot: Generate visual assets and references.
        canvasRecommendation: Avoid
        canvasAgent: Not ideal for standalone image generation.
      - task: Content generation
        copilotRecommendation: Recommended
        copilot: Develop copy, messaging, and content variations.
        canvasRecommendation: Avoid
        canvasAgent: Avoid using credits for simple copywriting.
      - task: New UI concepts
        copilotRecommendation: Recommended
        copilot: Explore layouts and develop initial design direction.
        canvasRecommendation: Avoid
        canvasAgent: Unreliable without structured inputs and design constraints.
      - task: Existing UI modifications
        copilotRecommendation: Avoid
        copilot: Not designed for direct canvas manipulation.
        canvasRecommendation: Recommended
        canvasAgent: Modify screens, update components, and apply batch edits.
      - task: Screen variations & states
        copilotRecommendation: Avoid
        copilot: Cannot directly generate and manage canvas variations.
        canvasRecommendation: Recommended
        canvasAgent: Create additional states, scenarios, and error handling.
      - task: Design file cleanup
        copilotRecommendation: Avoid
        copilot: Cannot directly inspect and modify Figma files.
        canvasRecommendation: Recommended
        canvasAgent: Identify inconsistencies and standardize existing files.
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
