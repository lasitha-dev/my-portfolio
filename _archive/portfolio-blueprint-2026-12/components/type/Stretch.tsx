"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useScrub } from "@/lib/scrub";
import { cn } from "@/lib/utils";

const MIN = 62;
const MAX = 125;

type Fit = { el: HTMLElement; widths: [number, number, number] };

/** Width of a line (per px of font size) at a given width-axis value; linear between the font's masters. */
const widthAt = ([a, b, c]: Fit["widths"], s: number) => (s <= 100 ? a + ((b - a) * (s - MIN)) / (100 - MIN) : b + ((c - b) * (s - 100)) / (MAX - 100));

function stretchFor(w: Fit["widths"], target: number) {
  if (target <= w[0]) return MIN;
  if (target >= w[2]) return MAX;
  return target <= w[1] ? MIN + ((target - w[0]) / (w[1] - w[0])) * (100 - MIN) : 100 + ((target - w[1]) / (w[2] - w[1])) * (MAX - 100);
}

/**
 * A heading that fills its column by moving along Archivo's width axis while it scrolls in.
 * A dimension line underneath measures it, the way a drawing measures a part.
 */
export function Stretch({ as: Tag = "h3", id, text, narrow, label, className }: { as?: "h2" | "h3"; id?: string; text: string; narrow: string[]; label?: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const rule = useRef<HTMLDivElement>(null);
  const fits = useRef<Fit[]>([]);
  const size = useRef(0);
  const p = useRef(1);
  const [lines, setLines] = useState([text]);

  const paint = useCallback(() => {
    const full = box.current?.clientWidth ?? 0;
    let longest = 0;
    fits.current.forEach((f) => {
      const end = stretchFor(f.widths, full / size.current);
      const s = MIN + (end - MIN) * p.current;
      f.el.style.fontStretch = `${s.toFixed(2)}%`;
      longest = Math.max(longest, widthAt(f.widths, s) * size.current);
    });
    if (rule.current) rule.current.style.width = `${Math.min(full, longest)}px`;
  }, []);

  // Pick the line breaks for this width.
  useEffect(() => {
    const media = window.matchMedia("(max-width: 899px)");
    const choose = () => setLines(media.matches ? narrow : [text]);
    document.fonts.ready.then(choose);
    media.addEventListener("change", choose);
    return () => media.removeEventListener("change", choose);
  }, [text, narrow]);

  // Measure the lines that are on the page, and again whenever the column changes.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let stop = false;
    const measure = () => {
      if (stop) return;
      const spans = [...el.querySelectorAll<HTMLElement>("[data-line]")];
      const full = el.clientWidth;
      fits.current = spans.map((s) => {
        s.style.fontSize = "100px";
        const widths = [MIN, 100, MAX].map((v) => {
          s.style.fontStretch = `${v}%`;
          return s.getBoundingClientRect().width / 100;
        }) as Fit["widths"];
        s.style.fontSize = "";
        return { el: s, widths };
      });
      const widest = Math.max(...fits.current.map((f) => f.widths[1]));
      // The longest line fills the column near normal width, leaving room to stretch.
      size.current = Math.min(full / (widest * 1.03), window.innerHeight * 0.3);
      el.style.setProperty("--fs", `${size.current}px`);
      paint();
    };
    document.fonts.ready.then(measure);
    let w = el.clientWidth;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth === w) return;
      w = el.clientWidth;
      measure();
    });
    ro.observe(el);
    return () => {
      stop = true;
      ro.disconnect();
    };
  }, [lines, paint]);

  useScrub(
    box,
    (r, vh) => (vh * 0.98 - r.top) / (vh * 0.62),
    (v) => {
      p.current = 1 - (1 - v) ** 2;
      paint();
    },
  );

  return (
    <div ref={box} className={cn("w-full", className)}>
      <Tag id={id} className="text-[length:var(--fs,clamp(2rem,6vw,5rem))] leading-[0.92] font-extrabold tracking-[-0.02em] [word-spacing:0.1em]">
        {lines.map((l, i) => (
          <span key={l} className="block">
            <span data-line className="inline-block whitespace-nowrap">
              {l}
              {i < lines.length - 1 ? " " : ""}
            </span>
          </span>
        ))}
      </Tag>
      {label ? (
        <div ref={rule} className="mt-4 flex max-w-full items-center gap-3 text-dim md:mt-6" style={{ width: "100%" }}>
          <Tick />
          <span className="h-px min-w-3 flex-1 bg-fg" />
          <span className="shrink text-center text-sm font-medium md:text-base">{label}</span>
          <span className="h-px min-w-3 flex-1 bg-fg" />
          <Tick flip />
        </div>
      ) : null}
    </div>
  );
}

function Tick({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 14 18" className={cn("-mr-3 h-4 w-3.5 shrink-0", flip && "mr-0 -ml-3 -scale-x-100")} aria-hidden="true">
      <path d="M1 0v18M13 4L2 9l11 5" fill="none" stroke="var(--fg)" strokeWidth="1.4" />
    </svg>
  );
}
