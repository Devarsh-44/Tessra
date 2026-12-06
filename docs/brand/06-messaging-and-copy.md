# Messaging and copy deck — Tessra

Step 6 of the brand phase · 6 December 2026 · Rev A
Everything Tessra says, ready to paste: story, messages, website copy, badge and dashboard
microcopy, FAQ. Voice rules: `02-strategy.md` §8.

> Every public page carries: *"Tessra is a self-initiated product concept by RCintel Design
> Studio. Not a commercial product."* No fake numbers, logos, testimonials or sign-ups.

---

## 1. Brand platform (final, Rev A)

| | |
|---|---|
| Name | **Tessra** |
| Mark | **T-slot badge** (DWG BR-07): a badge whose two halves lock with a T-shaped key |
| Tagline | **Every handshake counts.** |
| Support line | **Recognised, with consent.** |
| One-liner | A recognition token for events: consented contacts and exhibitor leads, from a tap. |
| Colours | Drawing Paper · Case Black · Board Blue |
| Type | IBM Plex Sans · IBM Plex Mono · Kalam (notes) |

**What the mark means (say it in this order):**
1. It's a badge: the tall card with the lanyard slot.
2. It's a T: the joint between the halves is a T-shaped key.
3. It's a bond: a T-slot joint only fits its own partner, like the two halves of a Roman
   *tessera*. Host half, guest half.

---

## 2. The story

**One line**
> Tessra is the Roman guest token, rebuilt for the trade-show floor.

**Short (≈ 50 words), for the site and social bios**
> In ancient Rome, a host and a guest each kept half of a small token, a *tessera*, so they
> would recognise each other later. Tessra is that token for modern events: a badge you tap
> to share who you are, and a record of every meeting that only exists when both sides agree.

**Long (≈ 150 words), for the case study and "About"**
> Trade shows are where trust starts. People shake hands, swap cards and promise to follow
> up, and most of those promises are lost in a pile of paper by the next morning.
>
> The Romans had a better system. A host gave a guest a small token, a *tessera hospitalis*,
> said to be broken in two: one half each, so that years later they could recognise each
> other when the halves fitted.
>
> Tessra is that token, rebuilt for the exhibition hall. Attendees tap a badge to share their
> profile. Exhibitors capture each visitor as a lead, with a clear record of what the person
> agreed to share. Organisers get a report that shows sponsors what the event was worth.
>
> We drew it the way engineers draw: part by part, with nothing hidden. Every handshake
> counts, and every one is made with consent.

**Boilerplate (end of pages and documents)**
> Tessra is a self-initiated product concept by RCintel Design Studio, exploring a
> programmable event badge with consented contact exchange, exhibitor lead capture and
> sponsor reporting. It is not a commercial product.

---

## 3. Messages by audience

| Audience | Core message | Supporting points | Proof we can show (concept) |
|---|---|---|---|
| **Organiser** | Prove what your show was worth. | One report for every exhibitor and sponsor · works with printed badges, colour badges optional · data roles clear under DPDP | Post-show report (sample data) |
| **Exhibitor** | Know who came, and that they agreed. | Tap or scan to capture · hot / warm / cold rating and notes · consent stamp on every lead · export after the show | Lead dashboard (sample data) |
| **Attendee** | Share once. Stay in control. | No app to install · choose what you share · see who has your details | Badge simulator, profile page |
| **RCintel's future clients** | One studio, from brief to working product. | Brand, product UI, design system, website and data UI from one token set | The whole case study |

---

## 4. Website copy deck (landing page, `docs/design-spec.md` §5)

### 4.1 Hero
- **Eyebrow-free headline:** Every handshake counts.
- **Sub:** Tessra is a badge you tap to share who you are, and a system that turns every
  meeting at an event into a lead both sides agreed to.
- **Primary CTA:** See the badge working → (`/badge`)
- **Secondary CTA:** Talk to RCintel about a product like this → (rcintel.vercel.app)
- **Disclaimer line (under CTAs):** A self-initiated product concept by RCintel Design Studio. Not a commercial product.

### 4.2 The problem
- **Heading:** Most event conversations end in a pile of cards.
- **Body:** Attendees lose contacts. Exhibitors go home with leads they can't sort and can't
  prove were welcome. Organisers are asked "what did we get?" and have no clear answer.
- **Three points:**
  - **Lost:** cards in pockets, notes on phones, names forgotten by Monday.
  - **Unclear:** no record of who agreed to be contacted.
  - **Unproven:** sponsors can't see what their money did.

### 4.3 How it works
- **Heading:** Tap. Agree. Follow up.
1. **Tap or scan.** A visitor taps the back of a Tessra badge, or scans its screen. Their
   profile opens on the other phone. No app.
2. **Agree.** The exhibitor captures the lead. A consent stamp records what was shared, and when.
3. **Follow up.** After the show, exhibitors export rated leads and organisers send each
   sponsor a one-page report.

### 4.4 The badge
- **Heading:** Drawn part by part. Nothing hidden.
- **Body:** A 2.4-inch colour screen, three buttons, a passive NFC tag on the back and a QR
  code on screen. USB-C charging, about one show day per charge (estimate). Plastic, not
  metal, so the tag reads through the case.
- **Note:** Optional premium badge for speakers, VIPs and booth staff. Tessra also works with
  ordinary printed QR and NFC badges.
- **Spec table labels:** Screen · Controls · Contact sharing · Battery · Charging · Size.
  All values "provisional".

### 4.5 For each side of the handshake
| For organisers | For exhibitors | For attendees |
|---|---|---|
| **Show sponsors what they got.** A post-show report with exchanges, leads per exhibitor and hall traffic by hour. | **Leave with leads, not cards.** Every visitor captured with a rating, notes and a consent stamp. | **Share once, stay in control.** Tap to share your profile, choose what's on it, see who has it. |

### 4.6 Privacy and consent
- **Heading:** Recognised, with consent.
- **Body:** A Tessra lead only exists if the attendee agreed to share. Every lead carries a
  record of what was shared, with whom and when. The organiser decides how event data is
  used; Tessra only processes it on their behalf, as India's DPDP Act 2023 expects.
- **Small print:** Concept only: no real personal data is collected on this site.

### 4.7 Footer
- Tessra · Every handshake counts.
- A self-initiated product concept by RCintel Design Studio. Not a commercial product.
- Links: Badge simulator · Exhibitor dashboard (sample) · Organiser report (sample) ·
  Brand sheet · Case study · rcintel.vercel.app

---

## 5. Badge microcopy (240×320, shortest possible)

| Screen | Copy |
|---|---|
| Name | Name · Title · Company · role chip: Attendee / Speaker / Exhibitor / Staff |
| QR | **Scan to connect** · first name under the code |
| Sponsor | One line, max 28 characters, e.g. "Visit us at Hall B, 14" |
| Low battery (≤ 15%) | **Battery 12%** · Charge at the help desk |
| Sleeping (≤ 5%) | Badge sleeping · Use the card on the back |
| Setup | **Ready for setup** · `TSR-7KQ2` · Show this code at the check-in desk |
| Badge info (long press ●) | Code · Battery % · Firmware |

---

## 6. Dashboard and report microcopy

| Element | Copy |
|---|---|
| Sample banner | Sample data. Tessra is a concept by RCintel Design Studio. |
| Consent stamp | Consented 10:42 · shared: name, company, email |
| Capture method | Tapped (NFC) · Scanned (QR) |
| Lead rating | Hot · Warm · Cold |
| Empty lead list | No leads yet. Visitors appear here when they tap or scan at your booth. |
| Export button (disabled in concept) | Export CSV (concept: not functional) |
| Report title | Sabarmati B2B Expo 2027 (sample event): post-show report |
| Sponsor section | What your sponsorship did |
| Data roles footer | Organiser: Data Fiduciary · Tessra: Data Processor (DPDP Act 2023) |

---

## 7. FAQ (honest answers)

- **Is Tessra a real product?** No. It's a self-initiated concept by RCintel Design Studio,
  built to show how a product goes from brief to working prototype.
- **Can I buy or rent it?** No. If you'd like a product like this designed, talk to RCintel.
- **Does it collect my data?** No. The simulator and dashboards use fictional sample data.
- **Why a badge with a screen?** It's the most visible part of the system and a premium
  option. The research showed the value is in leads and reports, so Tessra works with
  printed badges too.
- **Where does the name come from?** The Roman *tessera hospitalis*, a guest token said to
  be split between host and guest.

---

## 8. Lines for the RCintel case study and future clients

- "One product, from research to working prototype, by one studio."
- "Designed for a 240 × 320 screen read from two metres away: the same problem as a
  race-car steering-wheel display."
- "The research changed the product: customers pay for leads and sponsor proof, not for a screen."
- "I froze the outside and fixed the inside: nine of ten engineering issues solved without
  changing the design."
- "The logo took five rounds. The rejected versions are part of the story."

---

## 9. Words

| Use | Avoid |
|---|---|
| tap, scan, share, meet, recognise, agree, follow up | revolutionary, seamless, smart, AI-powered, next-gen, disrupt |
| lead, consent, record, report | "trusted by", "#1", invented stats |
| estimate, provisional, sample data, concept | "guaranteed", "100%", "instant ROI" |
| organiser, exhibitor, attendee, sponsor | users, customers (in product copy) |
