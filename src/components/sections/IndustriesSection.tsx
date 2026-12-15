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
      </div>
    </section>
  );
}
