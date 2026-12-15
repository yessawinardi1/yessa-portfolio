"use client";

import Image from "next/image";
import { ArrowRight, Download, MapPin, Sparkles } from "lucide-react";
import { CountUp } from "@/components/CountUp";
import { HeroParticles } from "@/components/HeroParticles";
import { HERO_METRICS, PERSONAL_INFO } from "@/data/portfolio";
import { useT } from "@/i18n/LanguageProvider";

export function HeroSection() {
  const t = useT();
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle royal-blue atmospheric wash inspired by previous Canva portfolios */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[480px] w-[480px] rounded-full bg-[#DCE8FB]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-[340px] w-[340px] rounded-full bg-[#EBF3FF]/80 blur-3xl"
      />

      <HeroParticles />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column — Identity & Value Proposition */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0A3D7A]/15 bg-[#EEF4FC] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0A3D7A]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("Bank Indonesia Scholarship Awardee · Telkom University")}</span>
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {PERSONAL_INFO.name}
              <span className="mt-2 block font-serif text-3xl font-normal italic text-[#0A3D7A] sm:text-4xl lg:text-[2.75rem]">
                {t(PERSONAL_INFO.role)}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {t(PERSONAL_INFO.tagline)}
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-500">
              <MapPin className="h-4 w-4 text-[#0A3D7A]" aria-hidden="true" />
              <span>{t(PERSONAL_INFO.location)}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A3D7A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#072D5C] hover:shadow-md"
              >
                <span>{t("Explore Featured Work")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-[#0A3D7A]/40 hover:bg-[#EEF4FC]/60 hover:text-[#0A3D7A]"
              >
                <span>{t("Get in Touch")}</span>
              </a>
              <a
                href={PERSONAL_INFO.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-[#0A3D7A] transition-colors hover:bg-[#EEF4FC]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t("View CV")}</span>
              </a>
            </div>
          </div>

          {/* Right column — Formal Portrait Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#0A3D7A]/12 via-[#DCE8FB]/50 to-transparent"
              />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white p-2.5 shadow-[0_20px_50px_rgba(10,61,122,0.10)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-slate-100">
                  <Image
                    src={PERSONAL_INFO.portraitUrl}
                    alt={t("Yessa Fazrya Winardi in formal blazer")}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between px-3 pt-3.5 pb-1.5">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {t("S1 Business Administration · Telkom University")}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#EEF4FC] px-2.5 py-1 text-[11px] font-semibold text-[#0A3D7A]">
                    2026
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Impact Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:mt-16 lg:grid-cols-4">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all hover:border-[#0A3D7A]/25 hover:shadow-md"
            >
              <p className="text-2xl font-bold tracking-tight text-[#0A3D7A] sm:text-3xl">
                <CountUp value={metric.value} />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-slate-900">
                {t(metric.label)}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {t(metric.context)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
