"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const isLight = tone === "light";
  const reduceMotion = useReducedMotion();

  const fadeInRightInitial = reduceMotion ? false : { opacity: 0, x: 22 };
  const fadeInUpInitial = reduceMotion ? false : { opacity: 0, y: 14 };
  const visibleState = { opacity: 1, x: 0, y: 0 };

  return (
    <div
      className={cn(
        "max-w-3xl overflow-hidden",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <motion.p
        initial={fadeInRightInitial}
        whileInView={visibleState}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "text-xs font-bold uppercase tracking-[0.2em]",
          isLight ? "text-[#D95512]" : "text-accent"
        )}
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={fadeInRightInitial}
        whileInView={visibleState}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "mt-3 font-heading text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl",
          isLight ? "text-[#101820]" : "text-white"
        )}
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p
          initial={fadeInUpInitial}
          whileInView={visibleState}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
          className={cn(
            "mt-4 text-sm leading-relaxed sm:text-base",
            isLight ? "text-slate-600" : "text-slate-300"
          )}
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}
