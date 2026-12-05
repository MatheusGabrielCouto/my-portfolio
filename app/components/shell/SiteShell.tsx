"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useLocale } from "../../contexts/LocaleContext";
import { CONTACT_LINKS, SECTION_IDS } from "../../data/portfolioData";
import { usePortfolioContent } from "../../hooks/usePortfolioContent";
import { scrollToSection, scrollToY } from "../../lib/scroll";
import { AsciiBackground } from "../fx/AsciiBackground";
import { ScrollProgress } from "../fx/ScrollProgress";
import { SmoothScroll } from "../fx/SmoothScroll";
import { TargetCursor } from "../fx/TargetCursor";
import { IntroContext } from "./IntroContext";
import { LanguageDialog } from "./LanguageDialog";
import { LoadingScreen } from "./LoadingScreen";
import { StaggeredMenu } from "./StaggeredMenu";

export function SiteShell({ children }: { children: ReactNode }) {
  const { locale } = useLocale();
  const { t } = usePortfolioContent();
  const pathname = usePathname();
  const router = useRouter();
  // A tela de carregamento só aparece ao abrir o site pela página inicial.
  const [loading, setLoading] = useState(pathname === "/");
  const [language, setLanguage] = useState(false);

  const finishLoading = useCallback(() => setLoading(false), []);

  useEffect(() => {
    if (loading || pathname !== "/" || !window.location.hash) return;
    const frame = requestAnimationFrame(() => scrollToSection(window.location.hash.slice(1)));
    return () => cancelAnimationFrame(frame);
  }, [loading, pathname]);

  const navigate = useCallback(
    (id: string) => {
      if (pathname !== "/") {
        router.push(id === "inicio" ? "/" : `/#${id}`);
        return;
      }
      window.history.replaceState(null, "", id === "inicio" ? "/" : `#${id}`);
      if (id === "inicio") scrollToY(0);
      else scrollToSection(id);
    },
    [pathname, router],
  );

  const items = [
    { id: "inicio", label: t.nav.home },
    { id: SECTION_IDS.about, label: t.nav.about },
    { id: SECTION_IDS.experience, label: t.nav.experience },
    { id: SECTION_IDS.skills, label: t.nav.skills },
    { id: SECTION_IDS.projects, label: t.nav.projects },
    { id: SECTION_IDS.contact, label: t.nav.contact },
  ];

  return (
    <IntroContext.Provider value={!loading}>
      <AsciiBackground />
      {loading && <LoadingScreen label={t.nav.loading} onExit={finishLoading} />}
      <div className="portfolio-content" inert={loading}>
        <StaggeredMenu
          items={items}
          contact={{
            note: t.contact.subtitle,
            email: CONTACT_LINKS.email.replace("mailto:", ""),
            github: CONTACT_LINKS.github,
            linkedin: CONTACT_LINKS.linkedin,
            cv: CONTACT_LINKS.cvPdf,
            cvLabel: t.nav.downloadCv,
          }}
          currentPath={pathname}
          openLabel="Menu"
          closeLabel={t.nav.close}
          languageLabel={t.nav.language}
          languageCode={locale.toUpperCase()}
          onLanguage={() => setLanguage(true)}
          onNavigate={navigate}
        />
        <ScrollProgress />
        {children}
      </div>
      {language ? <LanguageDialog onClose={() => setLanguage(false)} /> : <TargetCursor />}
      <SmoothScroll />
    </IntroContext.Provider>
  );
}
