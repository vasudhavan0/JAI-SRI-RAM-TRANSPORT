"use client";

import { Building2, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function IndustriesSection() {
  const { t } = useLocale();

  return (
    <section
      id="industries"
      className="border-t border-border-subtle bg-bg-primary px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow={t.industries.eyebrow}
            title={t.industries.title}
            description={t.industries.description}
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.industries.items.map((item, idx) => (
            <ScrollReveal key={item.title} delay={idx * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-border-subtle bg-bg-card p-6 transition-colors hover:border-accent/40">
                <Building2
                  className="h-5 w-5 text-accent"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-heading text-lg font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Tamil Nadu Industrial Corridors */}
        <ScrollReveal delay={0.12}>
          <div className="mt-10 rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>{t.industries.corridorsTitle}</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {t.industries.corridors.map((hub) => (
                <span
                  key={hub}
                  className="inline-flex items-center rounded-full border border-border-subtle bg-bg-card px-4 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent/50 hover:text-accent sm:text-sm"
                >
                  {hub}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
