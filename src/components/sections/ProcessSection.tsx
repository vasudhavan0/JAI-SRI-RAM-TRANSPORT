"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProcessSection() {
  const { t } = useLocale();

  return (
    <section className="border-t border-slate-200 bg-white px-4 py-20 text-[#101820] sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            tone="light"
            eyebrow={t.process.eyebrow}
            title={t.process.title}
            description={t.process.description}
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.map((step, idx) => (
            <ScrollReveal key={step.step} delay={idx * 0.08}>
              <div className="glass-hover-card relative h-full rounded-2xl border border-slate-200 bg-[#F5F6F7]/90 p-6 hover:border-accent/60">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#101820] font-heading text-sm font-bold text-accent">
                  {step.step}
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold text-[#101820]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
