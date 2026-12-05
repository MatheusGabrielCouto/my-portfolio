"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/motion";

/** Conta de zero até o número quando entra na tela; mantém o sufixo ("k+"). */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\d+)(.*)$/);
    if (!el || !match || prefersReducedMotion()) return;
    const target = Number(match[1]);
    const suffix = match[2];
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, Math.max(0, (now - start) / 1600));
          el.textContent = `${Math.round(target * (1 - (1 - p) ** 3))}${suffix}`;
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} className="count-up" aria-hidden>
        {value}
      </span>
    </>
  );
}
