"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { H, makeGraph, tick, W, type Node } from "@/lib/graph";

export default function Constellation() {
  const [graph] = useState(makeGraph);
  const svg = useRef<SVGSVGElement>(null);
  const raf = useRef(0);
  const [focus, setFocus] = useState<string | null>(null);

  const linked = useMemo(() => {
    if (!focus) return null;
    const s = new Set([focus]);
    graph.edges.forEach(([i, j]) => {
      if (graph.nodes[i].id === focus) s.add(graph.nodes[j].id);
      if (graph.nodes[j].id === focus) s.add(graph.nodes[i].id);
    });
    return s;
  }, [focus, graph]);

  // Positions are written straight to the DOM while dragging, so React does not re-render each frame.
  const paint = () => {
    const el = svg.current;
    if (!el) return;
    const gs = el.querySelectorAll<SVGGElement>("[data-n]");
    const ls = el.querySelectorAll<SVGLineElement>("[data-e]");
    graph.nodes.forEach((n, i) => gs[i].setAttribute("transform", `translate(${n.x} ${n.y})`));
    graph.edges.forEach(([a, b], i) => {
      const l = ls[i];
      l.setAttribute("x1", `${graph.nodes[a].x}`);
      l.setAttribute("y1", `${graph.nodes[a].y}`);
      l.setAttribute("x2", `${graph.nodes[b].x}`);
      l.setAttribute("y2", `${graph.nodes[b].y}`);
    });
  };
  const loop = () => {
    const e = tick(graph.nodes, graph.edges);
    paint();
    raf.current = e > 1.2 || graph.nodes.some((n) => n.pin) ? requestAnimationFrame(loop) : 0;
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const drag = (e: React.PointerEvent<SVGGElement>, n: Node) => {
    const el = svg.current!;
    const g = e.currentTarget;
    g.setPointerCapture(e.pointerId);
    n.pin = true;
    const move = (ev: PointerEvent) => {
      const r = el.getBoundingClientRect();
      n.x = ((ev.clientX - r.left) / r.width) * W;
      n.y = ((ev.clientY - r.top) / r.height) * H;
    };
    const up = () => {
      n.pin = false;
      g.removeEventListener("pointermove", move);
      g.removeEventListener("pointerup", up);
      g.removeEventListener("pointercancel", up);
    };
    g.addEventListener("pointermove", move);
    g.addEventListener("pointerup", up);
    g.addEventListener("pointercancel", up);
    if (!raf.current) raf.current = requestAnimationFrame(loop);
  };

  return (
    <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="block w-full touch-none select-none" aria-hidden="true">
      {graph.edges.map(([a, b], i) => {
        const A = graph.nodes[a];
        const B = graph.nodes[b];
        const on = focus !== null && (A.id === focus || B.id === focus);
        return (
          <line key={i} data-e x1={A.x} y1={A.y} x2={B.x} y2={B.y} className={on ? "flow" : undefined} stroke={on ? "var(--signal)" : "var(--line)"} strokeWidth={on ? 2.2 : 1.2} opacity={focus && !on ? 0.25 : 1} />
        );
      })}
      {graph.nodes.map((n) => {
        const dim = linked && !linked.has(n.id);
        return (
          <g
            key={n.id}
            data-n
            transform={`translate(${n.x} ${n.y})`}
            onPointerEnter={() => setFocus(n.id)}
            onPointerLeave={() => setFocus(null)}
            onPointerDown={(e) => drag(e, n)}
            className="cursor-grab transition-opacity duration-300 active:cursor-grabbing"
            opacity={dim ? 0.22 : 1}
          >
            <rect x={-n.w / 2} y={-n.h / 2} width={n.w} height={n.h} rx={n.project ? 12 : n.h / 2} fill={n.project ? "var(--signal)" : "var(--panel)"} stroke={n.project ? "var(--signal)" : focus === n.id ? "var(--signal)" : "var(--line)"} strokeWidth="1.5" />
            <text textAnchor="middle" dominantBaseline="central" fontSize={n.project ? 16 : 15} fontWeight={n.project ? 700 : 500} fill={n.project ? "var(--on-signal)" : "var(--fg)"}>
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
