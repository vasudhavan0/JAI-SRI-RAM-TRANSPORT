"use client";

import { Factory, Route, Truck, Warehouse } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICE_ITEMS } from "@/data/services";

const ICONS = {
  factory: Factory,
  warehouse: Warehouse,
  truck: Truck,
  route: Route,
} as const;

export function ServicesSection() {
  const { t } = useLocale();

  return (
    <section
      id="services"
      className="border-t border-black/15 bg-accent px-4 py-20 text-black sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            tone="orange"
            eyebrow={t.services.eyebrow}
            title={t.services.title}
            description={t.services.description}
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {t.services.items.map((item, idx) => {
            const iconKey = SERVICE_ITEMS[idx]?.icon ?? "truck";
            const Icon = ICONS[iconKey];

            return (
              <ScrollReveal key={item.title} delay={idx * 0.08}>
                <article className="flex h-full flex-col rounded-2xl border border-black bg-black p-6 text-white transition-transform hover:-translate-y-0.5 sm:p-7">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/40 bg-neutral-900 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                    {item.description}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
