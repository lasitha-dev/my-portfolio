"use client";

import { useRef } from "react";
import { useScrub } from "@/lib/scrub";
import { cn } from "@/lib/utils";

/** Wraps an SVG and draws it with scroll. `pace` is how many screens of travel it takes. */
export function Drawing({ label, viewBox, className, pace = 0.75, intro, children }: { label: string; viewBox: string; className?: string; pace?: number; intro?: boolean; children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const set = (p: number) => svg.current?.style.setProperty("--p", p.toFixed(4));

  useScrub(
    track,
    // The stage may be sticky, so progress is read from its taller parent row.
    () => {
      const r = (track.current!.closest("[data-track]") ?? track.current!).getBoundingClientRect();
      const vh = window.innerHeight;
      return (vh * 0.8 - r.top) / (vh * pace);
    },
    (p) => {
      if (!intro) set(p);
    },
  );

  // The hero map draws itself on load instead.
  useScrub(
    track,
    () => 1,
    () => {
      if (!intro) return;
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 2600);
        set(1 - (1 - k) ** 2);
        if (k < 1) requestAnimationFrame(step);
      };
      set(0);
      requestAnimationFrame(step);
    },
  );

  return (
    <div ref={track} className={cn(className)}>
      <svg ref={svg} viewBox={viewBox} className="drawing block h-full w-full" role="img" aria-label={label}>
        {children}
      </svg>
    </div>
  );
}
