"use client";

import { Building2 } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function IndustriesSection() {
  const { t } = useLocale();

  return (
    <section
      id="industries"
      className="border-t border-slate-200 bg-[#F5F6F7] px-4 py-20 text-[#101820] sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            tone="light"
            eyebrow={t.industries.eyebrow}
            title={t.industries.title}
            description={t.industries.description}
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.industries.items.map((item, idx) => (
            <ScrollReveal key={item.title} delay={(idx % 3) * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-accent/60">
                <Building2
                  className="h-5 w-5 text-accent"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-heading text-lg font-semibold text-[#101820]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
