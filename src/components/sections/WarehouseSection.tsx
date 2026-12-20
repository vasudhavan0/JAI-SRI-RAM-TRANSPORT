"use client";

import { ArrowRight, Boxes, Building, CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WarehouseSection() {
  const { t } = useLocale();

  return (
    <section
      id="warehouse"
      className="border-t border-slate-200 bg-white px-4 py-20 text-[#101820] sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            tone="light"
            eyebrow={t.warehouse.eyebrow}
            title={t.warehouse.title}
            description={t.warehouse.description}
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <ScrollReveal variant="fadeInRight" className="lg:col-span-7">
            <div className="glass-hover-card h-full rounded-2xl border border-slate-200 bg-[#F5F6F7]/90 p-6 sm:p-8 hover:border-accent/60">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#D95512]">
                <Boxes className="h-4 w-4" aria-hidden="true" />
                <span>{t.warehouse.capabilitiesTitle}</span>
              </div>

              <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {t.warehouse.capabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-[#101820]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-slate-200 pt-6">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d95512]"
                >
                  <span>{t.warehouse.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fadeInRight" delay={0.12} className="lg:col-span-5">
            <div className="glass-hover-card h-full rounded-2xl border border-[#101820]/10 bg-[#101820]/95 p-6 text-white sm:p-8 hover:border-accent/50">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                <Building className="h-4 w-4" aria-hidden="true" />
                <span>{t.warehouse.targetsTitle}</span>
              </div>

              <div className="mt-6 grid gap-3">
                {t.warehouse.targets.map((target) => (
                  <div
                    key={target}
                    className="rounded-xl border border-white/10 bg-[#222B35] px-4 py-3 text-sm font-medium text-white"
                  >
                    {target}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
