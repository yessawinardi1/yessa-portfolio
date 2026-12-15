"use client";

import { Award, CheckCircle2 } from "lucide-react";
import { CERTIFICATIONS, SKILL_GROUPS } from "@/data/portfolio";
import { useT } from "@/i18n/LanguageProvider";
import { Reveal } from "./Reveal";

export function SkillsSection() {
  const t = useT();
  return (
    <section
      id="skills"
      className="border-t border-slate-200/70 bg-[#FAFBFD] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0A3D7A]">
              {t("Skills & Expertise")}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {t("Core competencies built through real campaigns and leadership.")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {t("Organized by discipline—combining performance marketing, creative content production, modern AI tools, and stakeholder communication.")}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.category} delayMs={idx * 70}>
              <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.02)]">
                <h3 className="text-lg font-semibold text-slate-900">
                  {t(group.category)}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{t(group.subtitle)}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#FAFBFD] px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#0A3D7A]/30 hover:bg-[#EEF4FC] hover:text-[#0A3D7A]"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-[#0A3D7A]"
                        aria-hidden="true"
                      />
                      {t(item)}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Licenses & Certifications */}
        <Reveal delayMs={120}>
          <div className="mt-10 rounded-2xl border border-[#0A3D7A]/15 bg-[#EEF4FC]/60 p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-[#0A3D7A]" aria-hidden="true" />
              <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
                {t("Licenses & Professional Certifications")}
              </h3>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-xl border border-white/80 bg-white/90 p-4 shadow-xs"
                >
                  <span className="inline-block rounded-full bg-[#EEF4FC] px-2.5 py-0.5 text-[11px] font-semibold text-[#0A3D7A]">
                    {cert.year}
                  </span>
                  <p className="mt-2.5 text-sm font-semibold leading-snug text-slate-900">
                    {t(cert.title)}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {t(cert.issuer)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
