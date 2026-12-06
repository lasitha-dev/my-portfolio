"use client";

import { useEffect, type RefObject } from "react";

export const calmMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Calls `apply` with a 0 to 1 progress value as `ref` scrolls through the screen.
 * `range` turns the element's box into progress. Work stops while it is off screen.
 */
export function useScrub(ref: RefObject<Element | null>, range: (box: DOMRect, vh: number) => number, apply: (p: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el || calmMotion()) return;
    let raf = 0;
    let near = false;
    let shown = -1;

    const run = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, range(el.getBoundingClientRect(), window.innerHeight)));
      if (Math.abs(p - shown) < 0.0005) return;
      shown = p;
      apply(p);
    };
    const queue = () => {
      if (!raf && near) raf = requestAnimationFrame(run);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        run();
      },
      { rootMargin: "20% 0px" },
    );
    io.observe(el);
    run();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
    // range and apply are written inline by callers and only touch refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}
