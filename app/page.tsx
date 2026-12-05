"use client";

import { Marquee } from "./components/fx/Marquee";
import { AboutSection } from "./components/sections/AboutSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { Footer } from "./components/sections/Footer";
import { Hero } from "./components/sections/Hero";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { SkillsSection } from "./components/sections/SkillsSection";
import { usePortfolioContent } from "./hooks/usePortfolioContent";

export default function Home() {
  const { t, stats, experiences, projects } = usePortfolioContent();

  return (
    <main id="inicio">
      <Hero
        name={t.hero.name}
        role={t.hero.role}
        summary={t.hero.summary}
        liveLabel={t.hero.live}
        projects={projects}
        downloadLabel={t.nav.downloadCv}
      />
      <Marquee projects={projects} />
      <AboutSection title={t.about.title} paragraphs={[t.about.p1, t.about.p2]} stats={stats} />
      <ExperienceSection title={t.experience.title} experiences={experiences} />
      <SkillsSection title={t.skills.title} groups={t.skills.groups} />
      <ProjectsSection title={t.projects.title} viewLabel={t.projects.viewCase} projects={projects} />
      <Footer />
    </main>
  );
}
