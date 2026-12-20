"use client";

import { CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  const { t } = useLocale();

  return (
    <section
      id="about"
      className="border-t border-slate-200 bg-white px-4 py-20 text-[#101820] sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ScrollReveal variant="fadeInRight">
            <SectionHeading
              tone="light"
              eyebrow={t.intro.eyebrow}
              title={t.intro.title}
            />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t.intro.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <div className="lg:col-span-5">
          <ScrollReveal variant="fadeInRight" delay={0.12}>
            <div className="glass-hover-card rounded-2xl border border-slate-200 bg-[#F5F6F7]/90 p-6 sm:p-8 hover:border-accent/60">
              <ul className="space-y-4">
                {t.intro.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-[#101820] sm:text-base">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
