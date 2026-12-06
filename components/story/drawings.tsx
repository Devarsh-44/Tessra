// The Tessra badge (Rev A, the corrected design) drawn in the pencil style of concept sketch v0.
// One drawing per scroll beat, all on a 600 × 720 sheet. Dimensions in mm from DWG PR-01:
// body 55 × 85 mm, 7 layers front to back.

import QRCode from "qrcode";
import { badgeColor, color } from "@/lib/tokens";
import { PERSONAS, profileUrl } from "@/components/badge/personas";
import { C, L, P, Pen, RR, arrow, chamfer, type Pt } from "./pen";

const GREEN = "#5E9E3A";

function qrRows(text: string): boolean[][] {
  const q = QRCode.create(text, { errorCorrectionLevel: "M" });
  const n = q.modules.size;
  return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => Boolean(q.modules.get(r, c))));
}
const QR = qrRows(profileUrl(PERSONAS[0]));

/** QR modules as horizontal runs, so the pen "prints" it row by row. */
function qrPath(x: number, y: number, size: number) {
  const n = QR.length;
  const m = size / n;
  let d = "";
  QR.forEach((row, r) => {
    let c = 0;
    while (c < n) {
      if (!row[c]) {
        c++;
        continue;
      }
      const s = c;
      while (c < n && row[c]) c++;
      d += `M${(x + s * m).toFixed(1)} ${(y + r * m + m / 2).toFixed(1)} H${(x + c * m).toFixed(1)} `;
    }
  });
  return { d, m };
}

function dimH(p: Pen, x1: number, x2: number, y: number, from: number, label: string) {
  p.s(L(x1, from, x1, y + 6), "guide").s(L(x2, from, x2, y + 6), "guide");
  p.s(arrow(x1, y, x2, y, true, 6), "fine");
  p.t((x1 + x2) / 2, y + 18, label, "lbl", { anchor: "middle" });
}
function dimV(p: Pen, y1: number, y2: number, x: number, from: number, label: string) {
  p.s(L(from, y1, x - 6, y1), "guide").s(L(from, y2, x - 6, y2), "guide");
  p.s(arrow(x, y1, x, y2, true, 6), "fine");
  p.t(x - 8, (y1 + y2) / 2, label, "lbl", { anchor: "middle", rotate: -90 });
}

type FrontOpts = { lanyard?: boolean; screen?: "name" | "qr"; dims?: boolean; labels?: boolean; guides?: boolean; body?: boolean };

/** Front view, s = px per mm. */
export function badgeFront(p: Pen, cx: number, cy: number, s: number, o: FrontOpts = {}) {
  const w = 55 * s, h = 85 * s, top = cy - h / 2, bot = cy + h / 2, left = cx - w / 2, right = cx + w / 2;
  const sw = 40 * s, sy0 = top + 8 * s;
  const aw = 36 * s, ax = cx - aw / 2, ay = sy0 + 2.5 * s;
  const by = cy + 28 * s;
  // body: false draws only the dimensions and labels (the badge itself is the moving BadgeActor)
  if (o.body !== false) {
  if (o.guides !== false) {
    p.s(L(cx, top - 14 * s, cx, bot + 6 * s), "guide");
    p.s(L(left - 6 * s, cy, right + 6 * s, cy), "guide");
  }
  if (o.lanyard) {
    p.s(L(cx - 4.5 * s, 0, cx - 4.5 * s, top - 9 * s)).s(L(cx + 4.5 * s, 0, cx + 4.5 * s, top - 9 * s));
    p.s(L(cx - 3 * s, 6, cx - 3 * s, top - 11 * s), "fine");
  }
  // lug
  p.mask(RR(cx - 8 * s, top - 10 * s, 16 * s, 12 * s, 3 * s));
  p.s(RR(cx - 8 * s, top - 10 * s, 16 * s, 12 * s, 3 * s)).s(RR(cx - 5 * s, top - 8 * s, 10 * s, 3.6 * s, 1.8 * s), "fine");
  // case: chamfered, a second line for the bezel lip
  const outer = chamfer(cx, cy, w, h, 6 * s);
  p.mask(P(outer, true));
  p.s(P(outer, true)).s(P(chamfer(cx, cy, w - 5 * s, h - 5 * s, 4.6 * s), true), "fine");
  // shading on the left side, like the sketch
  for (let i = 0; i < 11; i++) {
    const y = top + 10 * s + i * 6 * s;
    p.s(L(left + 0.5 * s, y + 2 * s, left + 2.2 * s, y), "light");
  }
  // screws at the corners
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) {
    const x = cx + sx * 22.5 * s, y = cy + sy * 39 * s;
    p.s(C(x, y, 1.3 * s), "fine").s(L(x - s, y + s, x + s, y - s), "fine");
  }
  // screen window and the panel inside
  const sh = 53 * s, sx0 = cx - sw / 2;
  p.s(RR(sx0, sy0, sw, sh, 2 * s));
  const ah = 48 * s;
  p.s(RR(ax, ay, aw, ah, 0.8 * s), "fine");
  const u = aw / 240; // one panel pixel
  if (o.screen === "qr") {
    p.wash(RR(ax, ay, aw, ah, 0.8 * s), color.caseBlack, 0.95);
    p.t(ax + 8 * u, ay + 20 * u, "~$ share --qr", "scr", { size: 18 * u });
    p.wash(RR(ax + 4 * u, ay + 34 * u, 232 * u, 232 * u, 0), "#FFFFFF");
    const q = qrPath(ax + 20 * u, ay + 50 * u, 200 * u);
    p.s(q.d, "qr", q.m);
    p.t(ax + 10 * u, ay + 296 * u, "> SCAN TO CONNECT", "scr", { size: 24 * u });
  } else if (o.screen === "name") {
    p.wash(RR(ax, ay, aw, ah, 0.8 * s), color.caseBlack, 0.95);
    p.t(ax + 8 * u, ay + 20 * u, "~$ whoami", "scr", { size: 18 * u });
    p.t(ax + 10 * u, ay + 104 * u, "Ria", "scr-big", { size: 84 * u });
    p.t(ax + 10 * u, ay + 180 * u, "Shah", "scr-big", { size: 84 * u });
    p.t(ax + 10 * u, ay + 214 * u, "> Product Designer", "scr", { size: 21 * u });
    p.t(ax + 10 * u, ay + 241 * u, "> Pallav Looms", "scr scr-dim", { size: 21 * u });
    p.wash(RR(ax + 10 * u, ay + 270 * u, 120 * u, 30 * u, 0), badgeColor.accent);
    p.t(ax + 20 * u, ay + 293 * u, "ATTENDEE", "scr scr-ink", { size: 22 * u });
  }
  // glare marks on the glass
  p.s(L(ax + 3 * s, ay + 9 * s, ax + 9 * s, ay + 3 * s), "light").s(L(ax + 3 * s, ay + 14 * s, ax + 14 * s, ay + 3 * s), "light");
  // three buttons and the status LED
  for (const x of [-11, 0, 11]) p.s(RR(cx + x * s - 4.25 * s, by - 3 * s, 8.5 * s, 6 * s, 1.6 * s));
  p.s(P([[cx - 10 * s, by - 1.5 * s], [cx - 12 * s, by], [cx - 10 * s, by + 1.5 * s]]), "fine");
  p.s(C(cx, by, 1.1 * s), "fine");
  p.s(P([[cx + 10 * s, by - 1.5 * s], [cx + 12 * s, by], [cx + 10 * s, by + 1.5 * s]]), "fine");
  p.s(C(cx - 21 * s, by, 1.3 * s), "fine").wash(C(cx - 21 * s, by, 1.3 * s), GREEN);
  // USB-C on the bottom edge
  p.s(RR(cx - 4.5 * s, bot - 1.6 * s, 9 * s, 3.2 * s, 1.6 * s), "fine");
  }

  if (o.dims) {
    dimH(p, left, right, bot + 13 * s, bot + 2 * s, "≈ 55 mm (provisional)");
    dimV(p, top, bot, left - 11 * s, left - 2 * s, "≈ 85 mm");
  }
  if (o.labels) {
    p.s(L(right - 1 * s, top + 4 * s, right + 9 * s, top - 2 * s), "fine").t(right + 10 * s, top - 2 * s, "matte bezel, no glare", "lbl");
    p.s(L(ax + aw - 2 * s, ay + 14 * s, right + 9 * s, ay + 10 * s), "fine").t(right + 10 * s, ay + 10 * s, "2.4″ TFT · 240 × 320", "lbl");
    p.s(L(cx + 15 * s, by + 2 * s, right + 9 * s, by + 8 * s), "fine").t(right + 10 * s, by + 8 * s, "◀ ● ▶ three buttons", "lbl");
    p.s(L(cx - 22.5 * s, by + 1 * s, left - 6 * s, by + 10 * s), "fine").t(left - 7 * s, by + 10 * s, "status LED", "lbl", { anchor: "end" });
  }
}

// ---------- the beats ----------

/** 2 · The waste: a pile of business cards. */
export function drawWaste(p: Pen) {
  const cards: [number, number, number][] = [
    [190, 250, -18], [340, 220, 12], [420, 330, -8], [250, 360, 22], [160, 440, 6], [330, 450, -26], [440, 470, 15], [270, 520, -4],
  ];
  cards.forEach(([x, y, a], i) => {
    const rad = (a * Math.PI) / 180;
    const rot = ([px, py]: Pt): Pt => [x + px * Math.cos(rad) - py * Math.sin(rad), y + px * Math.sin(rad) + py * Math.cos(rad)];
    const pts = ([[-85, -50], [85, -50], [85, 50], [-85, 50]] as Pt[]).map(rot);
    p.mask(P(pts, true));
    p.s(P(pts, true));
    p.s(P([rot([-68, -22]), rot([10 + (i % 3) * 12, -22])]), "ink", 2.4);
    p.s(P([rot([-68, -2]), rot([30, -2])]), "light");
    p.s(P([rot([-68, 14]), rot([5, 14])]), "light");
    if (i % 2) p.s(RR(rot([50, 12])[0] - 10, rot([50, 12])[1] - 10, 20, 20, 3), "fine");
  });
  p.s(arrow(520, 600, 470, 545), "blue");
  p.t(330, 640, "Monday: who were they?", "lbl-b", { size: 26 });
  p.t(330, 672, "Did they agree to a call?", "lbl-b", { size: 20 });
}

/** 3 · The sketch: the design review, in blue pencil, on the original concept sketch v0.
 *  Ten issues are circled and numbered ("found n/10"), then ticked off as they are fixed
 *  ("fixed n/10", one left open for Rev B), then the sketch steps back and the pen redraws
 *  the badge as Rev A on top of it. Issues: docs/brand/04-product-design-record.md. */
export function drawSketch(p: Pen) {
  const k = 600 / 1536; // sketch pixels → board
  const Y0 = 122;
  const at = (x: number, y: number): Pt => [x * k, Y0 + y * k];
  // [where on the sketch (sketch px), circle radius, the issue, the fix]
  const issues: [number, number, number, string, string][] = [
    [1250, 325, 22, "NFC tag behind the battery", "back cover + ferrite"],
    [170, 725, 22, "NFC coil drawn on the PCB", "sticker tag"],
    [1290, 519, 18, "500 mAh battery", "≈ 1,000 mAh"],
    [628, 245, 20, "Metal-look case blocks radio", "plastic, same look"],
    [990, 320, 22, "Clear, glossy front", "matte window"],
    [262, 355, 16, "Tiny QR beside the photo", "its own screen"],
    [425, 275, 18, "Gradient waves band on RGB565", "flat colour"],
    [620, 700, 24, "Single lug: badge spins", "open · Rev B"],
    [845, 320, 22, "Buttons on the side", "front only"],
    [628, 490, 18, "USB-C without CC resistors", "5.1 kΩ added"],
  ];
  const OPEN = 7; // the one not fixed inside: it would change the outside

  p.t(300, Y0 - 12, "Concept sketch v0, AI-assisted.", "lbl-s", { anchor: "middle", size: 14 });
  p.raw(<image key="v0" className="fades" data-href="/story/tessra-concept-sketch-v0-1600.webp" x="0" y={Y0} width="600" height="400" />);

  // the review counter, top left (only the latest number shows)
  p.s(RR(14, 14, 196, 84, 6), "blue");
  p.t(26, 36, "DESIGN REVIEW", "mono-s", { size: 11 });

  // list of issues under the sketch, two columns
  const row = (i: number): Pt => [i < 5 ? 22 : 312, 548 + (i % 5) * 34];

  // 1. find: circle each issue and number it (the pen lingers: each mark is a decision)
  p.weight = 9;
  issues.forEach(([x, y, r, issue], i) => {
    const [cx, cy] = at(x, y);
    p.s(C(cx, cy, r), "blue", 2.4, "fades");
    p.s(C(cx + r * 0.8, cy - r * 0.95, 8), "blue", 1.4, "fades");
    p.t(cx + r * 0.8, cy - r * 0.95 + 4, String(i + 1), "lbl-b fades", { anchor: "middle", size: 11 });
    const [lx, ly] = row(i);
    p.t(lx, ly, `${i + 1}  ${issue}`, "lbl-k", { size: 14 });
    p.t(26, 66, `found ${i + 1}/10`, "lbl-b ctr", { size: 24 });
  });

  // 2. fix: tick them off; one stays open
  p.weight = 22;
  let fixed = 0;
  issues.forEach(([, , , , fix], i) => {
    const [lx, ly] = row(i);
    if (i === OPEN) {
      p.s(L(lx - 14, ly - 5, lx - 4, ly - 5), "blue", 2);
      p.t(lx + 18, ly + 15, `→ ${fix}`, "lbl-s", { size: 12 });
      return;
    }
    p.s(P([[lx - 16, ly - 6], [lx - 11, ly - 1], [lx - 3, ly - 13]]), "blue", 2.2);
    p.t(lx + 18, ly + 15, `→ ${fix}`, "lbl-b", { size: 12 });
    fixed++;
    p.t(26, 66, `fixed ${fixed}/10`, "lbl-b ctr", { size: 24 });
  });
  p.t(26, 88, "1 left open → Rev B", "lbl-s ctr-note", { size: 12 });

  // 3. the sketch steps back and the pen redraws it as Rev A
  p.fadeAfter = p.last;
  p.weight = 1;
  p.maskClass = "no-mask"; // no eraser: the pen traces Rev A over the faded sketch, like tracing paper
  badgeFront(p, 300, 322, 2.75, { screen: "name", guides: false });
  p.s(RR(392, 140, 120, 40, 4), "blue");
  p.t(452, 166, "REV A", "mono-s", { anchor: "middle", size: 16 });
}

/** 4 · The turn: the badge is the cheap part; the lead list is what gets paid for. */
export function drawTurn(p: Pen) {
  // the badge itself is the BadgeActor, hanging here small
  p.t(105, 352, "the badge", "lbl", { anchor: "middle", size: 18 });
  p.t(105, 376, "₹10–40", "lbl-b", { anchor: "middle", size: 22 });
  // clipboard
  p.mask(RR(230, 170, 330, 430, 14));
  p.s(RR(230, 170, 330, 430, 14));
  p.s(RR(335, 148, 120, 42, 10)).s(C(395, 162, 7), "fine");
  p.t(258, 232, "Leads · sample data", "lbl", { size: 20 });
  p.s(L(258, 244, 532, 244), "fine");
  const rows: [string, string, string][] = [
    ["Ria Shah", "Hot", "10:42"],
    ["Xu Li", "Warm", "11:05"],
    ["Meera Iyer", "Warm", "12:18"],
    ["Anand K. B.", "Cold", "14:30"],
  ];
  rows.forEach(([name, rating, time], i) => {
    const y = 290 + i * 72;
    p.s(RR(258, y - 16, 22, 22, 3), "fine").s(P([[262, y - 5], [268, y + 1], [278, y - 14]]), "blue");
    p.t(292, y, name, "lbl", { size: 20 });
    p.t(530, y, rating, "lbl-b", { anchor: "end", size: 18 });
    p.s(RR(292, y + 10, 158, 22, 3), "green");
    p.t(298, y + 26, `CONSENTED ${time}`, "stamp-t", { size: 12 });
    if (i < rows.length - 1) p.s(L(258, y + 44, 532, y + 44), "light");
  });
  p.s(arrow(150, 380, 222, 420), "blue");
  p.t(395, 640, "the lead: ₹4,000–12,000 per show", "lbl-b", { anchor: "middle", size: 22 });
}

/** 5 · Fix the inside: the legend for the exploded view. The badge coming apart above it,
 *  with its numbered layers, is the BadgeActor. */
export function drawInside(p: Pen) {
  const legend: [string, string, string][] = [
    ["Front bezel", "matte, not clear", "lbl-b"],
    ["2.4″ TFT display", "240 × 320", "lbl-s"],
    ["Main PCB", "ESP32-S3, charger, USB-C", "lbl-s"],
    ["LiPo battery", "≈ 1,000 mAh, not 500", "lbl-b"],
    ["Ferrite sheet", "shields the tag", "lbl-s"],
    ["NFC tag", "moved here, onto the back cover", "lbl-b"],
    ["Back cover", "screwed, card slot", "lbl-s"],
  ];
  p.s(arrow(90, 500, 520, 470), "guide");
  p.t(300, 500, "front  →  back", "lbl", { anchor: "middle", size: 16 });
  legend.forEach(([name, note, cls], i) => {
    const col = i < 4 ? 0 : 1, row = i < 4 ? i : i - 4;
    p.t(40 + col * 290, 560 + row * 34, `${i + 1}  ${name}`, "lbl-k", { size: 19 });
    p.t(40 + col * 290 + 24, 560 + row * 34 + 16, note, cls, { size: 14 });
  });
  p.s(RR(318, 655, 250, 44, 6), "blue");
  p.t(443, 683, "9 of 10 issues fixed inside", "lbl-b", { anchor: "middle", size: 18 });
}

/** 6 · The screen: real pixel size, read from two metres. */
export function drawScreen(p: Pen) {
  // name screen at 1 px = 1 panel pixel
  const x1 = 58, y = 110, w = 240, h = 320;
  dimH(p, x1, x1 + w, y - 24, y - 4, "240 px");
  dimV(p, y, y + h, x1 - 22, x1 - 4, "320 px");
  p.s(RR(x1, y, w, h, 4)).wash(RR(x1, y, w, h, 4), color.caseBlack, 0.95);
  p.t(x1 + 8, y + 20, "~$ whoami", "scr", { size: 18 });
  p.t(x1 + 10, y + 104, "Ria", "scr-big", { size: 84 });
  p.t(x1 + 10, y + 180, "Shah", "scr-big", { size: 84 });
  p.t(x1 + 10, y + 214, "> Product Designer", "scr", { size: 20 });
  p.t(x1 + 10, y + 241, "> Pallav Looms", "scr scr-dim", { size: 20 });
  p.wash(RR(x1 + 10, y + 270, 120, 30, 0), badgeColor.accent);
  p.t(x1 + 20, y + 293, "ATTENDEE", "scr scr-ink", { size: 22 });
  // QR screen
  const x2 = 318;
  p.s(RR(x2, y, w, h, 4)).wash(RR(x2, y, w, h, 4), color.caseBlack, 0.95);
  p.t(x2 + 8, y + 20, "~$ share --qr", "scr", { size: 18 });
  p.wash(RR(x2 + 4, y + 34, 232, 232, 0), "#FFFFFF");
  const q = qrPath(x2 + 20, y + 50, 200);
  p.s(q.d, "qr", q.m);
  p.t(x2 + 10, y + 298, "> SCAN TO CONNECT", "scr", { size: 22 });
  p.t(178, 458, "one job per screen", "lbl-b", { anchor: "middle", size: 20 });
  p.t(438, 458, "QR gets its own screen", "lbl-b", { anchor: "middle", size: 20 });
  // the eye, two metres away
  p.s("M50 585 Q85 560 120 585 Q85 610 50 585 Z").s(C(85, 585, 9), "fine").wash(C(85, 585, 4.5), color.caseBlack);
  p.s(arrow(132, 585, 492, 585, true, 8), "fine");
  // the badge at the far end of the line is the BadgeActor, shrunk
  p.t(312, 572, "read from ≈ 2 m", "lbl-k", { anchor: "middle", size: 22 });
  p.t(312, 640, "text ≥ 7 : 1 contrast · 16-bit colour (RGB565)", "lbl", { anchor: "middle", size: 17 });
}

/** 7 · The bond: a phone taps the back; tap → profile → lead with consent → report. */
export function drawBond(p: Pen) {
  // the badge, turned round to its back, is the BadgeActor
  // phone, tilted, coming in to the tap mark
  p.g("rotate(-14 440 330)", () => {
    p.mask(RR(370, 185, 150, 300, 22));
    p.s(RR(370, 185, 150, 300, 22));
    p.s(RR(380, 205, 130, 258, 12), "fine").wash(RR(380, 205, 130, 258, 12), color.paperLight);
    p.s(L(425, 195, 465, 195), "fine");
    p.wash(RR(380, 205, 130, 64, 12), color.board);
    p.t(445, 245, "Ria Shah", "lbl-w", { anchor: "middle", size: 22 });
    p.t(445, 296, "Product Designer", "lbl", { anchor: "middle", size: 15 });
    p.t(445, 316, "Pallav Looms", "lbl", { anchor: "middle", size: 15 });
    p.s(RR(395, 334, 100, 30, 6), "blue");
    p.t(445, 354, "Save contact", "lbl-b", { anchor: "middle", size: 15 });
    p.s(RR(392, 384, 106, 44, 4), "green");
    p.t(445, 402, "CONSENTED 10:42", "stamp-t", { anchor: "middle", size: 11 });
    p.t(445, 419, "name, company, email", "stamp-t", { anchor: "middle", size: 10 });
  });
  p.s("M320 440 Q275 470 222 392", "blue");
  p.s(arrow(234, 414, 222, 392, false, 8), "blue");
  p.t(330, 482, "tap the back", "lbl-b", { size: 20 });
  // the flow, boxed like the sketch's "first prototype function"
  const boxes = ["Tap", "Profile opens", "Lead + consent", "Sponsor report"];
  boxes.forEach((b, i) => {
    const x = 22 + i * 146;
    p.s(RR(x, 560, 118, 62, 10));
    p.t(x + 59, 597, b, "lbl-k", { anchor: "middle", size: 17 });
    if (i < boxes.length - 1) p.s(arrow(x + 120, 591, x + 144, 591, false, 6), "fine");
  });
  p.t(300, 668, "a lead only exists if the attendee agreed · sample data", "lbl-s", { anchor: "middle", size: 15 });
}

/** 8 · The system: one token file feeds the badge, the dashboard and the site. */
export function drawSystem(p: Pen) {
  p.s(RR(170, 70, 260, 110, 12));
  const sw: [string, number][] = [[color.paper, 218], [color.caseBlack, 268], [color.board, 318]];
  for (const [c, x] of sw) p.s(C(x, 118, 20), "fine").wash(C(x, 118, 19), c);
  p.t(380, 128, "Aa", "lbl-k", { anchor: "middle", size: 30 });
  p.t(300, 166, "one token file", "lbl-b", { anchor: "middle", size: 17 });
  p.s("M250 184 Q160 230 112 300", "blue").s(arrow(120, 288, 112, 300, false, 8), "blue");
  p.s(arrow(300, 184, 300, 318, false, 8), "blue");
  p.s("M350 184 Q440 230 488 318", "blue").s(arrow(482, 306, 488, 318, false, 8), "blue");
  // badge
  // the badge is the BadgeActor
  // laptop with the dashboard
  p.s(RR(222, 330, 156, 104, 6)).s(P([[206, 436], [394, 436], [410, 456], [190, 456]], true));
  p.s(L(234, 348, 300, 348), "ink", 3);
  for (let i = 0; i < 4; i++) p.s(L(234, 366 + i * 14, 366, 366 + i * 14), "light");
  p.s(L(320, 422, 320, 404), "blue", 5).s(L(334, 422, 334, 394), "blue", 5).s(L(348, 422, 348, 410), "blue", 5);
  // website
  p.s(RR(420, 330, 140, 124, 6)).s(L(420, 348, 560, 348), "fine");
  for (const x of [430, 440, 450]) p.s(C(x, 339, 3), "fine");
  p.s(L(432, 372, 520, 372), "ink", 4).s(L(432, 392, 548, 392), "light").s(L(432, 404, 540, 404), "light").s(L(432, 416, 512, 416), "light");
  p.s(RR(432, 428, 64, 16, 4), "blue");
  p.t(112, 520, "badge", "lbl-k", { anchor: "middle", size: 20 });
  p.t(300, 520, "dashboard", "lbl-k", { anchor: "middle", size: 20 });
  p.t(490, 520, "website", "lbl-k", { anchor: "middle", size: 20 });
  p.t(300, 600, "one studio, one system", "lbl-b", { anchor: "middle", size: 26 });
}

/** 9 · The ask: the whole product, labelled, with a title block. */
export function drawAsk(p: Pen) {
  badgeFront(p, 250, 380, 3.9, { body: false, dims: true, labels: true });
  p.s(RR(372, 646, 212, 58, 4)).s(L(372, 672, 584, 672), "fine");
  p.t(478, 664, "TESSRA BADGE · REV A", "mono-s", { anchor: "middle" });
  p.t(478, 693, "concept · all values provisional", "lbl-s", { anchor: "middle", size: 14 });
}
