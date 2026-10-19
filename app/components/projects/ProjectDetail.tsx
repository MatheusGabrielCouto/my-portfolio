"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type ReactNode } from "react";
import { AnimatedBackground } from "../AnimatedBackground";
import { AnimatedSection } from "../AnimatedSection";
import { LocaleSwitcher } from "../LocaleSwitcher";
import { ThemeToggle } from "../ThemeToggle";
import { Footer } from "../sections/Footer";
import { Button, buttonClassName } from "../ui/Button";
import { GradientText } from "../ui/GradientText";
import { SectionHeader } from "../ui/SectionHeader";
import { usePortfolioContent } from "../../hooks/usePortfolioContent";
import { type Project } from "../../data/portfolioData";
import { DeviceStage } from "./DeviceStage";
import { BrowserFrame } from "./Frames";
import { ProjectRail } from "./ProjectRail";

const projectHref = (p: { slug: string }) => `/projetos/${p.slug}`;

export function ProjectDetail({ slug }: { slug: string }) {
  const { t, projects } = usePortfolioContent();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const labels = t.projects;
  const gallery = project.screens.slice(1);

  return (
    <div
      className="min-h-screen bg-background"
      style={{ "--project-accent": project.accent } as CSSProperties}
    >
      <AnimatedBackground />

      <div className="page-content">
        <header className="fixed top-0 right-0 left-0 z-50 border-b border-(--border) bg-background/90 backdrop-blur-xl">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
            <Link
              href="/#projetos"
              className="group flex min-h-[44px] items-center gap-2 text-sm text-(--muted) transition-colors hover:text-foreground"
            >
              <span className="transition-transform group-hover:-translate-x-0.5" aria-hidden>
                ←
              </span>
              <span className="hidden sm:inline">{labels.back}</span>
              <span className="font-semibold text-foreground sm:hidden">MG</span>
            </Link>
            <div className="flex items-center gap-2">
              <LocaleSwitcher />
              <ThemeToggle />
            </div>
          </nav>
        </header>

        <main className="relative overflow-x-clip">
          {/* Abertura */}
          <section className="px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-24 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <AnimatedSection>
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-(--muted) sm:text-xs">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-(--project-accent)"
                    style={{ boxShadow: "0 0 12px var(--project-accent)" }}
                  />
                  {project.category}
                  <span className="text-foreground/30">
                    {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </span>
                </p>
                <h1 className="mt-4 text-4xl leading-tight font-bold tracking-tight sm:text-6xl md:text-7xl">
                  <GradientText>{project.name}</GradientText>
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-(--muted) sm:mt-6 sm:text-lg">
                  {project.description}
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-(--border) bg-(--border) sm:mt-12 sm:grid-cols-3">
                  <Meta
                    term={labels.domainLabel}
                    value={
                      project.secondary ? (
                        <>
                          {project.domain}
                          <br />
                          {project.secondary.domain}
                        </>
                      ) : (
                        project.domain
                      )
                    }
                    mono
                  />
                  <Meta term={labels.accessLabel} value={project.accessLabel} />
                  <Meta term={labels.platformLabel} value={labels.platformValue} />
                </dl>
                <div className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
                  <Button
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                  >
                    {labels.openSite} ↗
                  </Button>
                  {project.secondary && (
                    <Button
                      href={project.secondary.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {labels.openCustomerSite} ↗
                    </Button>
                  )}
                  <Link href="/#projetos" className={buttonClassName("secondary")}>
                    {labels.back}
                  </Link>
                </div>
              </AnimatedSection>
            </div>
          </section>

          {/* Palco com navegador + celular */}
          <section className="px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
            <AnimatedSection delay={0.15}>
              <DeviceStage projects={[project]} activeIndex={0} priority />
            </AnimatedSection>
          </section>

          {/* O que ele faz */}
          <section className="border-t border-(--border) px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-4xl">
              <AnimatedSection>
                <SectionHeader label={project.name} title={labels.featuresTitle} />
              </AnimatedSection>
              <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6">
                {project.highlights.map((text, i) => (
                  <AnimatedSection key={text} delay={(i % 2) * 0.1}>
                    <article className="h-full rounded-xl border border-(--border) bg-(--card-bg) p-5 transition-colors hover:border-(--project-accent)/50 hover:bg-(--card-hover) sm:p-6">
                      <span className="font-mono text-xs text-(--project-accent)">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-[15px]">
                        {text}
                      </p>
                    </article>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </section>

          {/* Mais telas */}
          {gallery.length > 0 && (
            <section className="border-t border-(--border) px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
              <div className="mx-auto max-w-4xl">
                <AnimatedSection>
                  <SectionHeader label={project.name} title={labels.galleryTitle} />
                </AnimatedSection>
              </div>
              <div className="mx-auto mt-10 max-w-5xl space-y-12 sm:mt-14 sm:space-y-20">
                {gallery.map((screen) => (
                  <AnimatedSection key={screen.src}>
                    <BrowserFrame domain={screen.domain}>
                      <Image
                        src={screen.src}
                        alt={`${project.name} — ${screen.label}`}
                        fill
                        sizes="(min-width: 1024px) 1024px, 100vw"
                        className="object-cover object-top"
                      />
                    </BrowserFrame>
                    <p className="mt-4 text-center font-mono text-xs text-(--muted)">
                      {labels.screenLabel} · {screen.label}
                    </p>
                  </AnimatedSection>
                ))}
              </div>
            </section>
          )}

          {/* Interligação entre projetos */}
          <section className="border-t border-(--border) px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-4xl">
              <AnimatedSection>
                <SectionHeader label={labels.label} title={labels.ecosystemTitle} />
              </AnimatedSection>
              <AnimatedSection delay={0.1} className="mt-8 sm:mt-10">
                <ProjectRail
                  projects={projects}
                  activeIndex={index}
                  label={labels.ecosystemTitle}
                  hrefFor={projectHref}
                />
              </AnimatedSection>
              <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6">
                <NeighbourCard project={prev} direction="prev" label={labels.prevTitle} />
                <NeighbourCard project={next} direction="next" label={labels.nextTitle} />
              </div>
            </div>
          </section>

          <Footer text={t.footer} />
        </main>
      </div>
    </div>
  );
}

function Meta({ term, value, mono = false }: { term: string; value: ReactNode; mono?: boolean }) {
  return (
    <div className="bg-background px-4 py-4 sm:px-5">
      <dt className="font-mono text-[10px] uppercase tracking-widest text-(--muted)">{term}</dt>
      <dd
        className={`mt-1.5 break-words text-foreground ${
          mono ? "font-mono text-xs sm:text-[13px]" : "text-sm sm:text-[15px]"
        }`}
      >
        {value}
      </dd>
    </div>
  );
}

function NeighbourCard({
  project,
  direction,
  label,
}: {
  project: Project;
  direction: "prev" | "next";
  label: string;
}) {
  return (
    <AnimatedSection>
      <Link
        href={projectHref(project)}
        className="group relative block h-full overflow-hidden rounded-xl border border-(--border) bg-(--card-bg) transition-colors hover:bg-(--card-hover)"
        style={{ "--hover-accent": project.accent } as CSSProperties}
      >
        <div className="relative aspect-[16/8] overflow-hidden">
          <Image
            src={project.screens[0].src}
            alt=""
            fill
            sizes="(min-width: 640px) 400px, 100vw"
            className="object-cover object-top opacity-80 transition-all duration-500 group-hover:scale-[1.04] group-hover:opacity-100"
          />
          <span
            className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent"
            aria-hidden
          />
        </div>
        <div className="relative flex items-center justify-between gap-4 px-5 pt-1 pb-5">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-widest text-(--muted)">
              {direction === "prev" ? "← " : ""}
              {label}
              {direction === "next" ? " →" : ""}
            </p>
            <p className="mt-1.5 flex items-center gap-2 truncate text-lg font-semibold text-foreground">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: project.accent, boxShadow: `0 0 10px ${project.accent}` }}
              />
              {project.name}
            </p>
          </div>
        </div>
      </Link>
    </AnimatedSection>
  );
}
