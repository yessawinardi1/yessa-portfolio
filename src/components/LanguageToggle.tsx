"use client";

import { Language, useLanguage } from "@/i18n/LanguageProvider";

const OPTIONS: { code: Language; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "id", label: "ID", name: "Bahasa Indonesia" },
];

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t("Language")}
      className="inline-flex items-center rounded-full border border-slate-200 bg-white/90 p-0.5"
    >
      {OPTIONS.map((option) => {
        const isActive = language === option.code;
        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            aria-label={option.name}
            aria-pressed={isActive}
            onClick={() => setLanguage(option.code)}
            className={`rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              isActive
                ? "bg-[#0A3D7A] text-white"
                : "text-slate-600 hover:bg-[#EEF4FC] hover:text-[#0A3D7A]"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
