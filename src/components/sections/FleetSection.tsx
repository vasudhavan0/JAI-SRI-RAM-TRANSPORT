"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

const TruckScene = dynamic(() => import("@/components/three/TruckScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[340px] w-full items-center justify-center rounded-2xl border border-border-subtle bg-bg-card text-xs uppercase tracking-[0.16em] text-text-secondary sm:h-[420px] lg:h-[460px]">
      Loading 3D Vehicle View...
    </div>
  ),
});

export function FleetSection() {
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [shouldRender3D, setShouldRender3D] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || shouldRender3D) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldRender3D]);

  return (
    <section
      ref={sectionRef}
      id="fleet"
      className="border-t border-border-subtle bg-bg-primary px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ScrollReveal>
              <SectionHeading
                eyebrow={t.fleet.eyebrow}
                title={t.fleet.title}
                description={t.fleet.description}
              />
            </ScrollReveal>

            <div className="mt-8 space-y-4">
              {t.fleet.categories.map((cat, idx) => (
                <ScrollReveal key={cat.title} delay={idx * 0.08}>
                  <div className="rounded-xl border border-border-subtle bg-bg-card p-5 transition-colors hover:border-accent/40">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-heading text-base font-semibold text-text-primary">
                        {cat.title}
                      </h3>
                      <span className="shrink-0 rounded-full border border-accent/30 bg-bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-accent">
                        {cat.capacity}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
                      {cat.subtitle}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal>
              <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/70 p-3 sm:p-4">
                {shouldRender3D ? (
                  <TruckScene />
                ) : (
                  <div className="flex h-[340px] w-full items-center justify-center rounded-2xl border border-border-subtle bg-bg-card text-xs uppercase tracking-[0.16em] text-text-secondary sm:h-[420px] lg:h-[460px]">
                    3D Fleet Preview
                  </div>
                )}
                <p className="mt-2 text-center text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                  {t.fleet.interactiveHint}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
