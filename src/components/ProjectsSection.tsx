"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Images,
  X,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  ProjectCategory,
  ProjectItem,
  STRATEGY_DOCUMENTS,
} from "@/data/portfolio";
import { useT } from "@/i18n/LanguageProvider";
import { Reveal } from "./Reveal";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Campaigns & Growth",
  "AI & Content",
  "Design & Strategy",
];

export function ProjectsSection() {
  const t = useT();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [galleryIndex, setGalleryIndex] = useState(0);

  const filteredProjects =
    activeCategory === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeCategory);

  const openModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setGalleryIndex(0);
  };

  const closeModal = () => {
    setSelectedProject(null);
    setGalleryIndex(0);
  };

  const activeGallery = selectedProject?.gallery ?? [];

  return (
    <section
      id="projects"
      className="border-t border-slate-200/70 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0A3D7A]">
                {t("Featured Projects")}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {t("Selected campaigns, content series, and creative work.")}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {t("Real outcomes and original deliverables across automotive digital marketing, AI-assisted visual storytelling, and community media.")}
              </p>
            </div>

            {/* Filter Pills */}
            <div
              role="tablist"
              aria-label={t("Filter projects by category")}
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      isActive
                        ? "bg-[#0A3D7A] text-white shadow-sm"
                        : "border border-slate-200 bg-[#FAFBFD] text-slate-600 hover:border-[#0A3D7A]/30 hover:text-[#0A3D7A]"
                    }`}
                  >
                    {t(cat)}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Project Cards Grid */}
        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delayMs={(idx % 3) * 70} className="min-w-0">
              <article data-tilt className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-[#FAFBFD] transition-all duration-300 will-change-transform hover:-translate-y-1 hover:border-[#0A3D7A]/30 hover:bg-white hover:shadow-[0_14px_36px_rgba(10,61,122,0.08)]">
                {/* Visual Preview */}
                <button
                  type="button"
                  onClick={() => openModal(project)}
                  aria-label={`${t("View Case Study")}: ${t(project.title)}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0A3D7A]"
                >
                  <Image
                    src={project.image}
                    alt={t(project.title)}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-[center_30%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#0A3D7A] shadow-xs backdrop-blur-xs">
                    {t(project.category)}
                  </span>
                  {project.gallery && project.gallery.length > 1 && (
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                      <Images className="h-3 w-3" aria-hidden="true" />
                      {project.gallery.length} {t("visuals")}
                    </span>
                  )}
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                    <span className="truncate">{t(project.organization)}</span>
                    <span className="shrink-0">{t(project.period)}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900 group-hover:text-[#0A3D7A] transition-colors">
                    {t(project.title)}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {t(project.summary)}
                  </p>

                  {project.metrics && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.metrics.map((m) => (
                        <span
                          key={m}
                          className="rounded-md bg-[#EEF4FC] px-2.5 py-1 text-[11px] font-semibold text-[#0A3D7A]"
                        >
                          {t(m)}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-4">
                    {project.tools.slice(0, 4).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
                      >
                        {t(tool)}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                    <button
                      type="button"
                      onClick={() => openModal(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A3D7A] hover:underline"
                    >
                      <span>{t("View Case Study")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {project.links && project.links.length > 0 && (
                      <a
                        href={project.links[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0A3D7A]"
                      >
                        <span>{t(project.links[0].label)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Business Proposals, Plans & Reports */}
        <Reveal delayMs={100}>
          <div className="mt-16 rounded-3xl border border-slate-200/80 bg-[#FAFBFD] p-6 sm:p-9">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0A3D7A]">
                  {t("Strategy & Documentation")}
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-slate-900 sm:text-2xl">
                  {t("Business Proposals, Reports & Educational Decks")}
                </h3>
              </div>
              <p className="text-xs font-medium text-slate-500">
                {t("Direct links to published project documents")}
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {STRATEGY_DOCUMENTS.map((doc) => (
                <a
                  key={doc.title}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 transition-all hover:border-[#0A3D7A]/35 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FC] text-[#0A3D7A]">
                        <FileText className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0A3D7A]"
                        aria-hidden="true"
                      />
                    </div>
                    <h4 className="mt-3.5 text-sm font-semibold text-slate-900 group-hover:text-[#0A3D7A]">
                      {t(doc.title)}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {t(doc.description)}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Case Study & Gallery Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs sm:p-6"
          onClick={closeModal}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label={t("Close project details")}
              className="sticky top-4 right-4 z-10 float-right m-4 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-xs transition-colors hover:bg-slate-100"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="p-6 sm:p-8">
              <span className="inline-block rounded-full bg-[#EEF4FC] px-3 py-1 text-xs font-semibold text-[#0A3D7A]">
                {t(selectedProject.category)} · {t(selectedProject.period)}
              </span>
              <h3
                id="project-modal-title"
                className="mt-3 text-2xl font-bold text-slate-900"
              >
                {t(selectedProject.title)}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-500">
                {t(selectedProject.organization)}
              </p>

              {/* Image Viewer */}
              {activeGallery.length > 0 && (
                <div className="mt-6">
                  <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-950/5">
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={activeGallery[galleryIndex].src}
                        alt={t(activeGallery[galleryIndex].caption)}
                        fill
                        sizes="(max-width: 768px) 92vw, 720px"
                        className="object-contain p-2"
                      />
                    </div>

                    {activeGallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setGalleryIndex(
                              (prev) =>
                                (prev - 1 + activeGallery.length) %
                                activeGallery.length
                            )
                          }
                          aria-label={t("Previous visual")}
                          className="absolute top-1/2 left-3 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md hover:bg-white"
                        >
                          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setGalleryIndex(
                              (prev) => (prev + 1) % activeGallery.length
                            )
                          }
                          aria-label={t("Next visual")}
                          className="absolute top-1/2 right-3 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md hover:bg-white"
                        >
                          <ChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>
                  <p className="mt-2.5 text-center text-xs text-slate-500">
                    {t(activeGallery[galleryIndex].caption)}
                    {activeGallery.length > 1 &&
                      ` (${galleryIndex + 1} / ${activeGallery.length})`}
                  </p>
                </div>
              )}

              <p className="mt-6 text-sm leading-relaxed text-slate-700 sm:text-base">
                {t(selectedProject.summary)}
              </p>

              <div className="mt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {t("Key Contributions & Outcomes")}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A3D7A]"
                      />
                      <span>{t(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {t(tool)}
                  </span>
                ))}
              </div>

              {selectedProject.links && selectedProject.links.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-200 pt-5">
                  {selectedProject.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0A3D7A] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#072D5C]"
                    >
                      <span>{t(link.label)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
