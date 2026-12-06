# Visual identity guidelines — Tessra

Step 3 of the brand phase · 6 December 2026 · Rev A
Logo files: `docs/brand/assets/logo/` · Tokens in code: `lib/tokens.ts`

> Tessra is a self-initiated product concept by RCintel Design Studio. Not a commercial product.

**The idea in one line:** Tessra looks like an engineer's working drawing of an honest
object: drawing paper, case black, board blue. The logo is the clean, engineered part;
the notebook is the world around it.

---

## 1. Logo

### 1.1 The mark: the T-slot badge (final, Rev F)
A badge-shaped tile with a lanyard slot, split into two halves by a **T-slot joint**: a
T-shaped key on the lower half locks into a T-shaped slot in the upper half.

| Part | Meaning |
|---|---|
| **Tile** (34 × 56 u, r = 6 u) | The badge, at the real badge proportion (≈ 55 × 85 mm) |
| **Slot** | The lanyard mount: it's something you wear |
| **T-shaped key** | The T of Tessra, drawn by the gap between the halves |
| **T-slot joint** | A real engineering joint: the halves only fit each other. Host half, guest half, like the Roman *tessera* |

Joint path (64-unit grid): `M10 44 H28.5 V30 H20.5 V23 H43.5 V30 H35.5 V44 H54`, gap 3 u.

**How we got here (five rounds, all kept in `assets/logo/` for the case study):**
1. Split token with a zig-zag break → read as a heartbeat line (`archive/`)
2. Devarsh's pen sketch: a T whose top is the badge (`round-2/`)
3. ID-card T → read as a desktop monitor; lanyard T (`round-2/`, `round-3/`)
4. T found inside an ID-card layout (`round-4/`)
5. Back to the split token with a precise T: the **T-slot joint** (`round-5/t3-tslot-centred.svg`) ✅

### 1.2 Files

| File | Use |
|---|---|
| `tessra-mark.svg` | Primary mark, case black, 24 px and up |
| `tessra-mark-paper.svg` | On case black, board blue or the badge screen |
| `tessra-mark-blue.svg` | Board blue on paper (accent use only) |
| `tessra-mark-favicon.svg` | 16–20 px: no slot, bigger key, wider gap |
| `tessra-lockup.svg` | Mark + wordmark |
| `size-test-final.png` | Size test, 160 / 48 / 24 / 16 px |

**Known limit:** below 24 px the full mark's joint closes up; always use the favicon file there.

### 1.3 Wordmark
- **Tessra** set in **IBM Plex Sans Medium**, +1% tracking, capital T.
- To do in Figma: outline to paths and tune the "ss" spacing; check that "Tessra" is never
  misread as "Tessera" (the spacing between "ss" and "ra" must not look like a missing letter).

### 1.4 Rules
- **Clear space:** the width of the slot (10 u) on all sides.
- **Tagline lockup:** mark + "Every handshake counts." in Plex Sans SemiBold; support line "Recognised, with consent." in Plex Mono.
- **Minimum size:** mark 16 px (favicon version below 24 px); lockup 96 px wide.
- **Colours:** case black on paper (primary), paper on case black, paper on board blue.
  One colour only. No gradients, shadows or outlines.
- **On the badge screen:** 24 px mark in paper on board-deep.

**Don't:** rotate the mark, close the gap, fill the two halves in different colours,
add NFC waves, put the mark in a circle or a square, curve the T, draw it sketchy or
hand-drawn (the mark is always clean; only the world around it is sketched).

---

## 2. Colour

Three colours, taken from the three layers of the product in the concept sketch.

| Role | Name | Hex | RGB565 → shown on badge | From the sketch | Meaning |
|---|---|---|---|---|---|
| **Primary** | **Drawing Paper** | `#F4E8D8` | `0xF73A` → `#F7E7D6` | The page | The thinking, done in the open |
| **Secondary** | **Case Black** | `#24221F` | `0x2104` → `#212021` | The enclosure | The object: solid, exact |
| **Accent** | **Board Blue** | `#29506B` | `0x2A8D` → `#29516B` | The circuit board | The inside: nothing hidden |

**Proportion:** about 70% paper · 20% case black · 10% board blue.
Board blue is the only "action" colour: links, buttons, the consented state, highlights.

### 2.1 Supporting tones

| Name | Hex | Use |
|---|---|---|
| Paper Light | `#FBF5EC` | Raised cards on paper |
| Pencil | `#6B655E` | Secondary text, annotations (4.8:1 on paper, AA) |
| Rule | `#D8CBB8` | Grid lines, borders, dividers |
| Board Deep | `#163A57` | Badge screen background, dark panels |
| Board Tint | `#B9D3EA` | Accent on dark (badge, dark panels) |

### 2.2 Status colours (dashboard and badge only)

| State | On paper (web, AA) | On the badge (on Board Deep) |
|---|---|---|
| OK / consented | `#2F6B3F` (5.3:1) | `#B7E08A` (7.9:1) |
| Warning | `#8A5A00` (4.9:1) | `#F2B84B` as a **strip fill** with case-black text (8.3:1) |
| Error | `#A3362A` (5.6:1) | Paper text on `#A3362A` fill |

### 2.3 Contrast checks

| Pair | Ratio | Passes |
|---|---|---|
| Case Black on Paper | 13.1:1 | Badge 7:1 ✓ · AAA ✓ |
| Board Blue on Paper | 7.1:1 | Badge 7:1 ✓ · AAA ✓ |
| Paper on Board Deep (badge screen) | 9.8:1 | Badge 7:1 ✓ |
| Board Tint on Board Deep | 7.6:1 | Badge 7:1 ✓ |
| Pencil on Paper | 4.8:1 | AA body ✓ · badge ✗ (web only) |

### 2.4 Separation from RCintel and competitors
- **RCintel blue-gray `#7393B3`** is light and grey (2.7:1 on paper). Board Blue is dark
  and saturated (7.1:1). Different value, different use. Never put the two side by side
  as if they were one system.
- **Competitors** use bright electric blue (Bizzabo, Wave). Board Blue is the muted
  green-blue of solder mask. **Never brighten it** to a "SaaS blue".

---

## 3. Typography

| Role | Typeface | Where | Licence |
|---|---|---|---|
| **Primary** | **IBM Plex Sans** (400, 500, 600) | Headlines, body, UI, wordmark | OFL |
| **Technical** | **IBM Plex Mono** (400, 500) | Drawing labels (caps), dimensions, codes, data, hex values | OFL |
| **Annotation** | **Kalam** (300, 400) — Indian Type Foundry, Ahmedabad | Hand notes, callouts on drawings only | OFL |

Why Plex: it was designed for an engineering company, has excellent numerals, and the
Sans/Mono pair gives "drawing label" and "reading text" from one family.
Why Kalam: real handwriting, made in Tessra's home city, Latin + Devanagari.

**Scale (web, 1.25 ratio):** 12 · 14 · 16 (body) · 20 · 25 · 31 · 39 · 49 px.
**Badge (240×320):** name 56 → 44 → 36 px (auto-fit), title 22 px, labels 13 px, all Plex
Sans pre-rendered as bitmap fonts at those sizes.

**Rules**
- Handwriting (Kalam) ≤ 10% of any layout. Never for body text, buttons, data or the badge.
- Drawing labels: Plex Mono, capitals, +5% tracking: `① FRONT VIEW`, `DWG BR-01`.
- Sentence case for headings. Tabular numerals in tables and charts.

---

## 4. The drawing language

The notebook look follows real drafting rules (ISO 128), so it reads as *exact*, not *decorated*.

### 4.1 Lines: two weights only, 1 : 2

| Line | Weight (screen / print) | Use |
|---|---|---|
| Continuous thick | 2 px / 0.5 mm | Object outlines |
| Continuous thin | 1 px / 0.25 mm | Callouts, dimensions, grids |
| Dashed thin | 1 px, 4–2 dash | Hidden parts (NFC tag inside, "future" features) |
| Chain thin (dash-dot) | 1 px | Centre lines, alignment axes |

Line colour: case black for objects, pencil for construction, board blue for the one thing
the drawing is about.

### 4.2 Drawing furniture
- **Numbered panels:** ① ② ③ in a circle + boxed title in Plex Mono caps.
- **Dimension lines** with filled arrowheads and a value: `≈ 55 mm (provisional)`.
- **Leader callouts:** thin line, small dot at the part, label at the end.
- **Title block** on every brand image (bottom right):
  `TESSRA · DWG BR-01 · BRAND SHEET · REV A · PROVISIONAL`
- **Revision marks:** Rev A, Rev B… to show the process.
- **Notes box:** "Engineering notes & cautions": where honesty lives (estimates, limits).
- **Checklists** with empty boxes for things still to verify.

### 4.3 Paper
- Flat Drawing Paper `#F4E8D8`. An optional 4 mm grid in Rule colour at 40% for
  drawing-heavy pages.
- **No fake paper textures, coffee stains, torn edges or tape.** The craft is in the
  lines, not in props.

---

## 5. Imagery and illustration

| Do | Don't |
|---|---|
| Line drawings of the real badge: orthographic views, exploded views, sections | Photoreal 3D renders, glossy gadget shots |
| Flat badge-screen captures at 1× pixel size, shown large and crisp | Screens with gradients or fake glow |
| Simple people in line drawing, if needed: hands tapping, two people meeting | Stock photos of handshakes or crowds |
| Diagrams of flows (tap → profile → lead → report) as block diagrams | Floating icons, abstract blobs |

**Hero image exception (decided 6 Dec 2026):** the original concept sketch
(`assets/hero/tessra-concept-sketch-v0.png`) is kept in the brand kit and leads the website hero.
Always caption it *"Concept sketch v0, AI-assisted"*, and show the clean drawing (DWG PR-01) near it,
so the fixes from v0 to Rev A are visible. Its own line "Compact. Smart. Customizable." is not
quoted as Tessra copy.

**Drawing set:** `drawings/pr-01-tessra-badge.svg` (product drawing) and
`drawings/br-01-brand-sheet.svg` (brand sheet), generated by `drawings/build-drawings.js`.

Portraits in mock-ups are **fictional** (see `docs/design-spec.md` test names), never a
real person's face. The person and name in the concept sketch are replaced in every redraw.

**Icons:** 24 px grid, 1.5 px stroke in case black, square ends, no fills. Never NFC waves.

---

## 6. The badge screen (brand on the product)

| Element | Spec |
|---|---|
| Background | Board Deep `#163A57` (RGB565 `0x19CB`) |
| Name, title | Drawing Paper |
| Role chip | Board Tint fill + case-black text, or Board Tint outline |
| Status dot | `#B7E08A` |
| Mark | 24 px, paper, top-left |
| QR mode | Pure black on pure white, full width: the one place brand colour is not used |

Flat colour only (RGB565 banding). This replaces the teal and the decorative wave in the
sketch's screens; the badge is programmable, so its UI follows the brand.

---

## 7. Layout

- **12-column grid**, 24 px gutters on web; drawings sit on the 4 mm/16 px grid.
- Generous margins; one idea per panel.
- Panels are boxed with thin rules and numbered, like the concept sketch.
- Every public page carries the concept disclaimer (CLAUDE.md §4.1).

---

## 8. Applications (to produce)

| # | Application | Status |
|---|---|---|
| 1 | Brand sheet (DWG BR-01) | ✅ Rev B |
| 2 | Logo: T-slot badge, five rounds (DWG BR-02 to BR-07) | ✅ Final |
| 3 | Badge screens × 5 | To do (scope item 2) |
| 4 | Product drawing in brand style (DWG PR-01) | ✅ Rev A |
| 5 | Printed fallback card (back of badge) | To do |
| 6 | Lanyard, booth sign "Tap here" | Optional |
| 7 | Brand-kit overview board (image) | Brief ready: `05-brand-board-brief.md` |
