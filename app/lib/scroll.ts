import { prefersReducedMotion } from "./motion";

let frame = 0;

export function cancelScroll() {
  cancelAnimationFrame(frame);
  frame = 0;
}

/** Rolagem animada com ease-out cúbico, usada pela navegação interna. */
export function scrollToY(target: number, duration = 1100) {
  cancelScroll();
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const end = Math.max(0, Math.min(max, target));
  if (prefersReducedMotion()) {
    window.scrollTo({ top: end, behavior: "instant" });
    return;
  }
  const start = window.scrollY;
  const startedAt = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - startedAt) / duration);
    window.scrollTo({ top: start + (end - start) * (1 - (1 - p) ** 3), behavior: "instant" });
    frame = p < 1 ? requestAnimationFrame(step) : 0;
  };
  frame = requestAnimationFrame(step);
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  scrollToY(el.getBoundingClientRect().top + window.scrollY);
}
