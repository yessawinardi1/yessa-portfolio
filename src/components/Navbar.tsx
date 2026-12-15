"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { useT } from "@/i18n/LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const t = useT();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_12px_rgba(10,61,122,0.05)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8 h-16 sm:h-20">
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A3D7A] rounded-md"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0A3D7A] text-sm font-semibold text-white tracking-tight transition-transform duration-300 group-hover:scale-105">
            YW
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-slate-900">
              {PERSONAL_INFO.shortName}
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-slate-500">
              {t("Digital Marketing & Content")}
            </span>
          </div>
        </a>

        <nav
          aria-label={t("Primary navigation")}
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-[#EEF4FC] hover:text-[#0A3D7A]"
            >
              {t(link.label)}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <LanguageToggle />
          <a
            href={PERSONAL_INFO.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0A3D7A] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-[#072D5C] hover:shadow"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t("Resume / CV")}</span>
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t("Close menu") : t("Open menu")}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-800 transition-colors hover:bg-slate-50"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white/95 backdrop-blur-md">
          <nav
            aria-label={t("Mobile navigation")}
            className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-[#EEF4FC] hover:text-[#0A3D7A]"
              >
                {t(link.label)}
              </a>
            ))}
            <a
              href={PERSONAL_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A3D7A] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#072D5C]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t("Download Resume / CV")}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
