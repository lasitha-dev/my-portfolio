"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { System } from "@/data/systems";
import { around, plan, route, type Box } from "@/lib/layout";
import { cn } from "@/lib/utils";

const HOP_MS = 1050;

interface Props {
  sys: System;
  picked: string | null;
  onPick: (id: string | null) => void;
  step: number;
  playing: boolean;
  calm: boolean;
  onHopEnd: () => void;
}

export function Canvas({ sys, picked, onPick, step, playing, calm, onHopEnd }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const dot = useRef<SVGGElement>(null);
  const paths = useRef(new Map<string, SVGPathElement>());
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [moved, setMoved] = useState<Record<string, Record<string, [number, number]>>>({});

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: Math.round(e.contentRect.width), h: Math.round(e.contentRect.height) }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const layout = useMemo(() => (size.w ? plan(sys, size.w, size.h) : null), [sys, size]);
  const offsets = moved[sys.id];

  const boxes = useMemo(() => {
    const out = new Map<string, Box>();
    layout?.boxes.forEach((b, id) => {
      const o = layout.stacked ? undefined : offsets?.[id];
      out.set(id, o ? { ...b, x: Math.min(size.w - b.w - 4, Math.max(4, b.x + o[0])), y: Math.min(size.h - b.h - 4, Math.max(4, b.y + o[1])) } : b);
    });
    return out;
  }, [layout, offsets, size]);

  const hop = step >= 0 ? sys.flow[step] : undefined;
  const hopEdge = hop ? sys.edges.find(([a, b]) => (a === hop.from && b === hop.to) || (a === hop.to && b === hop.from)) : undefined;
  const hopKey = hopEdge ? hopEdge.join(">") : null;
  const reverse = !!hop && !!hopEdge && hopEdge[0] !== hop.from;

  // Parts on screen that belong with the picked one.
  const near = useMemo(() => {
    if (!picked) return null;
    const s = new Set([picked]);
    sys.edges.forEach(([a, b]) => {
      if (a === picked) s.add(b);
      if (b === picked) s.add(a);
    });
    return s;
  }, [picked, sys]);

  // Moves the packet along the active connection, then asks for the next hop.
  const end = useRef(onHopEnd);
  useEffect(() => {
    end.current = onHopEnd;
  }, [onHopEnd]);
  useEffect(() => {
    if (!hopKey) return;
    const path = paths.current.get(hopKey);
    const g = dot.current;
    if (!path || !g) return;
    if (calm) {
      const t = playing ? window.setTimeout(() => end.current(), 1600) : 0;
      return () => window.clearTimeout(t);
    }
    const len = path.getTotalLength();
    const t0 = performance.now();
    let raf = 0;
    let wait = 0;
    const frame = (now: number) => {
      const k = Math.min(1, (now - t0) / HOP_MS);
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      const p = path.getPointAtLength((reverse ? 1 - e : e) * len);
      g.setAttribute("transform", `translate(${p.x} ${p.y})`);
      g.setAttribute("opacity", "1");
      if (k < 1) raf = requestAnimationFrame(frame);
      else if (playing) wait = window.setTimeout(() => end.current(), 420);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(wait);
      g.setAttribute("opacity", "0");
    };
    // boxes is listed so a resize or drag restarts the hop on the new path.
  }, [hopKey, step, reverse, playing, calm, boxes]);

  const drag = (e: React.PointerEvent<HTMLButtonElement>, id: string) => {
    if (layout?.stacked || e.button !== 0) return;
    const el = e.currentTarget;
    const start = [e.clientX, e.clientY];
    const from = offsets?.[id] ?? [0, 0];
    let live = false;
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - start[0];
      const dy = ev.clientY - start[1];
      if (!live && Math.hypot(dx, dy) < 5) return;
      if (!live) el.setPointerCapture(ev.pointerId);
      live = true;
      setMoved((m) => ({ ...m, [sys.id]: { ...m[sys.id], [id]: [from[0] + dx, from[1] + dy] } }));
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      // A drag must not also count as a click on the part.
      if (live) el.addEventListener("click", (c) => c.stopImmediatePropagation(), { capture: true, once: true });
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const ring = layout && sys.group ? around(sys.group.of.map((id) => boxes.get(id)!), layout.stacked ? 8 : 14) : null;
  const dirty = !!offsets && Object.keys(offsets).length > 0 && !layout?.stacked;

  return (
    <div className="relative min-h-0 flex-1">
      <div
        ref={host}
        role="group"
        aria-label={`Architecture of ${sys.title}. Select a part to inspect it.`}
        className="deck-grid relative h-full w-full overflow-hidden sm:max-xl:min-h-[34rem]"
        style={layout?.stacked ? { height: layout.height } : undefined}
        onPointerDown={(e) => e.target === e.currentTarget && onPick(null)}
      >
        {layout ? (
          <>
            <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
              {ring && sys.group ? (
                <g>
                  <rect x={ring.x} y={ring.y} width={ring.w} height={ring.h} fill="none" stroke="var(--dim)" strokeDasharray="6 5" />
                  <text x={ring.x + 8} y={ring.y - 6} fontSize="13" fill="var(--dim)" fontFamily="var(--font-label)" fontWeight="500">
                    {sys.group.label}
                  </text>
                </g>
              ) : null}
              {sys.edges.map(([a, b]) => {
                const key = `${a}>${b}`;
                const on = key === hopKey;
                const lit = !!picked && (a === picked || b === picked);
                return (
                  <path
                    key={key}
                    ref={(el) => {
                      if (el) paths.current.set(key, el);
                      else paths.current.delete(key);
                    }}
                    d={route(boxes.get(a)!, boxes.get(b)!, layout.stacked, size.w)}
                    fill="none"
                    stroke={on || lit ? "var(--fg)" : "var(--wire)"}
                    strokeWidth={on ? 2.5 : lit ? 2 : 1.5}
                    strokeLinejoin="round"
                    opacity={near && !lit && !on ? 0.35 : 1}
                    className="transition-[stroke,opacity] duration-200"
                  />
                );
              })}
            </svg>

            {sys.parts.map((p, i) => {
              const b = boxes.get(p.id)!;
              const active = hop && (hop.from === p.id || hop.to === p.id);
              return (
                <button
                  key={sys.id + p.id}
                  type="button"
                  aria-pressed={picked === p.id}
                  aria-label={`${p.label}, ${p.tech}${p.mine ? ", my part" : ""}`}
                  onClick={() => onPick(picked === p.id ? null : p.id)}
                  onPointerDown={(e) => drag(e, p.id)}
                  className={cn(
                    "part absolute flex flex-col justify-center overflow-hidden border bg-raised pr-1.5 pl-3 text-left transition-[opacity,border-color,box-shadow] duration-200",
                    layout.stacked ? "" : "cursor-grab touch-none active:cursor-grabbing",
                    picked === p.id || active ? "z-10 border-fg shadow-[0_0_0_1px_var(--fg)]" : "border-line hover:border-fg",
                    near && !near.has(p.id) && !active && "opacity-45",
                  )}
                  style={{ left: b.x, top: b.y, width: b.w, height: b.h, "--d": `${i * 28}ms` } as React.CSSProperties}
                >
                  <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: `var(--k-${p.kind})` }} aria-hidden="true" />
                  <span className={cn("w-full truncate font-label leading-tight font-semibold", b.w < 136 && "text-[0.9375rem] tracking-[-0.01em]")}>{p.label}</span>
                  <span className="w-full truncate font-label text-[0.8125rem] leading-tight text-dim">{p.tech}</span>
                  {p.mine ? <span className="absolute top-0 right-0 border-t-[14px] border-l-[14px] border-t-mine border-l-transparent" aria-hidden="true" /> : null}
                </button>
              );
            })}

            <svg className="pointer-events-none absolute inset-0 z-20 h-full w-full" aria-hidden="true">
              <g ref={dot} opacity="0">
                <circle r="11" fill="var(--fg)" opacity="0.18" />
                <circle r="5.5" fill="var(--fg)" stroke="var(--deck)" strokeWidth="1.5" />
              </g>
            </svg>
          </>
        ) : (
          <div className="min-h-96" />
        )}
      </div>
      {dirty ? (
        <button type="button" className="btn absolute right-3 bottom-3 z-20" onClick={() => setMoved((m) => ({ ...m, [sys.id]: {} }))}>
          Reset layout
        </button>
      ) : null}
    </div>
  );
}
