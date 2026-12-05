"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { SECTION_IDS } from "../../data/portfolioData";
import { usePortfolioContent } from "../../hooks/usePortfolioContent";
import { SweepButton } from "../fx/Buttons";
import { Footer } from "../sections/Footer";
import { ArrowRight, ArrowUpRight } from "../ui/Icons";
import { ProjectGallery } from "./ProjectGallery";

export function ProjectDetail({ slug }: { slug: string }) {
  const { t, projects } = usePortfolioContent();
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const labels = t.projects;
  const back = `/#${SECTION_IDS.projects}`;
  const sites = [
    { url: project.url, domain: project.domain },
    ...(project.secondary ? [project.secondary] : []),
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  return (
    <main>
      <article
        style={{ "--accent": project.accent } as CSSProperties}
        className={`project-detail${leaving ? " is-leaving" : ""}`}
        onAnimationEnd={(e) => {
          if (leaving && e.target === e.currentTarget) router.push(back);
        }}
      >
        <Link
          href={back}
          className="detail-back"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey) return;
            e.preventDefault();
            setLeaving(true);
          }}
        >
          ← {labels.back}
        </Link>

        <header className="case-hero">
          <div>
            <p className="case-kicker">{project.category}</p>
            <h1>{project.name}</h1>
          </div>
          <div className="case-lead">
            <p>{project.description}</p>
            <div className="case-links">
              <SweepButton href={project.url} icon={<ArrowUpRight size={22} />}>
                {labels.openSite}
              </SweepButton>
              {project.secondary && (
                <SweepButton href={project.secondary.url} icon={<ArrowUpRight size={22} />}>
                  {labels.openCustomerSite}
                </SweepButton>
              )}
            </div>
          </div>
        </header>

        <ProjectGallery
          key={slug}
          name={project.name}
          slides={project.screens}
          previousLabel={labels.previous}
          nextLabel={labels.next}
          zoomLabel={labels.zoom}
          closeLabel={t.nav.close}
        />

        <dl className="case-facts">
          <div>
            <dt>{labels.accessLabel}</dt>
            <dd>{project.accessLabel}</dd>
          </div>
          <div>
            <dt>{labels.platformLabel}</dt>
            <dd>{labels.platformValue}</dd>
          </div>
          <div>
            <dt>{labels.technologiesTitle}</dt>
            <dd>{project.tags.join(" · ")}</dd>
          </div>
          <div>
            <dt>{labels.domainLabel}</dt>
            <dd>
              {sites.map((site) => (
                <a key={site.url} href={site.url} target="_blank" rel="noopener noreferrer">
                  {site.domain}
                </a>
              ))}
            </dd>
          </div>
        </dl>

        <section className="case-features">
          <div>
            <h2>{labels.featuresTitle}</h2>
            <ol>
              {project.highlights.map((text, i) => (
                <motion.li
                  key={text}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                >
                  <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                  <p>{text}</p>
                </motion.li>
              ))}
            </ol>
          </div>
          <figure className="case-phone">
            <div>
              <Image
                src={project.mobile}
                alt={`${project.name} — ${labels.mobileLabel}`}
                width={780}
                height={1688}
                sizes="300px"
              />
            </div>
            <figcaption>{labels.mobileLabel}</figcaption>
          </figure>
        </section>

        <nav className="case-more" aria-label={labels.ecosystemTitle}>
          <Link
            href={`/projetos/${next.slug}`}
            className="case-next"
            style={{ "--accent": next.accent } as CSSProperties}
          >
            <div>
              <span>{labels.nextTitle}</span>
              <strong>{next.name}</strong>
              <em>{next.category}</em>
              <ArrowRight size={28} />
            </div>
            <Image src={next.screens[0].src} alt="" width={1440} height={900} sizes="(min-width: 721px) 640px, 100vw" />
          </Link>
          <Link href={`/projetos/${prev.slug}`} className="case-previous">
            ← {labels.prevTitle}: <strong>{prev.name}</strong>
          </Link>
        </nav>
      </article>
      <Footer />
    </main>
  );
}
