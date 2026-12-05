"use client";

import { AnimatePresence, motion, type Transition } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { Globe } from "../ui/Icons";

type Item = { id: string; label: string };

type Props = {
  items: Item[];
  socials: { label: string; href: string }[];
  socialTitle: string;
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
  socials,
  socialTitle,
  openLabel,
  closeLabel,
  languageLabel,
  languageCode,
  onLanguage,
  onNavigate,
}: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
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
    <div className="menu" data-open={open || undefined}>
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
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="menu-panel"
            onClick={() => setOpen((v) => !v)}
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
            <motion.div className="menu-prelayer" style={{ background: "#555" }} {...slide(0, 0.5)} />
            <motion.div className="menu-prelayer" style={{ background: "#999" }} {...slide(0.07, 0.5)} />
            <motion.aside id="menu-panel" className="menu-panel" {...slide(0.15, 0.65)}>
              <ul className="menu-list">
                {items.map((item, i) => (
                  <li key={item.id}>
                    <motion.a
                      href={item.id === "inicio" ? "/" : `/#${item.id}`}
                      className="menu-item"
                      onClick={(e) => go(e, item.id)}
                      initial={{ y: "140%", rotate: 10 }}
                      animate={{ y: "0%", rotate: 0 }}
                      transition={{ delay: 0.25 + i * 0.1, duration: 1, ease: power4 }}
                    >
                      {item.label}
                      <motion.sup
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.35 + i * 0.08, duration: 0.6 }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </motion.sup>
                    </motion.a>
                  </li>
                ))}
              </ul>
              <div className="menu-socials">
                <motion.h3 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.41, duration: 0.5 }}>
                  {socialTitle}
                </motion.h3>
                <ul>
                  {socials.map((social, i) => (
                    <motion.li
                      key={social.label}
                      initial={{ y: 25, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.45 + i * 0.08, duration: 0.55 }}
                    >
                      <a href={social.href} target="_blank" rel="noopener noreferrer">
                        {social.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
