"use client";

import { useEffect } from "react";

/** Inertial wheel scrolling on mouse devices only. Touch and reduced motion keep native scrolling. */
export function SmoothScroll() {
  useEffect(() => {
    const ok = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    if (!ok) return;
    let stop = () => {};
    let cancelled = false;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ lerp: 0.12, autoRaf: true, anchors: true });
      stop = () => lenis.destroy();
    });
    return () => {
      cancelled = true;
      stop();
    };
  }, []);
  return null;
}
