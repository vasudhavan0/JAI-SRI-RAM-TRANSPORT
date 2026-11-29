import type { BusinessInfo, FrameSequenceConfig } from "@/types";

export const BUSINESS_INFO: BusinessInfo = {
  name: "JAI SRI RAM TRANSPORT",
  location: "Chennai, Tamil Nadu, India",
  coverage: "Tamil Nadu",
  experienceYears: 30,
  email:
    process.env.NEXT_PUBLIC_BUSINESS_EMAIL ?? "jaisriramtransport11@gmail.com",
  phones: ["+91 9790742687", "+91 9360411418"] as const,
};

export const HERO_FRAME_SEQUENCE: FrameSequenceConfig = {
  totalFrames: 39,
  basePath: "/frames",
  prefix: "ezgif-frame-",
  extension: "webp",
  padLength: 3,
};

/**
 * Builds the public URL for a 1-based scroll-sequence frame.
 */
export function getFramePath(
  frameIndex: number,
  config: FrameSequenceConfig = HERO_FRAME_SEQUENCE
): string {
  const clamped = Math.min(Math.max(frameIndex, 1), config.totalFrames);
  const padded = String(clamped).padStart(config.padLength, "0");
  return `${config.basePath}/${config.prefix}${padded}.${config.extension}`;
}

/**
 * Joins truthy class names into a single space-separated string.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
