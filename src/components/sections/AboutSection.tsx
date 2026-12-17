"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  const { t } = useLocale();

  return (
    <section
      id="about"
      className="border-t border-border-subtle bg-bg-secondary px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow={t.about.eyebrow}
            title={t.about.title}
            description={t.about.description}
          />
        </ScrollReveal>
 
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.about.highlights.map((item, idx) => (
            <ScrollReveal key={item.value} delay={idx * 0.08}>
              <div className="h-full rounded-2xl border border-border-subtle bg-bg-card p-6 transition-colors hover:border-accent/40">
                <p className="font-heading text-2xl font-bold text-accent sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-2 text-sm text-text-secondary">{item.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
