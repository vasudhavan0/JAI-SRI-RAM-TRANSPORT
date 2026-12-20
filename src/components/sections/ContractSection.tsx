"use client";

import { ArrowRight, CalendarClock } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContractSection() {
  const { t } = useLocale();

  return (
    <section className="border-t border-slate-200 bg-white px-4 py-20 text-[#101820] sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            tone="light"
            eyebrow={t.contracts.eyebrow}
            title={t.contracts.title}
            description={t.contracts.description}
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.contracts.plans.map((plan, idx) => (
            <ScrollReveal key={plan.title} delay={idx * 0.08}>
              <div className="glass-hover-card flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F5F6F7]/90 p-6 sm:p-7 hover:border-accent/60">
                <div>
                  <CalendarClock
                    className="h-6 w-6 text-accent"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-heading text-xl font-bold text-[#101820]">
                    {plan.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {plan.summary}
                  </p>
                </div>
                <p className="mt-6 border-t border-slate-200 pt-4 text-xs font-semibold uppercase tracking-wider text-[#D95512]">
                  {plan.bestFor}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d95512]"
          >
            <span>{t.contracts.cta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
