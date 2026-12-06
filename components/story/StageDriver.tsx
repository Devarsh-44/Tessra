"use client";

// Draws the pencil drawings as the reader scrolls.
// Each beat's section maps to a board (data-board). How far you have scrolled through the
// section is how much of its drawing the pen has drawn: strokes appear in order (data-seq),
// at a speed weighted by their length, so it reads like one pen moving. Labels and colour
// washes (data-at) arrive when the stroke before them is finished.
// Reduced motion: every drawing is shown complete; only the board changes.

import { whenNear } from "./whenNear";
import { useEffect } from "react";

type Item = { el: SVGPathElement; start: number; len: number };
type Board = { g: SVGGElement; items: Item[]; total: number; at: { el: Element; at: number }[]; cur: number; done: number; fadeAfter: number };

export function StageDriver() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const svg = document.querySelector<SVGSVGElement>("svg.stage");
    if (!svg) return;
    // set up only when the board is about to scroll into view
    return whenNear(svg, () => {
    const frame = svg.parentElement!;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-beat-key]"));
    const boards = new Map<string, Board>();
    svg.querySelectorAll<SVGGElement>("[data-board]").forEach((g) => {
      const paths = Array.from(g.querySelectorAll<SVGPathElement>("[data-seq]")).sort(
        (a, b) => Number(a.dataset.seq) - Number(b.dataset.seq),
      );
      let total = 0;
      const items = paths.map((el) => {
        // short strokes still take a moment; long ones take longer
        const len = Math.max(18, el.getTotalLength()) * (Number(el.dataset.w) || 1);
        const it = { el, start: total, len };
        total += len;
        return it;
      });
      const at = Array.from(g.querySelectorAll("[data-at]")).map((el) => ({ el, at: Number((el as HTMLElement).dataset.at) }));
      const fa = g.dataset.fadeAfter;
      boards.set(g.dataset.board!, { g, items, total, at, cur: reduce ? 1 : 0, done: -2, fadeAfter: fa ? Number(fa) : Infinity });
    });

    const paint = (b: Board) => {
      const D = b.cur * b.total;
      let last = -1;
      for (let i = 0; i < b.items.length; i++) {
        const it = b.items[i];
        const f = Math.min(1, Math.max(0, (D - it.start) / it.len));
        // dashed "hidden" lines (parts inside the case) fade in; all others are drawn
        if (it.el.classList.contains("k-hidden")) it.el.style.opacity = String(f);
        else it.el.style.strokeDashoffset = String(1 - f);
        if (f >= 1) last = i;
      }
      if (last !== b.done) {
        b.done = last;
        for (const a of b.at) a.el.classList.toggle("on", a.at <= last);
        // the sketch steps back once the pen starts redrawing it as Rev A
        b.g.classList.toggle("faded", last >= b.fadeAfter);
      }
    };

    let active = "";
    let raf = 0;
    let prev = performance.now();
    const targets = new Map<string, number>();

    const measure = () => {
      const vh = window.innerHeight;
      // phones: the board is pinned on top, so read the middle of the copy below it
      const fr = frame.getBoundingClientRect();
      const focus = fr.bottom < vh * 0.6 ? fr.bottom + (vh - fr.bottom) * 0.45 : vh * 0.5;
      let now = sections[0]?.dataset.beatKey ?? "";
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= focus) now = s.dataset.beatKey!;
        // drawing starts as the section arrives and is finished a bit past its middle
        const p = (focus + vh * 0.25 - r.top) / Math.max(1, r.height * 0.75);
        targets.set(s.dataset.beatKey!, Math.min(1, Math.max(0, p)));
      }
      if (now !== active) {
        active = now;
        boards.forEach((b, k) => b.g.classList.toggle("is-on", k === now));
        // the photo of the original sketch loads only when it is about to be needed
        const i = sections.findIndex((s) => s.dataset.beatKey === now);
        if (i >= 1) svg.querySelectorAll<SVGImageElement>("image[data-href]").forEach((im) => {
          im.setAttribute("href", im.dataset.href!);
          im.removeAttribute("data-href");
        });
      }
    };

    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - prev) / 1000);
      prev = t;
      measure();
      let moving = false;
      boards.forEach((b, k) => {
        const target = reduce ? 1 : targets.get(k) ?? 0;
        const diff = target - b.cur;
        if (Math.abs(diff) > 0.0005) {
          // ease toward the scroll position, but never slower than a steady pen
          const step = Math.sign(diff) * Math.min(Math.abs(diff), Math.max(Math.abs(diff) * dt * 4, dt * 0.45));
          b.cur += step;
          moving = true;
        } else b.cur = target;
        paint(b);
      });
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) {
        prev = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    document.documentElement.dataset.board = "live";
    boards.forEach(paint);
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      cancelAnimationFrame(raf);
    };
    });
  }, []);
  return null;
}
