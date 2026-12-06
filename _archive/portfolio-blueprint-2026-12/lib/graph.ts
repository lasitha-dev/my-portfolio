// Small force layout for the technology constellation.
import { projectLabels, techs } from "../data/stack";

export const W = 1160;
export const H = 640;

export type Node = { id: string; label: string; project: boolean; x: number; y: number; vx: number; vy: number; w: number; h: number; pin: boolean };

export function makeGraph() {
  const pids = Object.keys(projectLabels);
  const nodes: Node[] = [
    ...pids.map((id, i): Node => {
      const a = (i / pids.length) * Math.PI * 2 - 1.2;
      return { id, label: projectLabels[id], project: true, x: W / 2 + Math.cos(a) * 340, y: H / 2 + Math.sin(a) * 190, vx: 0, vy: 0, w: projectLabels[id].length * 9.2 + 34, h: 42, pin: false };
    }),
    ...techs.map((t, i): Node => {
      const a = (i / techs.length) * Math.PI * 2;
      return { id: t.name, label: t.name, project: false, x: W / 2 + Math.cos(a) * 460, y: H / 2 + Math.sin(a) * 260, vx: 0, vy: 0, w: t.name.length * 8.2 + 26, h: 34, pin: false };
    }),
  ];
  const at = new Map(nodes.map((n, i) => [n.id, i]));
  const edges = techs.flatMap((t) => t.used.map((u): [number, number] => [at.get(t.name)!, at.get(u)!]));
  for (let i = 0; i < 900; i++) tick(nodes, edges);
  return { nodes, edges };
}

export function tick(nodes: Node[], edges: [number, number][]) {
  let energy = 0;
  for (const [i, j] of edges) {
    const a = nodes[i];
    const b = nodes[j];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const d = Math.hypot(dx, dy) || 1;
    const f = ((d - 120) / d) * 0.008;
    a.vx += dx * f;
    a.vy += dy * f;
    b.vx -= dx * f;
    b.vy -= dy * f;
  }
  for (let i = 0; i < nodes.length; i++)
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      const dx = b.x - a.x || 0.1;
      const dy = b.y - a.y || 0.1;
      // Labels are wide, so horizontal distance counts for less.
      const d2 = dx * dx * 0.35 + dy * dy + 400;
      const q = (a.project && b.project ? 420 : 150) / d2;
      a.vx -= dx * q * 0.09;
      a.vy -= dy * q * 0.09;
      b.vx += dx * q * 0.09;
      b.vy += dy * q * 0.09;
      const ox = (a.w + b.w) / 2 + 22 - Math.abs(dx);
      const oy = (a.h + b.h) / 2 + 18 - Math.abs(dy);
      if (ox > 0 && oy > 0) {
        if (ox < oy) {
          const s = Math.sign(dx) * ox * 0.2;
          a.vx -= s;
          b.vx += s;
        } else {
          const s = Math.sign(dy) * oy * 0.2;
          a.vy -= s;
          b.vy += s;
        }
      }
    }
  for (const n of nodes) {
    n.vx += (W / 2 - n.x) * 0.0006;
    n.vy += (H / 2 - n.y) * 0.0008;
    n.vx *= 0.82;
    n.vy *= 0.82;
    if (!n.pin) {
      n.x = Math.min(W - n.w / 2 - 14, Math.max(n.w / 2 + 14, n.x + n.vx));
      n.y = Math.min(H - n.h / 2 - 14, Math.max(n.h / 2 + 14, n.y + n.vy));
    }
    energy += Math.abs(n.vx) + Math.abs(n.vy);
  }
  return energy;
}
