# Website brief: the Tessra scroll story (for the new chat)

6 December 2026 · Scope item 5 (landing page), built as an interactive 3D scroll story.
Read with `CLAUDE.md` (rules, stack, honesty) and `docs/case-study-strategy.md` (the argument).

---

## 1. What the site must do

1. **Show Tessra** as a believable product, in 9 scroll beats.
2. **Sell RCintel** without saying "hire me" until the end: by the last beat, a founder with a
   hardware product should think *"this person would save me from building the wrong thing."*
3. **Stay honest:** concept disclaimer visible; every estimate labelled; no fake clients,
   numbers, testimonials or sign-ups. CTAs go to RCintel.

**Audience:** founders and product teams of hardware/IoT/EV/industrial devices (RCintel's
future clients), plus anyone who opens the Tessra link.

---

## 2. The scroll story (one section per beat)

| # | Section | Words (from `docs/brand/06-messaging-and-copy.md` + strategy) | Motion / 3D |
|---|---|---|---|
| 1 | **Hero: the token** | "Every handshake counts." + one-line sub + concept line + 2 CTAs | 3D badge on a lanyard, slow idle sway. The T-slot mark splits into two halves and locks back |
| 2 | **The waste** | "Most event conversations end in a pile of cards." ≈ ₹2–2.6 lakh stall spend (labelled estimate) | Cards fan out and scatter; a cost counter ticks up with an "estimate" label |
| 3 | **The sketch** | "It started as an engineer's sketch." | Concept sketch v0 slides in, captioned "Concept sketch v0, AI-assisted" |
| 4 | **The turn** | "The research said: the money isn't in the screen." ₹10–40 badge vs ₹4,000–12,000 lead capture | Two bars drawn to scale; the badge recedes, the lead list comes forward |
| 5 | **Fix the inside** | "Freeze the outside. Fix the inside." 9 of 10 issues fixed inside | **The signature moment:** scroll explodes the 3D badge into its 7 layers in the corrected order (bezel → TFT → PCB → battery → ferrite → NFC tag → back cover), with numbered callouts; the PCB in Board Blue |
| 6 | **The screen** | "Designed for 240 × 320 pixels, read from two metres." | Badge faces the camera; the screen cycles the terminal screens (live, from the renderer); buttons light as screens change |
| 7 | **The bond** | "Tap. Agree. Follow up." | A phone taps the back; profile → lead with consent stamp → report, as a 3-step flow |
| 8 | **The system** | "One studio, one system." | Tokens (3 colours, type) flow into badge, dashboard, site |
| 9 | **The ask** | "Building something with a small screen, data or physical controls? Talk to RCintel." + boilerplate | Badge returns to rest; CTA; footer with disclaimer and links |

**Motion rules (design-spec §5, brand):** motion explains, never decorates. One idea per
section. Respect `prefers-reduced-motion` (show the end state of each beat, no scrubbing).

---

## 3. The 3D badge

- **Build it procedurally** in React Three Fiber from the product drawing (DWG PR-01), not
  from a downloaded model: body 55 × 85 × 14 mm, r = 6 mm corners, lanyard lug, 3 buttons,
  status LED; 7 internal layers for the exploded view.
- **Materials:** case = gunmetal plastic, matte (not metal); PCB = Board Blue `#29506B`;
  battery = rule `#D8CBB8`; ferrite = pencil `#6B655E`; NFC coil drawn as lines.
- **The screen is live:** use `components/badge/screens.ts` (`drawBadge`) to draw into a
  240 × 320 canvas and use it as a `CanvasTexture` with nearest-neighbour filtering. The 3D
  badge then shows the real screens, terminal theme by default.
- **Lighting:** soft, studio, one key light; paper-coloured background. No neon, no bloom.

---

## 4. Assets ready to use

| Asset | Path |
|---|---|
| Logo (mark, paper, blue, favicon, lockup) | `docs/brand/assets/logo/tessra-mark*.svg`, `tessra-lockup.svg` |
| Hero sketch | `docs/brand/assets/hero/tessra-concept-sketch-v0.png` (+ `-1200.jpg`, `-1600.webp`) |
| Product drawing, brand sheet | `docs/brand/drawings/pr-01-tessra-badge.svg`, `br-01-brand-sheet.svg` |
| Screen renderer + sample people | `components/badge/screens.ts`, `components/badge/personas.ts` |
| Tokens | `lib/tokens.ts` (Drawing Paper, Case Black, Board Blue + badge colours) |
| Copy | `docs/brand/06-messaging-and-copy.md` §4 |
| Figures + sources | `docs/research-findings.md` §2, §8 |

Fonts: IBM Plex Sans, IBM Plex Mono, Kalam (notes only), VT323 (badge screens only).

---

## 5. Tech

- Existing Next.js app (App Router, TypeScript) in this repo; **Next 16: read
  `node_modules/next/dist/docs/` before writing code** (see `AGENTS.md`).
- 3D: `three` + `@react-three/fiber` + `@react-three/drei`. Scroll: GSAP ScrollTrigger
  (or drei `ScrollControls`). Pick one scroll system, not both.
- **Performance budget (CLAUDE.md): Lighthouse ≥ 90 on mobile.** So: lazy-load the 3D
  canvas after first paint; static poster image of the badge as the LCP element; cap DPR at
  2; no post-processing; a no-WebGL fallback that shows the drawings.
- Accessibility: WCAG 2.1 AA; all copy in HTML (not in the canvas); keyboard reachable CTAs.

---

## 6. Out of scope for this chat
Simulator (`/badge`), dashboard and report, case-study MDX. Link to them as "coming" or
leave the links out until they exist.

## 7. Definition of done
- [ ] 9 beats, in order, readable with motion off
- [ ] 3D badge with the exploded view on scroll and the live screen texture
- [ ] Concept disclaimer visible; estimates labelled; no invented claims
- [ ] Lighthouse mobile ≥ 90; reduced-motion and no-WebGL fallbacks work
- [ ] Deployed to a Vercel preview
