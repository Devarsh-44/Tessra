# Research findings (December 2026)

Summary of an independent business assessment done on 5 December 2026. Use these facts
in the case study **with their source and date**. Prices come from public listings and
change often. Label them "retail listing, Dec 2026" or similar.

Legend: **[F]** verified fact · **[P]** supplier/vendor listed price · **[E]** estimate · **[H]** hypothesis

---

## 1. The verdict (headline for the case study)

> The problem people already pay to solve is **exhibitor/sponsor lead capture and
> attendee networking data**. A colour badge is a strong demonstrator and a possible
> premium add-on, not the core product.

Reasons:
- A TFT badge must be charged every night. Multi-day shows mean charging hundreds of
  badges overnight.
- Battery-free passive NFC e-paper badges already sell for about US$15–48 each [P].
- Indian organisers buy PVC badges with lanyards for about ₹10–40 each [P].
- Corporate ID badges must open doors; a passive NTAG tag cannot replace access cards.

## 2. What customers pay today for substitutes

| Substitute | Price | Source |
|---|---|---|
| PVC event card with lanyard | ₹10–40 each | IndiaMART listings, Dec 2026 [P] |
| Bulk lanyards / ID cards | ₹29 / ₹105 each at 100 | Printo, Dec 2026 [P] |
| RFID event wristbands | ₹13–32 disposable; ₹40–155 reusable | IndiaMART, Oct 2026 [P] |
| Bulk NFC PVC cards | ₹35–45 blank; from ₹60 printed + programmed | IndiGifting, 2026 [P] |
| Retail NFC business cards (India) | ₹499–2,499 | TapAll, TapOnn sites, Oct 2026 [P] |
| Passive NFC e-paper badge 3.7" | US$15–17 | Alibaba (Highlight Manufacturing) [P] |
| Lead retrieval at an Indian show | ₹2,500 per device (app); ₹6,000 with rented handset | HGH India exhibitor manual [P] |
| Lead retrieval, Indian mid-size shows | ₹4,000–12,000 per exhibitor per show (estimate) | TradeFairTimes, 19 May 2026 [E] |
| Visitor management software, India | ₹1,600–20,000 per month per location | Siriusstar / Qudify, 2026 [P] |

**Meaning:** the badge itself costs organisers tens of rupees. The budget that already
moves is exhibitor lead capture.

## 3. Competitors (direct and indirect)

| Competitor | What it is | Opening for Tessra |
|---|---|---|
| Bizzabo Klik SmartBadge | Wearable smart badge, enterprise pricing by quote | Not built or priced for Indian mid-size shows |
| E-paper NFC badges (Hipoink, Highlight Mfg, SmartDisplayer) | Battery-free name badges updated by phone | Little software, no lead or analytics layer |
| KonfHub (India) | Ticketing, check-in, badge printing, sponsor lead app | Lead capture is one feature among many |
| Popl / Wave Connect / Vendelux / BoothIQ | Badge-scanning lead apps, dollar pricing, some free tiers | Free scanners make "scan a QR" a commodity |
| Indian NFC card brands (TapOnn, TapAll, 1Card) | One-time NFC card + profile | No event or lead workflow |
| Indian visitor management (Veris, Vizitor, Vizman) | Per-location SaaS | Corporate visitor workflow is already served |

**Gap Tessra targets:** an India-priced exhibitor lead-capture and ROI product sold
through organisers, with optional reusable display badges.

## 4. Technical findings (summary — detail in `docs/hardware.md`)

- ESP32-S3 + 2.4" ILI9341/ST7789 240×320 SPI TFT is feasible and easy to source in India.
- Estimated battery life with radios off and the backlight dimmed: about one conference
  day on 800–1,000 mAh [E, must be measured].
- Wi-Fi off in V1; BLE/USB for provisioning only. ESP32-S3 Wi-Fi TX peaks at 340 mA
  (Espressif datasheet) [F].
- NTAG213 is enough for a short URL (NTAG215's extra memory is wasted).
- A NFC tag directly over a LiPo or PCB ground plane may stop reading. Needs a ferrite
  sheet or anti-metal tag and a copper-free window.

## 5. Indian compliance (for a *real* product, not the concept)

| Topic | Position |
|---|---|
| WPC ETA (2.4 GHz Wi-Fi/BLE) | Self-declaration on Saral Sanchar with an accredited-lab RF report; ₹10,000 government fee per model [F, via consultant summaries] |
| BIS CRS, lithium cells | IS 16046 mandatory: buy only cells with a valid R-number [F] |
| BIS CRS, chargers | Avoid by shipping USB-C only, no adapter [R] |
| DPDP Act 2023 + Rules 2025 | Most obligations (notice, security, breach handling) apply from May 2027. Organiser = Data Fiduciary, Tessra = Data Processor for attendee data [F] |
| E-waste EPR | Depends on Schedule I category; unclear for a badge [H] |

**Design implication for the concept:** show **consent** clearly in the UI (consent
stamp on every lead, notice at profile creation). It's a legal need and a good design story.

## 6. Prototype parts (Indian retail, Dec 2026)

| Item | Price | Source |
|---|---|---|
| LilyGO T-Display-S3 | ₹2,999 incl. GST | Probots [P] |
| 2.4" SPI TFT 240×320 | ₹409–699 | Robu.in, Roboway, IndiaMART [P] |
| 1,000 mAh LiPo | ₹185–649 | Robu.in, Thingbits, Robocraze [P] |
| NTAG215 30 mm sticker | ₹40–55 each | LINQS [P] |
| Full demonstrator parts budget | ≈ ₹23,000 (budget ₹25,000–35,000) | Estimate [E] |

## 7. Useful case-study numbers (all safe to quote with labels)

- 2.4" at 240×320 ≈ 167 ppi → 1 px ≈ 0.15 mm.
- Full 240×320 16-bit frame = 153.6 KB.
- Badge weight estimate 60–90 g vs 5–10 g for a PVC card [E].
- One conference day per charge (estimate), so multi-day events need overnight charging.

## Sources (selection)

- Probots T-Display-S3: https://probots.co.in/lilygo-t-display-s3-1-9-inch-lcd-esp32-s3-non-soldered.html
- Robu 2.4" TFT: https://robu.in/product/2-4-inch-spi-interface-240x320-touch-screen-tft-display-module/
- LINQS NTAG215: https://shop.linqs.in/product/nfc-nxp-ntag215-plain-sticker-30-mm
- IndiaMART PVC ID cards: https://dir.indiamart.com/impcat/pvc-id-card.html
- Printo ID cards: https://printo.in/categories/id-cards
- IndiGifting bulk NFC: https://indigifting.in/bulk-nfc-cards/price-per-card/
- Alibaba e-paper badge: https://www.alibaba.com/product-detail/3-7-Inch-Batteryless-NFC-Epaper_1601228507409.html
- HGH India services: https://manual.hghindia.com/hghclient/services.aspx
- Visitor management pricing: https://qudify.co/blogs/2026/09/21/visitor-management-system-pricing-india-2026/
- KonfHub: https://www.capterra.in/software/1033654/konfhub
- WPC de-licensed bands: https://pcnindiaglobal.com/2026/07/06/wpc-de-licensed-frequency-bands-india-complete-guide/
- BIS IS 16046: https://pcnindiaglobal.com/2026/06/10/bis-crs-registration-lithium-ion-batteries-india-is-16046/
- DPDP timeline: https://www.azbpartners.com/bank/indias-digital-personal-data-protection-act-phased-rollout-and-key-compliance-milestones/
- ESP32 sleep power: https://www.qoitech.com/blog/esp32-s3-c3-c6-sleep-power-consumption/

---

## 8. Case-study research: the cost of the problem (added 6 Dec 2026)

Gathered to answer "what expensive problem does this solve?" for the case study.
Labels as above. **Use only these figures, with their labels.**

### 8.1 What an exhibitor spends to be at a show (India)
| Item | Figure | Label · source |
|---|---|---|
| Bare exhibition space, domestic exhibitor | ≈ ₹13,800 per m² | [E] market-research estimate · Mordor Intelligence, India Event and Exhibition Market report (2022), via indiaexpomart.com |
| Stall design + fabrication | ≈ ₹8,000–15,000 per m² (custom); ≈ ₹2,500–6,000 per m² (modular) | [P] fabricator estimates, 2025–26 · approachmedia.in, exhifab.com, eventscookie.com (ranges disagree; no method stated) |
| **Worked example: 9 m² stall** | space ≈ ₹1.24 lakh + build ≈ ₹0.72–1.35 lakh → **≈ ₹2–2.6 lakh before travel, staff and print** | [E] our arithmetic from the two rows above |
| Lead capture, by comparison | ₹2,500 per device (one show); ₹4,000–12,000 per exhibitor per show | from §2 above |

**Meaning:** lead capture costs about 2–5% of what an exhibitor already spends to be there,
yet it is the only part that turns the visit into follow-up. [E]

### 8.2 Claims we checked and will NOT use
- **"80% of trade-show leads are never followed up"**: widely attributed to CEIR, but an
  exhibit-industry source reports CEIR says the figure did not come from its research.
  Unverified → do not quote. (exhibitcitynews.com, "Two Numbers for Post-Show Lead Follow-Up")
- IEIA market-size figures: the latest public IEIA report found is from 2017 (727 events,
  7.1 million m²). Too old to quote as current.

### 8.3 Why clients pay for research-first, engineering-aware design
| Finding | Label · source |
|---|---|
| 42% of 101 failed startups cited "no market need" as a reason, the top reason in the study | [F] CB Insights post-mortem analysis (2014; republished 2017). An alternative version of the study gives 35%. Quote as "in one well-known study". |
| An error fixed at integration/test costs ≈ 21–78× more than at the requirements stage; in operation up to 29–1,500× | [F] NASA/INCOSE, "Error Cost Escalation Through the Project Life Cycle" (2004), ntrs.nasa.gov 20100036670 |

Sources:
- https://indiaexpomart.com/wp-content/uploads/2024/08/Report-India-Event-and-Exhibition-Market-2022-Mordor-Intelligence.pdf
- https://www.approachmedia.in/blog/exhibition-stall-design-cost-india
- https://exhifab.com/blog/exhibition-stall-cost-guide-india/
- https://www.eventscookie.com/blog/exhibition-stall-cost-in-india-2026-complete-guide
- https://exhibitcitynews.com/two-numbers-post-show-lead-follow-up/
- https://www.ieia.in/upload/presentation/b3e3e393c77e35a4a3f3cbd1e429b5dcExecutive%20Summary%20-%20Indian%20Exhibition%20Industry%20Research%20Report%202017.pdf
- https://www.inc.com/erik-sherman/42-percent-of-startups-that-fail-trip-over-this-one-critical-avoidable-point.html
- https://ntrs.nasa.gov/citations/20100036670
