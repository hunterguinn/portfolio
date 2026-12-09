---
title: Leading our Figma AI Transition
author: Hunter Guinn
published: '2026-10-06'
updated: '2026-12-09'
tags:
  - Figma AI
  - Learning
  - Mentorship
sections:
  - body: |-
      At Bank of America, I led the development of training for key parts of our Figma AI rollout, built a Figma plugin that flags file-structure issues, and used AI to help build interactive prototypes. Each project taught me something different about where AI helps. Sometimes I want it to give me options. Sometimes I want it to help me build a tool that follows the same rule every time. And sometimes I need it to make an interaction real enough for someone else to try.
  - heading: Give the agent something to work from
    body: |-
      When I was testing Figma’s Canvas Agent for my presentation, I found that the quality of a generated screen depended heavily on what I gave the agent. A short Markdown file spelled out the requirements. A rough wireframe showed what belonged together and which parts of the screen mattered most. Neither had to be polished. Together, they gave the agent a clearer starting point and gave me something concrete to check the result against.

      That changed how I prompted. I started specifying what to change, what to leave alone, and which action to take. Instead of asking the agent to “add validation,” I could ask it to switch existing design-system inputs to their error states, add a message appropriate to each field, and leave the rest of the screen unchanged. That gives me a visual state to review. It doesn’t prove the prototype knows when to show the error.
  - heading: Use deterministic rules when the answer shouldn’t vary
    body: |-
      I built XD Design Lint because I wanted a more consistent way to catch Auto Layout and layer-structure issues before handoff. “Clean up this file” is a broad instruction. I had to turn it into specific checks: What should the plugin look for? When is a setup likely intentional? When should it offer a fix, and when should it simply point the designer to the layer?

      AI helped me build the plugin, but the plugin itself runs explicit rules. A scan doesn’t change the file. If there’s a clear correction, the plugin can offer an undoable fix. If the right answer depends on design intent, it flags the issue for review. I handed off a working version to our plugin lead so the team had something concrete to build on.
  - heading: Build the behavior when a screen can’t explain it
    body: |-
      I reach for HTML and JavaScript when the design question is about what happens between screens. Does a chart update as someone edits a value or only after they select Apply? If a required field is missing, what stays on screen while they correct it? A static design can show the before and after, but it leaves people to fill in the steps between them.

      I use AI to help build those interactions, then test the paths that matter. I check whether an error appears at the right time, whether the values someone already entered are preserved, and whether the chart updates when intended. The prototype gives product and technology partners something to try together. Instead of talking through what should happen, we can try it and discuss whether it behaves the way we want. It doesn’t need to be production code to make that conversation more useful.
  - body: >-
      I don’t start by asking, “Can AI do this?” anymore. I ask what kind of work the task requires. If I need alternatives, I give the agent context and room to explore. If I need consistency, I write a rule. If the decision depends on behavior, I build enough of it to test. The goal isn’t to automate every design task. It’s to spend less time producing artifacts and more time evaluating solutions, challenging assumptions, and making informed product decisions.
---
