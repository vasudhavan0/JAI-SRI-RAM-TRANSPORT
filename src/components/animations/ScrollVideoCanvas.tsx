"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import { useGSAPAnimation } from "@/hooks/useGSAPAnimation";
import { getFramePath, HERO_FRAME_SEQUENCE } from "@/lib/utils";

interface ScrollVideoCanvasProps {
  /** Ref to the outer section that controls the ScrollTrigger pin/scrub range. */
  triggerRef: RefObject<HTMLElement | null>;
  /** Optional callback receiving normalized scroll progress (0 to 1). */
  onProgressChange?: (progress: number) => void;
  className?: string;
}

/**
 * Draws the 39-frame WebP sequence from /public/frames onto a DPR-aware
 * HTML5 canvas inside requestAnimationFrame, scrubbed smoothly by GSAP ScrollTrigger.
 */
export function ScrollVideoCanvas({
  triggerRef,
  onProgressChange,
  className = "",
}: ScrollVideoCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Array<HTMLImageElement | null>>([]);
  const currentFrameRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);
  const onProgressRef = useRef(onProgressChange);

  useEffect(() => {
    onProgressRef.current = onProgressChange;
  }, [onProgressChange]);

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < HERO_FRAME_SEQUENCE.totalFrames; offset++) {
        const prev = imagesRef.current[frameIndex - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[frameIndex + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width === 0 || height === 0) return;

    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;

    let drawW = width;
    let drawH = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawW = width;
      drawH = width / imgRatio;
      offsetY = (height - drawH) / 2;
    } else {
      drawH = height;
      drawW = height * imgRatio;
      offsetX = (width - drawW) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  }, []);

  const scheduleDraw = useCallback(
    (frameIndex: number) => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      rafIdRef.current = requestAnimationFrame(() => {
        rafIdRef.current = null;
        drawFrame(frameIndex);
      });
    },
    [drawFrame]
  );

  useEffect(() => {
    const total = HERO_FRAME_SEQUENCE.totalFrames;
    imagesRef.current = new Array<HTMLImageElement | null>(total).fill(null);
    let cancelled = false;

    const loadFrame = (zeroBasedIndex: number) => {
      if (cancelled) return;
      const img = new window.Image();
      img.decoding = "async";
      img.src = getFramePath(zeroBasedIndex + 1);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[zeroBasedIndex] = img;
        if (zeroBasedIndex === currentFrameRef.current) {
          scheduleDraw(zeroBasedIndex);
        }
      };
    };

    loadFrame(0);
    for (let i = 1; i < total; i++) {
      loadFrame(i);
    }

    const handleResize = () => scheduleDraw(currentFrameRef.current);
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener("resize", handleResize);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [scheduleDraw]);

  useGSAPAnimation(
    ({ gsap, reducedMotion }) => {
      const triggerEl = triggerRef.current;
      if (!triggerEl || reducedMotion) {
        scheduleDraw(0);
        return;
      }

      const maxIndex = HERO_FRAME_SEQUENCE.totalFrames - 1;
      const state = { progress: 0 };

      gsap.to(state, {
        progress: 1,
        ease: "none",
        scrollTrigger: {
          trigger: triggerEl,
          start: "top top",
          end: "+=160%",
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          onProgressRef.current?.(state.progress);
          const nextFrame = Math.min(
            maxIndex,
            Math.max(0, Math.round(state.progress * maxIndex))
          );
          if (nextFrame !== currentFrameRef.current) {
            currentFrameRef.current = nextFrame;
            scheduleDraw(nextFrame);
          }
        },
      });
    },
    { scope: triggerRef, deps: [scheduleDraw] }
  );

  return (
    <canvas
      ref={canvasRef}
      aria-label="JAI SRI RAM TRANSPORT highway freight sequence"
      className={`h-full w-full block ${className}`}
    />
  );
}
