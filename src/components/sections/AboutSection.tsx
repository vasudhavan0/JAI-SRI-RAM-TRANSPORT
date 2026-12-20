"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  const { t } = useLocale();

  return (
    <section
      id="about"
      className="border-t border-black/10 bg-white px-4 py-20 text-black sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            tone="light"
            eyebrow={t.about.eyebrow}
            title={t.about.title}
            description={t.about.description}
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.about.highlights.map((item, idx) => (
            <ScrollReveal key={item.value} delay={idx * 0.08}>
              <div className="h-full rounded-2xl border border-black bg-black p-6 text-white transition-colors hover:border-accent">
                <p className="font-heading text-2xl font-bold text-accent sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-2 text-sm text-neutral-300">{item.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
