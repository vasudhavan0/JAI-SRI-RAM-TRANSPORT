"use client";

import { useRef, type ReactNode } from "react";
import { useGSAPAnimation } from "@/hooks/useGSAPAnimation";

export type RevealVariant = "fadeInUp" | "fadeInRight" | "fadeInLeft" | "scaleIn";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  variant?: RevealVariant;
}

/**
 * Scroll-triggered stylistic reveal animation supporting fadeInUp, fadeInRight,
 * fadeInLeft, and scaleIn while respecting prefers-reduced-motion.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 24,
  variant = "fadeInUp",
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useGSAPAnimation(
    ({ gsap, reducedMotion }) => {
      const el = containerRef.current;
      if (!el || reducedMotion) return;

      const isMobile = window.innerWidth < 768;
      const slideX = isMobile ? 16 : 40;

      const fromVars: gsap.TweenVars =
        variant === "fadeInRight"
          ? { x: slideX, y: 0, opacity: 0 }
          : variant === "fadeInLeft"
            ? { x: -slideX, y: 0, opacity: 0 }
            : variant === "scaleIn"
              ? { scale: 0.96, y: 10, opacity: 0 }
              : { y: isMobile ? 16 : y, x: 0, opacity: 0 };

      gsap.fromTo(el, fromVars, {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.8,
        delay,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
          refreshPriority: -1,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: containerRef, deps: [delay, y, variant] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
