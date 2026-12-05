import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type PointerEvent } from "react";
import { type Project, SECTION_IDS } from "../../data/portfolioData";
import { ScrollReveal } from "../fx/ScrollReveal";
import { ArrowUpRight } from "../ui/Icons";

type Props = { title: string; viewLabel: string; projects: Project[] };

/** Guarda a posição do mouse em variáveis CSS: inclina o palco e move o brilho. */
function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;
  card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
  card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  card.style.setProperty("--tx", (x - 0.5).toFixed(3));
  card.style.setProperty("--ty", (y - 0.5).toFixed(3));
}

function settle(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--tx", "0");
  e.currentTarget.style.setProperty("--ty", "0");
}

/** Cartões que se empilham na rolagem, cada um iluminado pela cor do produto. */
export function ProjectsSection({ title, viewLabel, projects }: Props) {
  return (
    <section id={SECTION_IDS.projects} className="portfolio-section projects-section" aria-labelledby="projects-title">
      <div className="section-inner">
        <ScrollReveal as="h2" id="projects-title" className="section-title" text={title} />
        <ul className="project-stack">
          {projects.map((project, i) => (
            <li key={project.key} style={{ "--accent": project.accent, "--i": i } as CSSProperties}>
              <Link
                href={`/projetos/${project.slug}`}
                className="project-card"
                onPointerMove={tilt}
                onPointerLeave={settle}
              >
                <div className="project-info">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="tag-list">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <span className="project-open">
                    <span className="project-open-mark" aria-hidden>
                      <ArrowUpRight />
                    </span>
                    {viewLabel}
                  </span>
                </div>
                <div className="project-stage">
                  <div className="project-browser">
                    <div className="project-browser-bar" aria-hidden>
                      <i />
                      <i />
                      <i />
                      <span>{project.domain}</span>
                    </div>
                    <Image
                      src={project.screens[0].src}
                      alt=""
                      width={1440}
                      height={900}
                      sizes="(min-width: 960px) 640px, 100vw"
                    />
                  </div>
                  <div className="project-phone">
                    <Image src={project.mobile} alt="" width={780} height={1688} sizes="160px" />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
