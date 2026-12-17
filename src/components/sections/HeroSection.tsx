"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { ArrowDownRight, ChevronDown } from "lucide-react";
import { ScrollVideoCanvas } from "@/components/animations/ScrollVideoCanvas";
import { useLocale } from "@/components/providers/LocaleProvider";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { t } = useLocale();
  const [activeStep, setActiveStep] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleProgress = useCallback((progress: number) => {
    setScrollProgress(progress);
    const nextStep = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
    setActiveStep((prev) => (prev === nextStep ? prev : nextStep));
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-bg-primary pt-16"
    >
      {/* Primary Hero Image + Scroll-controlled 39-frame WebP sequence */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero image.webp"
          alt="JAI SRI RAM TRANSPORT commercial fleet"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 transition-opacity duration-200"
          style={{ opacity: Math.min(1, scrollProgress / 0.06) }}
        >
          <ScrollVideoCanvas
            triggerRef={sectionRef}
            onProgressChange={handleProgress}
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-bg-primary/92 via-bg-primary/70 to-bg-primary/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-bg-primary/60"
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-end lg:px-10">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-accent/35 bg-bg-card/85 px-4 py-1.5 backdrop-blur-sm">
            <span
              className="h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {t.hero.badge}
            </span>
          </div>

          <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-text-primary sm:text-6xl lg:text-7xl">
            {t.brandName}
          </h1>

          <div className="mt-5 space-y-1.5">
            <p className="font-heading text-xl font-semibold tracking-wide text-accent sm:text-2xl lg:text-3xl">
              {t.experienceLine}
            </p>
            <p className="font-heading text-xl font-medium tracking-wide text-text-primary/90 sm:text-2xl lg:text-3xl">
              {t.tagline}
            </p>
          </div>

          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
            {t.coverageLabel}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-bg-primary transition-opacity hover:opacity-90"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-secondary/80 px-6 py-3 text-sm font-semibold text-text-primary backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-accent"
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* Scroll Story Callouts synced to 39-frame sequence */}
        <div className="hidden lg:col-span-4 lg:block">
          <div className="rounded-2xl border border-border-subtle bg-bg-card/80 p-5 backdrop-blur-md">
            <div className="space-y-4">
              {t.hero.milestones.map((milestone, idx) => {
                const isActive = idx === activeStep;
                return (
                  <div
                    key={milestone.step}
                    className={cn(
                      "border-l-2 pl-4 transition-all duration-300",
                      isActive
                        ? "border-accent opacity-100"
                        : "border-border-subtle opacity-45"
                    )}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                      {milestone.step}
                    </p>
                    <p className="mt-0.5 font-heading text-sm font-semibold text-text-primary">
                      {milestone.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                      {milestone.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-bg-secondary">
              <div
                className="h-full bg-accent transition-[width] duration-75"
                style={{ width: `${Math.max(8, Math.round(scrollProgress * 100))}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-[11px] font-medium uppercase tracking-[0.18em] text-text-secondary">
        <span>{t.hero.scrollHint}</span>
        <ChevronDown
          className="h-4 w-4 text-accent animate-bounce"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
