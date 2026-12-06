"use client";

import { useEffect, useRef } from "react";
import { calmMotion } from "@/lib/scrub";

const MIN = 62;
const MAX = 125;

/**
 * The name, set edge to edge. Letters near the pointer widen and the rest give way,
 * so the line always keeps the same length. With no pointer, a slow wave passes through.
 */
export function Nameplate({ first, last }: { first: string; last: string }) {
  const box = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const line = el.querySelector<HTMLElement>("[data-last]")!;
    const letters = [...line.querySelectorAll<HTMLElement>("span")];
    const firstLetters = [...el.querySelectorAll<HTMLElement>("[data-first] span")];
    const calm = calmMotion();
    let base = 84;
    let stopped = false;

    const setAll = (v: number) => letters.forEach((l) => (l.style.fontStretch = `${v}%`));
    const fit = () => {
      if (stopped) return;
      el.style.fontSize = "100px";
      line.style.display = "inline-flex";
      line.style.width = "auto";
      setAll(84);
      const w = line.getBoundingClientRect().width;
      line.style.display = "";
      line.style.width = "";
      base = 84;
      el.style.fontSize = `${Math.min((el.clientWidth / w) * 100, window.innerHeight * 0.34)}px`;
      if (calm) firstLetters.forEach((l) => (l.style.fontStretch = "118%"));
    };
    document.fonts.ready.then(fit);
    let w = el.clientWidth;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth === w) return;
      w = el.clientWidth;
      fit();
    });
    ro.observe(el);
    if (calm)
      return () => {
        stopped = true;
        ro.disconnect();
      };

    let px: number | null = null;
    const move = (e: PointerEvent) => (px = e.clientX);
    const leave = () => (px = null);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", move);
    el.addEventListener("pointerleave", leave);

    const now = [letters, firstLetters].map((g) => g.map(() => MIN));
    const start = performance.now();
    let raf = 0;
    let visible = true;

    const frame = (t: number) => {
      raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
      const sec = (t - start) / 1000;
      const open = Math.min(1, sec / 1.3);
      const ease = 1 - (1 - open) ** 4;
      [letters, firstLetters].forEach((group, g) => {
        const rest = g === 0 ? base : 116;
        const influence = group.map((l, i) => {
          if (px !== null) {
            const r = l.getBoundingClientRect();
            const d = (r.left + r.width / 2 - px) / (el.clientWidth * 0.11);
            return Math.exp(-d * d) * 62;
          }
          return Math.max(0, Math.sin(sec * 0.75 - i * 0.42 - g)) ** 3 * (g === 0 ? 26 : 8);
        });
        const mean = influence.reduce((a, b) => a + b, 0) / influence.length;
        group.forEach((l, i) => {
          const want = Math.min(MAX, Math.max(MIN, rest + influence[i] - mean));
          const goal = MIN + (want - MIN) * ease;
          now[g][i] += (goal - now[g][i]) * 0.14;
          l.style.fontStretch = `${now[g][i].toFixed(1)}%`;
        });
      });
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(el);
    const vis = () => {
      if (!document.hidden && visible && !raf) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", vis);

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <h1 ref={box} className="w-full [font-stretch:76%] text-[clamp(2.4rem,12.6vw,12rem)] leading-[0.86] font-extrabold tracking-[-0.02em] select-none">
      <span className="sr-only">
        {first} {last}
      </span>
      <span data-first aria-hidden="true" className="-ml-[0.035em] block">
        {[...first].map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </span>
      <span data-last aria-hidden="true" className="flex justify-between overflow-x-clip">
        {[...last].map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </span>
    </h1>
  );
}
