# Case-study strategy: what expensive problem does RCintel solve?

6 December 2026 · Written before the case study and the website, so both tell one story.
All figures: `docs/research-findings.md` §2 and §8, with their labels.

---

## 1. The short answer

The case study tells **two stories at once**, and only the second one sells RCintel:

| | The product story (Tessra) | The studio story (RCintel) |
|---|---|---|
| Whose problem | An exhibitor at an Indian trade show | A founder or product team with a device to launch |
| The expensive problem | Spending ≈ ₹2–2.6 lakh on a stall and leaving with a pile of cards and no proof of what it returned | Spending months and lakhs building, branding and demoing a product, and getting it wrong in ways that are costly to undo |
| What the case study proves | A believable product, end to end | **That one studio can take a hardware idea from "should we build this?" to a demo that sells, without the usual waste** |

**RCintel's one line:**
> **I design products that live on small screens and in the real world, and I make sure they're worth building first.**

Shorter, for the hero: **"Design that survives the hardware and sells the product."**

---

## 2. The three expensive problems a client hires RCintel for

Each one has a cost, a proof from Tessra, and a line for the client.

### Problem 1 · Building the wrong thing
- **Cost:** in one well-known study of 101 failed startups, 42% named "no market need" as a
  reason they failed (CB Insights). It was the top reason.
- **Tessra proof:** the research changed the product. The colour badge everyone imagines is
  not where the money is: organisers pay ₹10–40 for a badge, but exhibitors already pay
  ₹4,000–12,000 per show for lead capture. So Tessra became a lead and consent system with
  an optional premium badge.
- **To the client:** *"Before I design anything, I'll find out what your customer actually
  pays for. Sometimes the most valuable deliverable is what not to build."*

### Problem 2 · Design that the hardware can't build
- **Cost:** an error fixed at integration and test costs about 21–78× more than one caught
  at the requirements stage (NASA/INCOSE, 2004). For a device, "fixing it later" can mean
  a new PCB or new tooling.
- **Tessra proof:**
  - screens designed at the panel's real 240 × 320 pixels, in its real 16-bit colour (RGB565)
  - text sized from the physics of reading at 1–2 m; contrast ≥ 7 : 1
  - the QR code checked pixel-for-pixel against the encoder (0 mismatches), sized to scan
  - the screens are **code**, not pictures: the same renderer drives the simulator and is
    written the way firmware draws
  - an engineering review of the original sketch: 9 of 10 issues fixed inside without
    changing the outside ("freeze the outside, fix the inside")
- **To the client:** *"What I design is what your engineers can ship. No surprises at the
  prototype stage."*

### Problem 3 · Four vendors, one product that doesn't match
- **Cost:** a typical hardware launch hires a branding agency, a UI freelancer, a web
  developer and a dashboard developer. Four briefs, four styles, and the founder becomes
  the integrator. (Observation, not a statistic: say it as experience, not as data.)
- **Tessra proof:** one token set drives the badge, the dashboard and the website; brand →
  device UI → simulator → dashboard → site, all from one studio, with every decision logged.
- **To the client:** *"One studio, one system, from the logo to the last screen."*

---

## 3. Who this is for (the client the case study should attract)

**Primary:** Indian hardware, IoT, EV and industrial product teams with a device that has a
**small screen, physical controls or data behind it**, preparing for an investor demo, a
trade show or a first production run.

**Why them:** this is RCintel's motorsport/HMI focus in a commercial form. A race-car
steering-wheel display, an EV charger screen, a machine panel and an event badge are the same
design problem: glanceable, physical buttons, bad light, one job per screen.

**Not for:** clients who want "just a logo" or "just a website". The case study should make
the full-journey offer obvious, so smaller asks still come in but at the right price.

---

## 4. Proof points we can honestly show

No client results exist, so the proof is in the **artefacts and decisions**, never in
invented numbers.

| Proof | Where it is |
|---|---|
| Research that changed the product | `research-findings.md`, product brief |
| 5 logo rounds, each with the reason it was dropped | brand book, `assets/logo/` |
| Screens at real pixel size, real colour depth, verified QR | badge screens page |
| A sketch turned into a buildable product drawing | DWG PR-01 |
| One token set across three surfaces | `lib/tokens.ts` |
| A decision log with who decided what | `docs/brand/README.md` |
| Honesty built into the design (concept labels, sample data, consent stamps) | everywhere |

**Never claim:** client names, users, revenue, conversion uplift, "trusted by", or the
disputed "80% of leads are never followed up".

---

## 5. The story arc (case study and website follow the same beats)

| # | Beat | One line | Visual |
|---|---|---|---|
| 1 | **The token** | A Roman host and guest each kept half of a token. | The T-slot mark splitting into two halves |
| 2 | **The waste** | An exhibitor spends ≈ ₹2–2.6 lakh to stand in a 9 m² stall, and leaves with a pile of cards. | Cards scattering; the cost adding up (labelled estimate) |
| 3 | **The sketch** | It started as an engineer's sketch of a badge. | Concept sketch v0 (hero image, captioned) |
| 4 | **The turn** | The research said: the money isn't in the screen. | Badge price ₹10–40 vs lead capture ₹4,000–12,000 |
| 5 | **The fix inside** | Freeze the outside, fix the inside. | 3D badge exploding into its 7 layers in the corrected order |
| 6 | **The screen** | Designed for 240 × 320 pixels, read from two metres. | The terminal screens cycling; the name test |
| 7 | **The bond** | Every lead carries a consent stamp. | Tap → profile → lead with consent stamp → report |
| 8 | **The system** | One studio, one system: brand, device, dashboard, site. | Tokens flowing into three surfaces |
| 9 | **The ask** | Building something with a small screen? Talk to RCintel. | CTA + concept disclaimer |

Beats 1–7 are Tessra's story. Beats 8–9 turn it into RCintel's pitch.
The case study (MDX) tells them in words; the website tells them in scroll and 3D.

---

## 6. What to say when a client asks "why hire you?"

> "Most hardware products don't fail on engineering. They fail because they solve the wrong
> problem, or because the design and the hardware were made by people who never talked. In
> Tessra I did both halves: the research that changed what the product was, and the design
> down to the pixel the screen can actually show. I'd do the same for your product: find what
> your customer pays for, then design it so your engineers can build it and your customers
> understand it at a glance."
