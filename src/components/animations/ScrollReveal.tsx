"use client";

import { useRef, type ReactNode } from "react";
import { useGSAPAnimation } from "@/hooks/useGSAPAnimation";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Scroll-triggered entrance animation that respects prefers-reduced-motion.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 28,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useGSAPAnimation(
    ({ gsap, reducedMotion }) => {
      const el = containerRef.current;
      if (!el || reducedMotion) return;

      gsap.from(el, {
        y,
        opacity: 0,
        duration: 0.75,
        delay,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      });
    },
    { scope: containerRef, deps: [delay, y] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
