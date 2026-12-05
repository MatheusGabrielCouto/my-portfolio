"use client";

import Image from "next/image";
import { type KeyboardEvent, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Close } from "../ui/Icons";

type Slide = { src: string; label: string; domain: string };

type Props = {
  name: string;
  slides: Slide[];
  previousLabel: string;
  nextLabel: string;
  zoomLabel: string;
  closeLabel: string;
};

/** Telas dentro de um navegador que se endireita na rolagem, com miniaturas e ampliação. */
export function ProjectGallery({ name, slides, previousLabel, nextLabel, zoomLabel, closeLabel }: Props) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const dragged = useRef(false);
  const go = (to: number) => setIndex((to + slides.length) % slides.length);
  const current = slides[index];

  const { scrollY } = useScroll();
  const rotateX = useTransform(scrollY, [0, 360], [10, 0]);
  const scale = useTransform(scrollY, [0, 360], [0.95, 1]);

  const open = () => {
    // Arrastar para trocar de tela não deve abrir a ampliação.
    if (dragged.current) return;
    setZoomed(true);
    dialog.current?.showModal();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(index - 1);
    else if (e.key === "ArrowRight") go(index + 1);
    else return;
    e.preventDefault();
  };

  const arrows = (
    <>
      <button
        type="button"
        className="case-arrow is-previous"
        onClick={(e) => {
          e.stopPropagation();
          go(index - 1);
        }}
        aria-label={previousLabel}
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        className="case-arrow is-next"
        onClick={(e) => {
          e.stopPropagation();
          go(index + 1);
        }}
        aria-label={nextLabel}
      >
        <ChevronRight size={22} />
      </button>
    </>
  );

  return (
    <section className="case-gallery" aria-label={name} onKeyDown={onKeyDown}>
      <motion.div className="case-stage" style={{ rotateX, scale, transformPerspective: 1600, originX: 0.5, originY: 0 }}>
        <div className="case-window">
          <div className="project-browser-bar">
            <i />
            <i />
            <i />
            <span>{current.domain}</span>
          </div>
          <div className="case-viewport">
            <motion.div
              className="case-track"
              initial={false}
              animate={{ x: `-${index * 100}%` }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              onPointerDown={() => (dragged.current = false)}
              onPanStart={() => (dragged.current = true)}
              onPanEnd={(_, info) => {
                if (Math.abs(info.offset.x) < 50) return;
                go(index + (info.offset.x < 0 ? 1 : -1));
              }}
            >
              {slides.map((slide, i) => (
                <div key={slide.src} className="case-slide" aria-hidden={i !== index}>
                  <button
                    type="button"
                    onClick={open}
                    tabIndex={i === index ? 0 : -1}
                    aria-label={`${zoomLabel}: ${slide.label}`}
                  >
                    <Image
                      src={slide.src}
                      alt={`${name} — ${slide.label}`}
                      fill
                      sizes="(min-width: 1230px) 1180px, 100vw"
                      priority={i === 0}
                      draggable={false}
                    />
                  </button>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
        {arrows}
      </motion.div>

      <ul className="case-thumbs">
        {slides.map((slide, i) => (
          <li key={slide.src}>
            <button type="button" aria-current={i === index || undefined} onClick={() => go(i)}>
              <Image src={slide.src} alt="" width={1440} height={900} sizes="240px" />
              <span>{slide.label}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="case-zoom"
        aria-label={`${name} — ${current.label}`}
        data-scroll-lock={zoomed || undefined}
        onClose={() => setZoomed(false)}
        onClick={() => dialog.current?.close()}
      >
        {zoomed && (
          <>
            <Image src={current.src} alt={`${name} — ${current.label}`} width={1440} height={900} sizes="100vw" />
            <p aria-live="polite">
              {current.label} · {index + 1} / {slides.length}
            </p>
            {arrows}
            <button type="button" className="case-close" aria-label={closeLabel} autoFocus>
              <Close size={22} />
            </button>
          </>
        )}
      </dialog>
    </section>
  );
}
