"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  GraduationCap,
  Image as ImageIcon,
  Trophy,
  X,
} from "lucide-react";
import { ACHIEVEMENTS, AchievementItem, EDUCATION } from "@/data/portfolio";
import { useT } from "@/i18n/LanguageProvider";
import { Reveal } from "./Reveal";

export function EducationAchievementsSection() {
  const t = useT();
  const [previewItem, setPreviewItem] = useState<AchievementItem | null>(null);

  return (
    <section
      id="education"
      className="border-t border-slate-200/70 bg-[#FAFBFD] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0A3D7A]">
              {t("Education & Recognition")}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {t("Academic excellence and competitive achievements.")}
            </h2>
          </div>
        </Reveal>

        {/* Education Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {EDUCATION.map((edu, idx) => (
            <Reveal key={edu.degree} delayMs={idx * 80}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_2px_10px_rgba(15,23,42,0.02)]">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF4FC] text-[#0A3D7A]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#EEF4FC] px-3.5 py-1 text-xs font-semibold text-[#0A3D7A]">
                      {t("GPA")} {edu.gpa}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    {t(edu.degree)}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#0A3D7A]">
                    {t(edu.institution)}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {t(edu.focus)}
                  </p>
                </div>
                <p className="mt-5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                  {t(edu.period)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Awards & Achievements */}
        <div className="mt-14">
          <div className="flex items-center gap-2.5">
            <Trophy className="h-5 w-5 text-[#0A3D7A]" aria-hidden="true" />
            <h3 className="text-xl font-bold text-slate-900">
              {t("Honors, Scholarships & Competitions")}
            </h3>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {ACHIEVEMENTS.map((item, idx) => (
              <Reveal key={item.title} delayMs={(idx % 2) * 80}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 transition-all hover:border-[#0A3D7A]/30 hover:shadow-sm">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0A3D7A]">
                        {t(item.issuer)}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                        {item.year}
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-lg font-bold leading-snug text-slate-900">
                      {t(item.title)}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {t(item.description)}
                    </p>
                  </div>

                  {(item.certificateImage || item.externalUrl) && (
                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4">
                      {item.certificateImage && (
                        <button
                          type="button"
                          onClick={() => setPreviewItem(item)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A3D7A] hover:underline"
                        >
                          <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t("Preview Certificate / Award")}</span>
                        </button>
                      )}
                      {item.externalUrl && (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0A3D7A]"
                        >
                          <span>{t("Open Document")}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Lightbox */}
      {previewItem && previewItem.certificateImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(previewItem.title)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-white p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4">
              <div>
                <h4 className="text-lg font-bold text-slate-900">
                  {t(previewItem.title)}
                </h4>
                <p className="text-xs text-slate-500">
                  {t(previewItem.issuer)} · {previewItem.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label={t("Close certificate preview")}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:bg-slate-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src={previewItem.certificateImage}
                alt={t(previewItem.title)}
                fill
                sizes="(max-width: 768px) 95vw, 760px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
