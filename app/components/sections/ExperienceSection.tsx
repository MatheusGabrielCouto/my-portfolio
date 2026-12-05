"use client";

import { useEffect, useRef } from "react";
import { SECTION_IDS } from "../../data/portfolioData";
import { clamp, prefersReducedMotion } from "../../lib/motion";
import { ScrollReveal } from "../fx/ScrollReveal";

type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
};

export function ExperienceSection({ title, experiences }: { title: string; experiences: Experience[] }) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const bar = progressRef.current;
    if (!timeline || !bar || prefersReducedMotion()) return;
    const update = () => {
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      // De "topo entra na tela" até "fim passa pelo meio".
      const p = clamp((vh - rect.top) / (rect.height + vh / 2));
      bar.style.transform = `scaleY(${p})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id={SECTION_IDS.experience} className="portfolio-section" aria-labelledby="experience-title">
      <div className="section-inner">
      <ScrollReveal as="h2" id="experience-title" className="section-title" text={title} />
      <div ref={timelineRef} className="experience-timeline">
        <div className="timeline-track" aria-hidden>
          <div ref={progressRef} className="timeline-progress" />
        </div>
        {experiences.map((exp) => (
          <article key={`${exp.company}-${exp.role}`} className="timeline-entry">
            <div className="timeline-date">
              <span className="timeline-dot" aria-hidden />
              <time>{exp.period}</time>
            </div>
            <div className="framed-panel experience-company">
              <header>
                <p className="career-place">{exp.company}</p>
                <h3>{exp.role}</h3>
                <p className="career-location">{exp.location}</p>
              </header>
              <div>
                <ul className="experience-highlights">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <ul className="tag-list">
                  {exp.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}
