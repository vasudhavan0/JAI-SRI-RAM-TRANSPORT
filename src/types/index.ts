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

export interface NavItem {
  readonly id: string;
  readonly href: string;
}

export interface ServiceItem {
  readonly id: string;
  readonly icon: "factory" | "warehouse" | "truck" | "route";
}

export interface FleetCategory {
  readonly id: string;
  readonly capacityLabel: string;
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
  readonly nav: {
    readonly about: string;
    readonly fleet: string;
    readonly services: string;
    readonly industries: string;
    readonly contact: string;
    readonly cta: string;
  };
  readonly hero: {
    readonly badge: string;
    readonly primaryCta: string;
    readonly secondaryCta: string;
    readonly scrollHint: string;
    readonly milestones: readonly {
      readonly step: string;
      readonly title: string;
      readonly subtitle: string;
    }[];
  };
  readonly about: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly highlights: readonly {
      readonly value: string;
      readonly label: string;
    }[];
  };
  readonly fleet: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly interactiveHint: string;
    readonly categories: readonly {
      readonly title: string;
      readonly subtitle: string;
      readonly capacity: string;
    }[];
  };
  readonly services: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly {
      readonly title: string;
      readonly description: string;
    }[];
  };
  readonly industries: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly corridorsTitle: string;
    readonly corridors: readonly string[];
    readonly items: readonly {
      readonly title: string;
      readonly description: string;
    }[];
  };
  readonly contact: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly phoneTitle: string;
    readonly emailTitle: string;
    readonly locationTitle: string;
    readonly whatsappLabel: string;
    readonly callLabel: string;
    readonly quoteForm: {
      readonly title: string;
      readonly subtitle: string;
      readonly pickupLabel: string;
      readonly pickupPlaceholder: string;
      readonly dropLabel: string;
      readonly dropPlaceholder: string;
      readonly cargoLabel: string;
      readonly cargoPlaceholder: string;
      readonly frequencyLabel: string;
      readonly oneTime: string;
      readonly contract: string;
      readonly phoneLabel: string;
      readonly phonePlaceholder: string;
      readonly submitWhatsApp: string;
    };
  };
  readonly whatsappFloatLabel: string;
  readonly footer: {
    readonly rights: string;
    readonly regionNote: string;
  };
}
