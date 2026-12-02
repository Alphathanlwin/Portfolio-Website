import { useEffect, useRef } from "react";

type V3 = [number, number, number];
type ScreenPoint = { x: number; y: number; s: number; z: number };

const PHI = (1 + Math.sqrt(5)) / 2;

const VERTICES: V3[] = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => {
  const l = Math.hypot(x, y, z);
  return [x / l, y / l, z / l];
});

const FACES: [number, number, number][] = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
];

function buildMesh() {
  let points = VERTICES;
  let faces = FACES;

  for (let level = 0; level < 2; level++) {
    const cache = new Map<string, number>();
    const mid = (a: number, b: number) => {
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      const hit = cache.get(key);
      if (hit !== undefined) return hit;
      const pa = points[a];
      const pb = points[b];
      const v: V3 = [pa[0] + pb[0], pa[1] + pb[1], pa[2] + pb[2]];
      const l = Math.hypot(...v);
      const index = points.push([v[0] / l, v[1] / l, v[2] / l]) - 1;
      cache.set(key, index);
      return index;
    };

    const next: [number, number, number][] = [];
    for (const [a, b, c] of faces) {
      const ab = mid(a, b);
      const bc = mid(b, c);
      const ca = mid(c, a);
      next.push([a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]);
    }
    faces = next;
  }

  const seen = new Set<number>();
  const edges: [number, number][] = [];
  for (const [a, b, c] of faces) {
    for (const [u, v] of [[a, b], [b, c], [c, a]]) {
      const key = u * 1000 + v;
      if (!seen.has(key)) {
        seen.add(key);
        edges.push([u, v]);
      }
    }
  }
  return { points, edges };
}

const MESH = buildMesh();

function ring(radius: number, tilt: number, spin: number): V3[] {
  const out: V3[] = [];
  for (let i = 0; i <= 120; i++) {
    const a = (i / 120) * Math.PI * 2;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    const yt = y * Math.cos(tilt);
    const zt = y * Math.sin(tilt);
    out.push([
      x * Math.cos(spin) + zt * Math.sin(spin),
      yt,
      -x * Math.sin(spin) + zt * Math.cos(spin),
    ]);
  }
  return out;
}

const RINGS = [
  ring(1.5, -0.34, 0.2),
  ring(1.85, 0.52, 0.9),
  ring(2.25, 0.14, -0.5),
];

let seed = 1337;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
const STARS = Array.from({ length: 130 }, () => ({
  x: rand(),
  y: rand(),
  r: 0.3 + rand() * 1.1,
  a: 0.12 + rand() * 0.5,
  d: 0.2 + rand() * 0.8,
}));

const CAMERA = 3.7;

function project(p: V3, yaw: number, pitch: number, cx: number, cy: number, size: number): ScreenPoint {
  const cyaw = Math.cos(yaw);
  const syaw = Math.sin(yaw);
  const x1 = p[0] * cyaw - p[2] * syaw;
  const z1 = p[0] * syaw + p[2] * cyaw;
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const y1 = p[1] * cp - z1 * sp;
  const z2 = p[1] * sp + z1 * cp;
  const s = CAMERA / (CAMERA + z2);
  return { x: cx + x1 * size * s, y: cy + y1 * size * s, s, z: z2 };
}

export default function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reducedQuery.matches;
    let width = 0;
    let height = 0;
    let yaw = -0.35;
    let pitch = -0.18;
    let spin = 0;
    let pointerX = 0;
    let pointerY = 0;
    let easeX = 0;
    let easeY = 0;
    let dragging = false;
    let lastX = 0;
    let frame = 0;
    let visible = true;
    let previous = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw();
    };

    const draw = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const cx = width * (width < 700 ? 0.5 : 0.56);
      const cy = height * (width < 700 ? 0.42 : 0.5);
      const size = Math.min(width * (width < 700 ? 0.46 : 0.34), height * 0.42);

      for (const star of STARS) {
        const sx = (star.x + easeX * 0.012 * star.d) * width;
        const sy = (star.y + easeY * 0.012 * star.d) * height;
        ctx.beginPath();
        ctx.arc(sx % width, (sy + height) % height, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(190, 220, 255, ${star.a})`;
        ctx.fill();
      }

      const glow = ctx.createRadialGradient(cx, cy, size * 0.1, cx, cy, size * 1.6);
      glow.addColorStop(0, "rgba(24, 58, 138, 0.34)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const orb = ctx.createRadialGradient(
        cx - size * 0.25, cy - size * 0.3, size * 0.05,
        cx, cy, size * 0.78,
      );
      orb.addColorStop(0, "#1d4ea8");
      orb.addColorStop(0.55, "#0f2a66");
      orb.addColorStop(1, "#071431");
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.7, 0, Math.PI * 2);
      ctx.fillStyle = orb;
      ctx.fill();

      RINGS.forEach((points, index) => {
        ctx.beginPath();
        points.forEach((p, i) => {
          const q = project(p, yaw, pitch, cx, cy, size);
          if (i === 0) ctx.moveTo(q.x, q.y);
          else ctx.lineTo(q.x, q.y);
        });
        ctx.strokeStyle = index === 1
          ? "rgba(125, 240, 200, 0.42)"
          : "rgba(158, 160, 255, 0.3)";
        ctx.lineWidth = index === 1 ? 1.6 : 1;
        ctx.stroke();
      });

      const yawNow = yaw + easeX * 0.32 + spin;
      const pitchNow = pitch + easeY * 0.22;
      const projected = MESH.points.map((p) => project(p, yawNow, pitchNow, cx, cy, size));

      ctx.lineWidth = 1;
      for (const [a, b] of MESH.edges) {
        const pa = projected[a];
        const pb = projected[b];
        const depth = (pa.z + pb.z) / 2;
        const alpha = Math.max(0.04, Math.min(0.5, 0.24 + depth * 0.1));
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = `rgba(126, 165, 255, ${alpha})`;
        ctx.stroke();
      }

      for (let i = 0; i < projected.length; i += 3) {
        const p = projected[i];
        if (p.z > 0.25) continue;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.7, 1.5 * p.s), 0, Math.PI * 2);
        ctx.fillStyle = "rgba(178, 208, 255, 0.7)";
        ctx.fill();
      }

      for (const index of [9, 24, 47, 88]) {
        const p = projected[index];
        if (!p || p.z > 0.35) continue;
        const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 22 * p.s);
        halo.addColorStop(0, "rgba(226, 240, 255, 0.9)");
        halo.addColorStop(1, "rgba(120, 180, 255, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 22 * p.s, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      const dt = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      if (!reduced) spin += dt * 0.12;
      easeX += (pointerX - easeX) * Math.min(1, dt * 4);
      easeY += (pointerY - easeY) * Math.min(1, dt * 4);
      draw();
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reduced || !visible || document.hidden) {
        draw();
        return;
      }
      previous = performance.now();
      frame = requestAnimationFrame(loop);
    };

    const onPointer = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      pointerY = (event.clientY / window.innerHeight) * 2 - 1;
      if (dragging) {
        spin += (event.clientX - lastX) * 0.006;
        lastX = event.clientX;
      }
    };
    const onDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      canvas.setPointerCapture(event.pointerId);
    };
    const onUp = () => { dragging = false; };
    const onReduced = () => { reduced = reducedQuery.matches; start(); };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    visibility.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerdown", onDown);
    reducedQuery.addEventListener("change", onReduced);
    document.addEventListener("visibilitychange", start);
    resize();
    start();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerdown", onDown);
      reducedQuery.removeEventListener("change", onReduced);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="h-full w-full touch-pan-y" />;
}
