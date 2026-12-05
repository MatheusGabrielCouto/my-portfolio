"use client";

import { useEffect, useRef, useState } from "react";
import { hasFinePointer, lerp, prefersReducedMotion } from "../../lib/motion";

const SIZE = 36;
const CORNER = 12;
const PADDING = 6;
const SPIN_SECONDS = 2;
// O fundo do menu é um botão do tamanho da tela: a mira não deve abraçá-lo.
const SELECTOR = ".cursor-target, a, button:not(.menu-backdrop)";

/** Cursor de mira: quatro cantos giram e abraçam links e botões. */
export function TargetCursor() {
  const [enabled, setEnabled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const cornersRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    queueMicrotask(() => setEnabled(hasFinePointer()));
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const dot = dotRef.current;
    if (!enabled || !root || !dot) return;

    const reduced = prefersReducedMotion();
    const pointer = { x: -100, y: -100, seen: false, down: false };
    // Cada canto guarda a posição absoluta atual na tela.
    const corners = [0, 1, 2, 3].map(() => ({ x: -100, y: -100 }));
    let angle = 0;
    let target: Element | null = null;
    let frame = 0;
    let last = performance.now();
    let scale = 1;

    document.documentElement.classList.add("has-target-cursor");

    const find = (node: EventTarget | null) =>
      node instanceof Element ? node.closest(SELECTOR) : null;

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!pointer.seen) {
        pointer.seen = true;
        corners.forEach((c) => {
          c.x = e.clientX;
          c.y = e.clientY;
        });
      }
      target = find(e.target);
    };
    const onDown = () => (pointer.down = true);
    const onUp = () => (pointer.down = false);
    const onLeave = () => (pointer.seen = false);
    const onScroll = () => {
      if (pointer.seen) target = find(document.elementFromPoint(pointer.x, pointer.y));
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (target && !target.isConnected) target = null;
      root.style.opacity = pointer.seen ? "1" : "0";
      scale = lerp(scale, pointer.down ? 0.8 : 1, 0.25);

      let goals: { x: number; y: number }[];
      if (target) {
        const r = target.getBoundingClientRect();
        const ox = (pointer.x - (r.left + r.width / 2)) * 0.08;
        const oy = (pointer.y - (r.top + r.height / 2)) * 0.08;
        const left = r.left - PADDING + ox;
        const top = r.top - PADDING + oy;
        const right = r.right + PADDING + ox - CORNER;
        const bottom = r.bottom + PADDING + oy - CORNER;
        goals = [
          { x: left, y: top },
          { x: right, y: top },
          { x: right, y: bottom },
          { x: left, y: bottom },
        ];
        angle = Math.round(angle / 90) * 90;
      } else {
        if (!reduced) angle += (360 / SPIN_SECONDS) * dt;
        const rad = (angle * Math.PI) / 180;
        const half = (SIZE / 2) * scale - CORNER / 2;
        goals = [
          [-half, -half],
          [half, -half],
          [half, half],
          [-half, half],
        ].map(([x, y]) => ({
          x: pointer.x + x * Math.cos(rad) - y * Math.sin(rad) - CORNER / 2,
          y: pointer.y + x * Math.sin(rad) + y * Math.cos(rad) - CORNER / 2,
        }));
      }

      const ease = target ? 0.22 : 0.55;
      const turn = target ? 0 : angle;
      corners.forEach((c, i) => {
        c.x = lerp(c.x, goals[i].x, ease);
        c.y = lerp(c.y, goals[i].y, ease);
        const el = cornersRef.current[i];
        if (el) el.style.transform = `translate3d(${c.x}px, ${c.y}px, 0) rotate(${turn}deg)`;
      });
      dot.style.transform = `translate3d(${pointer.x - 2}px, ${pointer.y - 2}px, 0) scale(${scale})`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-target-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={rootRef} className="target-cursor" aria-hidden>
      <div ref={dotRef} className="target-cursor__dot" />
      {["tl", "tr", "br", "bl"].map((key, i) => (
        <div
          key={key}
          ref={(el) => {
            cornersRef.current[i] = el;
          }}
          className={`target-cursor__corner target-cursor__corner--${key}`}
        />
      ))}
    </div>
  );
}
