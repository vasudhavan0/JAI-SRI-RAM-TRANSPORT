"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Ruler, Truck } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VEHICLE_SPECS } from "@/data/vehicles";

export function FleetSection() {
  const { t } = useLocale();
  const reduceMotion = useReducedMotion();

  const handleVehicleEnquiry = (vehicleName: string) => {
    window.dispatchEvent(
      new CustomEvent("jsr-select-vehicle", { detail: vehicleName })
    );
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section
      id="fleet"
      className="border-t border-white/10 bg-[#222B35] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            tone="dark"
            eyebrow={t.fleet.eyebrow}
            title={t.fleet.title}
            description={t.fleet.description}
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {t.fleet.vehicles.map((vehicle, idx) => {
            const spec = VEHICLE_SPECS[idx] ?? VEHICLE_SPECS[0];

            return (
              <ScrollReveal key={vehicle.id} delay={idx * 0.08}>
                <motion.article
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101820] transition-colors hover:border-accent/60"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080B0E]">
                    <Image
                      src={spec.image}
                      alt={vehicle.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-[#222B35] px-3 py-1 text-xs font-semibold text-accent">
                          <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                          {spec.lengthSpec}
                        </span>
                        <Truck
                          className="h-4 w-4 text-slate-400"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-4 font-heading text-xl font-bold text-white">
                        {vehicle.name}
                      </h3>

                      <dl className="mt-4 space-y-3 text-xs sm:text-sm">
                        <div>
                          <dt className="font-semibold uppercase tracking-wider text-slate-400">
                            {t.fleet.configLabel}
                          </dt>
                          <dd className="mt-0.5 text-slate-200">
                            {vehicle.configuration}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-semibold uppercase tracking-wider text-slate-400">
                            {t.fleet.cargoLabel}
                          </dt>
                          <dd className="mt-0.5 text-slate-300">
                            {vehicle.cargo}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-semibold uppercase tracking-wider text-slate-400">
                            {t.fleet.dimensionLabel}
                          </dt>
                          <dd className="mt-0.5 text-slate-200">
                            {vehicle.dimensions}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleVehicleEnquiry(spec.name)}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d95512] cursor-pointer"
                    >
                      <span>{t.fleet.enquiryBtn}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
