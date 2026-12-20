"use client";

import { useRef, useState } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useGSAPAnimation } from "@/hooks/useGSAPAnimation";

function CountUpValue({
  target,
  prefix = "",
  suffix = "",
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [count, setCount] = useState(target);

  useGSAPAnimation(
    ({ gsap, reducedMotion }) => {
      const el = ref.current;
      if (!el || reducedMotion) return;

      const state = { val: 0 };
      setCount(0);

      gsap.to(state, {
        val: target,
        duration: 1.35,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
          refreshPriority: -1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          setCount(Math.round(state.val));
        },
      });
    },
    { scope: ref, deps: [target] }
  );

  return (
    <p
      ref={ref}
      className="font-heading text-3xl font-bold text-accent sm:text-4xl"
    >
      {prefix}
      {count}
      {suffix}
    </p>
  );
}

export function StatsSection() {
  const { t } = useLocale();

  return (
    <section className="border-t border-slate-200 bg-[#F5F6F7] px-4 py-16 text-[#101820] sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            tone="light"
            eyebrow={t.stats.eyebrow}
            title={t.stats.title}
          />
        </ScrollReveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.stats.items.map((item, idx) => (
            <ScrollReveal key={item.label} delay={idx * 0.08}>
              <div className="glass-hover-card h-full rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-xs hover:border-accent/60">
                {typeof item.numericTarget === "number" ? (
                  <CountUpValue
                    target={item.numericTarget}
                    prefix={item.prefix}
                    suffix={item.suffix}
                  />
                ) : (
                  <p className="font-heading text-3xl font-bold text-accent sm:text-4xl">
                    {item.valueText}
                  </p>
                )}
                <p className="mt-2 font-heading text-base font-semibold text-[#101820]">
                  {item.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {item.detail}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
