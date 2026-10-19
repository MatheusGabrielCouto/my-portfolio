"use client";

import Link from "next/link";
import { type Project } from "../../data/portfolioData";

type RailProject = Pick<Project, "slug" | "name" | "accent">;

type ProjectRailProps = {
  projects: RailProject[];
  activeIndex: number;
  label: string;
  /** Modo seletor (home): troca o projeto ativo */
  onSelect?: (index: number) => void;
  /** Modo navegação (página do projeto): cada nó vira link */
  hrefFor?: (project: RailProject) => string;
  /** Avanço automático: barra de progresso no trecho do projeto ativo */
  progress?: { paused: boolean; durationMs: number; onComplete: () => void };
};

/**
 * Trilho que liga os projetos entre si: nós conectados por uma linha, o trecho
 * já percorrido fica colorido e o trecho atual vai se preenchendo.
 */
export function ProjectRail({
  projects,
  activeIndex,
  label,
  onSelect,
  hrefFor,
  progress,
}: ProjectRailProps) {
  return (
    <nav aria-label={label}>
      <ol className="flex items-start">
        {projects.map((project, i) => {
          const active = i === activeIndex;
          const travelled = i < activeIndex;
          const isLast = i === projects.length - 1;

          const node = (
            <>
              <span
                className="relative flex h-[18px] w-[18px] items-center justify-center rounded-full border bg-background transition-all duration-500"
                style={{
                  borderColor: active || travelled ? project.accent : "var(--border-strong)",
                  boxShadow: active ? `0 0 0 4px ${project.accent}30, 0 0 24px ${project.accent}90` : "none",
                }}
              >
                <span
                  className="h-2 w-2 rounded-full transition-all duration-500"
                  style={{
                    backgroundColor: project.accent,
                    opacity: active ? 1 : travelled ? 0.7 : 0,
                    transform: active ? "scale(1)" : travelled ? "scale(0.7)" : "scale(0)",
                  }}
                />
              </span>
              <span
                className={`hidden max-w-full truncate px-1 font-mono text-[11px] transition-colors duration-300 md:block ${
                  active ? "text-foreground" : "text-(--muted) group-hover:text-foreground"
                }`}
              >
                {project.name}
              </span>
            </>
          );

          const nodeClass =
            "group relative z-10 flex min-h-[44px] w-full flex-col items-center gap-2 pt-3 pb-1 outline-none focus-visible:[&>span:first-child]:ring-2 focus-visible:[&>span:first-child]:ring-foreground/40";

          return (
            <li key={project.slug} className="relative min-w-0 flex-1">
              {!isLast && (
                <span
                  className="absolute top-[21px] left-1/2 h-px w-full overflow-hidden bg-(--border-strong)"
                  aria-hidden
                >
                  {travelled && (
                    <span
                      className="absolute inset-0 opacity-70"
                      style={{ backgroundColor: project.accent }}
                    />
                  )}
                  {active && progress && (
                    <span
                      key={`${project.slug}-${activeIndex}`}
                      className="rail-progress absolute inset-0"
                      style={
                        {
                          backgroundColor: project.accent,
                          "--rail-duration": `${progress.durationMs}ms`,
                          animationPlayState: progress.paused ? "paused" : "running",
                        } as React.CSSProperties
                      }
                      onAnimationEnd={progress.onComplete}
                    />
                  )}
                </span>
              )}
              {hrefFor ? (
                <Link
                  href={hrefFor(project)}
                  className={nodeClass}
                  aria-current={active ? "page" : undefined}
                  aria-label={project.name}
                >
                  {node}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelect?.(i)}
                  className={nodeClass}
                  aria-pressed={active}
                  aria-label={project.name}
                >
                  {node}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
