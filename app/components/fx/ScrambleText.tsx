"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/motion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+";
const TICK = 60;
const RADIUS = 100;

const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

/** Decifra o texto letra a letra e volta a embaralhar perto do cursor. */
export function ScrambleText({ text, start }: { text: string; start: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-letter]"));
    const reduced = prefersReducedMotion();
    const heat = letters.map(() => 0);
    let revealed = start ? 0 : -1;
    let pointer: { x: number; y: number } | null = null;
    let timer = 0;

    if (reduced) {
      revealed = letters.length;
    }

    const paint = () => {
      let busy = revealed >= 0 && revealed < letters.length;
      letters.forEach((el, i) => {
        const original = el.dataset.letter ?? "";
        if (pointer && !reduced) {
          const r = el.getBoundingClientRect();
          const d = Math.hypot(r.left + r.width / 2 - pointer.x, r.top + r.height / 2 - pointer.y);
          heat[i] = Math.max(heat[i] - 0.1, d < RADIUS ? 1 - d / RADIUS : 0);
        } else {
          heat[i] = Math.max(0, heat[i] - 0.1);
        }
        if (heat[i] > 0) busy = true;

        const hidden = i >= revealed;
        const scrambled = hidden || Math.random() < heat[i] * 2;
        const glyph = el.lastElementChild as HTMLElement;
        glyph.textContent = scrambled && original.trim() ? randomChar() : original;
        el.style.opacity = revealed < 0 ? "0" : hidden ? "0.16" : String(1 - heat[i] * 0.6);
      });

      if (revealed >= 0 && revealed < letters.length) revealed += 1;
      if (!busy && !pointer) {
        window.clearInterval(timer);
        timer = 0;
      }
    };

    const run = () => {
      if (!timer) timer = window.setInterval(paint, TICK);
    };

    const onMove = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      run();
    };
    const onLeave = () => {
      pointer = null;
      run();
    };

    paint();
    if (start && !reduced) run();
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      window.clearInterval(timer);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [text, start]);

  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((word, w, words) => (
          <span key={`${text}-${w}`}>
            <span className="scramble-word">
              {Array.from(word).map((letter, i) => (
                <span key={i} className="scramble-letter" data-letter={letter}>
                  <span className="scramble-sizer">{letter}</span>
                  <span className="scramble-glyph">{letter}</span>
                </span>
              ))}
            </span>
            {w < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  );
}
