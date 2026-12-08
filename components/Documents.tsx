"use client";

import { useLang } from "./LanguageProvider";
import { SITE } from "@/lib/site";
import { Reveal } from "./Reveal";
import { Cloud, Star } from "./Decor";
import { ArrowIcon, DocIcon, WhatsAppIcon } from "./Icons";

export function Documents() {
  const { t } = useLang();
  const hasLink = SITE.documentsUrl.length > 0;

  return (
    <section id="documents" data-scroll-fit className="relative bg-white py-10 sm:py-14 lg:py-16">
      <div data-scroll-content className="mx-auto max-w-[920px] px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-blue via-[#2E8BCB] to-sky px-5 py-7 text-white shadow-[0_24px_50px_-28px_rgba(35,120,184,.8)] sm:rounded-[40px] sm:px-10 sm:py-10">
            <Cloud className="float-slow pointer-events-none absolute -right-6 -top-2 w-32 text-white/15 sm:w-48" />
            <Cloud className="float-slower pointer-events-none absolute -bottom-6 left-1/3 w-28 text-white/10 sm:w-36" />
            <Star className="twinkle pointer-events-none absolute left-5 top-5 h-4 w-4 text-sun sm:h-5 sm:w-5" />
            <Star className="twinkle pointer-events-none absolute bottom-6 right-[30%] h-3 w-3 text-white/80 [animation-delay:1s]" />

            <div className="relative flex flex-col items-center gap-5 text-center sm:gap-6 md:flex-row md:gap-8 md:text-left">
              <div className="relative shrink-0">
                <span className="grid h-16 w-16 rotate-[-6deg] place-items-center rounded-[22px] bg-white text-blue shadow-xl sm:h-20 sm:w-20 sm:rounded-[26px]">
                  <DocIcon className="h-8 w-8 sm:h-10 sm:w-10" />
                </span>
                <span className="absolute -bottom-1.5 -right-2.5 grid h-8 w-8 rotate-12 place-items-center rounded-xl bg-sun font-display text-base font-black text-ink shadow">
                  ✓
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-sun">
                  {t.docs.eyebrow}
                </span>
                <h2 className="mt-1.5 font-display text-[22px] font-black leading-tight sm:text-[28px]">{t.docs.title}</h2>
                <p className="mt-1.5 text-[14px] leading-relaxed text-white/90 sm:text-[16px]">
                  {hasLink ? t.docs.text : t.docs.soonText}
                </p>
              </div>

              <div className="flex w-full max-w-[360px] flex-col gap-2.5 md:w-auto md:max-w-none md:shrink-0">
                {hasLink ? (
                  <a
                    href={SITE.documentsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 text-[15px] font-bold text-blue shadow-[0_10px_24px_-12px_rgba(0,0,0,.35)] transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sun/70 md:w-auto sm:h-[52px] sm:px-7 hover:-translate-y-0.5 hover:bg-sun hover:text-ink"
                  >
                    <DocIcon className="h-5 w-5" />
                    {t.docs.button}
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                ) : (
                  <>
                    <span className="inline-flex h-[52px] cursor-default items-center justify-center gap-2 rounded-full border-2 border-dashed border-white/60 px-7 text-[15px] font-bold text-white">
                      <DocIcon className="h-5 w-5" />
                      {t.docs.button} · {t.docs.soon}
                    </span>
                    <a
                      href={SITE.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-6 text-[14px] font-bold text-blue transition hover:-translate-y-0.5 hover:bg-sun hover:text-ink"
                    >
                      <WhatsAppIcon className="h-[18px] w-[18px]" /> {t.docs.ask}
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
