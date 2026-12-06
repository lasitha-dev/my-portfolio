// Each shape is a Float32Array of (x, y, z, accent) per particle.
// x/y are screen-oriented (y down) and fit roughly inside [-1, 1]; accent picks the colour.
import { districts, MAP_H, MAP_W, type District } from "@/data/sri-lanka";
import type { ShapeId } from "@/types";

type Vec = [number, number, number, number];
type Sampler = () => Vec;

// Deterministic, so every visit and every resize gives the same field.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fill(n: number, sample: Sampler) {
  const out = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) out.set(sample(), i * 4);
  return out;
}

/** Picks one of several samplers by weight. */
function mixOf(r: () => number, parts: [number, Sampler][]): Sampler {
  const total = parts.reduce((t, p) => t + p[0], 0);
  return () => {
    let k = r() * total;
    for (const [w, s] of parts) if ((k -= w) <= 0) return s();
    return parts[0][1]();
  };
}

function inRing(x: number, y: number, ring: [number, number][]) {
  let hit = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

const toUnit = (x: number, y: number): [number, number] => [(x - MAP_W / 2) / (MAP_H / 2), (y - MAP_H / 2) / (MAP_H / 2)];

const centre = (name: string) => districts.find((d) => d.name === name)!.c;
const kandy = centre("Kandy");
const hills = [centre("Nuwara Eliya"), centre("Kandy"), centre("Badulla")];

function relief(x: number, y: number) {
  let h = 0;
  for (const [cx, cy] of hills) h += Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / 3400);
  return h * 0.075 + 0.012 * Math.sin(x * 0.11) * Math.cos(y * 0.09);
}

function districtSampler(r: () => number) {
  const flat = districts.flatMap((d) =>
    d.rings.map((ring) => {
      const xs = ring.map((p) => p[0]);
      const ys = ring.map((p) => p[1]);
      const box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
      return { d, ring, box, w: (box[2] - box[0]) * (box[3] - box[1]) };
    }),
  );
  const total = flat.reduce((t, f) => t + f.w, 0);
  // Rejecting across the whole weighted set keeps density uniform.
  return (): { d: District; x: number; y: number } => {
    for (;;) {
      let k = r() * total;
      const f = flat.find((q) => (k -= q.w) <= 0) ?? flat[0];
      const x = f.box[0] + r() * (f.box[2] - f.box[0]);
      const y = f.box[1] + r() * (f.box[3] - f.box[1]);
      if (inRing(x, y, f.ring)) return { d: f.d, x, y };
    }
  };
}

function borderSampler(r: () => number) {
  const segs: { a: [number, number]; b: [number, number]; l: number }[] = [];
  for (const d of districts)
    for (const ring of d.rings)
      ring.forEach((a, i) => {
        const b = ring[(i + 1) % ring.length];
        segs.push({ a, b, l: Math.hypot(a[0] - b[0], a[1] - b[1]) });
      });
  const total = segs.reduce((t, s) => t + s.l, 0);
  const cum: number[] = [];
  segs.reduce((t, s) => (cum.push(t + s.l), t + s.l), 0);
  return (): [number, number] => {
    const k = r() * total;
    let lo = 0;
    let hi = cum.length - 1;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (cum[m] < k) lo = m + 1;
      else hi = m;
    }
    const s = segs[lo];
    const t = r();
    return [s.a[0] + (s.b[0] - s.a[0]) * t, s.a[1] + (s.b[1] - s.a[1]) * t];
  };
}

function island(n: number) {
  const r = rng(7);
  const inside = districtSampler(r);
  const border = borderSampler(r);
  return fill(
    n,
    mixOf(r, [
      [
        0.5,
        () => {
          const { x, y } = inside();
          const [u, v] = toUnit(x, y);
          const near = Math.exp(-((x - kandy[0]) ** 2 + (y - kandy[1]) ** 2) / 700);
          return [u, v, relief(x, y), near * 0.95];
        },
      ],
      [
        0.05,
        () => {
          // Beacon over Kandy and Peradeniya: a dense core with a thin column.
          const [u, v] = toUnit(kandy[0] - 4, kandy[1] + 8);
          const a = r() * Math.PI * 2;
          const k = r();
          if (k < 0.3) return [u + (r() - 0.5) * 0.012, v + (r() - 0.5) * 0.012, 0.08 + r() * 0.42, 1];
          const rad = k < 0.6 ? 0.075 + (r() - 0.5) * 0.008 : Math.sqrt(r()) * 0.04;
          return [u + Math.cos(a) * rad, v + Math.sin(a) * rad, 0.09, 1];
        },
      ],
      [
        0.5,
        () => {
          const [x, y] = border();
          const [u, v] = toUnit(x, y);
          const near = Math.exp(-((x - kandy[0]) ** 2 + (y - kandy[1]) ** 2) / 1500);
          return [u, v, relief(x, y) + 0.01, Math.max(0.5, near)];
        },
      ],
    ]),
  );
}

/** Same island, with district columns for the reporting project. */
function heat(n: number) {
  const r = rng(11);
  const inside = districtSampler(r);
  const border = borderSampler(r);
  const bars = districts.map((d) => ({ c: d.c, h: 0.08 + 0.5 * r() ** 2 }));
  return fill(
    n,
    mixOf(r, [
      [0.2, () => { const { x, y } = inside(); const [u, v] = toUnit(x, y); return [u, v, 0, 0]; }],
      [0.3, () => { const [x, y] = border(); const [u, v] = toUnit(x, y); return [u, v, 0, 0.45]; }],
      [
        0.5,
        () => {
          const b = bars[Math.floor(r() * bars.length)];
          const [u, v] = toUnit(b.c[0], b.c[1]);
          const a = r() * Math.PI * 2;
          const z = r() * b.h;
          return [u + Math.cos(a) * 0.022, v + Math.sin(a) * 0.022, z, 0.5 + Math.min(0.5, z * 1.4)];
        },
      ],
    ]),
  );
}

function ball(r: () => number, c: [number, number, number], rad: number, accent: number): Sampler {
  return () => {
    const u = r() * 2 - 1;
    const a = r() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    return [c[0] + rad * s * Math.cos(a), c[1] + rad * u, c[2] + rad * s * Math.sin(a), accent];
  };
}

function wire(r: () => number, a: [number, number, number], b: [number, number, number], bow: number, accent: number): Sampler {
  return () => {
    const t = r();
    const k = Math.sin(t * Math.PI) * bow;
    const j = () => (r() - 0.5) * 0.012;
    return [a[0] + (b[0] - a[0]) * t + j(), a[1] + (b[1] - a[1]) * t + j(), a[2] + (b[2] - a[2]) * t + k + j(), accent];
  };
}

function mesh(n: number) {
  const r = rng(23);
  const gate: [number, number, number] = [-0.25, 0, 0];
  const client: [number, number, number] = [-0.92, 0, 0];
  const svc: [number, number, number][] = [-0.72, -0.24, 0.24, 0.72].map((y, i) => [0.32, y, i % 2 ? 0.22 : -0.22]);
  const db: [number, number, number][] = svc.map(([, y, z]) => [0.88, y, z]);
  return fill(
    n,
    mixOf(r, [
      [0.2, ball(r, gate, 0.2, 1)],
      [0.07, ball(r, client, 0.09, 0)],
      [0.06, wire(r, client, gate, 0, 0.5)],
      ...svc.map((s): [number, Sampler] => [0.09, ball(r, s, 0.11, 0.5)]),
      ...svc.map((s): [number, Sampler] => [0.045, wire(r, gate, s, 0.12, 0.8)]),
      ...db.map((d): [number, Sampler] => [0.04, ball(r, d, 0.06, 0.1)]),
      ...db.map((d, i): [number, Sampler] => [0.02, wire(r, svc[i], d, 0, 0.3)]),
    ]),
  );
}

function scan(n: number) {
  const r = rng(31);
  const spots: [number, number, number][] = [
    [0.28, -0.1, 0.2],
    [0.1, 0.16, 0.12],
    [-0.36, -0.22, 0.09],
  ];
  const hot = (x: number, y: number) => spots.reduce((t, [cx, cy, s]) => t + Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * s * s)), 0);
  const cols = 76;
  const rows = 52;
  const corner = (sx: number, sy: number): Sampler => () => {
    const t = r() * 0.16;
    return r() < 0.5 ? [sx * (0.98 - t), sy * 0.68, 0.02, 1] : [sx * 0.98, sy * (0.68 - t), 0.02, 1];
  };
  return fill(
    n,
    mixOf(r, [
      [
        0.86,
        () => {
          const x = ((Math.floor(r() * cols) + 0.5) / cols) * 1.8 - 0.9;
          const y = ((Math.floor(r() * rows) + 0.5) / rows) * 1.24 - 0.62;
          const h = hot(x, y);
          return [x, y, h * 0.3, h > 0.5 ? 1 : h * 0.9];
        },
      ],
      [0.035, corner(1, 1)],
      [0.035, corner(-1, 1)],
      [0.035, corner(1, -1)],
      [0.035, corner(-1, -1)],
    ]),
  );
}

function panels(n: number) {
  const r = rng(41);
  const panel: Sampler = () => {
    const c = Math.floor(r() * 4);
    const w = Math.floor(r() * 3);
    const edge = r() < 0.4;
    let u = r();
    let v = r();
    if (edge) {
      if (r() < 0.5) u = Math.round(u);
      else v = Math.round(v);
    } else if (r() < 0.6) {
      u = Math.round(u * 5) / 5;
      v = Math.round(v * 3) / 3;
    }
    return [-0.95 + c * 0.49 + u * 0.43, -0.05 + w * 0.36 + v * 0.24, v * -0.12 + 0.1, edge ? 0.5 : 0.25];
  };
  const hub: [number, number, number] = [0.62, -0.62, 0.15];
  const feeds = [0, 1, 2, 3].map((c): [number, Sampler] => [0.05, wire(r, [-0.73 + c * 0.49, -0.05, 0.1], hub, 0.3, 0.95)]);
  return fill(n, mixOf(r, [[0.62, panel], [0.2, ball(r, hub, 0.2, 1)], ...feeds]));
}

function agents(n: number) {
  const r = rng(53);
  const p: [number, number, number][] = [0, 1, 2, 3].map((i) => {
    const a = (i / 4) * Math.PI * 2 - Math.PI * 0.75;
    return [Math.cos(a) * 0.72, Math.sin(a) * 0.62, i % 2 ? 0.15 : -0.15];
  });
  const ring: Sampler = () => {
    const a = r() * Math.PI * 2;
    const b = r() * Math.PI * 2;
    const R = 0.2 + 0.05 * Math.cos(b);
    return [R * Math.cos(a), R * Math.sin(a), 0.05 * Math.sin(b), 0.6];
  };
  return fill(
    n,
    mixOf(r, [
      ...p.map((c, i): [number, Sampler] => [0.15, ball(r, c, i === 2 ? 0.24 : 0.17, i === 2 ? 1 : 0.4)]),
      ...p.map((c, i): [number, Sampler] => [0.05, wire(r, c, p[(i + 1) % 4], 0.25, 0.8)]),
      ...p.map((c): [number, Sampler] => [0.02, wire(r, c, [0, 0, 0], 0, 0.1)]),
      [0.14, ring],
    ]),
  );
}

function initials(n: number, fontFamily: string) {
  const r = rng(61);
  const cv = document.createElement("canvas");
  cv.width = 440;
  cv.height = 260;
  const ctx = cv.getContext("2d", { willReadFrequently: true })!;
  ctx.font = `800 250px ${fontFamily}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("LA", 220, 222);
  const px = ctx.getImageData(0, 0, 440, 260).data;
  const hits: number[] = [];
  for (let i = 0; i < 440 * 260; i++) if (px[i * 4 + 3] > 128) hits.push(i);
  if (!hits.length) return island(n);
  return fill(n, () => {
    const i = hits[Math.floor(r() * hits.length)];
    const x = ((i % 440) + r()) / 220 - 1;
    const y = (Math.floor(i / 440) + r() - 130) / 220;
    return [x, y, (r() - 0.5) * 0.22, x > 0 ? 0.95 : 0.5];
  });
}

/** Tilt (radians, around x) and slow sway (around y) for each shape. */
export const pose: Record<ShapeId, { tilt: number; sway: number }> = {
  island: { tilt: 0.5, sway: 0.28 },
  mesh: { tilt: 0.18, sway: 0.4 },
  scan: { tilt: 0.55, sway: 0.3 },
  panels: { tilt: 0.5, sway: 0.25 },
  heat: { tilt: 0.95, sway: 0.3 },
  agents: { tilt: 0.3, sway: 0.4 },
  initials: { tilt: 0.05, sway: 0.35 },
};

export function buildShape(id: ShapeId, n: number, fontFamily: string): Float32Array {
  switch (id) {
    case "island": return island(n);
    case "mesh": return mesh(n);
    case "scan": return scan(n);
    case "panels": return panels(n);
    case "heat": return heat(n);
    case "agents": return agents(n);
    case "initials": return initials(n, fontFamily);
  }
}
