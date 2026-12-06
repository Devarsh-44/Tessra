// Run setup only when an element is about to scroll into view (or right away if it already is).
// The drawing board holds hundreds of pencil paths; measuring them at page load slows the first
// paint on phones, and nobody can see the board until they scroll to it.
export function whenNear(el: Element, setup: () => void | (() => void)) {
  let cleanup: void | (() => void);
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        cleanup = setup();
      }
    },
    { rootMargin: "60% 0px" },
  );
  io.observe(el);
  return () => {
    io.disconnect();
    if (cleanup) cleanup();
  };
}
