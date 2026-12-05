"use client";

import { useEffect, useRef, type ElementType } from "react";
import { clamp, prefersReducedMotion } from "../../lib/motion";

type Props = {
  /** Texto puro; trechos entre **asteriscos** viram <strong>. */
  text: string;
  as?: ElementType;
  className?: string;
  id?: string;
};

const BASE_OPACITY = 0.05;
const BLUR = 9;
const ROTATION = 3;

/** Texto que sai do desfoque e desentorta conforme a rolagem. */
export function ScrollReveal({ text, as: Tag = "p", className = "", id }: Props) {
  const ref = useRef<HTMLElement>(null);
  const plain = text.replaceAll("**", "");

  useEffect(() => {
    const el = ref.current;
    const inner = el?.querySelector<HTMLElement>(".scroll-reveal-text");
    if (!el || !inner || prefersReducedMotion()) return;
    let frame = 0;
    let previous = -1;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const h = Math.min(rect.height, vh);
      // Começa quando o topo entra 20% e termina com o elemento inteiro visível.
      const progress = clamp((vh - h * 0.2 - rect.top) / Math.max(1, rect.height - h * 0.2));
      const turn = clamp((vh - rect.top) / Math.max(1, rect.height));
      el.style.transform = turn < 1 ? `rotate(${(ROTATION * (1 - turn)).toFixed(3)}deg)` : "";
      if (progress === previous) return;
      previous = progress;
      // Um único filtro no bloco: desfocar palavra por palavra derruba os quadros na rolagem.
      inner.style.opacity = progress >= 1 ? "" : String(BASE_OPACITY + (1 - BASE_OPACITY) * progress);
      // Passos de meio pixel evitam redesenhar o desfoque a cada quadro.
      const blur = Math.round(BLUR * (1 - progress) * 2) / 2;
      inner.style.filter = blur > 0 ? `blur(${blur}px)` : "";
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [text]);

  return (
    <Tag ref={ref} id={id} className={`scroll-reveal ${className}`}>
      <span className="sr-only">{plain}</span>
      <span className="scroll-reveal-text" aria-hidden>
        {text.split("**").map((segment, i) =>
          i % 2 === 1 ? <strong key={i}>{segment}</strong> : <span key={i}>{segment}</span>,
        )}
      </span>
    </Tag>
  );
}
