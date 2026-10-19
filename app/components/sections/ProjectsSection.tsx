"use client";

import Link from "next/link";
import { useRef, useState, useCallback } from "react";
import { useInView } from "framer-motion";
import { AnimatedSection } from "../AnimatedSection";
import { SectionHeader } from "../ui/SectionHeader";
import { Button, buttonClassName } from "../ui/Button";
import { DeviceStage } from "../projects/DeviceStage";
import { ProjectRail } from "../projects/ProjectRail";
import { SECTION_IDS, type Project } from "../../data/portfolioData";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

const AUTOPLAY_MS = 7000;

type ProjectsSectionProps = {
  label: string;
  title: string;
  subtitle: string;
  railLabel: string;
  openSiteLabel: string;
  viewCaseLabel: string;
  projects: Project[];
};

export function ProjectsSection({
  label,
  title,
  subtitle,
  railLabel,
  openSiteLabel,
  viewCaseLabel,
  projects,
}: ProjectsSectionProps) {
  const [active, setActive] = useState(0);
  const [screen, setScreen] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px -15% 0px" });
  const reduced = useReducedMotion();

  const select = useCallback((index: number) => {
    setActive(index);
    setScreen(0);
  }, []);
  const next = useCallback(
    () => select((active + 1) % projects.length),
    [active, projects.length, select]
  );

  const current = projects[active];
  const autoplay = !reduced && inView;

  return (
    <section
      id={SECTION_IDS.projects}
      className="overflow-x-clip border-t border-(--border) px-4 py-16 sm:px-6 sm:py-20 lg:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <AnimatedSection>
          <SectionHeader label={label} title={title} />
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-(--muted) sm:mt-4 sm:text-[15px]">
            {subtitle}
          </p>
        </AnimatedSection>
      </div>

      <div
        ref={ref}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <AnimatedSection delay={0.1} className="mx-auto mt-8 max-w-4xl sm:mt-12">
          <ProjectRail
            projects={projects}
            activeIndex={active}
            label={railLabel}
            onSelect={select}
            progress={
              autoplay
                ? { paused, durationMs: AUTOPLAY_MS, onComplete: next }
                : undefined
            }
          />
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="mt-8 sm:mt-10">
          <DeviceStage
            projects={projects}
            activeIndex={active}
            screenIndex={screen}
            hrefFor={(p) => `/projetos/${p.slug}`}
            hoverLabel={viewCaseLabel}
          />
        </AnimatedSection>

        {/* Troca de tela dentro do mesmo projeto */}
        <div className="mt-10 flex h-9 items-center justify-center gap-2 sm:mt-14">
          {current.screens.length > 1 &&
            current.screens.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setScreen(i)}
                aria-pressed={screen === i}
                className={`min-h-[36px] rounded-full border px-3.5 font-mono text-[11px] transition-colors ${
                  screen === i
                    ? "border-(--border-strong) bg-(--hover-bg) text-foreground"
                    : "border-(--border) text-(--muted) hover:text-foreground"
                }`}
              >
                {s.label}
              </button>
            ))}
        </div>

        {/* Todos os textos empilhados na mesma célula: a altura é a do maior, sem pulo */}
        <div className="mx-auto mt-6 grid max-w-[60rem] sm:mt-8">
          {projects.map((project, i) => {
            const isActive = i === active;
            return (
              <div
                key={project.slug}
                aria-hidden={!isActive}
                inert={!isActive}
                className={`grid gap-6 [grid-area:1/1] transition-all duration-500 md:grid-cols-[1fr_auto] md:gap-14 ${
                  isActive ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
                }`}
              >
                <div className="max-w-xl">
                  <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-(--muted) sm:text-xs">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: project.accent, boxShadow: `0 0 10px ${project.accent}` }}
                    />
                    {project.category}
                    <span className="text-foreground/30">
                      {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                    </span>
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-(--muted) sm:text-[15px]">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-col gap-5 md:items-end">
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 md:justify-end">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-(--border) bg-(--card-bg) px-2.5 py-1 font-mono text-xs text-(--muted)"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    <Link href={`/projetos/${project.slug}`} className={buttonClassName("primary")}>
                      {viewCaseLabel}
                    </Link>
                    <Button href={project.url} target="_blank" rel="noopener noreferrer">
                      {openSiteLabel} ↗
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
