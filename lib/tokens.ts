/**
 * Tessra design tokens — the single source for the site, dashboard and badge simulator.
 *
 * Status: Rev A (6 Dec 2026). Spec: docs/brand/03-visual-identity.md §2.
 *
 * Three brand colours, from the three layers of the badge in the concept sketch:
 *  - paper:     Drawing Paper — the page the product is drawn on (primary, ~70%)
 *  - caseBlack: Case Black — the enclosure (secondary, ~20%)
 *  - board:     Board Blue — the circuit board, the only action colour (accent, ~10%)
 */

export const color = {
  paper: "#F4E8D8",
  paperLight: "#FBF5EC",
  caseBlack: "#24221F",
  pencil: "#6B655E",
  rule: "#D8CBB8",
  board: "#29506B",
  boardDeep: "#163A57",
  boardTint: "#B9D3EA",
  success: "#2F6B3F",
  warning: "#8A5A00",
  error: "#A3362A",
} as const;

/**
 * Badge colours. The TFT panel is RGB565 (16-bit), so each source hex is snapped
 * to the nearest colour the panel can actually show (see `toRgb565`).
 * Badge text needs >= 7:1 contrast (glare + viewing angle), stricter than web AA.
 */
export const badgeColor = {
  bg: "#163A57",
  text: "#F4E8D8",
  accent: "#B9D3EA",
  ok: "#B7E08A",
  warningFill: "#F2B84B",
  warningText: "#24221F",
  qrDark: "#000000",
  qrLight: "#FFFFFF",
} as const;

export const font = {
  sans: "var(--font-sans), system-ui, sans-serif",
  mono: "var(--font-mono), ui-monospace, monospace",
} as const;

/** Spacing scale in px (4-px base). */
export const space = [0, 4, 8, 12, 16, 24, 32, 48, 64, 96] as const;

export const radius = { sm: 4, md: 8, lg: 16, token: 12 } as const;

/** Badge type sizes in logical px (cap-height targets from design-spec §2.3). */
export const badgeType = {
  name: [56, 44, 36],
  title: 22,
  label: 13,
} as const;

export const badge = { width: 240, height: 320 } as const;

// ---------- RGB565 helpers ----------

export type Rgb565 = { source: string; value: string; displayed: string };

/** Snap a #RRGGBB colour to RGB565 and back. */
export function toRgb565(hex: string): Rgb565 {
  const n = parseInt(hex.slice(1), 16);
  const r5 = Math.round(((n >> 16) * 31) / 255);
  const g6 = Math.round((((n >> 8) & 255) * 63) / 255);
  const b5 = Math.round(((n & 255) * 31) / 255);
  const back = [
    Math.round((r5 * 255) / 31),
    Math.round((g6 * 255) / 63),
    Math.round((b5 * 255) / 31),
  ];
  return {
    source: hex.toUpperCase(),
    value: "0x" + ((r5 << 11) | (g6 << 5) | b5).toString(16).padStart(4, "0").toUpperCase(),
    displayed: "#" + back.map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase(),
  };
}

/** WCAG contrast ratio between two #RRGGBB colours. */
export function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const n = parseInt(hex.slice(1), 16);
    return [n >> 16, (n >> 8) & 255, n & 255]
      .map((c) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      })
      .reduce((acc, c, i) => acc + c * [0.2126, 0.7152, 0.0722][i], 0);
  };
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

// ---------- CSS variables ----------

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase());

/** All tokens as CSS custom properties, injected once in the root layout. */
export function cssVariables(): string {
  const lines: string[] = [];
  for (const [k, v] of Object.entries(color)) lines.push(`--color-${kebab(k)}:${v}`);
  for (const [k, v] of Object.entries(badgeColor))
    lines.push(`--badge-${kebab(k)}:${toRgb565(v).displayed}`);
  space.forEach((v, i) => lines.push(`--space-${i}:${v}px`));
  for (const [k, v] of Object.entries(radius)) lines.push(`--radius-${k}:${v}px`);
  return `:root{${lines.join(";")}}`;
}
