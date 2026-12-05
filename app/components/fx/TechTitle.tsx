"use client";

import { useEffect, useRef } from "react";
import { clamp, lerp, prefersReducedMotion, smoothstep } from "../../lib/motion";

const INK = "#e5e6ea";
const PAD = 40;
const INTRO_SECONDS = 1.35;
const WEIGHT = 600;

type Letter = {
  char: string;
  x: number;
  width: number;
  offset: number;
  velocity: number;
  kickAt: number;
  kick: number;
  outline: number;
};

type Props = {
  text: string;
  intro: boolean;
  onIntroMidpoint?: () => void;
};

/**
 * Título desenhado em canvas: entra como um desenho técnico tracejado que é
 * preenchido, mostra a caixa de medidas no hover e quica no clique.
 */
export function TechTitle({ text, intro, onIntroMidpoint }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const midpoint = useRef(onIntroMidpoint);
  const playIntro = useRef(intro);

  useEffect(() => {
    midpoint.current = onIntroMidpoint;
  }, [onIntroMidpoint]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !canvas || !ctx) return;

    const reduced = prefersReducedMotion();
    let letters: Letter[] = [];
    let width = 0;
    let height = 0;
    let size = 0;
    let baseline = 0;
    let family = "sans-serif";
    let dpr = 1;
    let frame = 0;
    let last = 0;
    let clock = 0;
    let introStart: number | null = playIntro.current && !reduced ? 0 : null;
    let midpointSent = false;
    let hover = -1;
    const box = { x: 0, y: 0, w: 0, h: 0, alpha: 0 };

    const layout = () => {
      const rect = root.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round((width + PAD * 2) * dpr);
      canvas.height = Math.round((height + PAD * 2) * dpr);
      family = getComputedStyle(root).fontFamily;

      size = height * 0.92;
      const measure = () => {
        ctx.font = `${WEIGHT} ${size}px ${family}`;
        const spacing = -size * 0.04;
        let x = 0;
        return Array.from(text).map((char) => {
          const w = ctx.measureText(char).width;
          const letter = { char, x, width: w };
          x += w + spacing;
          return letter;
        });
      };
      let measured = measure();
      const tail = measured[measured.length - 1];
      const total = tail.x + tail.width;
      if (total > width) {
        size *= width / total;
        measured = measure();
      }
      baseline = height / 2 + size * 0.36;
      letters = measured.map((m, i) => ({
        ...m,
        offset: letters[i]?.offset ?? 0,
        velocity: 0,
        kickAt: -1,
        kick: 0,
        outline: 0,
      }));
    };

    const glyph = (letter: Letter, dashed: boolean) => {
      if (dashed) {
        ctx.setLineDash([4, 2]);
        ctx.lineWidth = 1;
        ctx.strokeStyle = INK;
        ctx.strokeText(letter.char, letter.x, baseline + letter.offset);
        ctx.setLineDash([]);
      } else {
        ctx.fillStyle = INK;
        ctx.fillText(letter.char, letter.x, baseline + letter.offset);
      }
    };

    const guides = (alpha: number) => {
      ctx.globalAlpha = alpha * 0.28;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 4]);
      for (const y of [baseline, baseline - size * 0.54, baseline - size * 0.72]) {
        ctx.beginPath();
        ctx.moveTo(-PAD, Math.round(y) + 0.5);
        ctx.lineTo(width + PAD, Math.round(y) + 0.5);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    };

    const measureBox = (letter: Letter) => {
      const m = ctx.measureText(letter.char);
      const ascent = m.actualBoundingBoxAscent || size * 0.72;
      const descent = m.actualBoundingBoxDescent || 0;
      return {
        x: letter.x - m.actualBoundingBoxLeft - 6,
        y: baseline - ascent - 6,
        w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight + 12,
        h: ascent + descent + 12,
      };
    };

    const specks = (alpha: number) => {
      const perimeter = 2 * (box.w + box.h);
      ctx.fillStyle = INK;
      ctx.strokeStyle = INK;
      for (let i = 0; i < 15; i++) {
        const seed = Math.sin((i + 1) * 91.7 + Math.floor(clock * (1.2 + (i % 4) * 0.4)) * 13.1) * 43758.5;
        const r = seed - Math.floor(seed);
        let d = r * perimeter;
        let x = box.x;
        let y = box.y;
        const out = 4 + ((i * 7) % 5) * 3;
        if (d < box.w) {
          x += d;
          y -= out;
        } else if ((d -= box.w) < box.h) {
          x += box.w + out;
          y += d;
        } else if ((d -= box.h) < box.w) {
          x += box.w - d;
          y += box.h + out;
        } else {
          x -= out;
          y += box.h - (d - box.w);
        }
        const s = 2 + (i % 3);
        ctx.globalAlpha = alpha * (0.3 + r * 0.6);
        if (i % 4 === 0) ctx.strokeRect(Math.round(x) + 0.5, Math.round(y) + 0.5, s + 2, s + 2);
        else ctx.fillRect(Math.round(x), Math.round(y), s, s);
      }
      ctx.globalAlpha = 1;
    };

    const selection = (letter: Letter) => {
      ctx.strokeStyle = INK;
      ctx.fillStyle = INK;
      ctx.lineWidth = 1;
      ctx.globalAlpha = box.alpha * 0.5;
      ctx.strokeRect(Math.round(box.x) + 0.5, Math.round(box.y) + 0.5, box.w, box.h);
      ctx.globalAlpha = box.alpha * 0.95;
      for (const [x, y] of [
        [box.x, box.y],
        [box.x + box.w, box.y],
        [box.x + box.w, box.y + box.h],
        [box.x, box.y + box.h],
      ]) {
        ctx.fillRect(Math.round(x) - 2, Math.round(y) - 2, 5, 5);
      }
      specks(box.alpha);
      ctx.globalAlpha = box.alpha * 0.62;
      ctx.font = "10px ui-monospace, Menlo, monospace";
      ctx.fillText(
        `${letter.char}  ${Math.round(box.w - 12)} × ${Math.round(box.h - 12)}`,
        box.x,
        box.y - 8,
      );
      ctx.globalAlpha = 1;
    };

    const draw = (now: number) => {
      frame = 0;
      const dt = Math.min(0.033, last ? (now - last) / 1000 : 0.016);
      last = now;
      clock += dt;
      if (introStart === 0) introStart = now;
      const progress = introStart ? clamp((now - introStart) / (INTRO_SECONDS * 1000)) : 1;
      const inIntro = progress < 1;
      if (!midpointSent && progress >= 0.5) {
        midpointSent = true;
        midpoint.current?.();
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, PAD * dpr, PAD * dpr);
      ctx.textBaseline = "alphabetic";
      ctx.textAlign = "left";
      if (inIntro) guides(1 - smoothstep(0.84, 1, progress));

      let moving = false;
      letters.forEach((letter, i) => {
        ctx.font = `${WEIGHT} ${size}px ${family}`;
        if (letter.kickAt >= 0 && clock >= letter.kickAt) {
          letter.velocity += letter.kick;
          letter.kickAt = -1;
        }
        letter.velocity += (-letter.offset * 170 - letter.velocity * 12) * dt;
        letter.offset += letter.velocity * dt;
        if (Math.abs(letter.offset) > 0.1 || Math.abs(letter.velocity) > 1 || letter.kickAt >= 0) {
          moving = true;
        } else {
          letter.offset = 0;
          letter.velocity = 0;
        }

        if (inIntro) {
          const n = letters.length > 1 ? i / (letters.length - 1) : 0;
          const dashed = smoothstep(0.02 + 0.2 * n, 0.2 + 0.2 * n, progress);
          const fill = clamp((progress - 0.24 - 0.28 * n) / 0.48);
          const eased = 1 - (1 - fill) ** 3;
          const top = baseline - size;
          const split = top + size * 1.3 * (1 - eased);
          ctx.save();
          ctx.beginPath();
          ctx.rect(-PAD, -PAD, width + PAD * 2, split + PAD);
          ctx.clip();
          ctx.globalAlpha = dashed;
          glyph(letter, true);
          ctx.restore();
          ctx.save();
          ctx.beginPath();
          ctx.rect(-PAD, split, width + PAD * 2, height + PAD * 2);
          ctx.clip();
          glyph(letter, false);
          ctx.restore();
          return;
        }

        const goal = hover === i ? 1 : 0;
        letter.outline = lerp(letter.outline, goal, 0.12);
        if (Math.abs(letter.outline - goal) > 0.005) moving = true;
        else letter.outline = goal;
        if (letter.outline < 1) {
          ctx.globalAlpha = 1 - letter.outline;
          glyph(letter, false);
        }
        if (letter.outline > 0) {
          ctx.globalAlpha = letter.outline;
          glyph(letter, true);
        }
        ctx.globalAlpha = 1;
      });

      const active = letters[hover];
      ctx.font = `${WEIGHT} ${size}px ${family}`;
      if (active && !inIntro && active.char.trim()) {
        const goal = measureBox(active);
        if (box.alpha < 0.02) Object.assign(box, goal);
        box.x = lerp(box.x, goal.x, 0.25);
        box.y = lerp(box.y, goal.y, 0.25);
        box.w = lerp(box.w, goal.w, 0.25);
        box.h = lerp(box.h, goal.h, 0.25);
        box.alpha = lerp(box.alpha, 1, 0.2);
        guides(box.alpha * 0.6);
        selection(active);
      } else {
        box.alpha = 0;
      }

      if (inIntro || moving || hover >= 0) schedule();
      else last = 0;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const hit = (e: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const x = e.clientX - rect.left;
      return letters.findIndex((l) => l.char.trim() && x >= l.x && x <= l.x + l.width);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hover = hit(e);
      canvas.style.cursor = hover >= 0 ? "pointer" : "";
      schedule();
    };
    const onLeave = () => {
      hover = -1;
      schedule();
    };
    const onClick = (e: PointerEvent) => {
      const index = hit(e);
      if (index < 0 || reduced) return;
      let force = -size * 9;
      letters[index].kick = force;
      letters[index].kickAt = clock;
      for (let ring = 1; ring < letters.length; ring++) {
        force *= 0.62;
        if (Math.abs(force) < 30) break;
        for (const j of [index - ring, index + ring]) {
          if (!letters[j]) continue;
          letters[j].kick = force;
          letters[j].kickAt = clock + 0.055 * ring;
        }
      }
      schedule();
    };

    const rebuild = () => {
      layout();
      schedule();
    };

    // A fonte precisa estar carregada antes de medir as letras.
    let cancelled = false;
    const observer = new ResizeObserver(rebuild);
    const family0 = getComputedStyle(root).fontFamily;
    document.fonts
      .load(`${WEIGHT} 100px ${family0}`)
      .catch(() => [])
      .then(() => {
        if (cancelled) return;
        observer.observe(root);
        rebuild();
      });

    canvas.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerup", onClick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerup", onClick);
    };
  }, [text]);

  return (
    <div ref={rootRef} className="tech-text" aria-hidden>
      <canvas ref={canvasRef} className="tech-text-canvas" />
    </div>
  );
}
