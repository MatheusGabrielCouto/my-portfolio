"use client";

import { useEffect, useRef, type RefObject } from "react";
import { prefersReducedMotion } from "../../lib/motion";

const INK = "#e9e4da";
const INK_RGB = [233, 228, 218];
const WARM_RGB = [128, 128, 128];
const GAP = 8;
const REPEL = 80;
const BUCKETS = 16;

type Dot = { x: number; y: number; vx: number; vy: number; hx: number; hy: number; r: number };

/** Palavra gigante em retícula de pontos que foge do cursor e ondula no clique. */
export function HalftoneWordmark({
  word,
  hostRef,
}: {
  word: string;
  hostRef: RefObject<HTMLElement | null>;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = hostRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduced = prefersReducedMotion();
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let top = 0;
    let frame = 0;
    let visible = false;
    let pointer = { x: -1e5, y: -1e5 };
    let ripple: { x: number; y: number; at: number } | null = null;

    const build = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mask = document.createElement("canvas");
      mask.width = width;
      mask.height = height;
      const m = mask.getContext("2d", { willReadFrequently: true });
      if (!m) return;
      const family = getComputedStyle(canvas).fontFamily;
      m.font = `700 100px ${family}`;
      const size = ((width * 0.9) / m.measureText(word).width) * 100;
      m.font = `700 ${size}px ${family}`;
      const metrics = m.measureText(word);
      const baseline = height - metrics.actualBoundingBoxDescent - Math.min(24, height * 0.035);
      top = baseline - metrics.actualBoundingBoxAscent;
      m.fillText(word, (width - metrics.width) / 2, baseline);
      const data = m.getImageData(0, 0, width, height).data;

      const gap = width <= 720 ? 4 : GAP;
      dots = [];
      for (let row = 0; row * gap < height; row++) {
        for (let col = 0; col * gap < width; col++) {
          let alpha = 0;
          for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
              const x = Math.min(width - 1, Math.floor(col * gap + ((j + 0.5) * gap) / 3));
              const y = Math.min(height - 1, Math.floor(row * gap + ((i + 0.5) * gap) / 3));
              alpha += data[(y * width + x) * 4 + 3];
            }
          }
          const coverage = alpha / (255 * 9);
          if (coverage < 0.06) continue;
          const hx = col * gap + gap / 2;
          const hy = row * gap + gap / 2;
          dots.push({ x: hx, y: hy, vx: 0, vy: 0, hx, hy, r: Math.sqrt(Math.min(1, coverage)) * gap * 0.56 });
        }
      }
    };

    const draw = (now: number) => {
      frame = 0;
      ctx.clearRect(0, 0, width, height);
      const paths = Array.from({ length: BUCKETS }, () => new Path2D());
      const age = ripple ? now - ripple.at : Infinity;
      let busy = age < 900;

      for (const d of dots) {
        if (ripple && age < 900) {
          const dx = d.hx - ripple.x;
          const dy = d.hy - ripple.y;
          const dist = Math.hypot(dx, dy) + 0.001;
          const band = 1 - Math.min(1, Math.abs(dist - age * 0.9) / 26);
          if (band > 0) {
            const push = 3.2 * band * (1 - age / 900);
            d.vx += (dx / dist) * push;
            d.vy += (dy / dist) * push;
          }
        }
        const px = d.x - pointer.x;
        const py = d.y - pointer.y;
        const d2 = px * px + py * py;
        if (d2 < REPEL * REPEL) {
          const dist = Math.sqrt(d2) + 0.001;
          const force = (1 - dist / REPEL) * 2.6;
          d.vx += (px / dist) * force;
          d.vy += (py / dist) * force;
        }
        d.vx = (d.vx + (d.hx - d.x) * 0.05) * 0.84;
        d.vy = (d.vy + (d.hy - d.y) * 0.05) * 0.84;
        d.x += d.vx;
        d.y += d.vy;
        if (Math.abs(d.vx) + Math.abs(d.vy) > 0.02) busy = true;

        const shift = Math.min(1, Math.hypot(d.x - d.hx, d.y - d.hy) / 28);
        const path = paths[Math.round(shift * (BUCKETS - 1))];
        path.moveTo(d.x + d.r, d.y);
        path.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      }

      paths.forEach((path, i) => {
        const t = i / (BUCKETS - 1);
        ctx.fillStyle =
          i === 0
            ? INK
            : `rgb(${INK_RGB.map((c, k) => Math.round(c + (WARM_RGB[k] - c) * t)).join(",")})`;
        ctx.fill(path);
      });

      if (busy && visible) schedule();
    };

    const schedule = () => {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    };

    const local = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMove = (e: PointerEvent) => {
      if (reduced || e.pointerType === "touch") return;
      const p = local(e);
      pointer = p.y < top - REPEL ? { x: -1e5, y: -1e5 } : p;
      schedule();
    };
    const onLeave = () => {
      pointer = { x: -1e5, y: -1e5 };
      schedule();
    };
    const onDown = (e: PointerEvent) => {
      if (reduced || (e.target as Element).closest("a, button")) return;
      ripple = { ...local(e), at: performance.now() };
      schedule();
    };

    const resize = new ResizeObserver(() => {
      build();
      schedule();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      resize.observe(host);
      intersection.observe(host);
    });

    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onDown);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
    };
  }, [word, hostRef]);

  return <canvas ref={ref} className="footer-canvas" aria-hidden />;
}
