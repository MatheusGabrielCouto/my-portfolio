"use client";

import { useRef, useState } from "react";
import { CONTACT_LINKS, SECTION_IDS } from "../../data/portfolioData";
import { usePortfolioContent } from "../../hooks/usePortfolioContent";
import { scrollToSection } from "../../lib/scroll";
import { HalftoneWordmark } from "../fx/HalftoneWordmark";
import { ArrowUpRight, Check, Copy, GitHub, LinkedIn, Phone } from "../ui/Icons";

const EMAIL = CONTACT_LINKS.email.replace("mailto:", "");
const PHONE = CONTACT_LINKS.phone
  .replace("tel:", "")
  .replace(/^(\+\d{2})(\d{2})(\d{5})(\d{4})$/, "$1 $2 $3-$4");
const handle = (url: string) => url.split("/").filter(Boolean).pop() ?? url;

export function Footer() {
  const { t } = usePortfolioContent();
  const ref = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.setTimeout(() => setStatus("idle"), 2400);
  };

  const sections = [
    { id: SECTION_IDS.about, label: t.nav.about },
    { id: SECTION_IDS.experience, label: t.nav.experience },
    { id: SECTION_IDS.skills, label: t.nav.skills },
    { id: SECTION_IDS.projects, label: t.nav.projects },
  ];

  return (
    <footer id={SECTION_IDS.contact} ref={ref} className="site-footer">
      <HalftoneWordmark word="matheus" hostRef={ref} />
      <div className="footer-top">
        <section className="footer-contact" aria-labelledby="contact-title">
          <h2 id="contact-title">{t.contact.title}</h2>
          <p>{t.contact.subtitle}</p>
          <div className="footer-email-actions">
            <a className="footer-email" href={CONTACT_LINKS.email}>
              {EMAIL}
              <ArrowUpRight size={16} />
            </a>
            <button type="button" className="footer-copy" onClick={copy} aria-label={t.contact.copy}>
              {status === "copied" ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
          <span className="footer-copy-status" aria-live="polite">
            {status === "copied" ? t.contact.copied : status === "failed" ? t.contact.copyFailed : ""}
          </span>
        </section>
        <nav className="footer-col" aria-label={t.contact.navigation}>
          <h3>{t.contact.navigation}</h3>
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`/#${section.id}`}
                  onClick={(e) => {
                    if (!document.getElementById(section.id)) return;
                    e.preventDefault();
                    scrollToSection(section.id);
                  }}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-col footer-social">
          <h3>{t.nav.socials}</h3>
          <ul>
            <li>
              <a href={CONTACT_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedIn size={22} />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={CONTACT_LINKS.github} target="_blank" rel="noopener noreferrer">
                <GitHub size={22} />
                {handle(CONTACT_LINKS.github)}
              </a>
            </li>
            <li>
              <a href={CONTACT_LINKS.phone}>
                <Phone size={22} />
                {PHONE}
              </a>
            </li>
            <li>
              <a href={CONTACT_LINKS.cvPdf} download>
                <ArrowUpRight size={22} />
                {t.contact.downloadCvPdf}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="footer-rule">
        © {new Date().getFullYear()} {t.footer}
      </p>
    </footer>
  );
}
