"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { type MouseEvent } from "react";
import { type Project } from "../../data/portfolioData";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";
import { BrowserFrame, PhoneFrame } from "./Frames";

type DeviceStageProps = {
  projects: Project[];
  activeIndex: number;
  screenIndex?: number;
  /** Quando informado, a janela inteira vira link para o case */
  hrefFor?: (project: Project) => string;
  hoverLabel?: string;
  /** Carrega a primeira imagem sem lazy (página do projeto, acima da dobra) */
  priority?: boolean;
};

const spring = { stiffness: 110, damping: 18, mass: 0.6 };

/**
 * Palco com janela de navegador + celular sobreposto. Todas as telas ficam
 * empilhadas e só a ativa aparece (crossfade em CSS, sem piscar ao trocar),
 * o brilho ao fundo assume a cor da marca e o conjunto inclina com o mouse.
 */
export function DeviceStage({
  projects,
  activeIndex,
  screenIndex = 0,
  hrefFor,
  hoverLabel,
  priority = false,
}: DeviceStageProps) {
  const reduced = useReducedMotion();
  const active = projects[activeIndex];
  const activeScreen = active.screens[Math.min(screenIndex, active.screens.length - 1)];

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), spring);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), spring);
  const phoneX = useSpring(useTransform(mx, [-0.5, 0.5], [18, -18]), spring);
  const phoneY = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), spring);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const frame = (
    <BrowserFrame domain={activeScreen.domain}>
      {projects.map((project, pi) =>
        project.screens.map((screen, si) => {
          const visible = pi === activeIndex && si === Math.min(screenIndex, project.screens.length - 1);
          return (
            <div
              key={screen.src}
              aria-hidden={!visible}
              className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-out ${
                visible ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
              }`}
            >
              <Image
                src={screen.src}
                alt={visible ? `${project.name} — ${screen.label}` : ""}
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover object-top"
                priority={priority && pi === 0 && si === 0}
              />
            </div>
          );
        })
      )}
      {hrefFor && hoverLabel && (
        <span className="pointer-events-none absolute inset-0 hidden items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/35 md:flex">
          <span className="translate-y-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black opacity-0 shadow-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            {hoverLabel} →
          </span>
        </span>
      )}
    </BrowserFrame>
  );

  return (
    <div
      className="relative mx-auto max-w-[60rem] [perspective:1600px]"
      onMouseMove={reduced ? undefined : onMove}
      onMouseLeave={reduced ? undefined : onLeave}
    >
      {/* Brilho na cor da marca de cada projeto */}
      <div className="pointer-events-none absolute -inset-x-8 -inset-y-12 -z-10" aria-hidden>
        {projects.map((project, i) => (
          <div
            key={project.slug}
            className="absolute inset-0 transition-opacity duration-700"
            style={{
              opacity: i === activeIndex ? 1 : 0,
              background: `radial-gradient(55% 60% at 50% 50%, ${project.accent}45, transparent 72%)`,
              filter: "blur(28px)",
            }}
          />
        ))}
      </div>

      <motion.div
        className="relative"
        style={reduced ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {hrefFor ? (
          <Link href={hrefFor(active)} className="group block" aria-label={`${active.name} — ${hoverLabel}`}>
            {frame}
          </Link>
        ) : (
          frame
        )}

        <motion.div
          className="absolute -right-1 -bottom-6 w-[22%] min-w-[84px] max-w-[210px] sm:-right-8 sm:-bottom-10"
          style={reduced ? undefined : { x: phoneX, y: phoneY, translateZ: 70 }}
        >
          <PhoneFrame>
            {projects.map((project, pi) => (
              <div
                key={project.slug}
                aria-hidden={pi !== activeIndex}
                className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-out ${
                  pi === activeIndex ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
              >
                <Image
                  src={project.mobile}
                  alt={pi === activeIndex ? `${project.name} — mobile` : ""}
                  fill
                  sizes="210px"
                  className="object-cover object-top"
                />
              </div>
            ))}
          </PhoneFrame>
        </motion.div>
      </motion.div>
    </div>
  );
}
