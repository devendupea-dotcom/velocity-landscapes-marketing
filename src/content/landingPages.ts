export type LandingPageSlug =
  | "pavers-tacoma"
  | "retaining-walls-tacoma"
  | "weekly-landscape-service"
  | "commercial-landscape-maintenance";

export type LandingPageContent = {
  slug: LandingPageSlug;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  subhead: string;
  ctaLabel: string;
  phoneLabel: string;
  heroBullets: string[];
  urgency: string;
  reviewSnippets?: Array<{ quote: string; byline: string }>;
  process: Array<{ title: string; detail: string }>;
  image: string;
};

export const landingPages: Record<LandingPageSlug, LandingPageContent> = {
  "pavers-tacoma": {
    slug: "pavers-tacoma",
    metaTitle: "Tacoma Paver Patio & Driveway Specialists",
    metaDescription:
      "High-conversion Tacoma paver quote page for patios and driveways. Fast consultation scheduling and premium installation quality.",
    eyebrow: "Campaign: Pavers",
    headline: "Tacoma Paver Patio & Driveway Specialists",
    subhead:
      "Get clear pricing, a realistic timeline, and a premium installation path for your patio, driveway, or front approach.",
    ctaLabel: "Request Consultation",
    phoneLabel: "Talk to a Tacoma estimator now",
    heroBullets: [
      "Base prep engineered for long-term stability",
      "Luxury finish details with clean border geometry",
      "Direct scheduling and transparent communication",
      "Serving Tacoma and Pierce County neighborhoods",
    ],
    urgency: "Current install windows for this month are limited. Request your quote before this schedule block closes.",
    reviewSnippets: [],
    process: [
      { title: "On-site measure", detail: "Fast assessment of grade, access, and layout options." },
      { title: "Project Plan & estimate", detail: "Clear proposal with material and timeline guidance." },
      { title: "Install", detail: "Professional construction with daily quality control." },
    ],
    image: "/images/velocity/placeholder-landscape.svg",
  },

  "retaining-walls-tacoma": {
    slug: "retaining-walls-tacoma",
    metaTitle: "Tacoma Retaining Wall Installation | Consultation",
    metaDescription:
      "Retaining wall landing page for Tacoma homeowners. Fast quote process, structural planning, and drainage-focused installation.",
    eyebrow: "Campaign: Retaining Walls",
    headline: "Retaining Walls in Tacoma Built for Structural Confidence",
    subhead:
      "Protect your property from slope movement and water pressure with a properly engineered retaining wall system.",
    ctaLabel: "Request Wall Quote",
    phoneLabel: "Speak with our wall specialist",
    heroBullets: [
      "Drainage and reinforcement built into the core installation",
      "Code-conscious wall planning and construction",
      "Premium block systems with clean visual finish",
      "Tacoma + Pierce County site consultations",
    ],
    urgency:
      "Slope and runoff issues compound quickly. Book your site review now before wet weather creates larger repair costs.",
    reviewSnippets: [],
    process: [
      { title: "Site review", detail: "Evaluate grade pressure, drainage, and access limits." },
      { title: "Design plan", detail: "Wall strategy and installation plan aligned to your property." },
      { title: "Build", detail: "Disciplined installation with stability-first sequencing." },
    ],
    image: "/images/velocity/placeholder-landscape.svg",
  },

  "weekly-landscape-service": {
    slug: "weekly-landscape-service",
    metaTitle: "Weekly Landscape Service Tacoma | Reliable Recurring Care",
    metaDescription:
      "Weekly landscape service in Tacoma with reliable recurring scheduling, clean finish standards, and clear onboarding.",
    eyebrow: "Campaign: Weekly Residential",
    headline: "Weekly Landscape Service in Tacoma",
    subhead:
      "Keep your property clean, reliable, and consistently maintained with a straightforward weekly service plan.",
    ctaLabel: "Start Weekly Service",
    phoneLabel: "Call for weekly route availability",
    heroBullets: [
      "Reliable weekly scheduling",
      "Clean edging and curb-facing polish",
      "Flexible recurring service plans",
      "Friendly, consistent service standards",
    ],
    urgency: "Weekly route openings are limited by neighborhood. Claim a spot before your service zone fills.",
    reviewSnippets: [],
    process: [
      { title: "Quick call", detail: "Confirm property size and service needs." },
      { title: "Plan setup", detail: "Choose the weekly service package that fits." },
      { title: "Recurring care", detail: "Consistent weekly maintenance starts immediately." },
    ],
    image: "/images/velocity/placeholder-landscape.svg",
  },

  "commercial-landscape-maintenance": {
    slug: "commercial-landscape-maintenance",
    metaTitle: "Commercial Landscape Maintenance Tacoma | Property Standards",
    metaDescription:
      "Commercial landscape maintenance landing page for Tacoma property managers. Professional recurring service with clear reporting.",
    eyebrow: "Campaign: Commercial Maintenance",
    headline: "Commercial Landscape Maintenance That Protects Property Image",
    subhead:
      "Professional recurring care for multifamily, HOA, office, and retail properties across Tacoma and Pierce County.",
    ctaLabel: "Request Property Walkthrough",
    phoneLabel: "Call for commercial onboarding",
    heroBullets: [
      "Consistent service cadence and site standards",
      "Professional crews aligned to tenant-facing quality",
      "Clear communication for property managers",
      "Scalable plans for single-site or multi-site portfolios",
    ],
    urgency:
      "Onboarding slots for new commercial accounts are released in batches. Reserve a walkthrough while this cycle is open.",
    reviewSnippets: [],
    process: [
      { title: "Property audit", detail: "Document high-visibility and high-risk zones." },
      { title: "Service map", detail: "Build recurring schedule and standards by zone." },
      { title: "Execution", detail: "Launch reliable maintenance with quality review loop." },
    ],
    image: "/images/velocity/placeholder-landscape.svg",
  },
};
