"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Cog,
  Factory,
  FileCheck,
  Home,
  Layers,
  PackageCheck,
  Route,
  Truck,
  Warehouse,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICE_METADATA } from "@/data/services";
import type { ServiceIconName } from "@/types";

const ICONS: Record<ServiceIconName, typeof Truck> = {
  factory: Factory,
  warehouse: Warehouse,
  cog: Cog,
  layers: Layers,
  packageCheck: PackageCheck,
  truck: Truck,
  route: Route,
  fileCheck: FileCheck,
  home: Home,
};

export function ServicesSection() {
  const { t } = useLocale();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="border-t border-white/10 bg-[#101820] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            tone="dark"
            eyebrow={t.services.eyebrow}
            title={t.services.title}
            description={t.services.description}
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.services.items.map((item, idx) => {
            const iconKey = SERVICE_METADATA[idx]?.icon ?? "truck";
            const Icon = ICONS[iconKey];

            return (
              <ScrollReveal key={item.slug} delay={(idx % 4) * 0.07}>
                <motion.article
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="glass-hover-card flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#222B35]/90 p-6 hover:border-accent/60"
                >
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/35 bg-[#101820] text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>

                  <Link
                    href={`/services/${item.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-colors hover:text-white"
                  >
                    <span>{t.services.learnMore}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </motion.article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
