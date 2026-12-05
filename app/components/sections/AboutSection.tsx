import { SECTION_IDS } from "../../data/portfolioData";
import { CountUp } from "../fx/CountUp";
import { ScrollReveal } from "../fx/ScrollReveal";

type Props = {
  title: string;
  paragraphs: readonly string[];
  stats: { value: string; label: string }[];
};

export function AboutSection({ title, paragraphs, stats }: Props) {
  const [intro, ...rest] = paragraphs;

  return (
    <section id={SECTION_IDS.about} className="portfolio-section" aria-labelledby="about-title">
      <div className="section-inner">
        <ScrollReveal as="h2" id="about-title" className="section-title" text={title} />
        <div className="framed-panel about-panel">
          <ScrollReveal className="about-intro" text={intro} />
          {rest.map((paragraph) => (
            <ScrollReveal key={paragraph} className="about-text" text={paragraph} />
          ))}
        </div>
        <dl className="about-stats">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>
                <CountUp value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
