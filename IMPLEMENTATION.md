# Prioris Frontend — Implementation Summary

A clean, modular Next.js landing & pricing frontend for **Prioris by Cortex**.

## 1. Tech Stack
- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + shadcn/ui structure (`components/ui/*`, `lib/utils.ts`)
- **Theme:** Vercel `oklch` light/dark tokens + light-green `--brand` accents (`app/globals.css`)
- **Fonts:** Geist, Geist Mono, Zilla Slab (`next/font/google`)
- **Motion & Effects:** Motion (`motion/react`), GSAP, WebGL Glyph Shader, Lucide Icons, `canvas-confetti`, `@number-flow/react`

## 2. Pages & Section Flow    

### Landing Page (`/`) — [app/page.tsx](app/page.tsx)
1. **Loading Screen** — Smooth WebGL glyph wave shader (green → red exposure bands → green), Zilla Slab headline, scroll locked until text settles, then **scroll to enter** with choreographed hero reveal.
2. **Navbar** — Edge-aligned `PRIORIS by Cortex` (left), underlined center pill nav (center), `Cortex Bot` · `Log in` · `Launch Prioris` (right).
3. **Hero** — Left editorial headline with animated reveal; right glowing vector P-node logo on a `32px` blueprint grid with passing signal beams.
4. **01 // Exposure Architecture (`#platform`)** — Pinned intro with multi-plane parallax → 3-column diagonally staggered scroll stage (3 inner bars assemble into the full P-node emblem) → final center swap to *Cortex Engine is live*.
5. **What Prioris Solves (`#capabilities`)** — Pinned `4×2` hairline grid sweeping through 8 real problems/solutions (endpoints, exposed routes, P1–P4 prioritization, pipeline secret leaks, multi-profile drift, SHA-256 deduplication, HITL gates, hash-chained audit logs) with live solution readout strip.
6. **02 // Client Dashboard Showcase (`#solutions`)** — Dark obsidian band with scroll-synced + clickable feature accordion and replaceable `DashboardMockup`.
7. **03 // Cortex Bot Guide (`#cortex-bot`)** — Pinned scroll walkthrough (`GUIDE 01–04`) with animated typewriter placeholder, live replies, and prompt chips.
8. **Live Attack Surface (`#threats`)** — 3D tilted 4-row counter-scrolling crimson threat marquee, radar scan beam, and floating Prioris filter card.
9. **Why Prioris Is Here (`#why-prioris`)** — Left-aligned header + static PHP-CGI `CVE-2024-4577` card; right side `2 → 3 → 2` bento reports roll away on scroll revealing *Bugs need to be fixed before deploy*.
10. **04 // Tech Stack (`#tech-stack`)** — Pinned scroll walkthrough with localized `18px` green grid, counter-rotating 5-agent star & 8-node infra rings, readout bar, and 3 spaced rolling stack bars (`Frontend`, `Backend`, `ML & Intel`).
11. **FAQ (`#faq`)** — `SlitTypeFaq` ruled accordion with ink-flood row inversion, search, category filters, copyable `#hash` links, and scroll progress bar.
12. **Footer (`#footer`)** — Dark hairline-ruled layout with section index, draggable meridian globe, `Connect us` (`LinkedIn`, `About Cortex`, `GitHub`, `Microsoft Teams`, `Instagram`), `Company`, and a half-cropped dot-pattern **Prioris** wordmark.

### Pricing Page (`/pricing`) — [app/pricing/page.tsx](app/pricing/page.tsx)
- 3 tilted pricing tiers (**Starter**, **Professional** `[Popular]`, **Enterprise**) with animated `NumberFlow` prices, annual toggle (20% off + confetti), notes strip, shared `Navbar`, and `PriorisFooter`.

## 3. Key Files
| File | Role |
|---|---|
| `app/globals.css` | Theme tokens, grid utilities, orbit keyframes, cursor hide |
| `app/layout.tsx` | Google Fonts, metadata, global `SpreadCursor` |
| `components/SpreadCursor.tsx` | Minimal fluid-liquid `mix-blend-difference` cursor |
| `components/LoadingScreen.tsx` | Scroll-to-enter GSAP intro overlay |
| `components/ui/backgrounds-glyph.tsx` | Optimized pure-RAF WebGL glyph wave shader |
| `components/PriorisLogoMark.tsx` | Navbar mark, glowing hero emblem, scroll-assembling mark |
| `components/Navbar.tsx` | Edge-aligned navbar with active underline & `/pricing` link |
| `components/ScrollShowcase.tsx` | `01 // Exposure Architecture` section |
| `components/CapabilitiesSection.tsx` | `What Prioris Solves` pinned grid |
| `components/DashboardShowcase.tsx` | Dark dashboard feature accordion section |
| `components/DashboardMockup.tsx` | Drop-in dashboard preview (easy to swap later) |
| `components/CortexBotSection.tsx` | Interactive & scroll-linked Cortex Bot console |
| `components/ThreatMarqueeSection.tsx` | 3D threat marquee + radar beam |
| `components/ui/testimonial.tsx` | `Why Prioris Is Here` + static PHP-CGI card |
| `components/TechStackSection.tsx` | Rotating star constellation + 3 rolling stack bars |
| `components/PriorisFaqSection.tsx` | Editable FAQ items + scroll wrapper |
| `components/PriorisFooter.tsx` | Editable footer links, copy & `Connect us` list |
| `components/ui/pricing.tsx` | Reusable pricing cards with confetti toggle |

## 4. Performance & Rules
- Only theme CSS variables used in components (no random hardcoded colors).
- Replaced heavy `blur-3xl` / SVG blur / stacked `backdrop-blur` passes with pure radial gradients.
- Off-screen GSAP marquees pause via `IntersectionObserver`; WebGL shader caps DPR at `1` and pauses on curtain exit.
- `npx tsc --noEmit` passes cleanly.

## 5. Run Locally
```bash
npm install
npm run dev      # http://localhost:3000 (and /pricing)
npm run build    # production build
npm run start    # serve production build
```

## 6. Pending / Team Review Checklist
- Replace placeholder FAQ answers in `components/PriorisFaqSection.tsx`.
- Plug in real URLs for **Connect us** and **Company** `(TBD)` items in `components/PriorisFooter.tsx`.
- Swap `components/DashboardMockup.tsx` with the final real dashboard UI or screenshot.
- Confirm final pricing numbers/routes and connect auth/login & FastAPI `/api/v1/*` endpoints.
- Share any additional PDF-specific capabilities to add into `components/CapabilitiesSection.tsx`.
