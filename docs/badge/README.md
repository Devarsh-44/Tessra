# Badge screens — scope item 2

Rev B (terminal theme + custom screen) · 6 December 2026 · Visual review page: `badge-screens.html` (published as the "Tessra Badge Screens" artifact).

| File | What it is |
|---|---|
| `components/badge/screens.ts` | **The renderer**: draws all five screens on a 240 × 320 canvas. The simulator (scope item 3) uses this same file. |
| `components/badge/personas.ts` | Fictional sample people, event and sponsor |
| `docs/badge/build-screens-page.js` | Builds the review page from the renderer (`node docs/badge/build-screens-page.js`) |
| `docs/badge/screens-page.template.html` | Review page layout |

## The screens

**Two themes, same screens. Terminal is the default** (`DEFAULT_THEME`); organisers can choose clean for formal events. `terminal` (Rev B, Devarsh's direction: the badge is a small programmable computer) and `clean` (Rev A). Set with `BadgeState.theme`.

Terminal theme: VT323 pixel font snapped to hard pixels (no anti-aliasing), a `~$ command` prompt line with battery, a blinking block cursor, faint scanlines (never on the QR screen), cream text on case black (13 : 1), green prompts, role as an inverted block. Our own style: no logos or layouts borrowed from other conference badges (honesty rule §4.6).

1. **Name** (default): mark, event, battery; name, title, company; role chip.
2. **QR** (● button): full width, pure black on white, backlight 100%, back to Name after 30 s (bar at the bottom).
3. **Sponsor**: one flat logo and one line; only if the organiser enables it.
4. **Your screen** (new, programmable): a 24 × 24 pixel drawing + one line of text the wearer makes in their profile. Sample: Ria's cutting-chai glass.
5. **Low battery** (≤ 15%, replaces Name): warning strip "Charge at the help desk"; ≤ 5%: "Badge sleeping · Use the card on the back".
6. **Setup**: "Ready for setup" + device code `TSR-7KQ2` for the check-in desk.

Overlay: **Badge info** (hold ● 1 s): code, battery, firmware, brightness.

## Decisions
| Decision | Why |
|---|---|
| Dark screens (Board Deep `#163A57`, paper text 9.8 : 1) | Less glare under hall lights, calmer backlight; the white QR screen stands out when someone is scanning |
| QR is the one screen without brand colour | Scanners need maximum contrast |
| QR: version 2, 25 × 25 modules, ECC M, alphanumeric, 7 px per module, 4-module quiet zone | Verified pixel-for-pixel against the encoder (0 mismatches) |
| Name auto-fit 56 → 44 → 36 px (2 lines), then 30 → 26 px (3 lines), split over-long words with a hyphen | A name is never cut off. "Venkataraghavan" fits no size on one line |
| Proposed: a **badge name** field at registration | Keeps long names at or above the 36 px target (Maria Fernández instead of Dr. Maria-José Fernández-Oliveira) |
| A role typed into the name ("(Speaker)") moves to the chip | Role belongs in the chip, not the name |
| Role chip colours: Attendee blue, Speaker paper, Exhibitor green, Staff amber | Staff can be spotted across a hall; all ≥ 8 : 1 with case-black text |
| Event label in the top bar at 12 px mono | 13 px cut "SABARMATI EXPO 27" short |

| Terminal names start at 88 px (VT323 is narrow) | Short names fill two big lines; long names still fit at 40 px |
| "Programmable" in the concept = one custom screen per wearer | Shown in the simulator; flashing your own firmware over USB-C is described, not built (no firmware in scope) |

## Still to do
- [ ] **Phone scan test** (definition of done): scan the QR on the review page from 30–40 cm.
- [ ] Devarsh: badge-name field at registration?
- [x] Terminal is the default theme; clean is an organiser option for formal events (Devarsh, 6 Dec 2026)
