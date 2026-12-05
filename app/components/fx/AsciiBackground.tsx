"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, smoothstep } from "../../lib/motion";

const CHARSET = " .:-=+*#%@";
const COLOR = "#f2f0ea";
const TRAIL_LIFE = 900;
const TRAIL_RADIUS = 90;

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const noise = (x: number, y: number) => {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy);
  const b = hash(ix + 1, iy);
  const c = hash(ix, iy + 1);
  const d = hash(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
};

/** Campo de caracteres ASCII que flui devagar e reage ao rastro do cursor. */
export function AsciiBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = prefersReducedMotion();
    const atlas = document.createElement("canvas");
    const trail: { x: number; y: number; t: number }[] = [];
    const cell = 11;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let frame = 0;
    let last = 0;

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      cols = Math.ceil(w / (cell * 0.75));
      rows = Math.ceil(h / cell);

      const size = Math.ceil(cell * dpr);
      atlas.width = size * CHARSET.length;
      atlas.height = size;
      const a = atlas.getContext("2d");
      if (!a) return;
      a.font = `600 ${size}px ui-monospace, Menlo, Consolas, monospace`;
      a.textAlign = "center";
      a.textBaseline = "middle";
      a.fillStyle = COLOR;
      for (let i = 0; i < CHARSET.length; i++) a.fillText(CHARSET[i], size * i + size / 2, size / 2);
    };

    const draw = (now: number) => {
      const t = now / 1000;
      const size = atlas.height;
      const stepX = cell * 0.75;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      while (trail.length && now - trail[0].t > TRAIL_LIFE) trail.shift();

      for (let row = 0; row < rows; row++) {
        const y = row * cell;
        for (let col = 0; col < cols; col++) {
          const x = col * stepX;
          const warp = noise(col * 0.03 - t * 0.05, row * 0.05 + t * 0.04) * 2.4;
          const n =
            noise(col * 0.045 + warp + t * 0.06, row * 0.085 + warp * 0.5) * 0.72 +
            noise(col * 0.13 - t * 0.08, row * 0.2) * 0.28;
          let v = smoothstep(0.52, 0.9, n);

          for (let i = trail.length - 1; i >= 0; i -= 3) {
            const p = trail[i];
            const dx = p.x - x;
            const dy = p.y - y;
            const d2 = dx * dx + dy * dy;
            if (d2 > TRAIL_RADIUS * TRAIL_RADIUS) continue;
            const boost = (1 - Math.sqrt(d2) / TRAIL_RADIUS) * (1 - (now - p.t) / TRAIL_LIFE);
            v = Math.max(v, boost);
          }

          const index = Math.min(CHARSET.length - 1, Math.floor(v * CHARSET.length));
          if (index <= 0) continue;
          ctx.drawImage(atlas, index * size, 0, size, size, x * dpr, y * dpr, size, size);
        }
      }
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 33) return;
      last = now;
      draw(now);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      trail.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (trail.length > 60) trail.shift();
    };

    const onResize = () => {
      resize();
      if (reduced) draw(0);
    };

    onResize();
    window.addEventListener("resize", onResize);
    if (!reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="portfolio-background" aria-hidden>
      <canvas ref={ref} />
    </div>
  );
}
