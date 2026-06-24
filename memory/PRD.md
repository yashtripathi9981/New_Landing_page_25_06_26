# Asklytics — Premium 3D Landing Page

## Problem Statement
Generate a new premium, advanced-feeling landing page with 3D scenes that immediately
communicate what the product does. Keep warm terracotta + cream (premium editorial),
mix r3f hero + CSS 3D rest of page, replace the existing Landing entirely, both
visualization styles, all sections.

## Architecture
- **Frontend only.** React 19 + CRA + Tailwind v3.4 + shadcn/ui.
- 3D hero: `@react-three/fiber` + `@react-three/drei` + `three` (frosted glass core,
  orbiting KPI tiles, mini bar chart, query bubble, particles, rings).
- Rest of page: Framer Motion CSS 3D (tilt cards, scroll-perspective mock UIs).
- Coded mocks throughout (no external image assets).
- Existing backend (`/api/`) untouched — landing is fully static.

## What's been implemented (2026-12)
- [x] Replaced `/app/frontend/src/App.js` to render single `/` Landing route
- [x] Landing composed of 13 sections in order:
      Nav, Hero (r3f, lazy-loaded), LiveDemo, ThreeStepFlow, FeatureGrid,
      **AskYourDataFlow (NEW · 4-step NLQ chat walkthrough)**,
      **AutoDashFlow (NEW · 4-step AI dashboard wizard)**,
      **SmartFormsFlow (NEW · Build→Collect→Dashboard→Alerts)**,
      UseCases (tabbed), Comparison (table vs traditional BI), Security, Pricing
      (monthly/annual toggle, 4 plans), HomeFaq (shadcn accordion), FinalCTA, Footer
- [x] Brand tokens: terracotta family (`brand-50..900`), cream backdrop, Fraunces + Inter + JetBrains Mono fonts
- [x] WebGL hero: orbiting tiles, frosted glass core, particles, rings (right-positioned on lg+)
- [x] Hero quick-stats strip with 4 metric cards (2.4s / 14+ / 9 / 100%)
- [x] **Perf**: HeroScene code-split via React.lazy + Suspense w/ CSS fallback;
       removed drei `<Environment>` HDR; particles 120→60; MeshTransmission samples 4→2
- [x] Each flow section auto-cycles its 4 steps every ~3.5s; clicking a step pauses the cycle
- [x] CSS 3D: scroll-driven perspective on flow mocks, hover tilt on feature cards
- [x] All interactive elements have `data-testid` (kebab-case)
- [x] Testing agent passed 100% across 3 iterations

## User Personas
- Founder/PM asking ad-hoc questions of company data
- Data analyst replacing Tableau/Power BI for 80% of questions
- Marketing/Finance/Ops team lead needing self-service answers

## Core Requirements (static)
- Premium editorial feel (Linear/Vercel/Stripe level)
- Warm terracotta (#C8623F) + cream palette ONLY
- Hero uses real WebGL (r3f) — must feel "alive"
- All sections must communicate the product visually with coded mocks
- Fully responsive

## Backlog (P1/P2)
- P1: Auth pages (Login/Signup/Forgot/Reset) — wire to backend `/api/auth`
- P1: Add `/v2`-style route for the in-app workspace (replaces the SEO promise)
- P2: Add 16 SEO landing pages (tableau-alternative, etc.)
- P2: Add public report/dashboard share pages (/reports/public/:token)
- P2: Lighthouse pass — code-split r3f scene, reduce bundle

## Next Tasks
- Wire Sign in / Start Free CTAs to actual auth routes
- Replace mailto: footer contact with real address
