export type Locale = "en" | "ta";

export interface BusinessInfo {
  readonly name: string;
  readonly location: string;
  readonly coverage: string;
  readonly experienceYears: number;
  readonly email: string;
  readonly phones: readonly string[];
}

export interface FrameSequenceConfig {
  readonly totalFrames: number;
  readonly basePath: string;
  readonly prefix: string;
  readonly extension: string;
  readonly padLength: number;
}

export interface LocaleDictionary {
  readonly brandName: string;
  readonly experienceLine: string;
  readonly tagline: string;
  readonly locationLabel: string;
  readonly coverageLabel: string;
  readonly contactLabel: string;
  readonly notFoundTitle: string;
  readonly notFoundMessage: string;
  readonly backHome: string;
}
