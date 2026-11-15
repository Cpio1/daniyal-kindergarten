"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "./LanguageProvider";
import { SITE } from "@/lib/site";
import type { Photo } from "@/lib/media";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";
import { Cloud, Star, Wave } from "./Decor";
import { ChevronIcon, CloseIcon, ImageIcon, InstagramIcon } from "./Icons";

const INITIAL = 6;

export function Gallery({ images }: { images: Photo[] }) {
  const { t } = useLang();
  const [expanded, setExpanded] = useState(false);
  const [index, setIndex] = useState<number | null>(null);
  const visible = expanded ? images : images.slice(0, INITIAL);
  const sectionRef = useRef<HTMLElement>(null);

  const toggle = () => {
    if (expanded) sectionRef.current?.scrollIntoView({ behavior: "smooth" });
    setExpanded((v) => !v);
  };

  return (
    <section id="gallery" ref={sectionRef} data-scroll-fit className="relative overflow-hidden bg-sky-light">
      <Wave fill="#DDF3FF" className="h-8! bg-white md:h-12!" />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Cloud className="float-slow absolute right-[-24px] top-14 w-16 text-white sm:top-20 sm:w-28" />
        <Star className="twinkle absolute left-[6%] top-20 h-3.5 w-3.5 text-sun sm:left-[8%] sm:top-24 sm:h-4 sm:w-4" />
      </div>

      <div data-scroll-content className="relative mx-auto max-w-[1240px] px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
        <Reveal>
          <SectionTitle eyebrow={t.gallery.eyebrow} title={t.gallery.title} text={t.gallery.text} compact />
        </Reveal>

        {images.length === 0 ? (
          <Reveal className="mx-auto mt-10 max-w-lg rounded-[32px] border-2 border-dashed border-sky bg-white/70 p-8 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sky-light text-blue">
              <ImageIcon className="h-8 w-8" />
            </span>
            <p className="mt-4 font-display text-xl font-black text-ink">{t.gallery.empty}</p>
            <p className="mt-2 text-[15px] text-ink/70">{t.gallery.emptyHint}</p>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ig mt-5 inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14px] font-bold"
            >
              <InstagramIcon className="h-5 w-5" /> {SITE.instagramHandle}
            </a>
          </Reveal>
        ) : (
          <>
            <ul className="mx-auto mt-6 grid max-w-[1100px] grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:mt-8 sm:gap-4 md:grid-cols-3 lg:mt-6 lg:max-w-[780px] lg:gap-5">
              {visible.map((img, i) => (
                <Reveal as="li" key={img.src} delay={(i % INITIAL) * 60} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={t.gallery.photo(i + 1)}
                    className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-white shadow-[0_12px_26px_-20px_rgba(35,120,184,.8)] ring-[3px] ring-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_36px_-22px_rgba(35,120,184,.9)] focus-visible:outline-none focus-visible:ring-blue sm:rounded-[24px] md:aspect-square"
                  >
                    <Image
                      src={img.src}
                      alt={`${t.brand} — ${t.gallery.photo(i + 1)}`}
                      fill
                      sizes="(min-width:1024px) 250px, (min-width:768px) 31vw, (min-width:360px) 46vw, 92vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-blue/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="absolute bottom-2.5 right-2.5 grid h-8 w-8 scale-75 place-items-center rounded-full bg-white/90 text-blue opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-4-4M11 8v6M8 11h6" />
                      </svg>
                    </span>
                  </button>
                </Reveal>
              ))}
            </ul>

            {images.length > INITIAL && (
              <div className="mt-6 text-center sm:mt-8">
                <button
                  type="button"
                  onClick={toggle}
                  aria-expanded={expanded}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-blue px-6 text-[14px] font-bold sm:h-12 sm:px-7 sm:text-[15px] text-white shadow-[0_12px_24px_-12px_rgba(35,120,184,.9)] transition hover:-translate-y-0.5 hover:bg-blue-dark"
                >
                  {expanded ? t.gallery.less : `${t.gallery.more} (+${images.length - INITIAL})`}
                  <ChevronIcon className={`h-4 w-4 transition-transform ${expanded ? "-rotate-90" : "rotate-90"}`} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
      <Wave fill="#ffffff" className="h-8! md:h-12!" />

      {index !== null && (
        <Lightbox images={images} index={index} setIndex={setIndex} />
      )}
    </section>
  );
}

function Lightbox({
  images,
  index,
  setIndex,
}: {
  images: Photo[];
  index: number;
  setIndex: (i: number | null) => void;
}) {
  const { t } = useLang();
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = images.length;

  const go = useCallback((d: number) => setIndex((index + d + n) % n), [index, n, setIndex]);

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, setIndex]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.gallery.photo(index + 1)}
      className="lightbox-in fixed inset-0 z-[80] flex flex-col bg-[#0B2A44]/92 backdrop-blur-md"
      onClick={() => setIndex(null)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between p-3 text-white sm:p-5">
        <span className="rounded-full bg-white/15 px-3 py-1.5 text-[13px] font-bold">
          {index + 1} / {n}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={() => setIndex(null)}
          aria-label={t.close}
          className="grid h-11 w-11 place-items-center rounded-full bg-white/15 transition hover:bg-white/25"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex-1 px-2 pb-4 sm:px-20 sm:pb-8">
        <div className="relative h-full w-full" onClick={(e) => e.stopPropagation()}>
          <Image
            key={images[index].src}
            src={images[index].src}
            alt={`${t.brand} — ${t.gallery.photo(index + 1)}`}
            fill
            sizes="100vw"
            quality={85}
            className="lightbox-img object-contain"
          />
        </div>

        {n > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label={t.gallery.prev}
              className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:grid"
            >
              <ChevronIcon className="h-6 w-6 rotate-180" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label={t.gallery.next}
              className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:grid"
            >
              <ChevronIcon className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      {/* Мобильная навигация снизу */}
      {n > 1 && (
        <div className="flex justify-center gap-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:hidden" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t.gallery.prev}
            className="grid h-12 w-12 place-items-center rounded-full bg-white/15 text-white"
          >
            <ChevronIcon className="h-6 w-6 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t.gallery.next}
            className="grid h-12 w-12 place-items-center rounded-full bg-white/15 text-white"
          >
            <ChevronIcon className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
}
