// A tiny "pen" for building pencil drawings as SVG, stroke by stroke.
//
// Every stroke gets data-seq (the order the pen draws it) and pathLength=1, so the scroll
// controller can reveal it with stroke-dashoffset. Labels and colour washes get data-at
// (the stroke after which they appear). Paper-filled masks hide what is behind a part,
// the way an eraser would on a real drawing.

import type { ReactElement } from "react";

export type Pt = [number, number];
export type Kind = "ink" | "fine" | "guide" | "blue" | "green" | "light" | "hidden" | "qr";

const r = (n: number) => Math.round(n * 10) / 10;

export class Pen {
  private n = 0;
  private key = 0;
  els: ReactElement[] = [];
  /** Text lives on its own layer above the pencil filter, so it stays crisp. */
  txt: ReactElement[] = [];
  /** How long the pen lingers on the next strokes (1 = by length). Small marks that matter get more. */
  weight = 1;
  /** Extra class for masks (e.g. hide a redraw's eraser until its moment comes). */
  maskClass = "";
  /** If set: once the pen has drawn this stroke, everything marked "fades" dims back. */
  fadeAfter?: number;

  /** Index of the last stroke drawn so far. */
  get last() {
    return this.n - 1;
  }

  /** A stroke. */
  s(d: string, kind: Kind = "ink", width?: number, extra = "") {
    this.els.push(
      <path
        key={this.key++}
        d={d}
        className={`k-${kind}${extra ? " " + extra : ""}`}
        pathLength={1}
        data-seq={this.n++}
        data-w={this.weight !== 1 ? this.weight : undefined}
        style={width ? { strokeWidth: width } : undefined}
      />,
    );
    return this;
  }

  /** Text that appears once the previous stroke is drawn. */
  t(x: number, y: number, text: string, cls = "lbl", opts: { size?: number; anchor?: "start" | "middle" | "end"; rotate?: number; fill?: string } = {}) {
    this.txt.push(
      <text
        key={this.key++}
        x={r(x)}
        y={r(y)}
        className={cls}
        data-at={this.n - 1}
        fontSize={opts.size}
        textAnchor={opts.anchor}
        fill={opts.fill}
        transform={opts.rotate ? `rotate(${opts.rotate} ${r(x)} ${r(y)})` : undefined}
      >
        {text}
      </text>,
    );
    return this;
  }

  /** A colour wash that floods in once the previous stroke is drawn. */
  wash(d: string, fill: string, opacity = 1) {
    this.els.push(<path key={this.key++} d={d} className="wash" fill={fill} fillOpacity={opacity} data-at={this.n - 1} />);
    return this;
  }

  /** Any other element (an image), always present. */
  raw(el: ReactElement) {
    this.els.push(el);
    return this;
  }

  /** Paper fill, always present: hides lines of parts that sit behind this one. */
  mask(d: string) {
    this.els.push(<path key={this.key++} d={d} className={this.maskClass ? `mask ${this.maskClass}` : "mask"} />);
    return this;
  }

  /** Run fn and hand back (and remove) the elements it drew, to reorder them. */
  take(fn: () => void): ReactElement[] {
    const start = this.els.length;
    fn();
    return this.els.splice(start);
  }

  put(els: ReactElement[]) {
    this.els.push(...els);
  }

  /** Draw inside a transformed group (e.g. a tilted phone); its text gets the same transform. */
  g(transform: string, fn: () => void) {
    const t0 = this.txt.length;
    const els = this.take(fn);
    const txt = this.txt.splice(t0);
    this.els.push(
      <g key={this.key++} transform={transform}>
        {els}
      </g>,
    );
    this.txt.push(
      <g key={this.key++} transform={transform}>
        {txt}
      </g>,
    );
  }
}

// ---------- path helpers ----------
export const P = (pts: Pt[], close = false) => "M" + pts.map(([x, y]) => `${r(x)} ${r(y)}`).join(" L") + (close ? " Z" : "");
export const L = (x1: number, y1: number, x2: number, y2: number) => P([[x1, y1], [x2, y2]]);

export function RR(x: number, y: number, w: number, h: number, rad: number) {
  const q = r(Math.min(rad, w / 2, h / 2));
  return `M${r(x + q)} ${r(y)} H${r(x + w - q)} A${q} ${q} 0 0 1 ${r(x + w)} ${r(y + q)} V${r(y + h - q)} A${q} ${q} 0 0 1 ${r(x + w - q)} ${r(y + h)} H${r(x + q)} A${q} ${q} 0 0 1 ${r(x)} ${r(y + h - q)} V${r(y + q)} A${q} ${q} 0 0 1 ${r(x + q)} ${r(y)} Z`;
}

export const C = (cx: number, cy: number, rad: number) =>
  `M${r(cx - rad)} ${r(cy)} A${r(rad)} ${r(rad)} 0 1 0 ${r(cx + rad)} ${r(cy)} A${r(rad)} ${r(rad)} 0 1 0 ${r(cx - rad)} ${r(cy)}`;

/** A rectangle with cut corners, like the badge case in the sketch. */
export const chamfer = (cx: number, cy: number, w: number, h: number, c: number): Pt[] => [
  [cx - w / 2 + c, cy - h / 2],
  [cx + w / 2 - c, cy - h / 2],
  [cx + w / 2, cy - h / 2 + c],
  [cx + w / 2, cy + h / 2 - c],
  [cx + w / 2 - c, cy + h / 2],
  [cx - w / 2 + c, cy + h / 2],
  [cx - w / 2, cy + h / 2 - c],
  [cx - w / 2, cy - h / 2 + c],
];

/** A line with an arrowhead at the end (or both ends). */
export function arrow(x1: number, y1: number, x2: number, y2: number, both = false, head = 7) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = (x: number, y: number, dir: number) =>
    ` M${r(x + head * Math.cos(dir + 2.7))} ${r(y + head * Math.sin(dir + 2.7))} L${r(x)} ${r(y)} L${r(x + head * Math.cos(dir - 2.7))} ${r(y + head * Math.sin(dir - 2.7))}`;
  return L(x1, y1, x2, y2) + h(x2, y2, a) + (both ? h(x1, y1, a + Math.PI) : "");
}

/** Convex hull (monotone chain), for masks of parts drawn in perspective. */
export function hull(pts: Pt[]): Pt[] {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: Pt[] = [];
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
    lower.push(q);
  }
  const upper: Pt[] = [];
  for (const q of p.reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
    upper.push(q);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}
