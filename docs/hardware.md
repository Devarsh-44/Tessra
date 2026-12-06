# Hardware (concept spec)

The concept shows hardware through an **exploded diagram, a spec table and the badge
simulator**. No physical build is needed for the case study. All numbers are provisional.

---

## 1. V1 spec (after research review)

| Part | Spec | Why |
|---|---|---|
| Display | 2.4" colour TFT, 240×320, ILI9341/ST7789, SPI | Widely available, well-supported drivers |
| Controller | ESP32-S3 (native USB, 8 MB PSRAM) | USB-C programming without extra chip; room for a full framebuffer |
| NFC | Passive **NTAG213** sticker, locked, permanent short URL | URL is < 144 bytes; no reader IC needed |
| QR | Generated on screen, short URL + signed token | Fallback for phones without NFC |
| Battery | ~1,000 mAh 1S LiPo with protection, BIS R-number | ~1 show day estimate; 500 mAh is too small |
| Charging | USB-C, protected charger with thermal cut-off, 5.1 kΩ on CC1/CC2 | Without CC resistors, C-to-C chargers won't power it |
| Controls | 3 physical buttons | Previous / Select / Next |
| Radios | **BLE for provisioning only; Wi-Fi off** | Wi-Fi drains the battery; venue Wi-Fi is unreliable |
| Enclosure | Plastic (never metal), matte front, screwed back cover | Metal blocks NFC and BLE; matte cuts glare on the QR |
| Attachment | **Two-point** lanyard mount at the top corners | A single lug lets the badge spin and flip |
| Size | ~55 × 85 mm (card footprint), 12–15 mm thick with a custom PCB | Fits standard badge holders |
| Weight | ~60–90 g (estimate) | vs 5–10 g for a PVC card |

## 2. Corrected layer order (draw the exploded diagram like this)

Front to back:

1. **Front bezel**: plastic, matte/anti-glare window
2. **2.4" TFT display**
3. **Main PCB**: ESP32-S3, charger, buttons, USB-C at the bottom edge, BLE antenna keep-out
   at a corner with no copper or battery behind it
4. **1,000 mAh LiPo** on a JST connector (replaceable)
5. **Ferrite sheet**: shields the tag from the battery and PCB
6. **NTAG213 tag**: the outermost electronic layer, on the inside of the back cover
7. **Back cover**: screwed, with a **slot for a printed fallback card** (name + QR) and a small "tap here" mark

Phones tap the **back** of the badge. The TFT has a metal frame, so tapping the front won't read well.

## 3. What is wrong in the original sketch (`reference/badge-concept-sketch-v0.png`)

| Sketch shows | Problem | Corrected in this spec |
|---|---|---|
| NFC tag between PCB and battery | Copper and battery foil detune the tag | Tag on the back cover, ferrite behind it |
| NFC coil drawn on the main PCB | A sticker tag isn't a PCB coil; a coil needs a copper-free area | Separate sticker tag on the back cover |
| Metal-look rugged enclosure | Metal blocks NFC and BLE | Plastic enclosure |
| Photo + QR on the same name screen | QR only ~15 mm wide, hard to scan | QR gets its own full-screen mode |
| Buttons on the front *and* the side | Side buttons get pressed against the chest | Buttons on the front below the screen (or top edge) only |
| Single lug + carabiner | Badge spins and flips | Two-point mount |
| 500 mAh battery | Likely less than a show day | ~1,000 mAh |
| Clear glossy front | Glare kills QR scans | Matte front |

Keep from the sketch: card footprint, USB-C at the bottom, power switch, status LED,
removable back cover, screws instead of glue, the screen modes idea.

## 4. Fit note

The common 2.4" SPI breakout module is about 72–77 × 42 mm. With a button row below and
2 mm walls, height reaches ~86–90 mm before the lanyard mount. The 85 mm render is only
realistic with the bare panel on a custom PCB. A perfboard prototype would be about
95 mm tall and 18–22 mm thick.

## 5. Battery estimate (show in the case study as an estimate)

| Mode | Average draw | 1,000 mAh |
|---|---|---|
| Static badge, dimmed backlight, radios off | ~30–45 mA | ~18–27 h |
| Bright backlight (QR mode often) | ~50–65 mA | ~12–16 h |
| Wi-Fi kept connected | ~60–90 mA | ~9–13 h |

Design consequence: the UI defaults to dim, brightens only in QR mode, and shows battery
level clearly so staff know which badges to charge.
