"use client";

import Image from "next/image";
import { useLang } from "./LanguageProvider";
import type { Media } from "@/lib/media";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";
import { Cloud, Star, Sun } from "./Decor";
import { ChatIcon, HeartIcon, UsersIcon } from "./Icons";

const CARD_STYLES = [
  { bg: "bg-sky-light", text: "text-blue", icon: <UsersIcon className="h-5 w-5" /> },
  { bg: "bg-sun/45", text: "text-[#8A5A00]", icon: <HeartIcon className="h-5 w-5" /> },
  { bg: "bg-[#E3F7EC]", text: "text-[#1E7A4C]", icon: <ChatIcon className="h-5 w-5" /> },
  { bg: "bg-[#FFE8E3]", text: "text-[#B24A35]", icon: <span className="text-lg leading-none">🍎</span> },
];

export function About({ media }: { media: Media | null }) {
  const { t } = useLang();

  return (
    <section id="about" data-scroll-fit className="relative bg-white py-10 sm:py-14 lg:py-16">
      <div data-scroll-content>
      <div className="mx-auto grid max-w-[1120px] items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-14">
        {/* Фото */}
        <Reveal className="relative order-2 mx-auto w-full max-w-[250px] min-[400px]:max-w-[280px] sm:max-w-[320px] lg:order-1 lg:max-w-[360px]">
          <div className="absolute -left-2.5 -top-2.5 h-full w-full rounded-[26px] bg-sky-light sm:-left-4 sm:-top-4 sm:rounded-[34px]" aria-hidden />
          <div className="absolute -bottom-2 -right-2 h-16 w-16 rounded-full bg-sky/50 sm:-bottom-4 sm:-right-4 sm:h-24 sm:w-24" aria-hidden />
          <Star className="absolute -right-1.5 top-5 z-10 h-5 w-5 text-sun twinkle sm:h-6 sm:w-6" />
          <div
            className="relative overflow-hidden rounded-[24px] rounded-tr-[56px] bg-gradient-to-br from-sky-light to-white shadow-[0_20px_40px_-26px_rgba(35,120,184,.6)] ring-4 ring-white sm:rounded-[32px] sm:rounded-tr-[84px]"
            style={{ aspectRatio: media ? "3 / 4" : "4 / 3.6" }}
          >
            {media?.type === "video" ? (
              <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
                aria-label={t.about.photoAlt}
              >
                {media.sources.map((src) => (
                  <source key={src} src={src} type={src.endsWith(".webm") ? "video/webm" : "video/mp4"} />
                ))}
              </video>
            ) : media ? (
              <Image
                src={media.src}
                alt={t.about.photoAlt}
                fill
                sizes="(min-width:1024px) 360px, (min-width:640px) 320px, 280px"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center">
                <Cloud className="float-slow absolute left-[10%] top-[14%] w-24 text-white" />
                <Cloud className="float-slower absolute bottom-[16%] right-[8%] w-28 text-white" />
                <Sun className="w-32 sm:w-40" />
              </div>
            )}
          </div>
        </Reveal>

        {/* Текст */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionTitle eyebrow={t.about.eyebrow} title={t.about.title} align="left" compact />
            <p className="mt-3 text-center text-[14px] leading-relaxed text-ink/75 sm:text-[15px] lg:text-left">
              {t.about.text1}
            </p>
            <p className="mt-2 text-center text-[14px] leading-relaxed text-ink/75 sm:text-[15px] lg:text-left">
              {t.about.text2}
            </p>
          </Reveal>

          <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3">
            {t.about.cards.map((c, i) => {
              const s = CARD_STYLES[i];
              return (
                <Reveal as="li" key={i} delay={i * 80}>
                  <div
                    className={`group relative h-full overflow-hidden rounded-[20px] ${s.bg} p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_30px_-18px_rgba(35,120,184,.55)] sm:rounded-[24px] sm:p-4`}
                  >
                    <span
                      className={`grid h-8 w-8 place-items-center rounded-full bg-white ${s.text} shadow-sm transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110`}
                    >
                      {s.icon}
                    </span>
                    <p className={`mt-2 font-display text-[22px] font-black leading-none sm:text-[26px] ${s.text}`}>
                      {c.value}
                    </p>
                    <p className="mt-1 text-[12.5px] font-bold leading-snug text-ink/80 sm:text-[13.5px]">{c.label}</p>
                    <span aria-hidden className="absolute -bottom-5 -right-5 h-14 w-14 rounded-full bg-white/40 sm:h-16 sm:w-16" />
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
      </div>
    </section>
  );
}
