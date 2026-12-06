// Tessra badge screens: one renderer for the 240 x 320 TFT.
// Used by the design review page now and by the badge simulator later.
// Rules (docs/design-spec.md §2): flat colour only, RGB565-safe, text >= 7:1, one job per screen.

import { badgeColor, color, toRgb565 } from "@/lib/tokens";
import type { Persona, Role } from "./personas";

export const W = 240;
export const H = 320;

export type ScreenId = "name" | "qr" | "sponsor" | "custom" | "lowBattery" | "setup";
export const SCREENS: ScreenId[] = ["name", "qr", "sponsor", "custom", "lowBattery", "setup"];

export type Theme = "clean" | "terminal";
/** Terminal is the default (decided 6 Dec 2026); organisers can pick clean for formal events. */
export const DEFAULT_THEME: Theme = "terminal";

/** A screen the wearer programs: pixel art (one char per pixel) plus a caption. */
export type CustomScreen = {
  file: string;
  art: string[];
  palette: Record<string, string>;
  caption: string;
};

export type BadgeState = {
  screen: ScreenId;
  persona: Persona;
  /** 0-100 */
  battery: number;
  /** Device code shown on Setup and Info, e.g. "TSR-7KQ2". */
  code: string;
  eventShort: string;
  sponsor: { name: string; line: string };
  /** QR modules (true = dark), from the qrcode library. Null if not ready. */
  qr: boolean[][] | null;
  /** Seconds left before QR returns to Name (30 s rule). */
  qrSecondsLeft?: number;
  /** Long press on ● shows the info panel. */
  showInfo?: boolean;
  firmware?: string;
  /** 0.2-1. QR screen always draws at full brightness. */
  brightness?: number;
  /** Visual theme (default terminal). "terminal" = pixel-crisp monospace, prompts, cursor, scanlines. */
  theme?: Theme;
  /** Terminal theme: draw faint scanlines (off for the QR screen). */
  scanlines?: boolean;
  /** Terminal theme: blinking block cursor, toggled by the simulator. */
  cursorOn?: boolean;
  /** The wearer's own screen. */
  custom?: CustomScreen;
};

// Panel colours: what the RGB565 screen can actually show.
const px = (hex: string) => toRgb565(hex).displayed;
const K = {
  bg: px(badgeColor.bg),
  text: px(badgeColor.text),
  accent: px(badgeColor.accent),
  ok: px(badgeColor.ok),
  warnFill: px(badgeColor.warningFill),
  warnText: px(badgeColor.warningText),
  ink: px(color.caseBlack),
  white: "#FFFFFF",
  black: "#000000",
};

const SANS = '"IBM Plex Sans", system-ui, sans-serif';
const MONO = '"IBM Plex Mono", ui-monospace, monospace';
const cssFont = (size: number, weight = 400, fam = SANS) => `${weight} ${size}px ${fam}`;

const ROLE_CHIP: Record<Role, string> = {
  Attendee: K.accent,
  Speaker: K.text,
  Exhibitor: K.ok,
  Staff: K.warnFill,
};

// ---------- the mark (T-slot badge), drawn with canvas paths ----------
function drawMark(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, fill: string, bg: string) {
  const s = size / 64;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = fill;
  roundRect(ctx, 15, 4, 34, 56, 6);
  ctx.fill();
  ctx.strokeStyle = bg;
  ctx.lineWidth = 3;
  ctx.lineJoin = "miter";
  ctx.beginPath();
  ctx.moveTo(10, 44); ctx.lineTo(28.5, 44); ctx.lineTo(28.5, 30); ctx.lineTo(20.5, 30); ctx.lineTo(20.5, 23);
  ctx.lineTo(43.5, 23); ctx.lineTo(43.5, 30); ctx.lineTo(35.5, 30); ctx.lineTo(35.5, 44); ctx.lineTo(54, 44);
  ctx.stroke();
  ctx.fillStyle = bg;
  roundRect(ctx, 27, 9, 10, 3.2, 1.6);
  ctx.fill();
  ctx.restore();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// ---------- text helpers ----------
function ellipsize(ctx: CanvasRenderingContext2D, text: string, maxW: number) {
  if (ctx.measureText(text).width <= maxW) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(t + "…").width > maxW) t = t.slice(0, -1);
  return t.trimEnd() + "…";
}

/** Splits into words, also allowing a break after a hyphen. */
function tokens(name: string) {
  return name.split(/\s+/).flatMap((w) => w.split(/(?<=-)/));
}

/** Splits one over-long word near its middle with a hyphen ("Venkatar-" + "aghavan"). */
function splitWord(word: string): string[] {
  const mid = Math.ceil(word.length / 2);
  return [word.slice(0, mid) + "-", word.slice(mid)];
}

function wrap(ctx: CanvasRenderingContext2D, name: string, maxW: number, allowSplit = false): string[] | null {
  const lines: string[] = [];
  let cur = "";
  const parts = tokens(name).flatMap((t) =>
    allowSplit && ctx.measureText(t).width > maxW ? splitWord(t) : [t],
  );
  for (const t of parts) {
    const joiner = cur === "" || cur.endsWith("-") ? "" : " ";
    const next = cur + joiner + t;
    if (ctx.measureText(next).width <= maxW) cur = next;
    else {
      if (cur) lines.push(cur);
      if (ctx.measureText(t).width > maxW) return null; // a single word too wide at this size
      cur = t;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

/**
 * Name auto-fit: 56 -> 44 -> 36 px on up to 2 lines (the target range); then 30 -> 26 px on up
 * to 3 lines, where an over-long single word may be split with a hyphen. A name is never cut.
 */
export const NAME_STEPS = [
  { size: 56, lines: 2, split: false },
  { size: 44, lines: 2, split: false },
  { size: 36, lines: 2, split: false },
  { size: 30, lines: 3, split: false },
  { size: 30, lines: 3, split: true },
  { size: 26, lines: 3, split: true },
];

export function fitName(
  ctx: CanvasRenderingContext2D,
  name: string,
  maxW: number,
  steps = NAME_STEPS,
  fam = SANS,
  weight = 600,
) {
  for (const step of steps) {
    ctx.font = cssFont(step.size, weight, fam);
    const lines = wrap(ctx, name, maxW, step.split);
    if (lines && lines.length <= step.lines) return { ...step, lines, fits: true };
  }
  const last = steps[steps.length - 1];
  ctx.font = cssFont(last.size, weight, fam);
  const words = name.split(/\s+/);
  return { ...last, lines: [ellipsize(ctx, words.slice(0, -1).join(" "), maxW), ellipsize(ctx, words[words.length - 1], maxW)], fits: false };
}

/** The name shown on the badge: the chosen badge name, without any "(Role)" suffix. */
export function displayName(p: Persona) {
  return (p.badgeName ?? p.name).replace(/\s*\([^)]*\)\s*$/, "").trim();
}

// ---------- shared pieces ----------
function topBar(ctx: CanvasRenderingContext2D, s: BadgeState) {
  drawMark(ctx, 6, 6, 24, K.text, K.bg);
  ctx.font = cssFont(12, 500, MONO);
  ctx.fillStyle = K.accent;
  ctx.textBaseline = "middle";
  ctx.fillText(ellipsize(ctx, s.eventShort, 136), 34, 18);
  battery(ctx, s.battery, 232, 18, K.bg);
  ctx.textBaseline = "alphabetic";
}

function battery(ctx: CanvasRenderingContext2D, pct: number, right: number, cy: number, bg: string) {
  const low = pct <= 15;
  const fill = low ? K.warnFill : K.text;
  const w = 22, h = 11, x = right - w - 3, y = cy - h / 2;
  ctx.strokeStyle = fill;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 0.75, y + 0.75, w - 1.5, h - 1.5);
  ctx.fillStyle = fill;
  ctx.fillRect(x + w, cy - 2.5, 3, 5);
  ctx.fillRect(x + 3, y + 3, Math.max(1, Math.round((w - 6) * Math.min(pct, 100) / 100)), h - 6);
  ctx.font = cssFont(13, 500, MONO);
  ctx.textAlign = "right";
  ctx.fillStyle = low ? K.warnFill : K.accent;
  ctx.fillText(`${Math.round(pct)}%`, x - 6, cy + 1);
  ctx.textAlign = "left";
  void bg;
}

function roleChip(ctx: CanvasRenderingContext2D, role: Role, x: number, y: number) {
  ctx.font = cssFont(15, 600);
  const w = Math.ceil(ctx.measureText(role).width) + 36;
  ctx.fillStyle = ROLE_CHIP[role];
  roundRect(ctx, x, y, w, 30, 15);
  ctx.fill();
  ctx.fillStyle = K.ink;
  ctx.beginPath();
  ctx.arc(x + 15, y + 15, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.textBaseline = "middle";
  ctx.fillText(role, x + 26, y + 16);
  ctx.textBaseline = "alphabetic";
}

/** Name, title and company; returns the y below the block. */
function identity(ctx: CanvasRenderingContext2D, p: Persona, top: number) {
  const fit = fitName(ctx, displayName(p), 208);
  ctx.font = cssFont(fit.size, 600);
  ctx.fillStyle = K.text;
  const lh = Math.round(fit.size * 1.06);
  let y = top;
  for (const line of fit.lines) {
    y += lh;
    ctx.fillText(line, 16, y - Math.round(fit.size * 0.2));
  }
  y += 14;
  ctx.font = cssFont(20, 400);
  ctx.fillText(ellipsize(ctx, p.title, 208), 16, y + 16);
  ctx.font = cssFont(17, 400);
  ctx.fillStyle = K.accent;
  ctx.fillText(ellipsize(ctx, p.company, 208), 16, y + 42);
  return { bottom: y + 50, fit };
}

// ---------- the five screens ----------
function nameScreen(ctx: CanvasRenderingContext2D, s: BadgeState) {
  ctx.fillStyle = K.bg;
  ctx.fillRect(0, 0, W, H);
  topBar(ctx, s);
  identity(ctx, s.persona, 46);
  roleChip(ctx, s.persona.role, 16, 274);
}

function qrScreen(ctx: CanvasRenderingContext2D, s: BadgeState) {
  ctx.fillStyle = K.white;
  ctx.fillRect(0, 0, W, H);
  const m = s.qr;
  if (m) {
    const n = m.length;
    const mod = Math.floor(W / (n + 8)); // 4-module quiet zone each side, integer pixels per module
    const size = mod * n;
    const ox = Math.floor((W - size) / 2), oy = 4 * mod;
    ctx.fillStyle = K.black;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (m[r][c]) ctx.fillRect(ox + c * mod, oy + r * mod, mod, mod);
  }
  ctx.fillStyle = K.ink;
  ctx.textAlign = "center";
  ctx.font = cssFont(20, 600);
  ctx.fillText("Scan to connect", W / 2, 276);
  ctx.font = cssFont(16, 400);
  ctx.fillText(displayName(s.persona).split(" ")[0], W / 2, 299);
  ctx.textAlign = "left";
  const left = Math.max(0, Math.min(30, s.qrSecondsLeft ?? 30));
  ctx.fillStyle = px(color.board);
  ctx.fillRect(0, H - 4, Math.round((W * left) / 30), 4);
}

function sponsorScreen(ctx: CanvasRenderingContext2D, s: BadgeState) {
  ctx.fillStyle = K.bg;
  ctx.fillRect(0, 0, W, H);
  topBar(ctx, s);
  ctx.font = cssFont(12, 500, MONO);
  ctx.fillStyle = K.accent;
  ctx.fillText("SPONSOR · SAMPLE", 16, 66);
  // fictional sponsor mark: a flat geometric tile
  ctx.fillStyle = K.accent;
  roundRect(ctx, 16, 104, 72, 72, 8);
  ctx.fill();
  ctx.fillStyle = K.bg;
  ctx.beginPath();
  ctx.moveTo(30, 162); ctx.lineTo(52, 118); ctx.lineTo(74, 162); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = K.text;
  ctx.font = cssFont(28, 600);
  ctx.fillText(ellipsize(ctx, s.sponsor.name, 208), 16, 222);
  ctx.font = cssFont(18, 400);
  const lines = wrap(ctx, s.sponsor.line, 208) ?? [s.sponsor.line];
  lines.slice(0, 2).forEach((l, i) => ctx.fillText(l, 16, 252 + i * 24));
}

function lowBatteryScreen(ctx: CanvasRenderingContext2D, s: BadgeState) {
  ctx.fillStyle = K.bg;
  ctx.fillRect(0, 0, W, H);
  topBar(ctx, s);
  identity(ctx, s.persona, 46);
  const sleeping = s.battery <= 5;
  ctx.fillStyle = K.warnFill;
  ctx.fillRect(0, 248, W, 72);
  ctx.fillStyle = K.warnText;
  ctx.font = cssFont(18, 600);
  ctx.fillText(sleeping ? "Badge sleeping" : `Battery ${Math.round(s.battery)}%`, 16, 278);
  ctx.font = cssFont(15, 400);
  ctx.fillText(sleeping ? "Use the card on the back" : "Charge at the help desk", 16, 302);
}

function setupScreen(ctx: CanvasRenderingContext2D, s: BadgeState) {
  ctx.fillStyle = K.bg;
  ctx.fillRect(0, 0, W, H);
  drawMark(ctx, 96, 40, 48, K.text, K.bg);
  ctx.textAlign = "center";
  ctx.fillStyle = K.text;
  ctx.font = cssFont(24, 600);
  ctx.fillText("Ready for setup", W / 2, 140);
  ctx.fillStyle = K.accent;
  ctx.font = cssFont(34, 500, MONO);
  ctx.fillText(s.code, W / 2, 196);
  ctx.fillStyle = K.text;
  ctx.font = cssFont(15, 400);
  ctx.fillText("Show this code at the", W / 2, 236);
  ctx.fillText("check-in desk", W / 2, 256);
  ctx.fillStyle = K.accent;
  ctx.font = cssFont(12, 400, MONO);
  ctx.fillText(`FW ${s.firmware ?? "0.4.1"} · ${Math.round(s.battery)}%`, W / 2, 304);
  ctx.textAlign = "left";
}

function infoPanel(ctx: CanvasRenderingContext2D, s: BadgeState) {
  ctx.fillStyle = K.ink;
  ctx.fillRect(12, 76, 216, 168);
  ctx.strokeStyle = K.accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(13, 77, 214, 166);
  ctx.fillStyle = K.text;
  ctx.font = cssFont(18, 600);
  ctx.fillText("Badge info", 28, 108);
  const rows: [string, string][] = [
    ["Code", s.code],
    ["Battery", `${Math.round(s.battery)}%`],
    ["Firmware", s.firmware ?? "0.4.1"],
    ["Brightness", `${Math.round((s.brightness ?? 0.6) * 100)}%`],
  ];
  rows.forEach(([k, v], i) => {
    ctx.font = cssFont(13, 400, MONO);
    ctx.fillStyle = K.accent;
    ctx.fillText(k.toUpperCase(), 28, 140 + i * 26);
    ctx.font = cssFont(15, 500, MONO);
    ctx.fillStyle = K.text;
    ctx.textAlign = "right";
    ctx.fillText(v, 212, 140 + i * 26);
    ctx.textAlign = "left";
  });
}

// ---------- pixel art (shared by both themes) ----------
/** Draws pixel art: one character per pixel, looked up in the palette ("." = transparent). */
export function drawArt(ctx: CanvasRenderingContext2D, art: string[], palette: Record<string, string>, x: number, y: number, scale: number) {
  art.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      const col = palette[row[c]];
      if (!col) continue;
      ctx.fillStyle = px(col);
      ctx.fillRect(x + c * scale, y + r * scale, scale, scale);
    }
  });
}

function customClean(ctx: CanvasRenderingContext2D, s: BadgeState) {
  ctx.fillStyle = K.bg;
  ctx.fillRect(0, 0, W, H);
  topBar(ctx, s);
  const art = s.custom;
  if (!art) return;
  const scale = Math.floor(168 / art.art[0].length);
  drawArt(ctx, art.art, art.palette, Math.floor((W - art.art[0].length * scale) / 2), 48, scale);
  ctx.fillStyle = K.text;
  ctx.font = cssFont(18, 600);
  ctx.textAlign = "center";
  (wrap(ctx, art.caption, 208) ?? [art.caption]).slice(0, 2).forEach((l, i) => ctx.fillText(l, W / 2, 248 + i * 24));
  ctx.font = cssFont(12, 500, MONO);
  ctx.fillStyle = K.accent;
  ctx.fillText("CUSTOM SCREEN · BY THE WEARER", W / 2, 306);
  ctx.textAlign = "left";
}

// ---------- terminal theme ----------
// Pixel-crisp monospace (VT323), prompts, a block cursor and faint scanlines.
// Text is drawn on a separate layer and snapped to hard pixels (no anti-aliasing),
// the way a bitmap font looks on the real panel.
const VT = '"VT323", ui-monospace, monospace';
const T = { bg: K.ink, text: K.text, dim: K.accent, green: K.ok, amber: K.warnFill, black: K.black, white: K.white };
export const TERM_STEPS = [
  { size: 88, lines: 2, split: false },
  { size: 72, lines: 2, split: false },
  { size: 60, lines: 2, split: false },
  { size: 48, lines: 2, split: false },
  { size: 40, lines: 3, split: false },
  { size: 40, lines: 3, split: true },
  { size: 32, lines: 3, split: true },
];

function makeLayer(): CanvasRenderingContext2D {
  const c: HTMLCanvasElement | OffscreenCanvas =
    typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(W, H) : Object.assign(document.createElement("canvas"), { width: W, height: H });
  return c.getContext("2d") as unknown as CanvasRenderingContext2D;
}

/** Hard pixels: every pixel is either fully drawn or not drawn at all. */
function snapAlpha(l: CanvasRenderingContext2D) {
  const img = l.getImageData(0, 0, W, H);
  const d = img.data;
  for (let i = 3; i < d.length; i += 4) d[i] = d[i] >= 120 ? 255 : 0;
  l.putImageData(img, 0, 0);
}

function tx(l: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, fill: string, align: CanvasTextAlign = "left") {
  l.font = cssFont(size, 400, VT);
  l.fillStyle = fill;
  l.textAlign = align;
  l.fillText(text, x, y);
  l.textAlign = "left";
  return l.measureText(text).width;
}

/** A prompt line: "~$ <cmd>", plus battery on the right. */
function prompt(l: CanvasRenderingContext2D, s: BadgeState, cmd: string) {
  let x = 8;
  x += tx(l, "~$ ", x, 20, 20, T.green);
  l.font = cssFont(20, 400, VT);
  tx(l, ellipsize(l, cmd, 168 - x), x, 20, 20, T.text);
  const low = s.battery <= 15;
  tx(l, `[${Math.round(s.battery)}%]`, 232, 20, 20, low ? T.amber : T.dim, "right");
  l.fillStyle = T.dim;
  for (let i = 8; i < 232; i += 6) l.fillRect(i, 28, 3, 1);
}

function cursor(l: CanvasRenderingContext2D, s: BadgeState, x: number, baseline: number, size: number) {
  if (s.cursorOn === false) return;
  l.fillStyle = T.text;
  l.fillRect(Math.round(x), Math.round(baseline - size * 0.62), Math.round(size * 0.42), Math.round(size * 0.66));
}

/** Name + title + company in terminal style; returns the baseline of the last line. */
function termIdentity(l: CanvasRenderingContext2D, s: BadgeState, top: number) {
  const fit = fitName(l, displayName(s.persona), 216, TERM_STEPS, VT, 400);
  let y = top;
  for (const line of fit.lines) {
    y += Math.round(fit.size * 0.86);
    tx(l, line, 10, y, fit.size, T.text);
  }
  y += 30;
  let x = 10;
  x += tx(l, "> ", x, y, 24, T.green);
  l.font = cssFont(24, 400, VT);
  tx(l, ellipsize(l, s.persona.title, 216 - x), x, y, 24, T.text);
  y += 27;
  l.font = cssFont(24, 400, VT);
  const comp = ellipsize(l, s.persona.company, 196);
  const w = tx(l, "> ", 10, y, 24, T.green) + tx(l, comp, 10 + l.measureText("> ").width, y, 24, T.dim);
  cursor(l, s, 10 + w + 4, y, 24);
  return { y, fit };
}

function termRole(l: CanvasRenderingContext2D, role: Role, y: number) {
  const label = role.toUpperCase();
  l.font = cssFont(28, 400, VT);
  const w = Math.ceil(l.measureText(label).width) + 20;
  l.fillStyle = ROLE_CHIP[role];
  l.fillRect(10, y, w, 30);
  tx(l, label, 20, y + 23, 28, T.black);
}

function termName(l: CanvasRenderingContext2D, s: BadgeState) {
  prompt(l, s, "whoami");
  termIdentity(l, s, 36);
  termRole(l, s.persona.role, 278);
}

function termQr(l: CanvasRenderingContext2D, s: BadgeState) {
  prompt(l, s, "share --qr");
  l.fillStyle = T.white;
  l.fillRect(4, 34, 232, 232);
  const m = s.qr;
  if (m) {
    const n = m.length;
    const mod = Math.floor(232 / (n + 8));
    const ox = 4 + Math.floor((232 - mod * n) / 2), oy = 34 + Math.floor((232 - mod * n) / 2);
    l.fillStyle = T.black;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (m[r][c]) l.fillRect(ox + c * mod, oy + r * mod, mod, mod);
  }
  const a = tx(l, "> ", 10, 296, 30, T.green);
  const b = tx(l, "SCAN TO CONNECT", 10 + a, 296, 30, T.text);
  cursor(l, s, 10 + a + b + 4, 296, 30);
  const left = Math.max(0, Math.min(30, s.qrSecondsLeft ?? 30));
  l.fillStyle = T.green;
  l.fillRect(0, H - 4, Math.round((W * left) / 30), 4);
}

const SPONSOR_ART = (() => {
  const rows: string[] = [];
  for (let r = 0; r < 12; r++) {
    let row = "";
    for (let c = 0; c < 12; c++) {
      const inTri = r >= 3 && r <= 9 && Math.abs(c - 5.5) <= (r - 2) * 0.62;
      row += inTri ? "." : "t";
    }
    rows.push(row);
  }
  return rows;
})();

function termSponsor(l: CanvasRenderingContext2D, s: BadgeState) {
  prompt(l, s, "cat sponsor.txt");
  tx(l, "# sponsor (sample)", 10, 62, 22, T.dim);
  drawArt(l, SPONSOR_ART, { t: color.boardTint }, 10, 80, 7);
  tx(l, s.sponsor.name, 10, 206, 40, T.text);
  l.font = cssFont(26, 400, VT);
  (wrap(l, s.sponsor.line, 216) ?? [s.sponsor.line]).slice(0, 2).forEach((line, i) => tx(l, line, 10, 238 + i * 26, 26, T.dim));
}

function termCustom(l: CanvasRenderingContext2D, s: BadgeState) {
  const art = s.custom;
  prompt(l, s, `./show ${art?.file ?? "art.px"}`);
  if (!art) return;
  const scale = Math.floor(176 / art.art[0].length);
  drawArt(l, art.art, art.palette, Math.floor((W - art.art[0].length * scale) / 2), 40, scale);
  l.font = cssFont(28, 400, VT);
  (wrap(l, art.caption, 216) ?? [art.caption]).slice(0, 2).forEach((line, i) => tx(l, line, W / 2, 252 + i * 26, 28, T.text, "center"));
  tx(l, "# programmed by the wearer", W / 2, 308, 20, T.dim, "center");
}

function termLow(l: CanvasRenderingContext2D, s: BadgeState) {
  prompt(l, s, "whoami");
  termIdentity(l, s, 36);
  const sleeping = s.battery <= 5;
  l.fillStyle = T.amber;
  l.fillRect(0, 252, W, 68);
  tx(l, sleeping ? "! BADGE SLEEPING" : `! BATTERY ${Math.round(s.battery)}%`, 10, 280, 30, T.black);
  tx(l, sleeping ? "use the card on the back" : "charge at the help desk", 10, 306, 24, T.black);
}

function termSetup(l: CanvasRenderingContext2D, s: BadgeState) {
  prompt(l, s, "setup");
  drawMark(l, 96, 44, 48, T.text, T.bg);
  tx(l, ">> READY FOR SETUP", W / 2, 128, 30, T.text, "center");
  tx(l, s.code, W / 2, 200, 60, T.green, "center");
  tx(l, "show this code at the", W / 2, 240, 24, T.dim, "center");
  tx(l, "check-in desk", W / 2, 262, 24, T.dim, "center");
  tx(l, `fw ${s.firmware ?? "0.4.1"} · ${Math.round(s.battery)}%`, W / 2, 306, 20, T.dim, "center");
}

function termInfo(l: CanvasRenderingContext2D, s: BadgeState) {
  l.fillStyle = T.bg;
  l.fillRect(12, 74, 216, 172);
  l.fillStyle = T.green;
  l.fillRect(12, 74, 216, 2); l.fillRect(12, 244, 216, 2); l.fillRect(12, 74, 2, 172); l.fillRect(226, 74, 2, 172);
  tx(l, "$ badge --info", 24, 104, 24, T.green);
  const rows: [string, string][] = [
    ["code", s.code],
    ["battery", `${Math.round(s.battery)}%`],
    ["firmware", s.firmware ?? "0.4.1"],
    ["bright", `${Math.round((s.brightness ?? 0.6) * 100)}%`],
  ];
  rows.forEach(([k, v], i) => {
    tx(l, k, 24, 136 + i * 26, 24, T.dim);
    tx(l, v, 216, 136 + i * 26, 24, T.text, "right");
  });
}

function drawTerminal(ctx: CanvasRenderingContext2D, s: BadgeState, screen: ScreenId) {
  ctx.fillStyle = T.bg;
  ctx.fillRect(0, 0, W, H);
  const l = makeLayer();
  ({ name: termName, qr: termQr, sponsor: termSponsor, custom: termCustom, lowBattery: termLow, setup: termSetup })[screen](l, s);
  if (s.showInfo) termInfo(l, s);
  snapAlpha(l);
  ctx.drawImage(l.canvas, 0, 0);
  if (s.scanlines !== false && screen !== "qr") {
    ctx.fillStyle = "rgba(0,0,0,0.16)";
    for (let y = 1; y < H; y += 2) ctx.fillRect(0, y, W, 1);
  }
}

/** Which screen a state should show: low battery overrides Name. */
export function effectiveScreen(s: BadgeState): ScreenId {
  if (s.screen === "name" && s.battery <= 15) return "lowBattery";
  return s.screen;
}

export function drawBadge(ctx: CanvasRenderingContext2D, s: BadgeState) {
  ctx.save();
  ctx.clearRect(0, 0, W, H);
  const screen = effectiveScreen(s);
  if ((s.theme ?? DEFAULT_THEME) === "terminal") drawTerminal(ctx, s, screen);
  else {
    ({ name: nameScreen, qr: qrScreen, sponsor: sponsorScreen, custom: customClean, lowBattery: lowBatteryScreen, setup: setupScreen })[screen](ctx, s);
    if (s.showInfo) infoPanel(ctx, s);
  }
  // Backlight: QR always at 100% so it scans
  const b = screen === "qr" ? 1 : s.brightness ?? 1;
  if (b < 1) {
    ctx.fillStyle = `rgba(0,0,0,${(1 - b) * 0.55})`;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();
}

/** Snap every pixel to RGB565, to preview exactly what the panel can show. */
export function quantize565(ctx: CanvasRenderingContext2D) {
  const img = ctx.getImageData(0, 0, W, H);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    d[i] = Math.round((Math.round((d[i] * 31) / 255) * 255) / 31);
    d[i + 1] = Math.round((Math.round((d[i + 1] * 63) / 255) * 255) / 63);
    d[i + 2] = Math.round((Math.round((d[i + 2] * 31) / 255) * 255) / 31);
  }
  ctx.putImageData(img, 0, 0);
}

/** Button map (docs/design-spec.md §2.5). */
export const BUTTONS = [
  { key: "prev", glyph: "◀", keyboard: "←", short: "Previous screen", long: "Brightness down" },
  { key: "select", glyph: "●", keyboard: "Space", short: "Jump to QR / back to Name", long: "Show badge info" },
  { key: "next", glyph: "▶", keyboard: "→", short: "Next screen", long: "Brightness up" },
] as const;
