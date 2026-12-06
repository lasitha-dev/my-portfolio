"use client";

import { useEffect, useRef } from "react";

/** Fixed particle canvas. Sets html[data-motion] to "on" or "off" so layout can show a fallback. */
export function Field() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | null = null;
    let cancelled = false;

    const boot = async () => {
      stop?.();
      stop = null;
      if (media.matches) {
        root.dataset.motion = "off";
        return;
      }
      const [{ startField }] = await Promise.all([import("./engine"), document.fonts.ready]);
      root.dataset.motion = "on";
      // Lets stages that were hidden re-enter the layout before the engine looks for them.
      await new Promise((r) => setTimeout(r, 30));
      if (cancelled || !ref.current) return;
      stop = startField(ref.current);
      if (!stop) root.dataset.motion = "off";
    };

    boot();
    media.addEventListener("change", boot);
    return () => {
      cancelled = true;
      stop?.();
      media.removeEventListener("change", boot);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="no-print pointer-events-none fixed inset-0 z-0 h-full w-full" />;
}
