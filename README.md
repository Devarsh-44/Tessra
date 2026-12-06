<p align="center">
  <img src="docs/readme/hero.png" alt="The Tessra badge hanging on its lanyard, drawn in pencil, forming the T of TESSRA. Sketched parts around it: a screw, a button, a QR code, an NFC tag, an ESP32-S3 chip and a battery." width="100%">
</p>

<h3 align="center">Every handshake counts.</h3>

<p align="center">
  A recognition token for events: consented contacts and exhibitor leads, from a tap.<br>
  <sub><b>A self-initiated product concept by <a href="https://rcintel.vercel.app">RCintel Design Studio</a>. Not a commercial product.</b></sub>
</p>

<p align="center">
  <a href="https://tessra-badge.vercel.app"><b>See the live story →</b></a> &nbsp;·&nbsp;
  <a href="https://tessra-badge.vercel.app/case-study"><b>Read the case study →</b></a>
</p>

---

> **This repository is a portfolio piece, not a product.** There is nothing to install and nothing to
> sell. The code is here so the craft can be read. The story is best experienced on the website.

---

## 01 · The token

In ancient Rome, a host and a guest each kept half of a small token, a ***tessera hospitalis***, so
that years later they could recognise each other when the halves fitted.

The Tessra mark is that idea, drawn as an engineering joint: a badge split by a **T-slot**. The T of
Tessra is the gap between the halves, and a T-slot only fits its own partner. Host half, guest half.

## 02 · The problem: a pile of cards

<img align="right" src="docs/readme/board-waste.png" width="38%" alt="A messy pile of sketched business cards with a note: Monday, who were they?">

An exhibitor at an Indian trade show spends **≈ ₹2–2.6 lakh** to stand in a 9 m² stall, before travel,
staff and print.<sup>[1]</sup>

What they take home is a pile of business cards:

- **Lost.** Cards in pockets, notes on phones, names forgotten by Monday.
- **Unclear.** No record of who agreed to be contacted.
- **Unproven.** Sponsors cannot see what their money did.

<br clear="right">

## 03 · The turn: the money isn't in the screen

<img align="left" src="docs/readme/board-turn.png" width="38%" alt="A small hanging badge labelled ₹10–40 next to a large clipboard of leads, each with a green 'consented' stamp.">

The first idea was a programmable colour-screen badge. The research changed the product.

Organisers buy printed badges for **₹10–40** each. Exhibitors already pay **₹4,000–12,000 per show**
to capture leads.<sup>[2]</sup> The screen is the visible part; the lead is what gets paid for.

So Tessra became **a lead and consent system first**, one that works with ordinary printed badges. The
colour badge became an optional premium.

> *Sometimes the most valuable deliverable is what not to build.*

<br clear="left">

## 04 · The product, part by part

<p align="center">
  <img src="docs/readme/board-inside.png" width="72%" alt="Exploded view of the badge in pencil: 1 front bezel, 2 TFT display showing the name screen, 3 main PCB in blue, 4 battery, 5 ferrite sheet, 6 NFC tag, 7 back cover. Legend notes the corrections.">
</p>

It started as an engineer's concept sketch. A design review found **ten issues**, and **nine were fixed
inside the badge without changing how it looks**: *freeze the outside, fix the inside.* On the site, the
review happens as you scroll: a blue pencil circles each issue on the sketch, ticks off the fixes, then
redraws the badge as Rev A on top.

<p align="center">
  <img src="docs/readme/board-review.png" width="48%" alt="The design review on concept sketch v0: ten issues circled in blue pencil, a numbered list ticking them off, the counter at fixed 5 of 10.">
  <img src="docs/readme/board-reva.png" width="48%" alt="Fixed 9 of 10, one left open for Rev B; the badge redrawn as Rev A over the faded sketch.">
</p>

| In the sketch | The problem | Rev A |
|---|---|---|
| NFC tag between the board and the battery | Copper and battery foil detune it | Tag on the back cover, behind a ferrite sheet |
| Metal-look case | Metal blocks NFC and Bluetooth | Matte plastic |
| QR code beside the photo | About 15 mm wide, too small to scan | The QR gets its own full screen |
| 500 mAh battery | Likely less than a show day | ≈ 1,000 mAh *(estimate)* |
| Clear, glossy front | Glare kills QR scans | Matte bezel |

## 05 · Designed for 240 × 320 pixels, read from two metres

<img align="right" src="docs/readme/board-screen.png" width="40%" alt="Two badge screens at real pixel size: a name screen for Ria Shah and a full-screen QR code. An eye two metres away reads them.">

The badge screens are **code, not pictures**: drawn at the panel's real 240 × 320 pixels, in its real
16-bit colour (RGB565), with text contrast of 7 : 1 or more for glare. One job per screen, three
buttons on the front.

It is the same design problem as a race-car steering-wheel display: one glance, physical buttons,
bad light.

<br clear="right">

## 06 · Tap. Agree. Follow up.

<p align="center">
  <img src="docs/readme/board-bond.png" width="62%" alt="The back of the badge with a printed card slot and a TAP HERE mark; a phone taps it and shows a profile with a green consent stamp. Below: Tap, Profile opens, Lead plus consent, Sponsor report.">
</p>

1. **Tap or scan.** A visitor taps the back of the badge, or scans its screen. Their profile opens on
   the other phone. No app.
2. **Agree.** The exhibitor captures the lead. A consent stamp records what was shared, and when.
3. **Follow up.** Exhibitors export rated leads; organisers send each sponsor a one-page report.

**Recognised, with consent.** A Tessra lead only exists if the attendee agreed to share. The organiser
decides how event data is used; Tessra only processes it on their behalf, as India's DPDP Act 2023
expects.

## 07 · One studio, one system

<img align="left" src="docs/readme/board-system.png" width="36%" alt="One token file with three colour swatches feeding a badge, a dashboard and a website.">

A hardware launch usually means four vendors: a brand agency, a UI freelancer, a web developer and
a dashboard developer. Four briefs, four styles, and the founder becomes the integrator.

Tessra is done the other way. **One token file**, three colours and one type family:

| | |
|---|---|
| Drawing Paper `#F4E8D8` | the page the product is drawn on |
| Case Black `#24221F` | the enclosure |
| Board Blue `#29506B` | the circuit board: the inside, nothing hidden |

…for the badge screens, the dashboard and the website, from [`lib/tokens.ts`](lib/tokens.ts).

<br clear="left">

## 08 · How the website tells it

The [landing page](https://tessra-badge.vercel.app) is a scroll story with **one pencil-drawn badge** that
travels through it:

- It drops in on its lanyard and becomes the **T** of TESSRA.
- It hangs beside the lead list, then **comes apart into its 7 layers**.
- It shrinks to the end of a two-metre line, **turns round** to show its back to a phone, and
  reassembles as the product sheet.

Every line is drawn as you scroll. The badge is a small 3D model made of flat pencil drawings, one per
layer face, moved by plain numbers. There is **no 3D library and no image of the product anywhere**,
just SVG, CSS and a few hundred lines of TypeScript. Faint construction lines and a gentle "line boil"
keep the sketch alive. Lighthouse scores 100 on mobile and desktop, and reduced-motion users get the
finished drawings, still.

<p align="center">
  <img src="docs/readme/board-ask.png" width="48%" alt="The finished product sheet: Tessra Badge Rev A, front view with the name screen, dimensions 55 by 85 mm, labels for the matte bezel, TFT, buttons and status LED.">
</p>

## Where things live

| | |
|---|---|
| [`components/story/`](components/story) | The scroll story: the hero, the travelling badge ([`BadgeActor.tsx`](components/story/BadgeActor.tsx)), the pencil pen ([`pen.tsx`](components/story/pen.tsx)) and every drawing |
| [`components/badge/screens.ts`](components/badge/screens.ts) | The badge screen renderer: 240 × 320, RGB565-safe, written the way firmware draws |
| [`lib/tokens.ts`](lib/tokens.ts) | The single source of colour, type and spacing |
| [`content/case-study.mdx`](content/case-study.mdx) | The full case study, in MDX, ready to move into the RCintel site |
| [`docs/brand/`](docs/brand) | Brand research, strategy, identity, five logo rounds, messaging |
| [`docs/research-findings.md`](docs/research-findings.md) | Market research with sources and dates |
| [`docs/hardware.md`](docs/hardware.md) | The concept hardware spec and the corrected layer order |

## Honesty notes

- Tessra is a **concept**. There is no company, no customer and no shipped product.
- Every person, company and event in the drawings is **fictional sample data**.
- Every money figure is research or an estimate and is labelled as one. Nothing here claims users,
  results or endorsements.
- The original concept sketch (`public/story/tessra-concept-sketch-v0-1600.webp`) is
  **AI-assisted**, and is shown as such.

<sub>[1] Estimate: space ≈ ₹13,800 per m² (Mordor Intelligence, 2022) plus stall build ≈ ₹8,000–15,000 per m²
(fabricator estimates, 2025–26). [2] Badges: published prices, IndiaMART listings, Dec 2026. Lead capture:
estimate, TradeFairTimes, 19 May 2026. Full sources in <a href="docs/research-findings.md">docs/research-findings.md</a>.</sub>

<sub>Type: IBM Plex Sans and Mono, Kalam (Indian Type Foundry, Ahmedabad) and Sniglet ExtraBold, all under the
SIL Open Font License.</sub>

---

<p align="center">
  <b>Building something with a small screen, data or physical controls?</b><br>
  <a href="https://rcintel.vercel.app">Talk to RCintel Design Studio →</a>
</p>
