import type { CaseStudy, TransferRow } from "./types"

const securities: TransferRow[] = [
  { symbol: "GOOG", name: "Google Inc", shares: 7, amount: 7 },
  { symbol: "FXAIX", name: "Fidelity 500 Index Fund", shares: 9, amount: 9 },
  { symbol: "FSPSX", name: "Fidelity International…", shares: 22, amount: 22 },
  { symbol: "AAPL", name: "Apple Inc", shares: 10, amount: 10 },
]

export const merrill: CaseStudy = {
  slug: "merrill",
  eyebrow: "Case Study / 2027",
  title: "Merrill Edge Asset Transfer",
  description:
    "Case study: a faster, responsive asset transfer experience for Merrill wealth management clients, powered by an open finance API.",
  intro:
    "I designed and delivered the new digital asset transfer experience for wealth management clients. The new experience modernizes how clients can transfer investments from their external financial institution to Merrill, supporting broader transfer types.",
  team: ["VP, UXD (Me)", "SVP, Digital Director", "Product Managers", "Engineers"],
  timeline: ["8 months", "Released 2027"],
  sections: [
    {
      id: "the-problem",
      label: "01 – The Problem",
      title: "Relying on an API for transfer speed",
      blocks: [
        {
          type: "p",
          text: "Our current transfer experience is old, *antiquated*, and only on the web. I designed a *faster*, responsive solution that leveraged an Open Finance API where clients could connect with their external brokerage, instead of entering that information manually.",
        },
        {
          type: "p",
          text: "With the API, clients only have choose assets they want to transfer into Merrill, but it wasn't that simple. What if the API returns *missing* data? What if the data wasn't clean? What if we needed clients to verify information? This introduced a new set of *issues*.",
        },
        {
          type: "cards",
          cards: [
            {
              title: "Account Eligibility",
              icon: "shield-check",
              tone: "problem",
              body: "Clients need to select corresponding account types, such as Roth IRA to Roth IRA, rather than choose an ineligible account from the start.",
            },
            {
              title: "Incomplete Data",
              icon: "unplug",
              tone: "problem",
              body: "The API could return missing or incorrect data that wouldn't line up with Merrill's requirements, which could make the entire transfer void.",
            },
            {
              title: "Transferring Assets",
              icon: "transfer",
              tone: "problem",
              body: "Clients needed a quick, simple way to specify what and how much to transfer, which could vary from very small to very large transfers.",
            },
          ],
        },
      ],
    },
    {
      id: "the-requirements",
      label: "02 – The Requirements",
      title: "Starting with what we already knew",
      blocks: [
        {
          type: "p",
          text: "I created a new asset transfer workflow with the open finance API, defining which information clients still needed to provide, what the API could capture, and when the experience needed to collect more details if the API *failed* (Figure 2.0).",
        },
        {
          type: "transfer-steps",
          figure: { number: "Figure 2.0" },
          steps: [
            {
              step: "01",
              title: "Account Selection",
              requirement: "Required",
              items: [
                { label: "Connect with external firm", source: "api" },
                { label: "External firm account(s)", source: "api" },
                { label: "Select Merrill account", source: "you" },
              ],
            },
            {
              step: "02",
              title: "Asset Selection",
              requirement: "Required",
              items: [
                { label: "List of securities", source: "api" },
                { label: "Share and cash amounts", source: "api" },
                { label: "Full or partial transfer", source: "you" },
                { label: "Assets to include or exclude", source: "you" },
              ],
            },
            {
              step: "03",
              title: "Account Details",
              requirement: "Conditional",
              items: [
                { label: "Primary account holder(s)", source: "api" },
                { label: "Account number", source: "api" },
                { label: "Account type", source: "api" },
                { label: "Margins and options", source: "conditional" },
                { label: "Joint account holders", source: "conditional" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "design-exploration",
      label: "03 – Design Exploration",
      title: "Making asset selection quick and easy",
      blocks: [
        {
          type: "pair",
          main: [
            {
              type: "p",
              text: "I leveraged a data table to organize and support dense financial information – asset name, ticker, selection status, checkbox selector, and input transfer amount. This also worked well for screen reader *accessibility* and for large and small breakpoints (Figure 3.0). Lastly, full transfers were the most common type, so *preselecting* assets on page-load reduced the work required for a full transfer while preserving the flexibility to make a partial one.",
            },
          ],
          aside: [
            {
              "type": "figure",
              "figure": {
                "title": "Small breakpoint data tables",
                "layout": "three-column",
                "slots": [
                  {
                    "kind": "image",
                    "src": "/media/merrill/merrillFig2.0.1-640.webp",
                    "srcSet": "/media/merrill/merrillFig2.0.1-320.webp 320w, /media/merrill/merrillFig2.0.1-640.webp 640w, /media/merrill/merrillFig2.0.1-784.webp 784w",
                    "alt": "All assets selected with full transfer amounts",
                    "placeholder": "merrillFig2.0.1.png",
                    "aspect": "784 / 1238"
                  },
                  {
                    "kind": "image",
                    "src": "/media/merrill/merrillFig2.0.2-640.webp",
                    "srcSet": "/media/merrill/merrillFig2.0.2-320.webp 320w, /media/merrill/merrillFig2.0.2-640.webp 640w, /media/merrill/merrillFig2.0.2-784.webp 784w",
                    "alt": "Validation error for a zero cash transfer amount",
                    "placeholder": "merrillFig2.0.2.png",
                    "aspect": "784 / 1278"
                  },
                  {
                    "kind": "image",
                    "src": "/media/merrill/merrillFig2.0.3-640.webp",
                    "srcSet": "/media/merrill/merrillFig2.0.3-320.webp 320w, /media/merrill/merrillFig2.0.3-640.webp 640w, /media/merrill/merrillFig2.0.3-784.webp 784w",
                    "alt": "Partial asset selection with excluded and partially selected assets",
                    "placeholder": "merrillFig2.0.3.png",
                    "aspect": "784 / 1278"
                  }
                ]
              }
            },
            {
              "type": "figure",
              "figure": {
                "title": "Large breakpoint data tables",
                "layout": "two-column",
                "slots": [
                  {
                    "kind": "image",
                    "src": "/media/merrill/merrillFig2.0.4-640.webp",
                    "srcSet": "/media/merrill/merrillFig2.0.4-320.webp 320w, /media/merrill/merrillFig2.0.4-640.webp 640w, /media/merrill/merrillFig2.0.4-1280.webp 1280w",
                    "alt": "Desktop asset table showing total values and full transfer amounts",
                    "placeholder": "merrillFig2.0.4.png",
                    "aspect": "1448 / 1206"
                  },
                  {
                    "kind": "image",
                    "src": "/media/merrill/merrillFig2.0.5-640.webp",
                    "srcSet": "/media/merrill/merrillFig2.0.5-320.webp 320w, /media/merrill/merrillFig2.0.5-640.webp 640w, /media/merrill/merrillFig2.0.5-1280.webp 1280w",
                    "alt": "Desktop asset table showing excluded assets and a partial transfer",
                    "placeholder": "merrillFig2.0.5.png",
                    "aspect": "1448 / 1216"
                  }
                ]
              }
            }
          ],
        },
      ],
    },
    {
      id: "the-constraint",
      label: "04 – The Constraint",
      title: "Making large transfers manageable",
      blocks: [
        {
          type: "p",
          text: "The API backend imposed a *limit* on asset selection – clients exceeding 50 securities could only transfer their *entire* account or only up to 50 securities individually.",
        },
        {
          type: "p",
          text: "However, if a client's external account holds *ineligible* assets, such as cryptocurrency or proprietary funds, then clients with over 50 securities were *forced* to make a partial transfer. I created tailored experiences for both.",
        },
        { type: "selection-limit", figure: {}, limit: 50 },

      ],
    },
    {
      id: "implementing-a-fix",
      label: "Design Exploration",
      title: "Implementing a fix",
      blocks: [
        {
          type: "p",
          text: "I added a clear full-or-partial transfer decision after account selection. Clients transferring their entire account could continue without selecting individual assets, while partial transfers used a tailored asset-selection screen with a visible 50-security limit and contextual guidance.",
        },
        {
          "type": "figure",
          "figure": {
            "layout": "three-column",
            "slots": [
              {
                "kind": "image",
                "src": "/media/merrill/External Account Selection-1-640.webp",
                "alt": "External Account Selection-1",
                "placeholder": "External Account Selection-1.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Full or Partial-2-640.webp",
                "alt": "Full or Partial-2",
                "placeholder": "Full or Partial-2.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Asset Selection - Exceeding-640.webp",
                "alt": "Asset Selection — Exceeding",
                "placeholder": "Asset Selection - Exceeding.png",
                "aspect": "930 / 1872"
              }
            ]
          }
        },
        {
          type: "cards",
          cards: [
            {
              title: "Adding an Interstitial",
              icon: "message",
              tone: "solution",
              body: "While I explored other design solution, a radio question fulfilled the requirement without requiring the clients to understand underlying rules and complexity.",
            },
            {
              title: "Two Paths",
              icon: "split",
              tone: "solution",
              body: "An asset counter made the selection limit visible, while contextual messaging explained when clients needed to change their selections and why.",
            },
            {
              title: "Tailored Asset Selection",
              icon: "list-checks",
              tone: "solution",
              body: "Choosing a full transfer would take clients right to the last screen, while a partial transfer would allow clients to choose up to 50 securities.",
            },
          ],
        },
      ],
    },
    {
      id: "usability-testing",
      label: "05 – Usability Testing",
      title: "Finding the point where clients got stuck",
      blocks: [
        {
          type: "p",
          text: "I partnered with design research to test a click-through prototype of the new asset transfer experience. In the study, 65% of participants completed a transfer task with ease, but the remaining 35% of clients abandoned it at the same point.",
        },
        {
          type: "callout",
          text: "Clients entered $0 to not include a security, instead of deselecting a security. When the interface returned an error, they didn't know how to recover and abandoned the transfer.",
        },
      ],
    },
    {
      id: "exploring-two-solutions",
      label: "06 – Exploring Two Solutions",
      title: "Exploring two solutions",
      blocks: [
        {
          type: "p",
          text: "One way was to sync-up the checkbox and amount input (Figure 5.0). Selecting a security would update the textbox, and changing the textbox would update its selection. However, this approach introduced accessibility and dev implementation concern.",
        },
        {
          type: "p",
          text: 'The second way was *removing* the checkbox entirely, which many clients were already doing in the mobile test. We could lean into this mental model – just use the amount field to determine which assets to transfer or not. Clients would enter the amount to transfer or enter "0" to exclude a security.',
        },
        {
          type: "transfer-demo",
          figure: { number: "Figure 5.0" },
          mode: "synchronized",
          rows: securities,
          initialStatus: "4 of 4 securities have an amount entered",
          rules: {
            zeroDeselects: "Entering $0 deselects the asset",
            deselectZeroes: "deselecting an asset set its amount to $0",
            amountReselects: "entering an amount greater than $0 reselects a deselected asset",
            reselectRequiresAmount: "reselecting an asset requires users to enter a new amount",
          },
        },
        {
          type: "transfer-demo",
          figure: { number: "Figure 5.1" },
          mode: "amount-only",
          rows: securities,
          initialStatus: "4 of 4 securities transferred in full",
          rules: {
            zeroDeselects: 'Clients would enter the amount to transfer or enter "0" to exclude a security.',
          },
        },
        {
          type: "pair",
          main: [
            {
              type: "p",
              text: "Keeping both controls gave clients more *flexibility*, it was just a matter of making them work together, so I prototyped the relationship between the checkbox and amount field (Figure 5.3).",
            },
            {
              type: "p",
              text: "Entering $0 deselects the asset, while deselecting an asset set its amount to $0. On the flip side, entering an amount greater than $0 reselects a deselected asset, while reselecting an asset requires users to enter a new amount. I created a prototype to walk accessibility and engineering teams through the *behavior*.",
            },
            {
              type: "callout",
              text: "After reviewing the prototype, accessibility and development teams confirmed the interaction was technically achievable – I documented the new interaction rules for implementation.",
            },
          ],
          aside: [
            {
              type: "figure",
              figure: {
                number: "Figure 5.3",
                layout: "three-column",
                slots: [
                  {
                    kind: "image",
                    src: "/media/merrill/Asset Selection - Full Transfer-640.webp",
                    srcSet: "/media/merrill/Asset%20Selection%20-%20Full%20Transfer-320.webp 320w, /media/merrill/Asset%20Selection%20-%20Full%20Transfer-640.webp 640w, /media/merrill/Asset%20Selection%20-%20Full%20Transfer-930.webp 930w",
                    alt: "Full transfer with all assets selected",
                    placeholder: "Asset Selection - Full Transfer.png",
                    aspect: "930 / 1872",
                  },
                  {
                    kind: "image",
                    src: "/media/merrill/Asset Selection - Partial Transfer-640.webp",
                    srcSet: "/media/merrill/Asset%20Selection%20-%20Partial%20Transfer-320.webp 320w, /media/merrill/Asset%20Selection%20-%20Partial%20Transfer-640.webp 640w, /media/merrill/Asset%20Selection%20-%20Partial%20Transfer-930.webp 930w",
                    alt: "Partial transfer with selected assets and custom amounts",
                    placeholder: "Asset Selection - Partial Transfer.png",
                    aspect: "930 / 1872",
                  },
                  {
                    kind: "image",
                    src: "/media/merrill/Asset Selection - Error-640.webp",
                    srcSet: "/media/merrill/Asset%20Selection%20-%20Error-320.webp 320w, /media/merrill/Asset%20Selection%20-%20Error-640.webp 640w, /media/merrill/Asset%20Selection%20-%20Error-930.webp 930w",
                    alt: "Asset selection with transfer amount validation errors",
                    placeholder: "Asset Selection - Error.png",
                    aspect: "930 / 1872",
                  },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "high-fidelity-design",
      label: "07 – High-Fidelity Design",
      title: "Designing for every transfer scenario",
      blocks: [
        {
          type: "p",
          text: "I translated the experience into high-fidelity designs, covering the core transfer experience (Figure 6.0), conditional content (Figure 6.1), and error states (Figure 6.2).",
        },
        {
          type: "p",
          text: "I walked product and technology partners through each screen and user flow, showing how the experience should work and respond as clients moved through the transfer process.",
        },
        {
          "type": "figure",
          "figure": {
            "number": "Figure 6.0",
            "title": "Core Transfer Experience",
            "reveal": true,
            "layout": "three-column",
            "slots": [
              {
                "kind": "image",
                "src": "/media/merrill/Merrill Account Selection-640.webp",
                "alt": "Merrill Account Selection",
                "placeholder": "Merrill Account Selection.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Splash-640.webp",
                "alt": "Splash",
                "placeholder": "Splash.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Find Your FI-640.webp",
                "alt": "Find Your FI",
                "placeholder": "Find Your FI.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Connect with FI-640.webp",
                "alt": "Connect with FI",
                "placeholder": "Connect with FI.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/External Account Selection-1-640.webp",
                "alt": "External Account Selection-1",
                "placeholder": "External Account Selection-1.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Asset Selection - Full Transfer-640.webp",
                "alt": "Asset Selection — Full Transfer",
                "placeholder": "Asset Selection - Full Transfer.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Asset Selection - Partial Transfer-640.webp",
                "alt": "Asset Selection — Partial Transfer",
                "placeholder": "Asset Selection - Partial Transfer.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Review-640.webp",
                "alt": "Review",
                "placeholder": "Review.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Terms & Conditions-640.webp",
                "alt": "Terms & Conditions",
                "placeholder": "Terms & Conditions.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Transfer Success-640.webp",
                "alt": "Transfer Success",
                "placeholder": "Transfer Success.png",
                "aspect": "930 / 1872"
              }
            ]
          }
        },
        {
          "type": "figure",
          "figure": {
            "number": "Figure 6.1",
            "title": "Missing Account Details",
            "reveal": true,
            "layout": "three-column",
            "slots": [
              {
                "kind": "image",
                "src": "/media/merrill/Account Details - Empty-640.webp",
                "alt": "Account Details — Empty",
                "placeholder": "Account Details - Empty.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Account Details - Filled-640.webp",
                "alt": "Account Details — Filled",
                "placeholder": "Account Details - Filled.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Account Details - Joint-640.webp",
                "alt": "Account Details — Joint",
                "placeholder": "Account Details - Joint.png",
                "aspect": "930 / 1872"
              }
            ]
          }
        },
        {
          "type": "figure",
          "figure": {
            "number": "Figure 6.2",
            "title": "Error Handling",
            "reveal": true,
            "layout": "three-column",
            "slots": [
              {
                "kind": "image",
                "src": "/media/merrill/Account Details - Error-640.webp",
                "alt": "Account Details — Error",
                "placeholder": "Account Details - Error.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Account Details - Q1 - Error-640.webp",
                "alt": "Account Details — Q1 - Error",
                "placeholder": "Account Details - Q1 - Error.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Account Details - Q2 - Error-640.webp",
                "alt": "Account Details — Q2 - Error",
                "placeholder": "Account Details - Q2 - Error.png.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Account Details - Q4 - Error-640.webp",
                "alt": "Account Details — Q4 - Error",
                "placeholder": "Account Details - Q4 - Error.png.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Account Details - Joint - Error-640.webp",
                "alt": "Account Details — Joint - Error",
                "placeholder": "Account Details - Joint - Error.png",
                "aspect": "930 / 1872"
              },
              {
                "kind": "image",
                "src": "/media/merrill/Asset Selection - Exceeding - Error-640.webp",
                "alt": "Asset Selection — Exceeding - Error",
                "placeholder": "Asset Selection - Exceeding - Error.png",
                "aspect": "930 / 1872"
              }
            ]
          }
        },
      ],
    },
    {
      id: "the-result",
      label: "08 – The Result",
      title: "Designing within constraints, without compromising the experience",
      blocks: [
        {
          type: "p",
          text: "This project reinforced the importance of designing within *technical* realities, not just the happy path. By translating backend rules and imperfect data into clear interactions, I created an experience that determined what was possible and asked for additional information *only* when needed.",
        },
        {
          type: "bento",
          feature: {
            quote:
              "The challenge wasn't to replace a manual flow – it was adapting to real-world scenarios without passing any of that complexity on to clients.",
          },
          items: [
            { icon: "activity", title: "$19B in annual net client flows", body: "A faster transfer experience for one of Merrill's largest sources of incoming assets." },
            { icon: "unplug", title: "Connected, not keyed in", body: "Open Finance links external brokerages, so clients choose assets instead of retyping account details." },
            { icon: "list-checks", title: "Asks only when needed", body: "Missing or unclean API data triggers a targeted request rather than a full manual form." },
            { icon: "users", title: "Validated with clients", body: "Usability testing compared two solutions before committing to the high-fidelity direction." },
          ],
        },
      ],
    },
  ],
  chapters: [
    { name: "The Problem", sections: ["the-problem", "the-requirements"] },
    { name: "Design Exploration", sections: ["design-exploration", "the-constraint", "implementing-a-fix"] },
    { name: "Usability Testing", sections: ["usability-testing", "exploring-two-solutions"] },
    { name: "High-Fidelity Design", sections: ["high-fidelity-design"] },
    { name: "The Result", sections: ["the-result"] },
  ],
}
