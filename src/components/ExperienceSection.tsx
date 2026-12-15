"use client";

import { useState } from "react";
import { Briefcase, HeartHandshake, Users2 } from "lucide-react";
import {
  COMMUNITY_SERVICE,
  ExperienceItem,
  ORGANIZATION_EXPERIENCE,
  WORK_EXPERIENCE,
} from "@/data/portfolio";
import { useT } from "@/i18n/LanguageProvider";
import { Reveal } from "./Reveal";

type TabKey = "work" | "organization" | "community";

function TimelineList({ items }: { items: ExperienceItem[] }) {
  const t = useT();
  return (
    <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-px before:bg-slate-200 sm:before:left-[15px]">
      {items.map((item) => (
        <div
          key={`${item.role}-${item.organization}`}
          className="relative pl-9 sm:pl-12"
        >
          <span
            aria-hidden="true"
            className="absolute top-6 left-[5px] h-3.5 w-3.5 rounded-full border-[3px] border-white bg-[#0A3D7A] shadow-xs sm:left-[9px]"
          />
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.02)] transition-colors hover:border-[#0A3D7A]/25">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {t(item.role)}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-[#0A3D7A]">
                  {t(item.organization)}
                </p>
                <p className="text-xs text-slate-500">{t(item.location)}</p>
              </div>
              <span className="inline-flex w-fit shrink-0 items-center rounded-full bg-[#EEF4FC] px-3 py-1 text-xs font-semibold text-[#0A3D7A]">
                {t(item.period)}
              </span>
            </div>

            <ul className="mt-4 space-y-2">
              {item.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                  />
                  <span>{t(bullet)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ExperienceSection() {
  const t = useT();
  const [activeTab, setActiveTab] = useState<TabKey>("work");

  return (
    <section
      id="experience"
      className="border-t border-slate-200/70 bg-[#FAFBFD] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0A3D7A]">
                {t("Experience & Involvement")}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {t("Professional, academic, and organizational track record.")}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={t("Experience categories")}
              className="inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "work"}
                onClick={() => setActiveTab("work")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  activeTab === "work"
                    ? "bg-[#0A3D7A] text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>{t("Work & Academic")}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "organization"}
                onClick={() => setActiveTab("organization")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  activeTab === "organization"
                    ? "bg-[#0A3D7A] text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Users2 className="h-4 w-4" aria-hidden="true" />
                <span>{t("Organizations")}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "community"}
                onClick={() => setActiveTab("community")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  activeTab === "community"
                    ? "bg-[#0A3D7A] text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                <span>{t("Community Service")}</span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-12">
          {activeTab === "work" && <TimelineList items={WORK_EXPERIENCE} />}
          {activeTab === "organization" && (
            <TimelineList items={ORGANIZATION_EXPERIENCE} />
          )}
          {activeTab === "community" && (
            <div className="grid gap-6 md:grid-cols-3">
              {COMMUNITY_SERVICE.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.02)]"
                >
                  <span className="inline-block rounded-full bg-[#EEF4FC] px-3 py-1 text-xs font-semibold text-[#0A3D7A]">
                    {t(item.location)}
                  </span>
                  <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900">
                    {t(item.title)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {t(item.description)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
