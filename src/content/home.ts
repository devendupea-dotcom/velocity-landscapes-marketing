export const homeHeroTrustPoints = ["Licensed", "Insured", "Built to Code", "Tacoma, WA"] as const;

export const featuredServices = [
  {
    title: "Paver Patios & Driveways",
    description:
      "Architectural paver layouts with proper base prep, edge restraint, and drainage control for long-term stability.",
    href: "/paver-patios-tacoma",
  },
  {
    title: "Retaining Walls",
    description:
      "Engineered wall systems designed for slope control, load management, and clean visual alignment across elevation changes.",
    href: "/retaining-walls-tacoma",
  },
  {
    title: "Commercial Landscaping",
    description:
      "Structured maintenance plans for multifamily and commercial properties that need consistency, safety, and curb appeal.",
    href: "/commercial-landscaping-tacoma",
  },
] as const;

export const selectedProjects = [
  {
    title: "Tacoma Yard Transformation - Primary View",
    location: "Tacoma, WA",
    outcome: "Primary project angle showing existing condition and completed lawn transformation.",
    image: "/images/landing/project-1-before-1.png",
  },
  {
    title: "Tacoma Yard Transformation - Secondary View",
    location: "Tacoma, WA",
    outcome: "Secondary angle from the same project showing cleanup, grading, and finished lawn result.",
    image: "/images/landing/project-1-before-2.png",
  },
  {
    title: "Tacoma Yard Transformation - Final Condition",
    location: "Tacoma, WA",
    outcome: "Completed yard transformation with clean finish and stabilized presentation.",
    image: "/images/landing/project-1-after-1.png",
  },
] as const;

export const whyChooseVelocity = [
  {
    title: "Engineered for Stability",
    detail: "Subgrade prep, compaction, and drainage are handled as core construction, not optional add-ons.",
  },
  {
    title: "Owner-Led Installations",
    detail: "Projects are managed directly by leadership so quality decisions happen in real time on site.",
  },
  {
    title: "Transparent Quotes",
    detail: "Pricing, allowances, and change conditions are documented clearly before construction starts.",
  },
  {
    title: "Long-Term Materials",
    detail: "We specify products proven for Pacific Northwest weather cycles and annual maintenance demands.",
  },
] as const;

export const reviews: Array<{ quote: string; name: string; source: string }> = [];
