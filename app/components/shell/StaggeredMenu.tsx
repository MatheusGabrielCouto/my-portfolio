"use client";

import { AnimatePresence, motion, type Transition } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { ArrowRight, ArrowUpRight, GitHub, Globe, LinkedIn } from "../ui/Icons";
import { MenuPreview } from "./MenuPreview";

type Item = { id: string; label: string };

type Props = {
  items: Item[];
  contact: { note: string; email: string; github: string; linkedin: string; cv: string; cvLabel: string };
  currentPath: string;
  openLabel: string;
  closeLabel: string;
  languageLabel: string;
  languageCode: string;
  onLanguage: () => void;
  onNavigate: (id: string) => void;
};

const power4: Transition["ease"] = [0.16, 1, 0.3, 1];

const slide = (delay: number, duration: number) => ({
  initial: { x: "100%" },
  animate: { x: "0%", transition: { delay, duration, ease: power4 } },
  exit: { x: "100%", transition: { duration: 0.32, ease: [0.55, 0, 1, 0.45] as const } },
});

export function StaggeredMenu({
  items,
  contact,
  currentPath,
  openLabel,
  closeLabel,
  languageLabel,
  languageCode,
  onLanguage,
  onNavigate,
}: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("inicio");
  const [pointed, setPointed] = useState("inicio");
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  const toggleMenu = () => {
    if (!open) {
      // Marca a seção que está na tela no momento em que o menu abre.
      let id = currentPath.startsWith("/projetos") ? "projetos" : "inicio";
      if (currentPath === "/") {
        let best = -Infinity;
        for (const item of items) {
          const top = document.getElementById(item.id)?.getBoundingClientRect().top;
          if (top !== undefined && top <= window.innerHeight * 0.4 && top > best) {
            best = top;
            id = item.id;
          }
        }
      }
      setCurrent(id);
      setPointed(id);
    }
    setOpen(!open);
  };

  // Com o menu aberto, o Tab circula só entre o cabeçalho e o painel.
  const trapFocus = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!open || e.key !== "Tab") return;
    const nodes = [...e.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([tabindex='-1'])")];
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) last.focus();
    else if (!e.shiftKey && document.activeElement === last) first.focus();
    else return;
    e.preventDefault();
  };

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const go = (e: MouseEvent, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    close();
    onNavigate(id);
  };

  return (
    <div className="menu" data-open={open || undefined} onKeyDown={trapFocus}>
      <header className={`menu-header${scrolled ? " has-background" : ""}`}>
        <Link href="/" className="menu-logo" onClick={(e) => go(e, "inicio")}>
          <span className="menu-logo-mark">MG</span>
          <span className="menu-logo-name">matheuscouto</span>
        </Link>
        <div className="menu-actions">
          <button type="button" className="menu-language" onClick={onLanguage} aria-label={languageLabel}>
            <Globe size={22} />
            {languageCode}
          </button>
          <button
            ref={toggle}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="menu-panel"
            onClick={toggleMenu}
          >
            <span className="menu-toggle-text">
              <motion.span
                className="menu-toggle-inner"
                animate={{ y: open ? "-50%" : "0%" }}
                transition={{ duration: 0.5, ease: power4 }}
              >
                <span>{openLabel}</span>
                <span>{closeLabel}</span>
              </motion.span>
            </span>
            <motion.span
              className="menu-icon"
              aria-hidden
              animate={{ rotate: open ? 225 : 0 }}
              transition={open ? { duration: 0.8, ease: power4 } : { duration: 0.35 }}
            >
              <span />
              <span />
            </motion.span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <div key="menu" data-scroll-lock>
            <motion.button
              type="button"
              className="menu-backdrop"
              aria-label={closeLabel}
              tabIndex={-1}
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <MenuPreview
              id={pointed}
              number={String(items.findIndex((item) => item.id === pointed) + 1).padStart(2, "0")}
            />
            <motion.div className="menu-prelayer" style={{ background: "#1b1c22" }} {...slide(0, 0.5)} />
            <motion.div className="menu-prelayer" style={{ background: "#2a2c34" }} {...slide(0.07, 0.5)} />
            <motion.aside id="menu-panel" className="menu-panel" {...slide(0.15, 0.65)}>
              <ul className="menu-list">
                {items.map((item, i) => (
                  <li key={item.id}>
                    <motion.a
                      href={item.id === "inicio" ? "/" : `/#${item.id}`}
                      className="menu-item"
                      aria-current={item.id === current ? "location" : undefined}
                      onClick={(e) => go(e, item.id)}
                      onPointerEnter={() => setPointed(item.id)}
                      onFocus={() => setPointed(item.id)}
                      initial={{ x: 60, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.28 + i * 0.06, duration: 0.7, ease: power4 }}
                    >
                      <span className="menu-item-number" aria-hidden>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="menu-item-label">{item.label}</span>
                      <ArrowRight size={28} />
                    </motion.a>
                  </li>
                ))}
              </ul>
              <motion.div
                className="menu-contact"
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.62, duration: 0.6, ease: power4 }}
              >
                <p>{contact.note}</p>
                <a className="menu-email" href={`mailto:${contact.email}`}>
                  <span>{contact.email}</span>
                  <ArrowUpRight size={18} />
                </a>
                <ul>
                  <li>
                    <a href={contact.github} target="_blank" rel="noopener noreferrer">
                      <GitHub size={18} />
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                      <LinkedIn size={18} />
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href={contact.cv} download>
                      <ArrowUpRight size={18} />
                      {contact.cvLabel}
                    </a>
                  </li>
                </ul>
              </motion.div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
