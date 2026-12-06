# Product design record — Tessra Badge, Rev A

6 December 2026 · Status: **design frozen** (decision by Devarsh)
Source drawing: `reference/badge-concept-sketch-v0.png` ("Programmable Event Name Badge —
Prototype Design").

> Tessra is a self-initiated product concept by RCintel Design Studio. Not a commercial product.
> All dimensions and parts are provisional, as the drawing itself says.

---

## 1. Decision

The concept sketch is the **final industrial design** of the Tessra Badge (Rev A).
The brand identity is built from it: its drawing style becomes the brand's visual
language, and its three main materials give the three brand colours
(paper → Drawing Paper, enclosure → Case Black, circuit board → Board Blue).

The sketch is used as the **design reference**, not as published artwork: it was made
with an image generator and shows a real person's face. Every public image is redrawn
in the brand's drawing language with fictional people (`03-visual-identity.md` §5).

---

## 2. What the design is (read from the drawing)

| Panel | What it shows |
|---|---|
| ① Front view | Card-footprint badge, ≈ 55 × 85 mm. 2.4" colour TFT, three tactile buttons (◀ ● ▶) below the screen, status LED bottom-left, lanyard lug at the top. |
| ② Rear view | Removable back cover held by screws, USB-C at the bottom edge, power switch bottom-right. |
| ③ Side view | ≈ 12–15 mm thick; USB-C on the lower edge. |
| ④ Exploded assembly | Front bezel → 2.4" TFT → display flex → main PCB (ESP32-S3) → NFC tag/antenna → LiPo → charging circuit → rear enclosure + screws. |
| ⑤ PCB top view | Display connector, ESP32-S3, BLE antenna keep-out, NFC antenna, battery connector, USB-C charging, 3 buttons. |
| ⑥ Lanyard detail | Reinforced lug, split ring / carabiner; lanyard is a separate mechanical assembly. |
| ⑦ First prototype function | USB-C charge → power on → firmware renders the screen → BLE/USB updates content → NFC tap opens the contact profile → on-screen QR fallback. |
| ⑧ BOM | TFT, ESP32-S3, NFC tag, LiPo + protection, USB-C charger, enclosure, 3 buttons, status LED, lanyard hardware, wiring. |
| Screen modes | **Name mode** (photo, name, title, role, small QR), **QR mode** ("Scan to connect"), **Welcome mode** (avatar, "Welcome!", name, title). |

## 3. Spec sheet (Rev A)

| Item | Rev A |
|---|---|
| Footprint | ≈ 55 × 85 mm (provisional) |
| Thickness | ≈ 12–15 mm |
| Display | 2.4" colour TFT, 240 × 320 px, ≈ 167 ppi |
| Controller | ESP32-S3 |
| Contact sharing | Passive NFC tag (13.56 MHz) holding a short URL + on-screen QR |
| Controls | 3 tactile buttons: ◀ Previous · ● Select · Next ▶ |
| Indicators | Status LED |
| Power | LiPo + protection, USB-C charging, power switch |
| Updates | USB serial first; BLE optional |
| Enclosure | Bezel + rear cover with screws (removable) |
| Wearing | Lanyard lug at the top |

---

## 4. Engineering review: what Rev A keeps and what changes inside

The research review (`docs/hardware.md` §3) found issues in the sketch. Because the
**design is frozen**, the rule is: **fix it inside, keep it outside.** Most fixes don't
change how the badge looks.

| Issue found | Fix | Changes the look? |
|---|---|---|
| NFC tag between PCB and battery: copper and battery foil detune it | Tag moves to the inside of the back cover with a ferrite sheet behind it; phones tap the **back** | No |
| NFC coil drawn on the PCB | Separate sticker tag (NTAG213) on the back cover | No |
| 500 mAh battery: likely less than a show day | ≈ 1,000 mAh LiPo with protection (BIS R-number) | No (fits the 12–15 mm thickness with a custom PCB) |
| Metal-look enclosure: metal blocks NFC and BLE | **Plastic** with a dark gunmetal finish. Same look, RF-transparent | No |
| Clear glossy front: glare kills QR scans | Matte / anti-glare window | Barely |
| Photo + small QR on the Name screen (QR ≈ 15 mm, hard to scan) | Name screen shows name; QR gets its own full-screen mode (the sketch already has QR mode) | Screen UI only (software) |
| Teal screens with a decorative wave (gradients band on RGB565) | Flat brand screens: Board Deep + Paper | Screen UI only |
| Single lug + carabiner: badge spins and flips | **Open.** Keep the lug as designed; note the risk. A two-point mount is a Rev B candidate | Would change the look → not done in Rev A |
| Buttons also suggested on the side in the side view | Front buttons only (side buttons get pressed against the chest) | No: the front view already shows front buttons |
| USB-C charging without CC resistors won't charge from C-to-C | 5.1 kΩ on CC1/CC2 | No |

**Case-study line:** "I froze the outside and fixed the inside." Nine of ten issues were
solved without changing what people see. That is the engineering story.

---

## 5. Screen modes in Rev A

The badge's five screens (`docs/design-spec.md` §2.4), mapped to the sketch:

| Sketch mode | Rev A screen |
|---|---|
| Name mode | **1. Name** (default): mark, name, title, company, role chip, battery |
| QR mode | **2. QR**: full width, "Scan to connect", backlight 100%, back to Name after 30 s |
| Welcome mode | **5. Setup / Welcome**: shown before and at assignment, badge code `TSR-XXXX` |
| (new) | **3. Sponsor**: one sponsor message |
| (new) | **4. Low battery**: name stays visible, warning strip |

---

## 6. Revision log

| Rev | Date | Change |
|---|---|---|
| v0 | before 6 Dec 2026 | Concept sketch ("Programmable Event Name Badge") |
| **A** | 6 Dec 2026 | Design frozen as Tessra Badge; internal fixes from the engineering review; brand screens |
| B (candidate) | — | Two-point lanyard mount |
