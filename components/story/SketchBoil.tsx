"use client";

// "Line boil": a classic hand-drawn animation trick. The pencil-wobble filter's noise seed steps
// through three values about 8 times a second, so every line shivers very slightly, like a
// cartoon redrawn frame by frame. Nothing moves; the drawing just never looks printed.
// Only while the drawing is on screen, only when the tab is visible, never with reduced motion.

import { useEffect } from "react";

const FRAMES = 3; // three drawings, cycled: enough to feel alive, few enough to stay calm
const FPS = 8;

export function SketchBoil() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const filters = Array.from(document.querySelectorAll<SVGFETurbulenceElement>("feTurbulence[data-boil]"));
    const onScreen = new Map<SVGFETurbulenceElement, boolean>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        filters.forEach((f) => {
          if (f.ownerSVGElement === e.target) onScreen.set(f, e.isIntersecting);
        });
      }
    });
    filters.forEach((f) => f.ownerSVGElement && io.observe(f.ownerSVGElement));
    let frame = 0;
    let timer = 0;
    // decoration waits its turn: start once the hero intro has played and the browser is idle
    const begin = () => {
      timer = window.setInterval(step, 1000 / FPS);
    };
    const step = () => {
      if (document.hidden) return;
      frame = (frame + 1) % FRAMES;
      filters.forEach((f) => {
        if (onScreen.get(f)) f.setAttribute("seed", String(Number(f.dataset.boil) + frame * 13));
      });
    };
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1));
    const delay = window.setTimeout(() => ric(begin), 3500);
    return () => {
      window.clearTimeout(delay);
      window.clearInterval(timer);
      io.disconnect();
    };
  }, []);
  return null;
}
