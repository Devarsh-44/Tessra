# Product brief — what Tessra is

Written 6 December 2026, before the brand strategy. Everything in the brand has to
serve this product. Sources: `reference/master-prompt.md`, `docs/product-and-business.md`,
`docs/research-findings.md`, `docs/hardware.md`.

> Tessra is a **concept**: a fictional company and product designed by RCintel Design
> Studio as a portfolio case study. Not a real company, not for sale.

---

## 1. In one line

**Tessra is a lead and networking system for trade shows and conferences: attendees share
their contact with a tap, exhibitors capture leads with consent, and organisers get a
report that proves what the event was worth. A reusable colour badge is the premium way in.**

Shorter: *A recognition token for events: consented contacts and exhibitor leads, from a tap.*

---

## 2. The problem

At a mid-size Indian trade show (say, the Ahmedabad–Gandhinagar circuit):

| Who | Today | What goes wrong |
|---|---|---|
| **Attendee** | Hands out and collects business cards | Cards get lost; no record of who they met or why |
| **Exhibitor / sponsor** | Pays ₹4,000–12,000 per show for a lead-scanning app (est., TradeFairTimes, May 2026), or collects cards in a bowl | Leads are messy, unrated, with no proof the person agreed to be contacted |
| **Organiser** | Prints PVC badges at ₹10–40 each (IndiaMART, Dec 2026) | Can't show exhibitors and sponsors what they got, so selling next year's stalls is harder |

**The real problem people already pay to solve is lead capture and sponsor ROI, not the
badge.** (Research verdict, `docs/research-findings.md` §1.)

---

## 3. The product: four parts, one system

| Part | Who uses it | What it does |
|---|---|---|
| **1. The token** | Attendee | A personal profile link. Lives in a printed QR/NFC badge (standard) **or** in the Tessra colour badge (premium). Tap or scan → the profile opens on the other person's phone. No app needed. |
| **2. The profile** | Attendee | A small web page: name, role, company, what they choose to share. The attendee decides what is shared and can see who has it. |
| **3. Lead capture** | Exhibitor | Scan or tap a visitor at the booth → a lead with a **consent stamp** (what was shared, when), rating (hot / warm / cold), notes. Export or send to CRM after the show. |
| **4. The report** | Organiser | After the show: exchanges, leads per exhibitor, hall traffic by hour, a sponsor ROI page to forward to sponsors. |

### The premium badge (the hero object, not the whole product)
A reusable 2.4" colour badge (240×320 screen, three buttons, passive NFC tag on the back,
QR on screen, USB-C, about one show day per charge). For **speakers, VIPs and booth
staff**: people who are looked at, scanned often and worth the extra cost. Details in
`docs/hardware.md`.

Why only premium: it needs charging every night, weighs 60–90 g against 5–10 g for a
PVC card, and costs far more than ₹10–40. It makes the system visible and memorable, but
the money is in parts 3 and 4.

---

## 4. How it works (the main flow)

1. **Before:** the organiser sets up the event. Attendees create a profile at
   registration and agree to a clear notice (what is shared, with whom).
2. **At the show:** a visitor taps or scans at a booth → the exhibitor gets a lead with a
   consent stamp. Two attendees tap → they exchange contacts.
3. **After:** the exhibitor exports rated leads; attendees keep their contacts; the
   organiser sends the post-show report to exhibitors and sponsors.

---

## 5. Who pays, and for what (illustrative, not real prices)

| Customer | Buys | Illustrative price |
|---|---|---|
| Exhibitor (main payer) | Lead capture per show | ~₹4,999 per exhibitor per show |
| Organiser (channel) | Event setup + report, sold to exhibitors as an add-on | ~₹15,000 setup |
| Organiser / sponsor | Premium badges for VIPs, speakers, booth staff | ~₹750–1,000 per badge per event, min. 25 |

From `docs/product-and-business.md` §5. Any price shown publicly must say "illustrative".

---

## 6. What Tessra stands for (product principles)

1. **Consent first.** Every lead carries a record of what the person agreed to share.
   Organiser = Data Fiduciary, Tessra = Data Processor (DPDP Act 2023).
2. **No app to install.** Tap or scan opens a web page.
3. **Works with paper.** The system runs on printed badges; the colour badge is optional.
4. **Honest hardware.** Plastic, not metal (NFC), matte front (QR glare), two-point mount,
   screws not glue, the battery shown clearly.
5. **Glanceable.** The badge is read from 1–2 m: one job per screen, big type.

---

## 7. What Tessra is not

- Not a digital visiting card app (that's a commodity: TapOnn, Popl, Wave).
- Not a full event platform (ticketing, agenda, check-in): KonfHub, Bizzabo do that.
- Not a corporate ID / access-control or visitor-management system (later, not now).
- Not a gadget sold to consumers.

---

## 8. What the concept will actually show

The case study demonstrates the product, it doesn't build it (CLAUDE.md §3):
brand → badge screens (5) → badge simulator → exhibitor dashboard + organiser report
(sample data) → landing page → exploded hardware diagram → case-study write-up.
No real backend, firmware, payments or real data.

---

## 9. What this means for the brand

- The brand is for a **system that makes a handshake count**, not for a gadget.
  The badge is the most visible proof of that system, so it can lead the visuals,
  but the words lead with the outcome (consented leads, proof for sponsors).
- The **customer** is a business (organiser, exhibitor). The **wearer** is a person.
  The brand has to feel trustworthy to the first and friendly to the second.
- The engineering-notebook look fits because the product's promise is
  *"this was thought through, and nothing is hidden"*: honest hardware, visible consent.

### Decision to confirm
**Positioning:** lead and networking system with an optional premium badge
(research recommendation), **or** badge-first product with software around it
(original idea in the master prompt). This brief assumes the first.
