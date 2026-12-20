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
  readonly id:
    | "home"
    | "about"
    | "services"
    | "warehouse"
    | "industries"
    | "fleet"
    | "coverage"
    | "contact";
  readonly href: string;
}

export type ServiceIconName =
  | "factory"
  | "warehouse"
  | "cog"
  | "layers"
  | "packageCheck"
  | "truck"
  | "route"
  | "fileCheck"
  | "home";

export interface ServiceMetadata {
  readonly slug: string;
  readonly icon: ServiceIconName;
}

export interface VehicleSpec {
  readonly id: string;
  readonly name: string;
  readonly image: string;
  readonly lengthSpec: string;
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
  readonly whatsappFloatLabel: string;
  readonly nav: Record<NavItem["id"], string> & {
    readonly cta: string;
  };
  readonly hero: {
    readonly badge: string;
    readonly h1: string;
    readonly subheading: string;
    readonly description: string;
    readonly primaryCta: string;
    readonly secondaryCta: string;
  };
  readonly intro: {
    readonly eyebrow: string;
    readonly title: string;
    readonly paragraphs: readonly string[];
    readonly points: readonly string[];
  };
  readonly stats: {
    readonly eyebrow: string;
    readonly title: string;
    readonly items: readonly {
      readonly numericTarget?: number;
      readonly prefix?: string;
      readonly suffix?: string;
      readonly valueText?: string;
      readonly label: string;
      readonly detail: string;
    }[];
  };
  readonly services: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly learnMore: string;
    readonly items: readonly {
      readonly slug: string;
      readonly title: string;
      readonly description: string;
      readonly overview: string;
      readonly highlights: readonly string[];
    }[];
  };
  readonly warehouse: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly capabilitiesTitle: string;
    readonly capabilities: readonly string[];
    readonly targetsTitle: string;
    readonly targets: readonly string[];
    readonly cta: string;
  };
  readonly industries: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly {
      readonly title: string;
      readonly description: string;
    }[];
  };
  readonly fleet: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly configLabel: string;
    readonly cargoLabel: string;
    readonly dimensionLabel: string;
    readonly enquiryBtn: string;
    readonly vehicles: readonly {
      readonly id: string;
      readonly name: string;
      readonly configuration: string;
      readonly cargo: string;
      readonly dimensions: string;
    }[];
  };
  readonly process: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly steps: readonly {
      readonly step: string;
      readonly title: string;
      readonly description: string;
    }[];
  };
  readonly whyChoose: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly {
      readonly title: string;
      readonly description: string;
    }[];
  };
  readonly coverage: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly hubsTitle: string;
    readonly hubs: readonly string[];
  };
  readonly contracts: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly plans: readonly {
      readonly title: string;
      readonly summary: string;
      readonly bestFor: string;
    }[];
    readonly cta: string;
  };
  readonly faq: {
    readonly eyebrow: string;
    readonly title: string;
    readonly items: readonly {
      readonly question: string;
      readonly answer: string;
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
    readonly form: {
      readonly title: string;
      readonly subtitle: string;
      readonly companyName: string;
      readonly companyPlaceholder: string;
      readonly contactPerson: string;
      readonly contactPlaceholder: string;
      readonly mobile: string;
      readonly mobilePlaceholder: string;
      readonly email: string;
      readonly emailPlaceholder: string;
      readonly pickup: string;
      readonly pickupPlaceholder: string;
      readonly delivery: string;
      readonly deliveryPlaceholder: string;
      readonly cargoType: string;
      readonly cargoPlaceholder: string;
      readonly loadDetails: string;
      readonly loadPlaceholder: string;
      readonly vehicleReq: string;
      readonly frequency: string;
      readonly frequencies: readonly string[];
      readonly notes: string;
      readonly notesPlaceholder: string;
      readonly submitBtn: string;
      readonly validationError: string;
      readonly successMessage: string;
    };
  };
  readonly footer: {
    readonly summary: string;
    readonly quickLinksTitle: string;
    readonly servicesTitle: string;
    readonly contactTitle: string;
    readonly rights: string;
    readonly regionNote: string;
  };
}
