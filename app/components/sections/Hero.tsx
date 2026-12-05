"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { CONTACT_LINKS, type Project } from "../../data/portfolioData";
import { prefersReducedMotion } from "../../lib/motion";
import { HoverButton, SweepButton } from "../fx/Buttons";
import { ScrambleText } from "../fx/ScrambleText";
import { TechTitle } from "../fx/TechTitle";
import { useIntroReady } from "../shell/IntroContext";
import { GitHub, LinkedIn } from "../ui/Icons";

type Props = {
  name: string;
  role: string;
  summary: string;
  liveLabel: string;
  projects: Project[];
  downloadLabel: string;
};

export function Hero({ name, role, summary, liveLabel, projects, downloadLabel }: Props) {
  const ready = useIntroReady();
  const [roleStarted, setRoleStarted] = useState(false);
  const [actions, setActions] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const startRole = useCallback(() => setRoleStarted(true), []);

  useEffect(() => {
    if (!ready) return;
    // Sem animação de entrada (movimento reduzido) o título não avisa o meio.
    if (prefersReducedMotion()) queueMicrotask(startRole);
  }, [ready, startRole]);

  useEffect(() => {
    if (!roleStarted) return;
    const timer = window.setTimeout(() => setActions(true), 900);
    return () => window.clearTimeout(timer);
  }, [roleStarted]);

  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-title">
          <h1 id="home-title" className="sr-only">
            {name}
          </h1>
          {ready && <TechTitle text={name} intro onIntroMidpoint={startRole} />}
        </div>
        <p className="home-role">
          <ScrambleText text={role} start={roleStarted} />
        </p>
        <p className={`home-summary${actions ? " is-visible" : ""}`}>{summary}</p>
        <div className={`home-actions${actions ? " is-visible" : ""}`} inert={!actions}>
          <HoverButton className="home-cv-button" href={CONTACT_LINKS.cvPdf} text={downloadLabel} download />
          <span className="home-actions-divider" aria-hidden />
          <SweepButton href={CONTACT_LINKS.github} icon={<GitHub size={22} />}>
            GitHub
          </SweepButton>
          <SweepButton href={CONTACT_LINKS.linkedin} icon={<LinkedIn size={22} />}>
            LinkedIn
          </SweepButton>
        </div>
      </section>
      <nav className={`home-live${actions ? " is-visible" : ""}`} aria-label={liveLabel} inert={!actions}>
        <h2>{liveLabel}</h2>
        <ul>
          {projects.map((project) => (
            <li key={project.key} style={{ "--accent": project.accent } as CSSProperties}>
              <Link href={`/projetos/${project.slug}`}>{project.name}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className={`home-footer${actions && atTop ? " is-visible" : ""}`} aria-hidden>
        <span className="home-scroll-chevron" />
      </div>
    </div>
  );
}
