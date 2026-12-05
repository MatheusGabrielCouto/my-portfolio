import { type CSSProperties } from "react";
import { LOGOS, visibleColor } from "../../data/skillLogos";
import { SECTION_IDS, SKILL_GROUPS } from "../../data/portfolioData";
import { ScrollReveal } from "../fx/ScrollReveal";
import { CloudIcon, CodeIcon, DatabaseIcon, MobileIcon, ServerIcon, ShieldIcon } from "../ui/Icons";

const CATEGORIES = [
  {
    Icon: MobileIcon,
    color: "#61dafb",
    skills: ["React Native", "Kotlin", "Swift", "EAS Build", "CodePush"],
  },
  {
    Icon: ServerIcon,
    color: "#8cc84b",
    skills: ["Node.js", "NestJS", "Fastify", "REST APIs", "GraphQL"],
  },
  { Icon: DatabaseIcon, color: "#60a5fa", skills: ["PostgreSQL", "Prisma"] },
  { Icon: CloudIcon, color: "#f59e0b", skills: ["AWS", "Kubernetes", "GitHub Actions", "CI/CD"] },
  { Icon: ShieldIcon, color: "#34d399", skills: ["SSL Pinning", "OWASP MASVS", "WebAuthn"] },
];

type Props = {
  title: string;
  groups: Record<(typeof SKILL_GROUPS)[number]["key"], string>;
};

function Skill({ name }: { name: string }) {
  const category = CATEGORIES.find((c) => c.skills.includes(name));
  const Icon = category?.Icon ?? CodeIcon;
  const logo = LOGOS[name];
  const color = logo ? visibleColor(logo.hex) : (category?.color ?? "#a78bfa");

  return (
    <li className="cursor-target" style={{ "--skill-color": color } as CSSProperties}>
      {logo ? (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d={logo.path} />
        </svg>
      ) : (
        <Icon />
      )}
      <span>{name}</span>
    </li>
  );
}

export function SkillsSection({ title, groups }: Props) {
  return (
    <section id={SECTION_IDS.skills} className="portfolio-section skills-section" aria-labelledby="skills-title">
      <div className="section-inner">
        <ScrollReveal as="h2" id="skills-title" className="section-title" text={title} />
        <div className="skill-groups">
          {SKILL_GROUPS.map((group) => (
            <div key={group.key} className="skill-group">
              <h3>{groups[group.key]}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <Skill key={skill} name={skill} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
