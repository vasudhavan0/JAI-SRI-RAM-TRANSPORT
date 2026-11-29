"use client";

import { useEffect, useLayoutEffect, useRef, type DependencyList, type RefObject } from "react";
import { gsap, prefersReducedMotion, registerGSAP } from "@/lib/gsap";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface UseGSAPAnimationOptions {
  /** Scope element ref for selector-based GSAP animations. */
  scope?: RefObject<HTMLElement | null>;
  /** Skip animation setup when true (e.g. reduced motion fallback). */
  disabled?: boolean;
  /** Dependency array controlling when the context is re-created. */
  deps?: DependencyList;
}

export type GSAPAnimationSetup = (context: {
  gsap: typeof gsap;
  matchMedia: gsap.MatchMedia;
  reducedMotion: boolean;
}) => void;

/**
 * Safe React lifecycle wrapper around gsap.context() and gsap.matchMedia().
 * Automatically reverts all animations and ScrollTrigger instances on unmount.
 */
export function useGSAPAnimation(
  setup: GSAPAnimationSetup,
  options: UseGSAPAnimationOptions = {}
): void {
  const { scope, disabled = false, deps = [] } = options;
  const setupRef = useRef(setup);

  useIsomorphicLayoutEffect(() => {
    setupRef.current = setup;
  });

  useIsomorphicLayoutEffect(() => {
    if (disabled || typeof window === "undefined") {
      return;
    }

    const gsapInstance = registerGSAP();
    const reducedMotion = prefersReducedMotion();
    const mm = gsapInstance.matchMedia();

    const ctx = gsapInstance.context(() => {
      setupRef.current({
        gsap: gsapInstance,
        matchMedia: mm,
        reducedMotion,
      });
    }, scope?.current ?? undefined);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [disabled, scope, ...deps]);
}
