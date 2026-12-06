"use client";

// Small, 3D-free scroll helpers for the HTML side of the story:
//  - [data-reveal]  gets data-inview="true" once it scrolls into view (CSS does the motion)
//  - [data-steps]   gets data-step="0..n-1" from how far its sticky section has scrolled
//  - [data-count]   ticks a number up once, then shows its final text
// With reduced motion, CSS shows every end state and the counter is skipped.

import { useEffect } from "react";

export function StoryClient() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.dataset.js = "1"; // CSS shows end states until JS is running

    const tick = (el: HTMLElement) => {
      const to = Number(el.dataset.count);
      const final = el.textContent ?? "";
      if (reduce || !to) return;
      const t0 = performance.now();
      const dur = 1600;
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / dur);
        const v = to * (1 - Math.pow(1 - k, 3));
        el.textContent = k < 1 ? `≈ ₹${v.toFixed(2)} lakh` : final;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.dataset.inview = "true";
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(tick);
          io.unobserve(el);
        }
      },
      { threshold: 0.35 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    const stepped = Array.from(document.querySelectorAll<HTMLElement>("[data-steps]"));
    let raf = 0;
    const sync = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of stepped) {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
        const n = Number(el.dataset.steps);
        el.dataset.step = String(Math.min(n - 1, Math.floor(p * n * 0.999)));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
