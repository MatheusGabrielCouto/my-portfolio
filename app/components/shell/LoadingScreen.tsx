"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../../lib/motion";

const WAVE =
  "M0 36.5C67 36.5 99 15.5 160 15.5S250 36.5 300 36.5 397 7 458 7 540 36.5 600 36.5 699 15.5 760 15.5 850 36.5 900 36.5 997 7 1058 7 1140 36.5 1200 36.5V800H0Z";

type Phase = "waiting" | "complete" | "leaving";

/** A marca enche como um copo d'água e a tela sobe revelando o site. */
export function LoadingScreen({ label, onExit }: { label: string; onExit: () => void }) {
  const [phase, setPhase] = useState<Phase>("waiting");

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    const minimum = new Promise((resolve) => timers.push(window.setTimeout(resolve, 900)));
    const failsafe = new Promise((resolve) => timers.push(window.setTimeout(resolve, 8000)));

    Promise.race([Promise.all([minimum, document.fonts.ready]), failsafe]).then(() => {
      if (cancelled) return;
      if (prefersReducedMotion()) {
        onExit();
        return;
      }
      setPhase("complete");
      timers.push(window.setTimeout(() => setPhase("leaving"), 220));
    });

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [onExit]);

  return (
    <div
      role="status"
      data-scroll-lock
      className={`loading-screen${phase !== "waiting" ? " is-complete" : ""}${phase === "leaving" ? " is-leaving" : ""}`}
      onAnimationEnd={(e) => {
        if (phase === "leaving" && e.target === e.currentTarget) onExit();
      }}
    >
      <svg viewBox="0 0 530 500" width="150" height="142" aria-hidden>
        <defs>
          <clipPath id="loader-mark">
            <text x="265" y="370" textAnchor="middle" className="loading-mark">
              MG
            </text>
          </clipPath>
        </defs>
        <text x="265" y="370" textAnchor="middle" className="loading-mark" fill="#292b30">
          MG
        </text>
        <g clipPath="url(#loader-mark)">
          <g className="loading-wave-rise">
            <path className="loading-wave loading-wave-back" d={WAVE} fill="#f2f0ea" opacity="0.4" />
          </g>
          <g className="loading-wave-rise">
            <path className="loading-wave" d={WAVE} fill="#f2f0ea" />
          </g>
        </g>
      </svg>
      <span>{label}</span>
    </div>
  );
}
