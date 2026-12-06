// Dependency-free WebGL2 particle renderer.
// Layout drives it: every [data-field] element reserves a box, and the cloud
// flies from one box to the next as the page scrolls.
import type { ShapeId } from "@/types";
import { buildShape, pose } from "./shapes";

const VERT = `#version 300 es
precision highp float;
in vec4 aA;
in vec4 aB;
in vec4 aSeed;
uniform float uT, uTime, uDpr, uSize, uReveal, uFade;
uniform vec2 uRes, uPoseA, uPoseB;
uniform vec3 uBoxA, uBoxB, uPointer, uRipple;
out float vAccent;
out float vAlpha;

vec2 flow(vec2 p, float t) {
  return vec2(
    sin(p.y * 0.011 + t * 0.6) + 0.6 * sin(p.y * 0.023 - t * 0.4 + p.x * 0.004),
    cos(p.x * 0.010 - t * 0.5) + 0.6 * cos(p.x * 0.019 + t * 0.3 + p.y * 0.006)
  );
}

// Rotates a unit point, then fakes perspective so boxes stay in plain pixels.
vec3 place(vec3 p, vec2 ps, vec3 box) {
  float a = sin(uTime * 0.22) * ps.y;
  float ca = cos(a), sa = sin(a);
  p.xz = vec2(p.x * ca - p.z * sa, p.x * sa + p.z * ca);
  float ct = cos(ps.x), st = sin(ps.x);
  p.yz = vec2(p.y * ct - p.z * st, p.y * st + p.z * ct);
  float persp = 1.0 / (1.0 - p.z * 0.28);
  return vec3(box.xy + p.xy * box.z * persp, persp);
}

void main() {
  float t = clamp(uT * 1.5 - aSeed.x * 0.5, 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  vec3 a = place(aA.xyz, uPoseA, uBoxA);
  vec3 b = place(aB.xyz, uPoseB, uBoxB);
  vec3 p = mix(a, b, t);

  float loose = sin(t * 3.14159265);
  vec2 drift = flow(p.xy + aSeed.yz * 400.0, uTime);
  p.xy += drift * (1.1 + loose * (90.0 + 150.0 * aSeed.w));

  float open = 1.0 - uReveal;
  p.xy += (aSeed.yz - 0.5) * uRes * 1.3 * open * open + drift * 120.0 * open;

  vec2 d = p.xy - uPointer.xy;
  float f = exp(-dot(d, d) / 9000.0) * uPointer.z;
  p.xy += normalize(d + 0.001) * f * 34.0;

  vec2 rd = p.xy - uRipple.xy;
  float ring = length(rd) - uRipple.z * 620.0;
  float wave = exp(-ring * ring / 2600.0) * max(0.0, 1.0 - uRipple.z);
  p.xy += normalize(rd + 0.001) * wave * 42.0;

  vec2 clip = p.xy / uRes * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  gl_PointSize = uSize * uDpr * (0.65 + 0.75 * aSeed.w) * p.z * (1.0 + f * 1.1 + wave);
  vAccent = min(1.0, mix(aA.w, aB.w, t) + f * 0.7 + wave * 0.7);
  vAlpha = uFade * mix(1.0, 0.3, loose) * (0.55 + 0.45 * aSeed.w) * smoothstep(0.0, 0.4, uReveal);
}`;

const FRAG = `#version 300 es
precision mediump float;
in float vAccent;
in float vAlpha;
uniform vec3 uFg, uData, uSignal;
out vec4 o;
void main() {
  float r = length(gl_PointCoord - 0.5);
  float m = smoothstep(0.5, 0.28, r);
  if (m < 0.02) discard;
  vec3 c = vAccent < 0.5 ? mix(uFg, uData, vAccent * 2.0) : mix(uData, uSignal, (vAccent - 0.5) * 2.0);
  float a = vAlpha * m * mix(0.5, 1.0, vAccent);
  o = vec4(c * a, a);
}`;

type Anchor = { el: HTMLElement; shape: ShapeId };
type Box = [number, number, number];

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
  return s;
}

function cssColor(name: string): [number, number, number] {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim().slice(1);
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16) / 255) as [number, number, number];
}

/** Starts the field. Returns a stop function, or null when WebGL2 is unavailable. */
export function startField(canvas: HTMLCanvasElement): (() => void) | null {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: "high-performance" });
  if (!gl) return null;

  let prog: WebGLProgram;
  try {
    prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  } catch {
    return null;
  }
  gl.useProgram(prog);

  const small = window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4;
  const count = small ? 9000 : 24000;
  let drawn = count;
  const font = getComputedStyle(document.querySelector("h1") ?? document.body).fontFamily;

  const loc = (n: string) => gl.getUniformLocation(prog, n);
  const u = Object.fromEntries(
    ["uT", "uTime", "uDpr", "uSize", "uReveal", "uFade", "uRes", "uPoseA", "uPoseB", "uBoxA", "uBoxB", "uPointer", "uRipple", "uFg", "uData", "uSignal"].map((n) => [n, loc(n)]),
  );
  const aA = gl.getAttribLocation(prog, "aA");
  const aB = gl.getAttribLocation(prog, "aB");
  const aSeed = gl.getAttribLocation(prog, "aSeed");

  const seeds = new Float32Array(count * 4).map(() => Math.random());
  const seedBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(aSeed);
  gl.vertexAttribPointer(aSeed, 4, gl.FLOAT, false, 0, 0);

  const buffers = new Map<ShapeId, WebGLBuffer>();
  const bufferFor = (id: ShapeId) => {
    let b = buffers.get(id);
    if (!b) {
      b = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, buildShape(id, count, font), gl.STATIC_DRAW);
      buffers.set(id, b);
    }
    return b;
  };
  const bind = (attr: number, id: ShapeId) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferFor(id));
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr, 4, gl.FLOAT, false, 0, 0);
  };

  const anchors: Anchor[] = [...document.querySelectorAll<HTMLElement>("[data-field]")].map((el) => ({ el, shape: el.dataset.field as ShapeId }));
  if (!anchors.length) return null;

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let dpr = 1;
  let W = 0;
  let H = 0;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, small ? 1.75 : 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  const paint = () => {
    gl.uniform3fv(u.uFg, cssColor("--fg"));
    gl.uniform3fv(u.uData, cssColor("--data"));
    gl.uniform3fv(u.uSignal, cssColor("--signal"));
  };
  resize();
  paint();

  const pointer = { x: -999, y: -999, power: 0, target: 0 };
  const ripple = { x: 0, y: 0, at: -10 };
  const onMove = (e: PointerEvent) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.target = 1;
  };
  const onLeave = () => (pointer.target = 0);
  const onDown = (e: PointerEvent) => {
    ripple.x = e.clientX;
    ripple.y = e.clientY;
    ripple.at = performance.now() / 1000;
    onMove(e);
  };
  const onUp = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") pointer.target = 0;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("pointerup", onUp, { passive: true });
  window.addEventListener("pointercancel", onUp, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  window.addEventListener("resize", resize);
  const themeWatch = new MutationObserver(paint);
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  const boxOf = (el: HTMLElement): Box => {
    const r = el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2, Math.min(r.width, r.height) / 2];
  };

  let raf = 0;
  let last = 0;
  let slow = 0;
  let frames = 0;
  let boundA: ShapeId | null = null;
  let boundB: ShapeId | null = null;
  const t0 = performance.now();

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = last ? now - last : 16;
    last = now;
    // If the device cannot keep up, draw fewer points instead of dropping frames.
    if (dt < 200) {
      slow += dt > 26 ? 1 : 0;
      if (++frames === 90) {
        if (slow > 45 && drawn > 3500) drawn = Math.floor(drawn * 0.65);
        frames = slow = 0;
      }
    }

    const boxes = anchors.map((a) => boxOf(a.el));
    const mid = H * 0.5;
    let i = 0;
    while (i < anchors.length - 2 && boxes[i + 1][1] < mid) i++;
    const A = boxes[i];
    const B = boxes[i + 1] ?? A;
    const span = Math.max(1, B[1] - A[1]);
    const p = Math.min(1, Math.max(0, (mid - A[1]) / span));
    const t = Math.min(1, Math.max(0, (p - 0.24) / 0.52));

    const sa = anchors[i].shape;
    const sb = (anchors[i + 1] ?? anchors[i]).shape;
    if (sa !== boundA) bind(aA, (boundA = sa));
    if (sb !== boundB) bind(aB, (boundB = sb));

    pointer.power += (pointer.target - pointer.power) * 0.08;
    const reveal = Math.min(1, (now - t0) / 2200);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(u.uT, t);
    gl.uniform1f(u.uTime, (now - t0) / 1000);
    gl.uniform1f(u.uDpr, dpr);
    gl.uniform1f(u.uSize, small ? 2.1 : 2.3);
    gl.uniform1f(u.uReveal, 1 - Math.pow(1 - reveal, 3));
    gl.uniform1f(u.uFade, 0.95);
    gl.uniform2f(u.uRes, W, H);
    gl.uniform2f(u.uPoseA, pose[sa].tilt, pose[sa].sway);
    gl.uniform2f(u.uPoseB, pose[sb].tilt, pose[sb].sway);
    gl.uniform3fv(u.uBoxA, A);
    gl.uniform3fv(u.uBoxB, B);
    gl.uniform3f(u.uPointer, pointer.x, pointer.y, pointer.power);
    gl.uniform3f(u.uRipple, ripple.x, ripple.y, Math.min(1, now / 1000 - ripple.at));
    gl.drawArrays(gl.POINTS, 0, drawn);
  };

  const onVisibility = () => {
    cancelAnimationFrame(raf);
    last = 0;
    if (!document.hidden) raf = requestAnimationFrame(frame);
  };
  document.addEventListener("visibilitychange", onVisibility);
  raf = requestAnimationFrame(frame);

  // Build the remaining shapes while the browser is idle, so scrolling never waits on them.
  const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
  let k = 0;
  let stopped = false;
  const warm = () => {
    if (stopped || k >= anchors.length) return;
    bufferFor(anchors[k++].shape);
    idle(warm);
  };
  idle(warm);

  return () => {
    stopped = true;
    cancelAnimationFrame(raf);
    themeWatch.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("resize", resize);
    buffers.forEach((b) => gl.deleteBuffer(b));
    gl.deleteBuffer(seedBuf);
    gl.deleteProgram(prog);
  };
}
