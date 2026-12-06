// The drawing board beside the copy: one pencil drawing per beat, drawn as you scroll.
// Server component (pure SVG); StageDriver brings it to life in the browser.

import { Pen } from "./pen";
import { drawAsk, drawBond, drawInside, drawScreen, drawSketch, drawSystem, drawTurn, drawWaste } from "./drawings";
import { StageDriver } from "./StageDriver";
import { BadgeActor } from "./BadgeActor";

const BEATS: [key: string, draw: ((p: Pen) => void) | null][] = [
  ["waste", drawWaste],
  ["sketch", drawSketch],
  ["turn", drawTurn],
  ["inside", drawInside],
  ["screen", drawScreen],
  ["bond", drawBond],
  ["system", drawSystem],
  ["ask", drawAsk],
];

export function Stage() {
  return (
    <figure className="viewer">
      <div className="viewer-frame">
        <svg className="stage" viewBox="0 0 600 720" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            {/* pencil: a slight wobble so lines look hand-drawn, not plotted */}
            <filter id="pencil" x="-2%" y="-2%" width="104%" height="104%">
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" data-boil="7" />
              <feDisplacementMap in="SourceGraphic" scale="2.4" />
            </filter>
          </defs>
          {BEATS.map(([key, draw], i) => {
            if (!draw) {
              // beat 3: the original concept sketch itself (loaded when it is near)
              return (
                <g key={key} data-board={key} className="board">
                  <image data-href="/story/tessra-concept-sketch-v0-1600.webp" x="0" y="160" width="600" height="400" />
                  <text x="300" y="590" className="lbl" textAnchor="middle" data-at={-1}>
                    Concept sketch v0, AI-assisted.
                  </text>
                </g>
              );
            }
            const p = new Pen();
            draw(p);
            return (
              <g key={key} data-board={key} data-fade-after={p.fadeAfter} className={i === 0 ? "board is-on" : "board"}>
                <g filter="url(#pencil)">{p.els}</g>
                <g>{p.txt}</g>
              </g>
            );
          })}
          {/* the one badge that travels through every beat */}
          <BadgeActor />
        </svg>
      </div>
      <figcaption>
        Tessra badge, Rev A, drawn from concept sketch v0. <span className="blue">Drawn as you scroll.</span>
      </figcaption>
      <StageDriver />
      <noscript>
        <style>{`.stage path[data-seq]{stroke-dashoffset:0!important}.stage .wash,.stage text,.stage .k-hidden{opacity:1!important}`}</style>
      </noscript>
    </figure>
  );
}
