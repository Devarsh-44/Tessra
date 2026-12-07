// Hero: the Tessra badge hangs from the top of the screen on its lanyard and is the "T" of
// TESSRA. Everything is pencil: the badge drops in and swings to rest, then the letters are
// lettered in between guide lines, then the badge's own parts are sketched around it, like a
// workbench. (Layout from Devarsh's notebook sketch, 6 Dec 2026.)
//
// Pure SVG + CSS animation (app/story.css, "hero" section). Text in the drawing is decoration;
// the real headline is the HTML <h1> below it.

import { HeroParallax } from "./HeroParallax";
import { WORDMARK } from "./wordmark";

const BASE = 470; // baseline of the lettering
const CAP = 310; // cap line
const X0 = 140; // left edge of the badge-T
const U = 216 / 56; // logo grid unit → px (tile is 56 units tall)
const PIVOT_X = X0 + 17 * U; // centre of the tile (15 + 34/2 = 32 → 17 units from x0)

type DrawProps = { d: string; at: number; dur?: number; cls?: string; width?: number };

/** One pencil stroke that draws itself in at `at` seconds. */
function S({ d, at, dur = 0.5, cls = "h-ink", width }: DrawProps) {
  return (
    <path
      d={d}
      pathLength={1}
      className={cls}
      style={{ "--d": `${at}s`, "--t": `${dur}s`, strokeWidth: width } as React.CSSProperties}
    />
  );
}

/** One letter of the wordmark: the pen traces its outline, the graphite fills it in,
 *  then a lighter second pass beside it, like re-inking by hand. */
function Letter({ d, at, transform }: { d: string; at: number; transform: string }) {
  return (
    <g transform={transform}>
      <path d={d} className="h-letter-fill" style={{ "--d": `${at + 0.45}s` } as React.CSSProperties} />
      <path d={d} pathLength={1} className="h-letter" style={{ "--d": `${at}s`, "--t": "0.6s" } as React.CSSProperties} />
      <path d={d} pathLength={1} className="h-letter2" style={{ "--d": `${at + 0.3}s`, "--t": "0.5s" } as React.CSSProperties} />
    </g>
  );
}

function Note({ x, y, at, children, anchor }: { x: number; y: number; at: number; children: string; anchor?: "middle" | "end" }) {
  return (
    <text x={x} y={y} className="h-note" textAnchor={anchor} style={{ "--d": `${at}s` } as React.CSSProperties}>
      {children}
    </text>
  );
}

// logo grid (64 units) → page: the tile (x 15–49, y 4–60) stands on the baseline
const tx = (x: number) => X0 + (x - 15) * U;
const ty = (y: number) => BASE - (60 - y) * U;

export function Hero() {
  // E S S R A from Sniglet ExtraBold outlines (components/story/wordmark.ts), scaled so the
  // cap height sits exactly between the guide lines, starting just after the badge-T
  const k = (BASE - CAP) / WORDMARK.cap;
  const wx = X0 + 34 * U + 22 - WORDMARK.letters[0].x1 * k;
  const wordEnd = wx + WORDMARK.letters[4].x2 * k;

  const tile = (() => {
    const x = tx(15), y = ty(4), w = 34 * U, h = 56 * U, r = 6 * U;
    return `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;
  })();
  const slot = `M${tx(28.6)} ${ty(9)} H${tx(35.4)} Q${tx(37)} ${ty(9)} ${tx(37)} ${ty(10.6)} Q${tx(37)} ${ty(12.2)} ${tx(35.4)} ${ty(12.2)} H${tx(28.6)} Q${tx(27)} ${ty(12.2)} ${tx(27)} ${ty(10.6)} Q${tx(27)} ${ty(9)} ${tx(28.6)} ${ty(9)} Z`;
  // the real T-slot joint (logo Rev F): runs past the tile so it cuts it into two halves
  const joint = `M${tx(10)} ${ty(44)} H${tx(28.5)} V${ty(30)} H${tx(20.5)} V${ty(23)} H${tx(43.5)} V${ty(30)} H${tx(35.5)} V${ty(44)} H${tx(54)}`;

  return (
    <div className="hero-art-wrap">
      <svg className="hero-art" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
        <defs>
          <filter id="pencil-hero" x="-2%" y="-2%" width="104%" height="104%">
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="11" data-boil="11" />
            <feDisplacementMap in="SourceGraphic" scale="2.6" />
          </filter>
          {/* the Tessra mark: a solid badge with the T-slot gap and lanyard slot cut out */}
          <mask id="t-slot" maskUnits="userSpaceOnUse" x="0" y="-40" width="1200" height="600">
            <rect x="0" y="-40" width="1200" height="600" fill="#fff" />
            <path d={joint} fill="none" stroke="#000" strokeWidth={3 * U} strokeLinejoin="miter" />
            <path d={slot} fill="#000" />
          </mask>
        </defs>

        {/* construction lines: the draftsman's guides, drawn first across the whole sheet, then
            faded to a whisper once the drawing is on top of them */}
        <g className="h-construct" filter="url(#pencil-hero)">
          {/* centre line of the badge, and the edges of the word */}
          <S d={`M${PIVOT_X} 18 V${BASE + 36}`} at={0.05} dur={0.45} cls="h-cons" />
          <S d={`M${tx(15)} ${CAP - 70} V${BASE + 14}`} at={0.12} dur={0.4} cls="h-cons" />
          <S d={`M${wordEnd} ${CAP - 70} V${BASE + 14}`} at={0.18} dur={0.4} cls="h-cons" />
          {/* baseline and cap line, run right across the sheet */}
          <S d={`M14 ${BASE} H1186`} at={0.08} dur={0.55} cls="h-cons" />
          <S d={`M14 ${CAP} H1186`} at={0.14} dur={0.55} cls="h-cons" />
          {/* where each part will sit: a light circle and crosshair */}
          {(
            [
              [90, 128, 44],
              [447, 110, 40],
              [675, 105, 46],
              [900, 100, 50],
              [1076, 112, 54],
              [67, 330, 56],
            ] as const
          ).map(([x, y, r], i) => (
            <S
              key={i}
              d={`M${x - r} ${y} A${r} ${r} 0 1 0 ${x + r} ${y} A${r} ${r} 0 1 0 ${x - r} ${y} M${x - r - 12} ${y} H${x + r + 12} M${x} ${y - r - 12} V${y + r + 12}`}
              at={0.22 + i * 0.06}
              dur={0.5}
              // phones hide the screw, QR scrap and battery (no room): hide their circles too
              cls={i === 0 || i === 2 || i === 5 ? "h-cons m-hide" : "h-cons"}
            />
          ))}
        </g>

        <g filter="url(#pencil-hero)">
          {/* lettering guides, drawn first, like a draftsman */}
          <S d={`M${X0 - 40} ${BASE} H${wordEnd + 40}`} at={0.15} dur={0.7} cls="h-guide" />
          <S d={`M${X0 - 40} ${CAP} H${wordEnd + 40}`} at={0.25} dur={0.7} cls="h-guide" />

          {/* the badge on its lanyard: drops in from the top and swings to rest */}
          <g className="hang-drop">
            <g className="hang-swing" style={{ transformOrigin: `${PIVOT_X}px 0px` }}>
              <path className="h-strap-fill" d={`M${PIVOT_X - 13} -20 H${PIVOT_X + 13} V${ty(4) - 22} H${PIVOT_X - 13} Z`} />
              <path className="h-ink-s" d={`M${PIVOT_X - 13} -20 V${ty(4) - 22} M${PIVOT_X + 13} -20 V${ty(4) - 22}`} />
              <path className="h-fine-s" d={`M${PIVOT_X - 7} -20 V${ty(4) - 24}`} />
              {/* clip and ring into the slot */}
              <path className="h-ink-s" d={`M${PIVOT_X - 18} ${ty(4) - 24} H${PIVOT_X + 18} V${ty(4) - 8} H${PIVOT_X - 18} Z`} />
              <path className="h-ink-s" d={`M${PIVOT_X - 8} ${ty(4) - 8} V${ty(10.6)} M${PIVOT_X + 8} ${ty(4) - 8} V${ty(10.6)}`} />
              {/* the real mark, with a pencil outline traced round it */}
              <path className="h-mark" d={tile} mask="url(#t-slot)" />
              <path className="h-ink-s h-tile" d={tile} />
              <path className="h-fine-s" d={tile} transform="translate(4 -3)" />
              <path className="h-fine-s" d={slot} />
            </g>
          </g>

          {/* E S S R A, lettered in after the badge lands */}
          {WORDMARK.letters.map((l, i) => (
            <Letter key={i} d={l.d} at={1.05 + i * 0.16} transform={`translate(${wx.toFixed(1)} ${BASE}) scale(${k.toFixed(4)})`} />
          ))}

          {/* dimension under the badge-T */}
          <S d={`M${tx(15)} ${BASE + 26} H${tx(49)}`} at={2.0} dur={0.4} cls="h-fine" />
          <S d={`M${tx(15) + 9} ${BASE + 20} L${tx(15)} ${BASE + 26} L${tx(15) + 9} ${BASE + 32} M${tx(49) - 9} ${BASE + 20} L${tx(49)} ${BASE + 26} L${tx(49) - 9} ${BASE + 32}`} at={2.2} dur={0.3} cls="h-fine" />
          <Note x={tx(32)} y={BASE + 48} at={2.3} anchor="middle">
            ≈ 55 mm
          </Note>
        </g>

        {/* the badge's own parts, sketched around it: a workbench */}
        <g className="h-parts" filter="url(#pencil-hero)">
          {/* M2 screw */}
          <g className="part m-hide" style={{ "--z": 1.4 } as React.CSSProperties}>
            <S d="M74 108 A16 16 0 1 0 106 108 A16 16 0 1 0 74 108" at={1.6} />
            <S d="M80 102 L100 114" at={1.75} dur={0.25} />
            <S d="M90 124 V170 M84 132 H96 M84 142 H96 M84 152 H96 M84 162 H96" at={1.85} dur={0.5} cls="h-fine" />
            <Note x={118} y={150} at={2.2}>
              M2 screw
            </Note>
          </g>
          {/* button cap */}
          <g className="part" style={{ "--z": 0.8 } as React.CSSProperties}>
            <S d="M426 92 H468 Q478 92 478 102 V118 Q478 128 468 128 H426 Q416 128 416 118 V102 Q416 92 426 92 Z" at={1.7} />
            <S d="M440 101 L456 110 L440 119" at={1.9} dur={0.3} cls="h-fine" />
            <Note x={447} y={156} at={2.3} anchor="middle">
              button ◀ ● ▶
            </Note>
          </g>
          {/* QR scrap */}
          <g className="part m-hide" style={{ "--z": 1.1 } as React.CSSProperties}>
            <S d="M640 70 H710 V140 H640 Z" at={1.8} />
            <S d="M648 78 H668 V98 H648 Z M682 78 H702 V98 H682 Z M648 112 H668 V132 H648 Z M680 108 H690 V118 H680 Z M692 122 H702 V132 H692 Z" at={2.0} dur={0.6} cls="h-fine" />
            <Note x={725} y={112} at={2.4}>
              scan to connect
            </Note>
          </g>
          {/* ESP32-S3 chip */}
          <g className="part" style={{ "--z": 1.6 } as React.CSSProperties}>
            <S d="M1040 76 H1112 V148 H1040 Z" at={1.75} />
            <S d="M1052 76 V64 M1064 76 V64 M1076 76 V64 M1088 76 V64 M1100 76 V64 M1052 148 V160 M1064 148 V160 M1076 148 V160 M1088 148 V160 M1100 148 V160 M1040 88 H1028 M1040 100 H1028 M1040 112 H1028 M1040 124 H1028 M1040 136 H1028 M1112 88 H1124 M1112 100 H1124 M1112 112 H1124 M1112 124 H1124 M1112 136 H1124" at={1.95} dur={0.6} cls="h-fine" />
            <S d="M1052 88 A4 4 0 1 0 1060 88 A4 4 0 1 0 1052 88" at={2.3} dur={0.2} cls="h-fine" />
            <Note x={1076} y={188} at={2.4} anchor="middle">
              ESP32-S3
            </Note>
          </g>
          {/* LiPo battery */}
          <g className="part m-hide" style={{ "--z": 0.9 } as React.CSSProperties}>
            <S d="M24 300 H110 Q118 300 118 308 V352 Q118 360 110 360 H24 Q16 360 16 352 V308 Q16 300 24 300 Z" at={1.9} />
            <S d="M32 330 H48 M40 322 V338 M86 330 H102 M54 300 V282 Q54 272 64 270 M76 300 V286 Q76 276 88 274" at={2.1} dur={0.5} cls="h-fine" />
            <Note x={67} y={388} at={2.5} anchor="middle">
              ≈ 1,000 mAh
            </Note>
          </g>
          {/* NFC coil */}
          <g className="part" style={{ "--z": 1.3 } as React.CSSProperties}>
            <S d="M860 60 H940 V140 H860 Z" at={2.0} />
            <S d="M869 69 H931 V131 H869 Z M878 78 H922 V122 H878 Z M887 87 H913 V113 H887 Z" at={2.2} dur={0.7} cls="h-fine" />
            <Note x={900} y={168} at={2.6} anchor="middle">
              NFC tag · NTAG213
            </Note>
          </g>
        </g>
      </svg>
      <HeroParallax />
    </div>
  );
}
