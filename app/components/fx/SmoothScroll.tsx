"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "../../lib/motion";
import { cancelScroll } from "../../lib/scroll";

/** Suaviza a roda do mouse com interpolação; toque e teclado seguem nativos. */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let target = window.scrollY;
    let frame = 0;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const tick = () => {
      const y = window.scrollY;
      const next = Math.abs(target - y) < 1 ? target : y + (target - y) * 0.09;
      window.scrollTo({ top: next, behavior: "instant" });
      // Para quando chega ou quando o navegador arredonda e a posição não anda.
      frame = next === target || window.scrollY === y ? 0 : requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || !e.deltaY) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (document.querySelector("[data-scroll-lock]")) return;
      e.preventDefault();
      cancelScroll();
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const from = frame ? target : window.scrollY;
      target = Math.max(0, Math.min(max, from + delta));
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const interrupt = () => {
      stop();
      cancelScroll();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointerdown", interrupt);
    window.addEventListener("keydown", interrupt);
    window.addEventListener("popstate", interrupt);
    return () => {
      interrupt();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerdown", interrupt);
      window.removeEventListener("keydown", interrupt);
      window.removeEventListener("popstate", interrupt);
    };
  }, []);

  return null;
}
