"use client";

import { BarChart3, Clapperboard, Users } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/portfolio";
import { useT } from "@/i18n/LanguageProvider";
import { Reveal } from "./Reveal";

const PILLAR_ICONS = [BarChart3, Clapperboard, Users];

export function AboutSection() {
  const t = useT();
  return (
    <section
      id="about"
      className="border-t border-slate-200/70 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0A3D7A]">
                {t(ABOUT_CONTENT.eyebrow)}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {t(ABOUT_CONTENT.headline)}
              </h2>
            </div>

            <div className="space-y-5 text-base leading-relaxed text-slate-600 lg:col-span-8">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{t(paragraph)}</p>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {ABOUT_CONTENT.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <Reveal key={pillar.title} delayMs={idx * 80}>
                <div className="h-full rounded-2xl border border-slate-200/80 bg-[#FAFBFD] p-6 transition-all hover:border-[#0A3D7A]/25 hover:bg-white hover:shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF4FC] text-[#0A3D7A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">
                    {t(pillar.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {t(pillar.description)}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
