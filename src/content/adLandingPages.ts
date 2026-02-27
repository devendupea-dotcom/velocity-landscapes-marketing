export type AdLandingSlug = "retaining-walls-tacoma" | "pavers-tacoma" | "lawn-restoration-tacoma";

export type AdLandingContent = {
  slug: AdLandingSlug;
  path: `/${AdLandingSlug}`;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  subhead: string;
  ctaLabel: string;
  serviceLabel: string;
  urgency: string;
  heroBullets: string[];
  reviews?: Array<{ quote: string; byline: string }>;
  beforeAfter: Array<{
    title: string;
    detail: string;
    before: { src: string; alt: string };
    after: { src: string; alt: string };
  }>;
  includedItems: Array<{ title: string; detail: string }>;
  process: Array<{ title: string; detail: string }>;
  faqs: Array<{ question: string; answer: string }>;
};

export const adLandingPages: Record<AdLandingSlug, AdLandingContent> = {
  "retaining-walls-tacoma": {
    slug: "retaining-walls-tacoma",
    path: "/retaining-walls-tacoma",
    metaTitle: "Tacoma Retaining Wall Installation Specialists",
    metaDescription:
      "High-conversion retaining wall estimate page for Tacoma homeowners. Drainage-first wall systems and owner-led installation.",
    eyebrow: "Tacoma Retaining Wall Specialists",
    headline: "Retaining Walls Built for Structural Confidence in Tacoma.",
    subhead:
      "Protect your property from slope movement and runoff damage with engineered wall systems designed for Tacoma and Pierce County conditions.",
    ctaLabel: "Request Consultation",
    serviceLabel: "Retaining Walls Tacoma",
    urgency: "Current retaining wall install windows are limited. Reserve your site review while this schedule block is open.",
    heroBullets: [
      "Drainage and reinforcement built into the core installation",
      "Owner-led retaining wall installations",
      "Clear quote structure with no pricing ambiguity",
      "Tacoma and Pierce County site consultations",
    ],
    reviews: [],
    beforeAfter: [
      {
        title: "Grade Stabilization Phase",
        detail: "Initial condition and structural upgrade after retaining wall installation.",
        before: {
          src: "/images/landing/project-1-before-1.png",
          alt: "Before retaining wall installation in Tacoma",
        },
        after: {
          src: "/images/landing/project-1-after-1.png",
          alt: "After retaining wall installation in Tacoma",
        },
      },
      {
        title: "Hardscape Finish Phase",
        detail: "Final paver and wall detail alignment after structural build completion.",
        before: {
          src: "/images/landing/project-1-before-2.png",
          alt: "Before hardscape finishing around retaining area",
        },
        after: {
          src: "/images/landing/project-1-after-2.png",
          alt: "After hardscape finishing around retaining area",
        },
      },
    ],
    includedItems: [
      {
        title: "Site Assessment",
        detail: "Evaluate grade pressure, water flow, access limits, and wall alignment options.",
      },
      {
        title: "Drainage Strategy",
        detail: "Rear-drainage and outlet planning to reduce hydrostatic pressure behind the wall.",
      },
      {
        title: "Structural Build",
        detail: "Install base, courses, and caps with stability-first sequencing and clean finish control.",
      },
      {
        title: "Final Review",
        detail: "Walk through performance details and long-term care guidance.",
      },
    ],
    process: [
      {
        title: "1. Site Review",
        detail: "Assess grade pressure, drainage behavior, and structural requirements.",
      },
      {
        title: "2. Project Plan & Estimate",
        detail: "Receive a clear proposal with timeline and materials guidance.",
      },
      {
        title: "3. Build Execution",
        detail: "Owner-led installation with stability-first sequencing and finish quality control.",
      },
    ],
    faqs: [
      {
        question: "How quickly can we get a retaining wall estimate in Tacoma?",
        answer: "Most requests are reviewed within one business day, with consultations scheduled by route availability.",
      },
      {
        question: "Do you handle drainage as part of retaining wall installation?",
        answer: "Yes. Drainage planning is built into the wall plan to protect long-term performance.",
      },
      {
        question: "Can you replace an older or failing wall system?",
        answer: "Yes. We replace deteriorated walls and rework surrounding grades for better stability.",
      },
    ],
  },

  "pavers-tacoma": {
    slug: "pavers-tacoma",
    path: "/pavers-tacoma",
    metaTitle: "Tacoma Paver Patio & Driveway Specialists",
    metaDescription:
      "High-conversion paver estimate page for Tacoma patios, driveways, and walkways. Precision install and transparent quotes.",
    eyebrow: "Tacoma Paver Specialists",
    headline: "Paver Patios and Driveways Designed for Clean Geometry.",
    subhead:
      "Get clear pricing and a realistic timeline for your Tacoma paver installation with base prep, drainage control, and finish detail built into every phase.",
    ctaLabel: "Request Consultation",
    serviceLabel: "Pavers Tacoma",
    urgency: "Current paver install blocks are filling quickly. Request your quote before this schedule cycle closes.",
    heroBullets: [
      "Base prep engineered for long-term stability",
      "Premium finish details with clean border alignment",
      "Owner-led layout and build sequencing",
      "Tacoma and Pierce County service area",
    ],
    reviews: [],
    beforeAfter: [
      {
        title: "Drive Edge Rebuild",
        detail: "Replaced a failing edge condition with a stable paver layout and clean cap finish.",
        before: {
          src: "/images/landing/project-1-before-2.png",
          alt: "Before paver edge reconstruction in Tacoma",
        },
        after: {
          src: "/images/landing/project-1-after-2.png",
          alt: "After paver edge reconstruction in Tacoma",
        },
      },
      {
        title: "Property Transformation",
        detail: "Upgraded circulation and visual quality with integrated hardscape sequencing.",
        before: {
          src: "/images/landing/project-1-before-1.png",
          alt: "Before yard and hardscape transformation",
        },
        after: {
          src: "/images/landing/project-1-after-1.png",
          alt: "After yard and hardscape transformation",
        },
      },
    ],
    includedItems: [
      {
        title: "On-Site Measure",
        detail: "Assess grade, access, and layout options for patio, driveway, or walkway project.",
      },
      {
        title: "Material + Pattern Plan",
        detail: "Select field pattern, border style, and finish details aligned to home architecture.",
      },
      {
        title: "Base + Install",
        detail: "Build compacted base layers and install paver system with precise line control.",
      },
      {
        title: "Final Walkthrough",
        detail: "Review transitions, runoff behavior, and long-term maintenance guidance.",
      },
    ],
    process: [
      {
        title: "1. Consultation",
        detail: "Define target look, circulation flow, and project priorities.",
      },
      {
        title: "2. Project Plan & Estimate",
        detail: "Receive a clear plan with realistic timeline and pricing.",
      },
      {
        title: "3. Build",
        detail: "Construct with disciplined base prep and finish-level detail control.",
      },
    ],
    faqs: [
      {
        question: "Do pavers hold up in Tacoma weather?",
        answer: "Yes, when base prep and drainage are handled correctly. That is core to our install process.",
      },
      {
        question: "Can you install both patio and driveway in one project?",
        answer: "Yes. We frequently project integrated projects for visual and structural continuity.",
      },
      {
        question: "How fast can we start after quote approval?",
        answer: "Start timing depends on active schedule block and material lead times.",
      },
    ],
  },

  "lawn-restoration-tacoma": {
    slug: "lawn-restoration-tacoma",
    path: "/lawn-restoration-tacoma",
    metaTitle: "Lawn Restoration in Tacoma | Turf + Recovery Specialists",
    metaDescription:
      "Tacoma lawn restoration landing page for turf recovery and artificial turf installation. Reliable scheduling and clear planning.",
    eyebrow: "Tacoma Lawn Restoration",
    headline: "Restore Lawn Quality with a Structured Recovery Plan.",
    subhead:
      "For properties with worn, patchy, or high-maintenance turf, we deliver practical restoration paths including grading correction, turf installation, and ongoing weekly care.",
    ctaLabel: "Request Lawn Estimate",
    serviceLabel: "Lawn Restoration Tacoma",
    urgency: "Peak lawn restoration schedule windows are limited. Reserve your estimate while seasonal slots remain open.",
    heroBullets: [
      "Natural lawn recovery and leveling plans",
      "Artificial turf options for low-maintenance use",
      "Weekly maintenance pathways after restoration",
      "Fast local response across Tacoma and Pierce County",
    ],
    reviews: [],
    beforeAfter: [
      {
        title: "Initial Lawn Recovery",
        detail: "Corrected grade issues and improved overall surface quality for consistent growth.",
        before: {
          src: "/images/landing/project-1-before-1.png",
          alt: "Before lawn restoration in Tacoma",
        },
        after: {
          src: "/images/landing/project-1-after-1.png",
          alt: "After lawn restoration in Tacoma",
        },
      },
      {
        title: "Perimeter Cleanup",
        detail: "Aligned edge transitions and improved visual quality across the yard perimeter.",
        before: {
          src: "/images/landing/project-1-before-2.png",
          alt: "Before perimeter cleanup for lawn restoration",
        },
        after: {
          src: "/images/landing/project-1-after-2.png",
          alt: "After perimeter cleanup for lawn restoration",
        },
      },
    ],
    includedItems: [
      {
        title: "Lawn Assessment",
        detail: "Evaluate existing turf condition, grading issues, and drainage constraints.",
      },
      {
        title: "Restoration Plan",
        detail: "Define whether natural lawn recovery, turf install, or a hybrid plan is best.",
      },
      {
        title: "Install + Cleanup",
        detail: "Complete restoration project with clean transitions and site reset.",
      },
      {
        title: "Maintenance Path",
        detail: "Set a weekly care cadence to preserve recovery quality over time.",
      },
    ],
    process: [
      {
        title: "1. Site Visit",
        detail: "Review lawn condition, traffic patterns, and water behavior.",
      },
      {
        title: "2. Project Plan & Consultation",
        detail: "Choose the restoration method and align cost with property goals.",
      },
      {
        title: "3. Execution",
        detail: "Restore surface quality and lock in a maintenance-ready finish.",
      },
    ],
    faqs: [
      {
        question: "Do you offer both natural lawn restoration and artificial turf?",
        answer: "Yes. We recommend whichever option best fits maintenance preference and long-term performance goals.",
      },
      {
        question: "Can I add weekly maintenance after restoration?",
        answer: "Yes. We can transition directly into recurring maintenance service.",
      },
      {
        question: "How long does lawn restoration usually take?",
        answer: "Timeline depends on project and weather, but most residential projects are completed quickly.",
      },
    ],
  },
};
