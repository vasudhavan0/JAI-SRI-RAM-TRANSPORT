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
 * Scroll-triggered fade-in animation that respects prefers-reduced-motion
 * and calculates positions after pinned hero ScrollTriggers (refreshPriority: -1).
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 24,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useGSAPAnimation(
    ({ gsap, reducedMotion }) => {
      const el = containerRef.current;
      if (!el || reducedMotion) return;

      gsap.fromTo(
        el,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          delay,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
            refreshPriority: -1,
            invalidateOnRefresh: true,
          },
        }
      );
    },
    { scope: containerRef, deps: [delay, y] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
