// Places architecture parts in real pixels, so labels keep their size on every screen.
import type { System } from "../data/systems";

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface Plan {
  boxes: Map<string, Box>;
  height: number;
  stacked: boolean;
}

/** Wide screens flow left to right. Narrow ones flow down, two parts per row around a central gutter. */
export function plan(sys: System, w: number, h: number): Plan {
  const layers: string[][] = [];
  for (const p of sys.parts) (layers[p.layer] ??= []).push(p.id);
  const boxes = new Map<string, Box>();

  if (w < 640) {
    const pad = 10;
    const gutter = w < 350 ? 22 : 30;
    const nw = (w - pad * 2 - gutter) / 2;
    const nh = 60;
    let y = sys.group ? 34 : 16;
    for (const ids of layers) {
      for (let i = 0; i < ids.length; i += 2) {
        const pair = ids.slice(i, i + 2);
        if (pair.length === 1 && ids.length === 1) boxes.set(pair[0], { x: (w - nw) / 2, y, w: nw, h: nh });
        else pair.forEach((id, k) => boxes.set(id, { x: pad + k * (nw + gutter), y, w: nw, h: nh }));
        y += nh + 14;
      }
      y += 26;
    }
    return { boxes, height: y - 24, stacked: true };
  }

  const pad = 16;
  const n = layers.length;
  const nw = Math.min(164, (w - pad * 2 - (n - 1) * 26) / n);
  const step = n > 1 ? (w - pad * 2 - nw) / (n - 1) : 0;
  const most = Math.max(...layers.map((l) => l.length));
  const top = 34;
  const bottom = 18;
  const nh = Math.max(44, Math.min(64, (h - top - bottom) / most - 8));
  layers.forEach((ids, c) => {
    const gap = Math.min(54, (h - top - bottom - ids.length * nh) / Math.max(1, ids.length));
    const total = ids.length * nh + (ids.length - 1) * gap;
    ids.forEach((id, r) => boxes.set(id, { x: pad + c * step, y: top + (h - top - bottom - total) / 2 + r * (nh + gap), w: nw, h: nh }));
  });
  return { boxes, height: h, stacked: false };
}

const mid = (b: Box) => [b.x + b.w / 2, b.y + b.h / 2] as const;

/** Path of one connection between two boxes. */
export function route(a: Box, b: Box, stacked: boolean, width: number): string {
  const [ax, ay] = mid(a);
  const [bx, by] = mid(b);

  if (stacked) {
    const g = width / 2;
    const centred = (x: number) => Math.abs(x - g) < 2;
    const out = centred(ax) ? [ax, by > ay ? a.y + a.h : a.y] : [ax < g ? a.x + a.w : a.x, ay];
    const into = centred(bx) ? [bx, by > ay ? b.y : b.y + b.h] : [bx < g ? b.x + b.w : b.x, by];
    return `M${out[0]} ${out[1]}L${g} ${out[1]}L${g} ${into[1]}L${into[0]} ${into[1]}`;
  }

  if (Math.abs(ax - bx) < a.w * 0.8) {
    const down = by > ay;
    const near = Math.abs(by - ay) < a.h * 2.4;
    if (near) return `M${ax} ${down ? a.y + a.h : a.y}C${ax} ${(ay + by) / 2} ${bx} ${(ay + by) / 2} ${bx} ${down ? b.y : b.y + b.h}`;
    const out = 30;
    return `M${a.x + a.w} ${ay}C${a.x + a.w + out} ${ay} ${b.x + b.w + out} ${by} ${b.x + b.w} ${by}`;
  }
  const right = bx > ax;
  const x1 = right ? a.x + a.w : a.x;
  const x2 = right ? b.x : b.x + b.w;
  const m = (x1 + x2) / 2;
  return `M${x1} ${ay}C${m} ${ay} ${m} ${by} ${x2} ${by}`;
}

export function around(boxes: Box[], pad: number): Box {
  const x = Math.min(...boxes.map((b) => b.x)) - pad;
  const y = Math.min(...boxes.map((b) => b.y)) - pad;
  return { x, y, w: Math.max(...boxes.map((b) => b.x + b.w)) + pad - x, h: Math.max(...boxes.map((b) => b.y + b.h)) + pad - y };
}
