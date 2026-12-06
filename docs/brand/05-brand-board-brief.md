# Brand-kit board brief — Tessra

Ready-to-run brief for the brand-kit overview image (brandkit skill).
**Not generated yet.** Image generation uses paid credits on a connected service, so it runs
only after Devarsh says yes. The output is a **mood and presentation board**; the final
logo is always the SVG in `assets/logo/`, never an AI-drawn version of it.

---

## Settings

| | |
|---|---|
| Identity mode | Build on existing brand: reuse the supplied mark, palette and type; do not redesign the logo |
| Canvas | 16:10, landscape |
| Layout | 3 × 3 grid, strong gutters |
| Visual mode | Light editorial / engineering drawing (adapted: drawing paper instead of a dark canvas) |
| Reference inputs | `assets/logo/tessra-mark.svg` (rendered to PNG), `reference/badge-concept-sketch-v0.png` as style reference only |

## Panels

1. **Logo cover:** the T-slot badge mark + "Tessra" wordmark, case black on drawing paper, lots of space.
2. **Construction:** the mark on a 4-unit grid with a centre line, dimensions (34 u × 56 u) and the T-slot joint traced in board blue; title block `DWG BR-07`.
3. **Digital application:** an exhibitor lead list fragment in a browser frame: three rows, each with a board-blue "Consented 10:42" stamp. Sample data label.
4. **Brand essence:** "Every handshake counts." in large IBM Plex Sans on paper, "Recognised, with consent." small below.
5. **Colour:** three tall swatches, Drawing Paper `#F4E8D8`, Case Black `#24221F`, Board Blue `#29506B`, with hex and RGB565 labels in Plex Mono.
6. **Typography:** "Aa" in IBM Plex Sans, a Plex Mono label row `① FRONT VIEW · ≈ 55 mm`, and one handwritten Kalam annotation.
7. **Physical application:** the Tessra Badge front view as a clean line drawing (dark gunmetal case, three buttons below the screen, lanyard lug), screen showing a fictional name "Ria Shah" on board-deep blue.
8. **Image direction:** an exploded view of the badge in thin ink lines with numbered callouts ①–⑦, one part (the circuit board) in board blue.
9. **System detail:** a row of drawing furniture: numbered panel tag, dimension arrow, leader callout, a "Verify before ordering" checklist, the title block `TESSRA · REV A · PROVISIONAL`.

## Prompt (internal)

> Create a premium brand-kit overview board for "Tessra", a programmable event badge and
> consented lead-capture system. Build on the existing brand: reuse the supplied mark
> exactly (badge-shaped tile with a lanyard slot, split into two halves by a T-slot joint whose
> gap draws a capital T); do not redesign it. Palette: drawing paper #F4E8D8 (70%), case black #24221F (20%),
> board blue #29506B (10%) only. Style: an engineer's working drawing: precise ink linework,
> two line weights, numbered panels ①–⑨ with boxed labels in a monospace capital font, dimension
> lines, leader callouts, a title block. Typography: IBM Plex Sans and Plex Mono, with one small
> handwritten annotation. 16:10 canvas, 3×3 grid, wide gutters, sparse text, calm, exact,
> premium. No gradients, no glow, no NFC wave icons, no stock photos, no real people,
> no paper texture props. Footer text: "Tessra is a self-initiated product concept by RCintel
> Design Studio."

## Checks before using the result
- [ ] Logo matches the SVG (if not, composite the real SVG over it)
- [ ] Only the three brand colours (+ the status green if a consent stamp appears)
- [ ] No real person, no real company or event names
- [ ] Concept disclaimer visible
- [ ] Label it "AI-assisted presentation board" in the case study if used
