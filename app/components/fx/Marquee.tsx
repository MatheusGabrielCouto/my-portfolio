import { type Project, SKILL_GROUPS } from "../../data/portfolioData";
import { LOGOS } from "../../data/skillLogos";

const TECH = SKILL_GROUPS.flatMap((group) => [...group.skills]).filter((name) => LOGOS[name]);

/** Duas faixas cruzadas: tecnologias para um lado, produtos para o outro. */
export function Marquee({ projects }: { projects: Project[] }) {
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-band is-products">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy}>
              {[...projects, ...projects].map((project, i) => (
                <li key={`${project.key}-${i}`}>
                  <i />
                  {project.name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="marquee-band is-tech">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy}>
              {TECH.map((name) => (
                <li key={name}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d={LOGOS[name].path} />
                  </svg>
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
