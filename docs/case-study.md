# Case study outline (for rcintel.vercel.app)

Format: MDX in `content/case-study.mdx`. Length: about 1,200–1,800 words plus visuals.
Tone: calm, exact, honest. First person ("I") from Devarsh, since RCintel is a solo studio.
**Read `docs/case-study-strategy.md` first:** it sets the argument (three expensive client
problems) and the nine-beat story arc this outline follows. Figures: `research-findings.md` §2, §8.

---

**Title:** Tessra: designing a recognition token for events
**Subtitle (the pitch):** How one studio took a hardware idea from "should we build this?" to a
working demo, without building the wrong thing.
**Meta line:** Self-initiated product concept · 2026 · Research, Brand, Device UI, Design system, Website, Data UI

## 1. The token (hook)
The Roman *tessera hospitalis*: a small token, said to be broken in two, one half kept by the
host and one by the guest, so they could recognise each other years later. Tessra asks what
that token looks like at a 2027 trade show in Ahmedabad.

## 2. The waste (the expensive problem)
- An exhibitor spends roughly ₹2–2.6 lakh to stand in a 9 m² stall (space + build, estimate,
  before travel and staff) and often leaves with a pile of business cards and no proof of
  what the show returned.
- Lead capture costs ₹4,000–12,000 per show, a few percent of that spend, yet it's the part
  that turns a visit into follow-up.
- Do **not** quote "80% of leads are never followed up" (disputed; see research §8.2).

## 3. The brief I set myself
- Started from an engineer's concept sketch of a reusable colour badge (show the sketch,
  captioned "Concept sketch v0, AI-assisted").
- Constraints: limited capital, no speculative inventory, Indian sourcing and compliance.
- Clearly a concept: what I'd build, how I'd test it, what I learned.

## 4. Research before pixels: the turn
- Organisers pay ₹10–40 for a badge; exhibitors pay ₹2,500 per device at one Indian show and
  an estimated ₹4,000–12,000 per show for lead capture. Cite sources and dates.
- Competitor landscape in one compact table.
- **The turn:** the money is in leads and sponsor proof, not the screen. Tessra became a
  lead and consent system with an optional premium badge. Say this plainly.
- Link to the client problem: in one well-known study, 42% of failed startups cited "no
  market need" (CB Insights). Research first is cheaper than building first.

## 5. Freeze the outside, fix the inside
- The sketch's design was frozen; an engineering review found 10 issues, 9 fixed inside
  without changing the look: NFC tag moved to the back cover with ferrite, ≈ 1,000 mAh battery,
  plastic (gunmetal finish) not metal, matte window, QR on its own screen.
- The single lanyard lug stays; a two-point mount is a Rev B candidate.
- Link to the client problem: late fixes cost 21–78× more at integration and test
  (NASA/INCOSE, 2004).
- Visuals: sketch v0 next to DWG PR-01 (product drawing), exploded view in the corrected order.

## 6. Designing for 240 × 320 and three buttons
- The HMI parallel: a race-car steering-wheel display. Glanceable, physical buttons, bad
  lighting, one job per screen.
- Terminal theme by default: the badge is a small programmable computer, so it looks like one
  (pixel-crisp type, prompt, cursor); a clean theme for formal events.
- Type from physics (1 px ≈ 0.15 mm, read at 1–2 m); the name test with five hard names;
  a name is never cut off.
- RGB565 colour: why gradients are banned. QR: version 2, 7 px per module, verified
  pixel-for-pixel. "Your screen": a wearer-programmed pixel drawing.
- The screens are code, not pictures: the same renderer drives the simulator.

## 7. The brand: five logo rounds
- From a split token → Devarsh's pen sketch of a T → ID-card T (read as a monitor) → T inside
  an ID layout → the T-slot badge. Each rejection with its reason.
- The engineering-notebook language; palette from the three layers of the badge
  (paper, case, circuit board).

## 8. One design system, three surfaces
Tokens shared by the badge, dashboard and site. Show the token table with RGB565 values.

## 9. The exhibitor dashboard and organiser report
Consent stamps as a first-class UI element (DPDP Act 2023). Sample-data screenshots,
clearly labelled.

## 10. What I would test next (honest close)
- Will exhibitors pay ~₹4,999 per show for lead capture on ordinary printed badges?
- Measured battery life and NFC read rate across 10 phones.
- Only then: a custom PCB and compliance (WPC ETA, BIS-certified cells).

## 11. Why this matters for your product (the pitch)
Three problems, one line each: building the wrong thing; design the hardware can't build;
four vendors, one product that doesn't match. Then the CTA.

## 12. Credits and disclaimer
"Tessra is a self-initiated concept by RCintel Design Studio. Not a commercial product.
Market figures are from public sources as of December 2026; estimates are labelled."
CTA: "Building a product with a small screen, data or physical controls? Talk to RCintel."
