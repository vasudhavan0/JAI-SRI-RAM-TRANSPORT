"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Truck } from "lucide-react";
import { ScrollVideoCanvas } from "@/components/animations/ScrollVideoCanvas";
import { useLocale } from "@/components/providers/LocaleProvider";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { t } = useLocale();
  const [scrollProgress, setScrollProgress] = useState(0);
  const reduceMotion = useReducedMotion();

  const handleProgress = useCallback((progress: number) => {
    setScrollProgress(progress);
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[calc(100vh-4rem)] w-full items-center overflow-hidden bg-[#101820]"
    >
      {/* Cinematic Commercial Truck Background + 39-Frame Scroll Sequence */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0"
          initial={reduceMotion ? false : { scale: 1.06 }}
          animate={reduceMotion ? undefined : { scale: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
        >
          <Image
            src="/images/hero image.webp"
            alt="JAI SRI RAM TRANSPORT commercial goods transportation truck on highway"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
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
          className="absolute inset-0 bg-[#101820]/75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#101820] via-[#101820]/80 to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <motion.div
          className="max-w-3xl"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-[#222B35]/90 px-3.5 py-1.5 sm:px-4">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent sm:text-xs sm:tracking-[0.16em]">
              {t.hero.badge}
            </span>
          </div>

          <h1 className="mt-5 font-heading text-[1.85rem] font-bold leading-[1.14] tracking-tight text-white sm:mt-6 sm:text-5xl sm:leading-[1.1] lg:text-6xl">
            {t.hero.h1}
          </h1>

          <p className="mt-4 font-heading text-base font-semibold tracking-wide text-accent sm:mt-5 sm:text-2xl">
            {t.hero.subheading}
          </p>

          <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:mt-4 sm:text-base">
            {t.hero.description}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <motion.a
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#d95512] sm:w-auto"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>
            <motion.a
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              href="#fleet"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-[#222B35]/85 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent sm:w-auto"
            >
              <Truck className="h-4 w-4" aria-hidden="true" />
              <span>{t.hero.secondaryCta}</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
