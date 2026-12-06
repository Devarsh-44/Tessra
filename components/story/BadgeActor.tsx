"use client";

// One Tessra badge that stays on the drawing board for the whole story and changes as you
// scroll: it hangs small next to the lead list, comes apart into its 7 layers, shrinks to the end
// of the "2 m" line, turns round to show its back, and comes back together for the product sheet.
//
// How: the badge is a little 3D model (7 layers + lug, in mm, DWG PR-01). Each layer has a front
// and a back face, each drawn as a flat pencil drawing. A face is a flat plane, so an orthographic
// view of it is just a 2D affine matrix: every frame we set the matrix, draw the visible side walls,
// and stack the layers back to front (painter's order). Turning, exploding and moving are only
// numbers in that matrix, so it stays cheap and the drawings stay pencil, not 3D renders.

import { whenNear } from "./whenNear";
import { useEffect, useRef } from "react";
import { badgeColor, color } from "@/lib/tokens";

type Pose = { cx: number; cy: number; s: number; turn: number; tilt: number; ex: number; lan: number };

/** Where the badge is and how it looks in each beat (600 × 720 board, s = px per mm). */
const POSES: Record<string, Pose> = {
  waste: { cx: 300, cy: -300, s: 2.6, turn: 0, tilt: 0, ex: 0, lan: 1 },
  sketch: { cx: 300, cy: -300, s: 2.6, turn: 0, tilt: 0, ex: 0, lan: 1 },
  turn: { cx: 105, cy: 220, s: 1.6, turn: 0, tilt: 0, ex: 0, lan: 1 },
  // turned to the left, so the front layers come off to the left: front → back reads left to right
  inside: { cx: 300, cy: 300, s: 3, turn: -0.95, tilt: 0.2, ex: 1, lan: 0 },
  screen: { cx: 519, cy: 585, s: 0.55, turn: 0, tilt: 0, ex: 0, lan: 0 },
  bond: { cx: 200, cy: 330, s: 3.3, turn: Math.PI, tilt: 0, ex: 0, lan: 1 },
  system: { cx: 112, cy: 420, s: 1.45, turn: 0, tilt: 0, ex: 0, lan: 1 },
  ask: { cx: 250, cy: 380, s: 3.9, turn: 0, tilt: 0, ex: 0, lan: 1 },
};
const GAP = 23; // mm between layers when fully exploded

// ---------- geometry (mm, origin = badge centre, y down) ----------
type Pt = [number, number];
const chamfer = (w: number, h: number, c: number, dy = 0): Pt[] => [
  [-w / 2 + c, dy - h / 2], [w / 2 - c, dy - h / 2], [w / 2, dy - h / 2 + c], [w / 2, dy + h / 2 - c],
  [w / 2 - c, dy + h / 2], [-w / 2 + c, dy + h / 2], [-w / 2, dy + h / 2 - c], [-w / 2, dy - h / 2 + c],
];
const poly = (p: Pt[]) => "M" + p.map(([x, y]) => `${x} ${y}`).join(" L") + " Z";
const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;
/** A hole: same rectangle, drawn the other way round (for evenodd fills). */
const hole = (x: number, y: number, w: number, h: number) => `M${x} ${y} V${y + h} H${x + w} V${y} Z`;

type Layer = {
  name: string;
  outline: Pt[];
  z0: number; // front face, mm
  z1: number; // back face, mm
  fill: string;
  side: string;
  ex: number; // how far it moves when exploded, in gaps (front +, back −)
  front?: React.ReactNode;
  back?: React.ReactNode;
  holes?: string; // cut through both faces (bezel window, lug slot)
  frontHoles?: string; // cut through the front face only (the open front of the back cover)
  num?: number;
  /** The back cover is a shell around the others: from the front it sits behind them all. */
  shell?: boolean;
};

const SCR = 36 / 240; // one panel pixel in mm

function NameScreen() {
  return (
    <g transform={`translate(-18 -32) scale(${SCR})`}>
      <rect width="240" height="320" fill={color.caseBlack} />
      <text x="8" y="20" className="a-scr" fontSize="18">~$ whoami</text>
      <text x="10" y="104" className="a-scr" fontSize="84">Ria</text>
      <text x="10" y="180" className="a-scr" fontSize="84">Shah</text>
      <text x="10" y="214" className="a-scr" fontSize="21">&gt; Product Designer</text>
      <text x="10" y="241" className="a-scr a-dim" fontSize="21">&gt; Pallav Looms</text>
      <rect x="10" y="270" width="120" height="30" fill={badgeColor.accent} />
      <text x="20" y="293" className="a-scr a-ink" fontSize="22">ATTENDEE</text>
    </g>
  );
}

const LAYERS: Layer[] = [
  {
    name: "Front bezel", num: 1, outline: chamfer(55, 85, 6), z0: 7, z1: 4.5, fill: color.paperLight, side: "#ddd2c1", ex: 3,
    holes: hole(-20.25, -34.5, 40.5, 53),
    front: (
      <>
        <path className="a-fine" d={poly(chamfer(50, 80, 4.6))} />
        {[-11, 0, 11].map((x) => (
          <path key={x} className="a-ink" d={rr(x - 4.25, 25, 8.5, 6, 1.6)} />
        ))}
        <path className="a-fine" d="M-10 26.5 L-12 28 L-10 29.5 M10 26.5 L12 28 L10 29.5" />
        <circle className="a-fine" cx="0" cy="28" r="1.1" />
        <circle cx="-21" cy="28" r="1.3" fill="#5E9E3A" className="a-fine" />
        {[[-22.5, -39], [22.5, -39], [-22.5, 39], [22.5, 39]].map(([x, y]) => (
          <g key={`${x}${y}`}>
            <circle className="a-fine" cx={x} cy={y} r="1.3" />
            <path className="a-fine" d={`M${x - 1} ${y + 1} L${x + 1} ${y - 1}`} />
          </g>
        ))}
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} className="a-light" d={`M-27 ${-32.5 + i * 6 + 2} L-25.3 ${-32.5 + i * 6}`} />
        ))}
      </>
    ),
  },
  {
    name: "TFT display", num: 2, outline: chamfer(44, 60, 1, -6), z0: 4.2, z1: 1.4, fill: "#d8d1c5", side: "#bdb5a8", ex: 2,
    front: (
      <>
        <rect x="-20.25" y="-34.5" width="40.5" height="53" fill="#1d1c1a" />
        <NameScreen />
        <path className="a-light" d="M-15 -27 L-9 -33 M-15 -22 L-4 -33" />
        <path className="a-fine" d={rr(-6, 24, 12, 8, 0.5)} />
      </>
    ),
  },
  {
    name: "Main PCB", num: 3, outline: chamfer(51, 80, 3), z0: 1.1, z1: -0.5, fill: color.board, side: color.boardDeep, ex: 1,
    front: (
      <>
        <path className="a-pcb" d={rr(1, -30, 16, 21, 0.6)} />
        <path className="a-pcb" d={rr(-12, -2, 8, 8, 0.4)} />
        {[-14.5, -3.5, 7.5].map((x) => (
          <path key={x} className="a-pcb" d={rr(x, 25, 6, 6, 0.4)} />
        ))}
        <path className="a-pcb" d={rr(-4.5, 36.5, 9, 3, 0.8)} />
        <path className="a-pcb" d="M-24 -38 L-24 -38 M-21 -38 L-24 -35 M-18 -38 L-24 -32 M-15 -38 L-24 -29" />
      </>
    ),
  },
  {
    name: "LiPo battery", num: 4, outline: chamfer(42, 50, 3, 4), z0: -0.6, z1: -4.6, fill: color.rule, side: "#bfb19c", ex: 0,
    front: (
      <>
        <text x="0" y="8" className="a-lbl" fontSize="4.2" textAnchor="middle">≈ 1,000 mAh</text>
        <path className="a-fine" d="M-4 -21 V-25 M2 -21 V-25" />
      </>
    ),
  },
  { name: "Ferrite sheet", num: 5, outline: chamfer(44, 44, 1, 8), z0: -4.7, z1: -5.3, fill: color.pencil, side: "#4f4a44", ex: -1 },
  {
    name: "NFC tag", num: 6, outline: chamfer(36, 36, 2, 8), z0: -5.35, z1: -5.55, fill: color.paperLight, side: "#d7cdbd", ex: -2,
    front: (
      <>
        <path className="a-fine" d={poly(chamfer(30, 30, 1.5, 8))} />
        <path className="a-fine" d={poly(chamfer(24, 24, 1.5, 8))} />
        <path className="a-fine" d={poly(chamfer(18, 18, 1.5, 8))} />
        <path className="a-fine" d={rr(-2, 6, 4, 4, 0.3)} />
      </>
    ),
  },
  {
    name: "Back cover", num: 7, shell: true, outline: chamfer(55, 85, 6), z0: 4.5, z1: -7, fill: color.paperLight, side: "#ddd2c1", ex: -3,
    // the front of the tub is a rim: its opening is a hole
    frontHoles: poly(chamfer(51, 81, 4)),
    back: (
      // seen from behind, x is mirrored: draw the back mirrored so it reads the right way round
      <g transform="scale(-1 1)">
        <path className="a-fine" d={poly(chamfer(50, 80, 4.6))} />
        <path className="a-ink" d={rr(-21, -33.5, 42, 27, 1.5)} fill={color.paperLight} />
        <text x="-18" y="-26.5" className="a-lbl" fontSize="5">Ria Shah</text>
        <path className="a-light" d="M-18 -22.5 H-1 M-18 -19.5 H-5" />
        <path className="a-fine" d="M4 -28 h12 v12 h-12 Z M5.5 -26.5 h3 v3 h-3 Z M11.5 -26.5 h3 v3 h-3 Z M5.5 -20.5 h3 v3 h-3 Z M11 -21 h1.5 v1.5 h-1.5 Z M13 -18.5 h1.5 v1.5 h-1.5 Z" />
        <text x="0" y="-2" className="a-lbl-s" fontSize="3.4" textAnchor="middle">printed card slot</text>
        <path className="a-hidden" d={rr(-18, 2, 36, 36, 2)} />
        <circle className="a-blue" cx="0" cy="18" r="10" />
        <text x="0" y="19.5" className="a-lbl-b" fontSize="4.2" textAnchor="middle">TAP HERE</text>
        <text x="-17" y="41" className="a-lbl-s" fontSize="3.4">NFC tag inside</text>
        {[[-22.5, -39], [22.5, -39], [-22.5, 39], [22.5, 39]].map(([x, y]) => (
          <path key={`${x}${y}`} className="a-fine" d={`M${x - 1.5} ${y} a1.5 1.5 0 1 0 3 0 a1.5 1.5 0 1 0 -3 0 M${x - 1} ${y} H${x + 1} M${x} ${y - 1} V${y + 1}`} />
        ))}
      </g>
    ),
  },
  {
    name: "lug", outline: chamfer(16, 12, 3, -47), z0: -1, z1: -4, fill: color.paperLight, side: "#ddd2c1", ex: -3,
    holes: hole(-5, -50.6, 10, 3.6),
  },
];

const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function BadgeActor() {
  const root = useRef<SVGGElement>(null);

  useEffect(() => {
    const g = root.current;
    if (!g) return;
    // set up only when the board is about to scroll into view
    return whenNear(g.ownerSVGElement ?? g, () => {
    g.classList.add("ready");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const svg = g.ownerSVGElement!;
    const frame = svg.parentElement!;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-beat-key]"));
    // match by index, not DOM order (the stack is re-ordered as the badge turns)
    const layers = Array.from(g.querySelectorAll<SVGGElement>("[data-layer]")).sort(
      (a, b) => Number(a.dataset.layer) - Number(b.dataset.layer),
    );
    const stack = g.querySelector<SVGGElement>("[data-stack]")!;
    const nums = Array.from(g.querySelectorAll<SVGGElement>("[data-num]"));
    const strap = g.querySelector<SVGGElement>("[data-strap]")!;
    const cur: Pose = { ...POSES.waste };
    let raf = 0;
    let order = "";
    let prev = performance.now();

    const target = (): Pose => {
      const vh = window.innerHeight;
      const fr = frame.getBoundingClientRect();
      const focus = fr.bottom < vh * 0.6 ? fr.bottom + (vh - fr.bottom) * 0.45 : vh * 0.5;
      const centres = sections.map((s) => {
        const r = s.getBoundingClientRect();
        // a long beat holds its pose until its last screenful
        return r.top + Math.max(Math.min(r.height, vh) / 2, r.height - vh / 2);
      });
      let i = 0;
      while (i < centres.length - 1 && centres[i + 1] <= focus) i++;
      const a = POSES[sections[i].dataset.beatKey!] ?? POSES.waste;
      const nextKey = sections[Math.min(i + 1, sections.length - 1)].dataset.beatKey!;
      const b = POSES[nextKey] ?? a;
      let t = i < centres.length - 1 ? (focus - centres[i]) / (centres[i + 1] - centres[i]) : 0;
      t = Math.min(1, Math.max(0, t));
      if (focus < centres[0]) t = 0;
      // hold each pose while its beat is being read; move in between
      const e = reduce ? (t < 0.5 ? 0 : 1) : smooth(Math.min(1, Math.max(0, (t - 0.3) / 0.4)));
      const out = {} as Pose;
      (Object.keys(a) as (keyof Pose)[]).forEach((k) => (out[k] = lerp(a[k], b[k], e)));
      return out;
    };

    const render = () => {
      const { cx, cy, s, turn, tilt, ex, lan } = cur;
      const ct = Math.cos(turn), st = Math.sin(turn), cp = Math.cos(tilt), sp = Math.sin(tilt);
      // orthographic view after turning about the vertical axis, then tilting towards the viewer
      const P = (x: number, y: number, z: number): Pt => [cx + s * (x * ct + z * st), cy + s * (y * cp + x * st * sp - z * ct * sp)];
      const keyed: { el: SVGGElement; key: number }[] = [];
      layers.forEach((el, i) => {
        const L = LAYERS[i];
        const dz = ex * L.ex * GAP;
        const z0 = L.z0 + dz, z1 = L.z1 + dz;
        const fFront = el.querySelector<SVGGElement>('[data-face="front"]')!;
        const fBack = el.querySelector<SVGGElement>('[data-face="back"]')!;
        const sides = el.querySelector<SVGPathElement>("[data-sides]")!;
        const m = (z: number) => `matrix(${s * ct} ${s * st * sp} 0 ${s * cp} ${cx + s * z * st} ${cy - s * z * ct * sp})`;
        fFront.setAttribute("transform", m(z0));
        fBack.setAttribute("transform", m(z1));
        // side walls: only the ones facing us (back-face culling in screen space)
        const A = L.outline.map(([x, y]) => P(x, y, z0));
        const B = L.outline.map(([x, y]) => P(x, y, z1));
        let d = "";
        const n = A.length;
        // winding of the outline as seen: tells which way "outward" is
        const area = A.reduce((acc, p, k) => acc + (p[0] * A[(k + 1) % n][1] - A[(k + 1) % n][0] * p[1]), 0);
        const facing = ct >= 0 ? 1 : -1;
        for (let k = 0; k < n; k++) {
          const a0 = A[k], a1 = A[(k + 1) % n], b1 = B[(k + 1) % n], b0 = B[k];
          const cross = (a1[0] - a0[0]) * (b0[1] - a0[1]) - (a1[1] - a0[1]) * (b0[0] - a0[0]);
          if (cross * Math.sign(area || 1) * facing > 0.01) continue;
          d += `M${a0[0].toFixed(1)} ${a0[1].toFixed(1)} L${a1[0].toFixed(1)} ${a1[1].toFixed(1)} L${b1[0].toFixed(1)} ${b1[1].toFixed(1)} L${b0[0].toFixed(1)} ${b0[1].toFixed(1)} Z `;
        }
        sides.setAttribute("d", d);
        // printed details belong to the outside of each face: hide the ones facing away
        const fd = fFront.querySelector<SVGGElement>("[data-detail]");
        const bd = fBack.querySelector<SVGGElement>("[data-detail]");
        if (fd) fd.style.display = ct >= 0 ? "" : "none";
        if (bd) bd.style.display = ct < 0 ? "" : "none";
        // far face, then the walls, then the near face (front when we look at the front)
        const near = ct >= 0 ? fFront : fBack;
        if (el.lastElementChild !== near) el.append(ct >= 0 ? fBack : fFront, sides, near);
        // which face is nearest decides the stacking of whole layers
        keyed.push({ el, key: L.shell && ct >= 0 ? z1 * ct : Math.max(z0 * ct, z1 * ct) });
        // numbered callouts above each layer, only when exploded
        const nm = nums[i];
        if (nm) {
          const [nx, ny] = P(0, -48, (z0 + z1) / 2);
          nm.setAttribute("transform", `translate(${nx.toFixed(1)} ${(ny - 14).toFixed(1)})`);
          nm.style.opacity = String(Math.max(0, (ex - 0.6) / 0.4));
        }
      });
      keyed.sort((p, q) => p.key - q.key);
      const o = keyed.map((k) => k.el.dataset.layer).join(",");
      if (o !== order) {
        order = o;
        keyed.forEach((k) => stack.appendChild(k.el));
      }
      // lanyard: from the lug straight up off the board
      const lugZ = (LAYERS[7].z0 + LAYERS[7].z1) / 2 + ex * LAYERS[7].ex * GAP;
      const [lx, ly] = P(0, -51, lugZ);
      const w = 4.5 * s * Math.abs(ct) + 1.5;
      strap.setAttribute("transform", `translate(${lx.toFixed(1)} 0)`);
      strap.querySelector("rect")!.setAttribute("x", (-w).toFixed(1));
      strap.querySelector("rect")!.setAttribute("width", (2 * w).toFixed(1));
      strap.querySelector("rect")!.setAttribute("height", Math.max(0, ly).toFixed(1));
      strap.style.opacity = String(lan);
    };

    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - prev) / 1000);
      prev = t;
      const tg = target();
      let moving = false;
      const kk = reduce ? 1 : 1 - Math.exp(-dt * 7);
      (Object.keys(tg) as (keyof Pose)[]).forEach((k) => {
        const diff = tg[k] - cur[k];
        if (Math.abs(diff) > 0.001) moving = true;
        cur[k] += diff * kk;
      });
      render();
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) {
        prev = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    Object.assign(cur, target());
    render();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      cancelAnimationFrame(raf);
    };
    });
  }, []);

  return (
    <g ref={root} className="actor">
      <g data-strap>
        <rect x="-15" y="0" width="30" height="0" className="a-strap" />
      </g>
      <g data-stack filter="url(#pencil)">
        {LAYERS.map((L, i) => {
          const base = poly(L.outline) + (L.holes ? " " + L.holes : "");
          const baseFront = base + (L.frontHoles ? " " + L.frontHoles : "");
          return (
            <g key={L.name} data-layer={i}>
              <g data-face="back">
                <path d={base} fill={L.fill} fillRule="evenodd" className="a-ink" />
                {L.back && <g data-detail="">{L.back}</g>}
              </g>
              <path data-sides="" fill={L.side} className="a-side" />
              <g data-face="front">
                <path d={baseFront} fill={L.fill} fillRule="evenodd" className="a-ink" />
                {L.front && <g data-detail="">{L.front}</g>}
              </g>
            </g>
          );
        })}
      </g>
      {LAYERS.filter((L) => L.num).map((L) => (
        <g key={L.name} data-num style={{ opacity: 0 }}>
          <circle r="12" className="a-numc" />
          <text y="6" textAnchor="middle" className="a-num">
            {L.num}
          </text>
        </g>
      ))}
    </g>
  );
}
