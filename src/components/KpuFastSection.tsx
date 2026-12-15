import Image from "next/image";
import { Calendar, Camera, ClipboardCheck, MapPin, Radio } from "lucide-react";
import { KPU_FAST_FEATURE } from "@/data/portfolio";
import { Reveal } from "./Reveal";

const CONTRIBUTION_ICONS = [ClipboardCheck, Camera, Radio];

export function KpuFastSection() {
  return (
    <section
      id="kpu-fast-2026"
      className="border-t border-slate-200/70 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] border border-slate-200/90 bg-gradient-to-b from-[#0A192F] to-[#0A3D7A] text-white shadow-[0_24px_60px_rgba(10,61,122,0.16)]">
            {/* Editorial Header */}
            <div className="grid gap-6 p-7 sm:p-10 lg:grid-cols-12 lg:items-end lg:p-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-200">
                  {KPU_FAST_FEATURE.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                  {KPU_FAST_FEATURE.eventName}
                  <span className="mt-1 block font-serif text-2xl font-normal italic text-blue-200 sm:text-3xl">
                    {KPU_FAST_FEATURE.fullTitle}
                  </span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2.5 lg:col-span-4 lg:justify-end">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs">
                  Role: {KPU_FAST_FEATURE.role}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-blue-100">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {KPU_FAST_FEATURE.period}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-blue-100">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {KPU_FAST_FEATURE.location}
                </span>
              </div>
            </div>

            {/* Full-Width Original Photograph Presentation */}
            <div className="px-5 sm:px-10 lg:px-12">
              <figure className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-xl">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={KPU_FAST_FEATURE.image}
                    alt={KPU_FAST_FEATURE.imageAlt}
                    fill
                    sizes="(max-width: 768px) 95vw, 1080px"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="flex flex-col gap-1 border-t border-white/10 bg-slate-950/70 px-5 py-3.5 text-xs text-blue-100/90 sm:flex-row sm:items-center sm:justify-between">
                  <span>
                    KPU FAST 2026 — Forum Alumni Universitas Telkom organizing
                    committee on site.
                  </span>
                  <span className="font-medium text-blue-200/80">
                    Original Event Documentation · Dec 2026
                  </span>
                </figcaption>
              </figure>
            </div>

            {/* Editorial Narrative & Verified Contributions */}
            <div className="p-7 sm:p-10 lg:p-12">
              <p className="max-w-3xl text-sm leading-relaxed text-blue-100/90 sm:text-base">
                {KPU_FAST_FEATURE.summary}
              </p>

              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {KPU_FAST_FEATURE.contributions.map((item, idx) => {
                  const Icon =
                    CONTRIBUTION_ICONS[idx % CONTRIBUTION_ICONS.length];
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur-xs"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/12 text-blue-100">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-blue-100/85 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
