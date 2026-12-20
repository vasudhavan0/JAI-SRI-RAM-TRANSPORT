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

  const initialProps = reduceMotion ? false : { opacity: 0, y: 16 };
  const animateProps = { opacity: 1, y: 0 };

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <motion.p
        initial={initialProps}
        whileInView={animateProps}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={cn(
          "text-xs font-bold uppercase tracking-[0.2em]",
          isLight ? "text-[#D95512]" : "text-accent"
        )}
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={initialProps}
        whileInView={animateProps}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
        className={cn(
          "mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl",
          isLight ? "text-[#101820]" : "text-white"
        )}
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p
          initial={initialProps}
          whileInView={animateProps}
          viewport={{ once: true, amount: 0.4 }}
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
