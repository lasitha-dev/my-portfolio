"use client";

import { cn } from "@/lib/utils";

/** Drag bar between panels. Also works with arrow keys. */
export function Splitter({ label, axis, value, min, max, invert, onChange, className }: { label: string; axis: "x" | "y"; value: number; min: number; max: number; invert?: boolean; onChange: (v: number) => void; className?: string }) {
  const set = (v: number) => onChange(Math.round(Math.min(max, Math.max(min, v))));
  const dir = invert ? -1 : 1;

  return (
    <div
      role="separator"
      tabIndex={0}
      aria-label={label}
      aria-orientation={axis === "x" ? "vertical" : "horizontal"}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      className={cn("group hidden touch-none bg-deck xl:block", axis === "x" ? "cursor-col-resize" : "cursor-row-resize", className)}
      onPointerDown={(e) => {
        e.preventDefault();
        const el = e.currentTarget;
        el.setPointerCapture(e.pointerId);
        const from = axis === "x" ? e.clientX : e.clientY;
        const move = (ev: PointerEvent) => set(value + ((axis === "x" ? ev.clientX : ev.clientY) - from) * dir);
        const up = () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerup", up);
          el.removeEventListener("pointercancel", up);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", up);
        el.addEventListener("pointercancel", up);
      }}
      onKeyDown={(e) => {
        const plus = axis === "x" ? "ArrowRight" : "ArrowDown";
        const minus = axis === "x" ? "ArrowLeft" : "ArrowUp";
        if (e.key !== plus && e.key !== minus) return;
        e.preventDefault();
        set(value + (e.key === plus ? 16 : -16) * dir);
      }}
    >
      <span className={cn("block h-full w-full transition-colors group-hover:bg-sel group-active:bg-sel", axis === "x" ? "border-l border-line" : "border-t border-line")} />
    </div>
  );
}
