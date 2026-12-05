"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { type ReactNode } from "react";
import { CONTACT_LINKS, SECTION_IDS, SKILL_GROUPS } from "../../data/portfolioData";
import { LOGOS } from "../../data/skillLogos";
import { usePortfolioContent } from "../../hooks/usePortfolioContent";

const ease = [0.16, 1, 0.3, 1] as const;
const LOGO_NAMES = SKILL_GROUPS.flatMap((group) => [...group.skills]).filter(
  (name) => LOGOS[name] && name !== "React Native",
);
const PHONE = CONTACT_LINKS.phone.replace(/^tel:\+(\d{2})(\d{2})(\d{5})(\d{4})$/, "+$1 $2 $3-$4");

/** Cada peça sobe em sequência quando a prévia troca. */
function Piece({ i, className, children }: { i: number; className?: string; children: ReactNode }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.045, duration: 0.55, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Amostra da seção apontada no menu, no espaço à esquerda do painel (só em telas largas). */
export function MenuPreview({ id, number }: { id: string; number: string }) {
  const { t, stats, experiences, projects } = usePortfolioContent();

  const content: Record<string, ReactNode> = {
    inicio: (
      <div className="preview-home">
        {t.hero.name.split(" ").map((word, i) => (
          <Piece key={word} i={i}>
            <strong>{word}</strong>
          </Piece>
        ))}
        <Piece i={2}>
          <p>{t.hero.role}</p>
        </Piece>
      </div>
    ),
    [SECTION_IDS.about]: (
      <div className="preview-stats">
        {stats.map((stat, i) => (
          <Piece key={stat.label} i={i}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </Piece>
        ))}
      </div>
    ),
    [SECTION_IDS.experience]: (
      <div className="preview-career">
        {experiences.map((exp, i) => (
          <Piece key={exp.company} i={i}>
            <strong>{exp.company}</strong>
            <span>{exp.period}</span>
          </Piece>
        ))}
      </div>
    ),
    [SECTION_IDS.skills]: (
      <div className="preview-skills">
        {LOGO_NAMES.map((name, i) => (
          <Piece key={name} i={i * 0.5}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d={LOGOS[name].path} />
            </svg>
          </Piece>
        ))}
      </div>
    ),
    [SECTION_IDS.projects]: (
      <div className="preview-projects">
        {projects.slice(0, 3).map((project, i) => (
          <Piece key={project.key} i={i * 2}>
            <Image src={project.screens[0].src} alt="" width={1440} height={900} sizes="600px" />
          </Piece>
        ))}
      </div>
    ),
    [SECTION_IDS.contact]: (
      <div className="preview-contact">
        <Piece i={0}>
          <strong>{t.contact.title}</strong>
        </Piece>
        <Piece i={1}>
          <p>{t.contact.subtitle}</p>
        </Piece>
        <Piece i={2}>
          <p>{PHONE}</p>
        </Piece>
      </div>
    ),
  };

  return (
    <motion.div
      className="menu-preview"
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 0.3, duration: 0.4 } }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
    >
      <AnimatePresence mode="wait">
        <motion.div key={id} className="menu-preview-slide" exit={{ opacity: 0, y: -20, transition: { duration: 0.14 } }}>
          <span className="menu-preview-number">{number}</span>
          {content[id]}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
