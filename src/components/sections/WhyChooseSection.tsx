"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseSection() {
  const { t } = useLocale();
  const reduceMotion = useReducedMotion();

  return (
    <section className="border-t border-slate-200 bg-[#F5F6F7] px-4 py-20 text-[#101820] sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            tone="light"
            eyebrow={t.whyChoose.eyebrow}
            title={t.whyChoose.title}
            description={t.whyChoose.description}
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.whyChoose.items.map((item, idx) => (
            <ScrollReveal key={item.title} delay={idx * 0.08}>
              <motion.div
                whileHover={reduceMotion ? undefined : { y: -5 }}
                transition={{ duration: 0.2 }}
                className="glass-hover-card group h-full rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-xs hover:border-accent/70"
              >
                <ShieldCheck
                  className="h-6 w-6 text-accent transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-heading text-lg font-semibold text-[#101820]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
