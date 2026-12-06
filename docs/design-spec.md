# Design spec

Everything here is a starting direction. Make decisions where the spec is open, explain
them briefly to Devarsh, and record final choices in `lib/tokens.ts` and the brand sheet.

---

## 1. Brand

### 1.1 Name and story
- **Tessra**: from the Roman *tessera hospitalis*, a token a guest carried so a host
  would recognise them.
- One-line description: *"A recognition token for events: consented contacts and
  exhibitor leads, from a tap."*
- Always written "Tessra" (capital T, rest lowercase). No tagline needed on the logo.

### 1.2 Mark
- A small **token/tile**: a rounded rectangle or coin-like tile, possibly split in two
  halves (the Roman tessera was often broken in half, one half for host, one for guest).
  That split-token idea is the strongest concept to try first.
- Must work at: 16 px favicon, 24 px on the 240×320 badge, on a printed card, in one colour.
- Avoid: NFC wave symbols, wifi arcs, QR-pixel logos (every competitor uses them).

### 1.3 Colour (proposal — refine)
- Background: warm paper off-white
- Text: near-black ink
- One **signal colour** for actions and the "consented" state (choose something distinct
  from RCintel's blue-gray #7393B3 and almond #E1D4C0)
- Status colours for the dashboard: success / warning / neutral, AA contrast
- Every colour used on the badge must be RGB565-safe (see §2.2)

### 1.4 Type
- One sans family for UI (good numerals, works small), optional serif/display for the
  landing page headlines only.
- Badge uses a pixel-crisp rendering of the UI sans at fixed sizes (§2.3).

### 1.5 Brand sheet (`/brand`)
Mark, wordmark, clear space, colour swatches with hex + RGB565 values, type scale,
do/don't examples, the tessera story in 3 sentences.

---

## 2. Badge screen system (240×320 px, portrait)

### 2.1 Physical facts to design for
- ~167 ppi → 1 px ≈ 0.15 mm. Read from 1–2 m, at a glance, often at an angle.
- 3 buttons: **◀ Previous · ● Select · Next ▶**.
- Backlit TFT: dark text on light background reads best indoors; avoid pure white
  full-screen for long periods (backlight draw is the same, but glare is worse). Test both.

### 2.2 Colour rules (RGB565)
- The panel shows 16-bit colour (5 bits red, 6 green, 5 blue). Gradients band visibly.
  **Flat colours only.**
- Snap every badge colour to RGB565 and show both values in the tokens:
  `hex → r5g6b5 → displayed hex`.
- Text contrast on the badge ≥ 7:1 (stricter than web AA, because of angle and glare).

### 2.3 Type sizes on the badge
| Use | Height | Notes |
|---|---|---|
| Name | 40–56 px cap height | Auto-fit: try 56 → 44 → 36 px, max 2 lines |
| Title / company | 18–24 px | 1 line each, ellipsis if too long |
| Labels / status | 12–14 px | Battery, event name |

**Test names** (design must handle all): "Ria Shah",
"Venkataraghavan Subramanian", "Dr. Maria-José Fernández-Oliveira", "Xu Li",
"Anand Kumar Bhattacharya (Speaker)". Use fictional people only.

### 2.4 Screens (build all five)
1. **Name** (default): mark/event logo top, name, title, company, role chip
   (Attendee / Speaker / Exhibitor / Staff), battery icon. Optional photo only if the
   name still fits at 40 px+.
2. **QR**: full-width QR, "Scan to connect" label, short name under it. Backlight to 100%
   while shown, auto-return to Name after 30 s.
3. **Sponsor**: one sponsor/booth message slide (flat logo + one line). Rotates only if the
   organiser enables it.
4. **Low battery** (≤ 15%): name still visible, battery warning strip, "Charge at the
   help desk". At ≤ 5%: static last screen + "Badge sleeping, use the card on the back".
5. **Pairing/Setup**: shown before assignment, "Ready for setup" + badge code
   (e.g. `TSR-7KQ2`) for the check-in desk.

### 2.5 Button map
| Button | Short press | Long press (1 s) |
|---|---|---|
| ◀ | Previous screen | Brightness down |
| ● | Jump to QR / back to Name | Show badge info (code, battery %, firmware) |
| ▶ | Next screen | Brightness up |

### 2.6 QR rules
- URL format: `HTTPS://TSR.EXAMPLE/B/7KQ2X9` (uppercase → alphanumeric mode → smaller
  QR). Use a placeholder domain unless Devarsh owns a real one.
- Target QR version 2–3, ECC level M, quiet zone 4 modules.
- Version 2 (25 modules + 8 quiet = 33) at 7 px/module = 231 px: fits the 240 px width.
  Version 2-M holds 38 alphanumeric characters (the example URL is 28).
- If a short signed token is appended (anti-screenshot), expect version 3
  (29 + 8 = 37 modules) at 6 px/module = 222 px. Still fits.
- Pure black on white, integer pixels per module, no logo inside the QR.
- Must scan with a real phone from 30–40 cm on a laptop screen in the simulator.

---

## 3. Badge simulator (`/badge`)

- Canvas at 240×320 logical px, displayed at 2× or 3× with `image-rendering: pixelated`.
- A drawn badge body around it (card footprint, matte bezel, three buttons, lanyard
  slots) in clean flat SVG, not photoreal.
- Controls: click the 3 buttons, or keyboard ← / Space / →; long press = hold 1 s.
- Side panel: switch persona (Attendee / Speaker / Exhibitor), battery slider (100 → 3%)
  to show low-battery states, brightness slider, "show RGB565 preview" toggle.
- Small "Tap" demo: clicking the back-of-badge toggle shows what the phone opens
  (the profile page at mobile width).
- Exportable: button to download each screen as a 1× PNG (for the case study).

---

## 4. Exhibitor dashboard and organiser report (sample data)

Banner on every page: **"Sample data — Tessra is a concept by RCintel Design Studio."**
Fictional event: *"Sabarmati B2B Expo 2027 (sample event)"*, 3 days, ~120 exhibitors.

### 4.1 Exhibitor dashboard (`/demo/exhibitor`)
- Header: booth name, live lead count today vs yesterday, peak hour.
- **Lead list**: name, title, company, time, how captured (NFC tap / QR scan),
  **consent stamp** (what the attendee agreed to share and when), lead rating (hot/warm/cold),
  note field.
- Lead detail drawer: profile fields shared, consent record, notes, follow-up status.
- Actions (non-functional in the concept): Export CSV, Send to CRM.
- Small chart: leads per hour across the 3 days.

### 4.2 Organiser post-show report (`/demo/report`)
- Totals: attendees with badges, contact exchanges, exhibitor leads, active exhibitors.
- Leads per exhibitor (sorted bar chart), hall heat by hour, top categories.
- "Sponsor ROI" section the organiser can send to sponsors.
- Print-friendly A4 layout (this is what organisers forward).

### 4.3 Data rules
- 300–600 fictional leads generated by a seeded script in `lib/sample-data.ts`.
- Indian and international fictional names; fictional companies (no real brands).
- Every lead has a consent record. Data roles shown in a footer: organiser = Data
  Fiduciary, Tessra = Data Processor (DPDP Act 2023).

---

## 5. Landing page (`/`)

Sections:
1. Hero: "Every handshake, recorded with consent." (or better: refine the copy)
   + simulator preview + concept disclaimer.
2. Problem: business-card piles, lost leads, sponsors asking "what did we get?".
3. How it works: Tap or scan → profile opens → exhibitor captures the lead with consent → organiser report.
4. The badge: exploded diagram (`/hardware/exploded.svg`) + spec table + "optional premium
   badge for speakers, VIPs and booth staff; works with printed QR/NFC badges too".
5. For organisers / for exhibitors / for attendees (3 short columns).
6. Privacy and consent (DPDP-aware by design).
7. Footer: "A self-initiated product concept by RCintel Design Studio" + link to the case study and rcintel.vercel.app.

Motion: one simulator interaction (badge switches Name → QR when you scroll to "How it
works"), subtle reveal of the exploded diagram layers. Nothing decorative.
