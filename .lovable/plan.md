## Goal

Add a new "Community & Resources" area to MindfulU covering mental health, neurodiversity, accessibility, peer awareness, and ways to get involved — all student-friendly, education-focused, and non-fundraising.

## Structure

A single new page at `/community` containing 4 stacked sections, plus an expansion of the existing Resources data so new categories show up on the home page too.

```text
/community
├── 1. Resource Hub        (categorized links)
├── 2. Accessibility       (features + live controls)
├── 3. Community Awareness (peer support + neurodiversity)
└── 4. Get Involved        (advocacy, volunteering, events)
```

Navigation: add "Community" link to Header (desktop + mobile) and Footer.

## 1. Resource Hub Page

Three new categories added to `resourceData.ts` (and rendered in `/community` and the existing home Resources section):

- **Mental Health Support for Students**
  - JED Foundation (jedfoundation.org) — emotional health for teens & young adults
  - Active Minds (activeminds.org) — student-led mental health awareness
  - The Steve Fund (stevefund.org) — mental health for students of color
- **Neurodiversity & Autism Support**
  - Autistic Self Advocacy Network (autisticadvocacy.org)
  - Embrace Autism (embrace-autism.com) — educational resources
  - Understood.org — learning & thinking differences (ADHD, dyslexia, autism)
- **Stress, Anxiety & Academic Pressure**
  - Anxiety & Depression Association of America (adaa.org)
  - Learning Center @ UNC — study skills & academic stress guides
  - Greater Good in Education (Berkeley) — research-backed wellbeing practices

Each entry: short student-friendly description + tag (e.g., "Neurodiversity", "Academic"). New tags added: `Neurodiversity`, `Academic`, `Peer Support`.

## 2. Accessibility Features Section

Mix of explanation + working controls (persisted to `localStorage`, per project memory):

- **Dark mode** — link to existing ThemeToggle (already built)
- **Adjustable text size** — new control: Small / Default / Large / X-Large; applies a CSS variable / `data-text-size` attr on `<html>` and scales `font-size`
- **Readable / dyslexia-friendly font** — toggle that switches body font to a readable sans (e.g., Atkinson Hyperlegible via Google Fonts) and adds letter-spacing
- **Reduced motion** — toggle that respects `prefers-reduced-motion` and disables framer-motion animations app-wide
- **Simple navigation note** — short explainer copy describing the clean nav, skip-links, and keyboard friendliness

A new `useAccessibility` hook + `AccessibilityProvider` wraps `<App />` so settings apply globally.

## 3. Community Awareness Section

Static educational content, no interactivity:

- Intro card: "Why peer support matters" — 2 short paragraphs on how everyday conversations reduce stigma.
- Neurodiversity paragraph (respectful, student tone): explains that brains work differently — autism, ADHD, dyslexia, anxiety — and that inclusion means designing spaces where different ways of thinking are expected and welcomed.
- 3 small "ways to support a friend" cards: Listen without fixing • Use respectful language • Know when to point to professional help.

## 4. Get Involved Section (non-fundraising)

Four cards with concrete student actions:

- **On campus** — start or join a wellness club, host awareness week, partner with counseling services
- **Educate** — share verified resources, attend Mental Health First Aid training
- **Volunteer** — peer listening lines, NAMI campus chapters, crisis text volunteering
- **Advocate** — write for the student paper, push for accessible course materials, support neurodivergent classmates

Informational external links only (NAMI, Mental Health First Aid, Active Minds chapters) — clearly labeled "Learn more", no donation CTAs.

## Tone & Content Rules

- Student-friendly, plain language, ~grade 9 reading level
- Professional but warm; no clinical jargon
- Education & awareness framing — zero fundraising language, no "donate", no promotional CTAs
- Respectful neurodiversity language (identity-first acceptable, no "suffers from")

## Technical Details

Files to create:
- `src/pages/Community.tsx` — page with 4 sections, framer-motion fade-ins, registered in `App.tsx` `AnimatedRoutes`
- `src/components/sections/community/ResourceHubSection.tsx`
- `src/components/sections/community/AccessibilitySection.tsx`
- `src/components/sections/community/AwarenessSection.tsx`
- `src/components/sections/community/GetInvolvedSection.tsx`
- `src/hooks/use-accessibility.ts` — context + provider; persists `{ textSize, readableFont, reducedMotion }` to `localStorage`
- `src/components/AccessibilityControls.tsx` — UI controls used inside AccessibilitySection

Files to edit:
- `src/components/resources/resourceData.ts` — add 3 categories + new tags
- `src/App.tsx` — wrap in `AccessibilityProvider`, add `/community` route
- `src/components/layout/Header.tsx` — add "Community" nav item (routes to `/community`, not a hash)
- `src/components/layout/Footer.tsx` — add Community + Get Involved links
- `src/index.css` — add `[data-text-size]` scale rules, `.font-readable` class, `[data-reduced-motion="true"] *` animation overrides
- `index.html` — preconnect + load Atkinson Hyperlegible font

Design tokens: reuse existing `--sage`, `--primary`, card-elevated, section-badge classes — no new color tokens needed. Mobile-first 375px, dark mode parity maintained.

No backend, no new dependencies. All preferences stored in `localStorage` per project constraints.
