---
title: Merrill Edge Asset Transfer
eyebrow: Case Study / 2027
description: >-
  Case study: a faster, responsive asset transfer experience for Merrill wealth management clients, powered by an
  open finance API.
intro: >-
  I designed and delivered the new digital asset transfer experience for wealth management clients. The new
  experience modernizes how clients can transfer investments from their external financial institution to Merrill,
  supporting broader transfer types.
team:
  - 'VP, UXD (Me)'
  - 'SVP, Digital Director'
  - Product Managers
  - Engineers
timeline:
  - 8 months
  - Released 2027
chapters:
  - name: The Problem
    sections:
      - id: the-problem
        title: Relying on an API for transfer speed
        lead: >-
          Our current transfer experience is old, *antiquated*, and only on the web. I designed a *faster*,
          responsive solution that leveraged an Open Finance API where clients could connect with their external
          brokerage, instead of entering that information manually.


          With the API, clients only have choose assets they want to transfer into Merrill, but it wasn't that
          simple. What if the API returns *missing* data? What if the data wasn't clean? What if we needed clients
          to verify information? This introduced a new set of *issues*.
        blocks:
          - cards:
              - title: Account Eligibility
                body: >-
                  Clients need to select corresponding account types, such as Roth IRA to Roth IRA, rather than
                  choose an ineligible account from the start.
                icon: shield-check
              - title: Incomplete Data
                body: >-
                  The API could return missing or incorrect data that wouldn't line up with Merrill's requirements,
                  which could make the entire transfer void.
                icon: unplug
              - title: Transferring Assets
                body: >-
                  Clients needed a quick, simple way to specify what and how much to transfer, which could vary
                  from very small to very large transfers.
                icon: transfer
      - id: the-requirements
        title: Starting with what we already knew
        lead: >-
          I created a new asset transfer workflow with the open finance API, defining which information clients
          still needed to provide, what the API could capture, and when the experience needed to collect more
          details if the API *failed* (Figure 2.0).
        blocks:
          - demo: transfer-steps
  - name: Design Exploration
    sections:
      - id: design-exploration
        title: Making asset selection quick and easy
        blocks:
          - prose: >-
              I leveraged a data table to organize and support dense financial information – asset name, ticker,
              selection status, checkbox selector, and input transfer amount. This also worked well for screen
              reader *accessibility* and for large and small breakpoints (Figure 3.0). Lastly, full transfers were
              the most common type, so *preselecting* assets on page-load reduced the work required for a full
              transfer while preserving the flexibility to make a partial one.
          - figure:
              title: Small breakpoint data tables
              layout: three-column
              slots:
                - kind: image
                  src: /media/merrill/merrillFig2.0.1-640.webp
                  widths:
                    - 320
                    - 640
                    - 784
                  alt: All assets selected with full transfer amounts
                  placeholder: merrillFig2.0.1.png
                  aspect: 784 / 1238
                - kind: image
                  src: /media/merrill/merrillFig2.0.2-640.webp
                  widths:
                    - 320
                    - 640
                    - 784
                  alt: Validation error for a zero cash transfer amount
                  placeholder: merrillFig2.0.2.png
                  aspect: 784 / 1278
                - kind: image
                  src: /media/merrill/merrillFig2.0.3-640.webp
                  widths:
                    - 320
                    - 640
                    - 784
                  alt: Partial asset selection with excluded and partially selected assets
                  placeholder: merrillFig2.0.3.png
                  aspect: 784 / 1278
          - figure:
              title: Large breakpoint data tables
              layout: two-column
              slots:
                - kind: image
                  src: /media/merrill/merrillFig2.0.4-640.webp
                  widths:
                    - 320
                    - 640
                    - 1280
                  alt: Desktop asset table showing total values and full transfer amounts
                  placeholder: merrillFig2.0.4.png
                  aspect: 1448 / 1206
                - kind: image
                  src: /media/merrill/merrillFig2.0.5-640.webp
                  widths:
                    - 320
                    - 640
                    - 1280
                  alt: Desktop asset table showing excluded assets and a partial transfer
                  placeholder: merrillFig2.0.5.png
                  aspect: 1448 / 1216
      - id: the-constraint
        title: Making large transfers manageable
        lead: >-
          The API backend imposed a *limit* on asset selection – clients exceeding 50 securities could only
          transfer their *entire* account or only up to 50 securities individually.


          However, if a client's external account holds *ineligible* assets, such as cryptocurrency or proprietary
          funds, then clients with over 50 securities were *forced* to make a partial transfer. I created tailored
          experiences for both.
        blocks:
          - demo: selection-limit
      - id: implementing-a-fix
        title: Implementing a fix
        lead: >-
          I added a clear full-or-partial transfer decision after account selection. Clients transferring their
          entire account could continue without selecting individual assets, while partial transfers used a
          tailored asset-selection screen with a visible 50-security limit and contextual guidance.
        blocks:
          - figure:
              layout: three-column
              slots:
                - kind: image
                  src: /media/merrill/External Account Selection-1-640.webp
                  alt: External Account Selection-1
                  placeholder: External Account Selection-1.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Full or Partial-2-640.webp
                  alt: Full or Partial-2
                  placeholder: Full or Partial-2.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Asset Selection - Exceeding-640.webp
                  alt: Asset Selection — Exceeding
                  placeholder: Asset Selection - Exceeding.png
                  aspect: 930 / 1872
          - cards:
              - title: Adding an Interstitial
                body: >-
                  While I explored other design solution, a radio question fulfilled the requirement without
                  requiring the clients to understand underlying rules and complexity.
                icon: message
              - title: Two Paths
                body: >-
                  An asset counter made the selection limit visible, while contextual messaging explained when
                  clients needed to change their selections and why.
                icon: split
              - title: Tailored Asset Selection
                body: >-
                  Choosing a full transfer would take clients right to the last screen, while a partial transfer
                  would allow clients to choose up to 50 securities.
                icon: list-checks
  - name: Usability Testing
    sections:
      - id: usability-testing
        title: Finding the point where clients got stuck
        lead: >-
          I partnered with design research to test a click-through prototype of the new asset transfer experience.
          In the study, 65% of participants completed a transfer task with ease, but the remaining 35% of clients
          abandoned it at the same point.
        blocks:
          - callout: >-
              Clients entered $0 to not include a security, instead of deselecting a security. When the interface
              returned an error, they didn't know how to recover and abandoned the transfer.
      - id: exploring-two-solutions
        title: Exploring two solutions
        lead: >-
          One way was to sync-up the checkbox and amount input (Figure 7.0). Selecting a security would update the
          textbox, and changing the textbox would update its selection. However, this approach introduced
          accessibility and dev implementation concern.


          The second way was *removing* the checkbox entirely, which many clients were already doing in the mobile
          test. We could lean into this mental model – just use the amount field to determine which assets to
          transfer or not. Clients would enter the amount to transfer or enter "0" to exclude a security.
        blocks:
          - demo: synchronized
          - demo: amount-only
          - prose: >-
              Keeping both controls gave clients more *flexibility*, it was just a matter of making them work
              together, so I prototyped the relationship between the checkbox and amount field (Figure 7.2).


              Entering $0 deselects the asset, while deselecting an asset set its amount to $0. On the flip side,
              entering an amount greater than $0 reselects a deselected asset, while reselecting an asset requires
              users to enter a new amount. I created a prototype to walk accessibility and engineering teams
              through the *behavior*.
          - callout: >-
              After reviewing the prototype, accessibility and development teams confirmed the interaction was
              technically achievable – I documented the new interaction rules for implementation.
          - figure:
              layout: three-column
              slots:
                - kind: image
                  src: /media/merrill/Asset Selection - Full Transfer-640.webp
                  widths:
                    - 320
                    - 640
                    - 930
                  alt: Full transfer with all assets selected
                  placeholder: Asset Selection - Full Transfer.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Asset Selection - Partial Transfer-640.webp
                  widths:
                    - 320
                    - 640
                    - 930
                  alt: Partial transfer with selected assets and custom amounts
                  placeholder: Asset Selection - Partial Transfer.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Asset Selection - Error-640.webp
                  widths:
                    - 320
                    - 640
                    - 930
                  alt: Asset selection with transfer amount validation errors
                  placeholder: Asset Selection - Error.png
                  aspect: 930 / 1872
  - name: High-Fidelity Design
    sections:
      - id: high-fidelity-design
        title: Designing for every transfer scenario
        lead: >-
          I translated the experience into high-fidelity designs, covering the core transfer experience (Figure
          8.0), conditional content (Figure 8.1), and error states (Figure 8.2).


          I walked product and technology partners through each screen and user flow, showing how the experience
          should work and respond as clients moved through the transfer process.
        blocks:
          - figure:
              title: Core Transfer Experience
              layout: three-column
              slots:
                - kind: image
                  src: /media/merrill/Merrill Account Selection-640.webp
                  alt: Merrill Account Selection
                  placeholder: Merrill Account Selection.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Splash-640.webp
                  alt: Splash
                  placeholder: Splash.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Find Your FI-640.webp
                  alt: Find Your FI
                  placeholder: Find Your FI.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Connect with FI-640.webp
                  alt: Connect with FI
                  placeholder: Connect with FI.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/External Account Selection-1-640.webp
                  alt: External Account Selection-1
                  placeholder: External Account Selection-1.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Asset Selection - Full Transfer-640.webp
                  alt: Asset Selection — Full Transfer
                  placeholder: Asset Selection - Full Transfer.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Asset Selection - Partial Transfer-640.webp
                  alt: Asset Selection — Partial Transfer
                  placeholder: Asset Selection - Partial Transfer.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Review-640.webp
                  alt: Review
                  placeholder: Review.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Terms & Conditions-640.webp
                  alt: Terms & Conditions
                  placeholder: Terms & Conditions.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Transfer Success-640.webp
                  alt: Transfer Success
                  placeholder: Transfer Success.png
                  aspect: 930 / 1872
          - figure:
              title: Missing Account Details
              layout: three-column
              slots:
                - kind: image
                  src: /media/merrill/Account Details - Empty-640.webp
                  alt: Account Details — Empty
                  placeholder: Account Details - Empty.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Account Details - Filled-640.webp
                  alt: Account Details — Filled
                  placeholder: Account Details - Filled.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Account Details - Joint-640.webp
                  alt: Account Details — Joint
                  placeholder: Account Details - Joint.png
                  aspect: 930 / 1872
          - figure:
              title: Error Handling
              layout: three-column
              slots:
                - kind: image
                  src: /media/merrill/Account Details - Error-640.webp
                  alt: Account Details — Error
                  placeholder: Account Details - Error.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Account Details - Q1 - Error-640.webp
                  alt: Account Details — Q1 - Error
                  placeholder: Account Details - Q1 - Error.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Account Details - Q2 - Error-640.webp
                  alt: Account Details — Q2 - Error
                  placeholder: Account Details - Q2 - Error.png.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Account Details - Q4 - Error-640.webp
                  alt: Account Details — Q4 - Error
                  placeholder: Account Details - Q4 - Error.png.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Account Details - Joint - Error-640.webp
                  alt: Account Details — Joint - Error
                  placeholder: Account Details - Joint - Error.png
                  aspect: 930 / 1872
                - kind: image
                  src: /media/merrill/Asset Selection - Exceeding - Error-640.webp
                  alt: Asset Selection — Exceeding - Error
                  placeholder: Asset Selection - Exceeding - Error.png
                  aspect: 930 / 1872
  - name: The Result
    sections:
      - id: the-result
        title: 'Designing within constraints, without compromising the experience'
        lead: >-
          This project reinforced the importance of designing within *technical* realities, not just the happy
          path. By translating backend rules and imperfect data into clear interactions, I created an experience
          that determined what was possible and asked for additional information *only* when needed.
        blocks:
          - callout: >-
              The challenge wasn't to replace a manual flow – it was adapting to real-world scenarios without
              passing any of that complexity on to clients.
steps:
  - step: '01'
    title: Account Selection
    requirement: Required
    items:
      - label: Connect with external firm
        source: api
      - label: External firm account(s)
        source: api
      - label: Select Merrill account
        source: you
  - step: '02'
    title: Asset Selection
    requirement: Required
    items:
      - label: List of securities
        source: api
      - label: Share and cash amounts
        source: api
      - label: Full or partial transfer
        source: api-on-success
      - label: Assets to include or exclude
        source: you
  - step: '03'
    title: Account Details
    requirement: Conditional
    items:
      - label: Primary account holder(s)
        source: api
      - label: Account number
        source: api
      - label: Account type
        source: api
      - label: Margins and options
        source: conditional
      - label: Joint account holders
        source: conditional
selectionLimit: 50
securities:
  - symbol: GOOG
    name: Google Inc
    shares: 7
    amount: 7
  - symbol: FXAIX
    name: Fidelity 500 Index Fund
    shares: 9
    amount: 9
  - symbol: FSPSX
    name: Fidelity International…
    shares: 22
    amount: 22
  - symbol: AAPL
    name: Apple Inc
    shares: 10
    amount: 10
synchronizedRules:
  zeroDeselects: Entering $0 deselects the asset
  deselectZeroes: deselecting an asset set its amount to $0
  amountReselects: entering an amount greater than $0 reselects a deselected asset
  reselectRequiresAmount: reselecting an asset requires users to enter a new amount
amountRules:
  zeroDeselects: Clients would enter the amount to transfer or enter "0" to exclude a security.
---
