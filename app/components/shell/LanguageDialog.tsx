"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLocale, type Locale } from "../../contexts/LocaleContext";
import { prefersReducedMotion } from "../../lib/motion";
import { TargetCursor } from "../fx/TargetCursor";
import { ArrowUpRight, Close } from "../ui/Icons";

const OPTIONS: { code: Locale; label: string; flag: string }[] = [
  { code: "pt", label: "Português", flag: "🇧🇷" },
  { code: "en", label: "English", flag: "🇬🇧" },
];

const PHRASES = {
  pt: ["Escolha seu idioma", "Choose your language"],
  en: ["Choose your language", "Escolha seu idioma"],
};

/** Digita, pausa, seleciona de trás para frente, apaga e troca de frase. */
function Typing({ phrases }: { phrases: string[] }) {
  const [state, setState] = useState({ text: "", selected: 0 });

  useEffect(() => {
    if (prefersReducedMotion()) {
      queueMicrotask(() => setState({ text: phrases[0], selected: 0 }));
      return;
    }
    let phrase = 0;
    let length = 0;
    let selected = 0;
    let selecting = false;
    let timer = 0;

    const step = () => {
      const current = phrases[phrase];
      let wait = 65;
      if (!selecting) {
        length += 1;
        if (length >= current.length) {
          selecting = true;
          wait = 1300;
        }
      } else if (selected < length) {
        selected += 1;
        wait = selected === length ? 220 : 20;
      } else {
        length = 0;
        selected = 0;
        selecting = false;
        phrase = (phrase + 1) % phrases.length;
        wait = 250;
      }
      setState({ text: phrases[phrase].slice(0, length), selected });
      timer = window.setTimeout(step, wait);
    };

    timer = window.setTimeout(step, 120);
    return () => window.clearTimeout(timer);
  }, [phrases]);

  const cut = state.text.length - state.selected;

  return (
    <h2 className="language-typing">
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden>
        {state.text.slice(0, cut)}
        <mark>{state.text.slice(cut)}</mark>
        <span className="language-caret" />
      </span>
    </h2>
  );
}

export function LanguageDialog({ onClose }: { onClose: () => void }) {
  const { locale, setLocale } = useLocale();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="language-dialog"
      data-scroll-lock
      aria-label={PHRASES[locale][0]}
      onClose={onClose}
    >
      <TargetCursor />
      <button type="button" className="language-close" onClick={onClose} aria-label={locale === "pt" ? "Fechar" : "Close"}>
        <Close size={22} />
      </button>
      <div className="language-picker">
        <Typing phrases={PHRASES[locale]} />
        <div className="language-options">
          {OPTIONS.map((option, i) => (
            <button
              key={option.code}
              type="button"
              lang={option.code}
              className="language-choice"
              aria-current={option.code === locale || undefined}
              style={{ "--enter-delay": `${i * 100}ms` } as CSSProperties}
              onClick={() => {
                setLocale(option.code);
                onClose();
              }}
            >
              <span className="language-index">{`0${i + 1}`}</span>
              <span className="language-flag" aria-hidden>
                {option.flag}
              </span>
              <span className="language-label">{option.label}</span>
              <span className="language-arrow">
                <ArrowUpRight />
              </span>
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
