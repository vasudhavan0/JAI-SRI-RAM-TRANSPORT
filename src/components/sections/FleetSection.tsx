"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Ruler, Truck } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VEHICLE_SPECS } from "@/data/vehicles";

const ALL_FLEET_TYPES = [
  "Light Commercial Vehicles (LCV)",
  "Open-Body Trucks (14 FT / 17 FT / 20 FT+)",
  "Closed-Body Container Trucks",
  "Customised Commercial Pickups",
  "Heavy & Multi-Axle Cargo Vehicles",
  "Dedicated Contract Vehicles",
] as const;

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
                  whileHover={reduceMotion ? undefined : { y: -6, scale: 1.01 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="glass-hover-card group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101820]/95 shadow-lg hover:border-accent"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080B0E]">
                    <Image
                      src={spec.image}
                      alt={vehicle.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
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
                          className="h-4 w-4 text-slate-400 transition-colors group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-4 font-heading text-xl font-bold text-white transition-colors group-hover:text-accent">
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
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.article>
              </ScrollReveal>
            );
          })}
        </div>

        {/* All-Type Fleet Capability Banner */}
        <ScrollReveal delay={0.14}>
          <motion.div
            whileHover={reduceMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.2 }}
            className="glass-hover-card mt-8 rounded-2xl border border-accent/35 bg-[#101820]/95 p-6 sm:p-8 hover:border-accent"
          >
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  All-Type Commercial Fleet Capability
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold text-white sm:text-2xl">
                  Need a Different Vehicle Size or Body Configuration? We Arrange All Fleet Types.
                </h3>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {ALL_FLEET_TYPES.map((fleetType) => (
                    <div key={fleetType} className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-slate-200 sm:text-sm">
                        {fleetType}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <button
                  type="button"
                  onClick={() =>
                    handleVehicleEnquiry("All Types / Custom Fleet Requirement")
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d95512] cursor-pointer"
                >
                  <span>Request Any Vehicle Type</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
