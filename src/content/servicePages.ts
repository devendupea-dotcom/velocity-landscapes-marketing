export type ServiceSlug =
  | "paver-patios-tacoma"
  | "retaining-walls-tacoma"
  | "commercial-landscaping-tacoma"
  | "weekly-landscape-maintenance-tacoma"
  | "artificial-turf-installation-tacoma"
  | "sod-installation-tacoma"
  | "irrigation-tacoma"
  | "drainage-tacoma"
  | "concrete-driveways-tacoma"
  | "landscape-renovations-tacoma"
  | "new-construction-landscape-tacoma"
  | "yard-cleanup-tacoma";

export type ServicePageContent = {
  slug: ServiceSlug;
  metaTitle: string;
  metaDescription: string;
  heroKicker: string;
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  projectGallery?: Array<{ src: string; alt: string; caption?: string }>;
  benefits: Array<{ title: string; description: string }>;
  longCopy: string[];
  process: Array<{ step: string; title: string; description: string }>;
  beforeAfter: Array<{
    label: string;
    outcome: string;
    before: { src: string; alt: string };
    after: { src: string; alt: string };
  }>;
  includedItems?: string[];
  commonProblems?: string[];
  reviewSnippets?: Array<{ quote: string; byline: string }>;
  internalLinks?: Array<{ label: string; href: string }>;
  faqs: Array<{ question: string; answer: string }>;
  ctaTitle: string;
  ctaBody: string;
};

export const servicePages: Record<ServiceSlug, ServicePageContent> = {
  "paver-patios-tacoma": {
    slug: "paver-patios-tacoma",
    metaTitle: "Paver Patios Tacoma | Paver Driveways & Walkways",
    metaDescription:
      "Luxury paver patios, driveways, and walkways in Tacoma and Pierce County. Engineered base prep, premium materials, and precise installation.",
    heroKicker: "Tacoma Paver Specialists",
    heroTitle: "Paver Patios & Driveways in Tacoma, Built for Decades.",
    heroDescription:
      "Velocity Landscapes designs and installs premium paver systems with structural base preparation, precise grading, and refined edge detailing across Tacoma and Pierce County.",
    heroImage: "/images/projects/pavers-patios/SCR-20260227-bavd.jpeg",
    projectGallery: [
      {
        src: "/images/projects/pavers-patios/SCR-20260227-bavd.jpeg",
        alt: "Completed paver patio with fire feature in Tacoma WA",
        caption: "Featured Patio Build",
      },
      {
        src: "/images/projects/pavers-patios/SCR-20260227-bapn.jpeg",
        alt: "Long paver patio and walkway installation in Tacoma WA",
        caption: "Patio + Walkway",
      },
      {
        src: "/images/projects/pavers-patios/SCR-20260225-lssb.jpeg",
        alt: "Curved paver patio installation with landscape border in Tacoma WA",
        caption: "Curved Patio Layout",
      },
      {
        src: "/images/projects/pavers-patios/SCR-20260225-lszm.jpeg",
        alt: "Large-format paver patio installation in Tacoma WA",
        caption: "Large Patio Surface",
      },
      {
        src: "/images/projects/pavers-patios/SCR-20260225-lsig.jpeg",
        alt: "Completed paver patio with retaining and planting details in Tacoma WA",
        caption: "Integrated Hardscape View",
      },
      {
        src: "/images/projects/pavers-patios/SCR-20260225-lsed.jpeg",
        alt: "Paver patio close-up view with clean edge detailing in Tacoma WA",
        caption: "Detail View",
      },
    ],
    benefits: [
      {
        title: "Design That Fits Your Home",
        description:
          "We plan shape, pattern, and borders so your patio or driveway looks like it belongs with your home.",
      },
      {
        title: "Built to Drain and Stay Level",
        description:
          "We set the slope correctly so water drains away and your surface stays safer and more usable year-round.",
      },
      {
        title: "Strong Base Under Every Paver",
        description:
          "We build a strong compacted base so pavers stay level and resist dips, shifting, and edge failure.",
      },
    ],
    longCopy: [
      "Homeowners in Tacoma choose pavers for one reason above all: they want hardscape that looks refined without sacrificing durability. A well-installed paver patio or driveway does more than improve curb appeal. It reshapes how your property functions every day. Parking, walk circulation, drainage, and edge transitions all become cleaner when the installation is engineered instead of improvised. At Velocity Landscapes, we approach each paver project as a structural and visual system, not a cosmetic patch. That means the job starts below the surface, where long-term performance is decided.",
      "Our design process begins with measurement, elevation mapping, and movement planning. We look at how people approach the home, where vehicles turn, and where water naturally wants to travel. In Tacoma neighborhoods, grade shifts and seasonal moisture are often the hidden failure points behind cracked concrete and loose pavers. We account for those constraints before we finalize the layout. Border orientation, soldier courses, and field patterns are selected for visual rhythm and load direction, so the final installation feels intentional from every angle rather than busy or overdesigned.",
      "Base preparation is where most installations either succeed or fail. We excavate to the proper depth for the use case, import suitable aggregate, and compact in controlled lifts. Residential patios and walkways require one standard of support; driveways carrying repeated vehicle loads require another. We do not blur those standards. We install edge restraint, bedding layers, and jointing material with the same care as the visible paver pattern, because movement at the perimeter is often what compromises an otherwise attractive project. This disciplined approach protects appearance and function at the same time.",
      "Material selection is tailored to Tacoma and Pierce County conditions. Freeze-thaw cycles, heavy rain, and shade exposure all influence color performance and surface texture over time. We guide clients toward paver systems that hold their tone, resist slickness, and remain easy to maintain. We also coordinate transitions to lawn, plant beds, concrete stoops, and existing retaining elements so the finished installation does not feel like a disconnected island. Luxury landscape work should look calm and resolved, and that only happens when each edge condition is designed as part of the whole.",
      "We keep project communication straightforward. Quotes include project details, prep assumptions, and material allowances so you can evaluate options clearly before work starts. During construction, daily progress stays visible and cleanly staged to reduce disruption. If hidden conditions appear, we explain practical solutions with cost and schedule implications before proceeding. This transparency is one reason clients refer us for larger hardscape phases after the first installation. Our goal is predictable quality, not rushed volume.",
      "After installation, we review best-practice maintenance so your pavers continue to perform and look sharp. That includes cleaning cadence, joint sand refresh timing, and recommendations for occasional sealing when appropriate. The result is an exterior surface that supports both daily use and long-term property value. Whether the project is a quiet courtyard patio, a front approach, or a full driveway rebuild, our Tacoma paver team delivers work that feels composed, stable, and built to last.",
    ],
    process: [
      {
        step: "01",
        title: "On-Site Assessment",
        description:
          "We evaluate grades, subsoil, drainage behavior, access constraints, and architectural context before drawing final layout options.",
      },
      {
        step: "02",
        title: "Design & Project Confirmation",
        description:
          "You receive a clear installation plan with material selections, edge details, and documented project boundaries.",
      },
      {
        step: "03",
        title: "Excavation & Base Construction",
        description:
          "We remove unsuitable material, install compacted aggregate lifts, and build stable boundaries for long-term load support.",
      },
      {
        step: "04",
        title: "Paver Installation & Finishing",
        description:
          "Field and border courses are set with precision, then finalized with compaction and joint stabilization.",
      },
      {
        step: "05",
        title: "Final Walkthrough",
        description:
          "We review drainage behavior, finish details, and maintenance guidance so you know exactly how to protect your investment.",
      },
    ],
    beforeAfter: [
      {
        label: "Drive Apron Upgrade",
        outcome: "Raised edge condition, improved runoff management, and a cleaner first impression from the street.",
        before: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "Before image of an unfinished drive edge in Tacoma",
        },
        after: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "After image of completed paver driveway edge in Tacoma",
        },
      },
      {
        label: "Detail & Finish Alignment",
        outcome: "Consistent joints and border transitions that maintain alignment across elevation shifts.",
        before: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "Before image showing early paver installation details",
        },
        after: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "After image showing refined modern pathway finish",
        },
      },
    ],
    faqs: [
      {
        question: "How long does a typical Tacoma paver project take?",
        answer:
          "Most residential patio or driveway projects run one to three weeks depending on demolition needs, weather, and complexity of grade transitions.",
      },
      {
        question: "Do pavers hold up better than poured concrete?",
        answer:
          "In many Tacoma applications, yes. Pavers handle movement better because individual units can flex slightly and be repaired selectively if needed.",
      },
      {
        question: "Can you match the paver style to newer architectural homes?",
        answer:
          "Yes. We regularly design with neutral, low-contrast palettes and linear border strategies for modern and contemporary exterior styles.",
      },
      {
        question: "Will water pool on the new surface?",
        answer:
          "Our layouts are graded specifically for drainage flow. We evaluate runoff paths before install and adjust pitch to prevent standing water issues.",
      },
      {
        question: "Do you provide quotes for Tacoma and nearby Pierce County cities?",
        answer:
          "Yes. We provide on-site consultations in Tacoma, Lakewood, Puyallup, Spanaway, and surrounding Pierce County neighborhoods.",
      },
    ],
    ctaTitle: "Plan Your Tacoma Paver Project with Precision",
    ctaBody:
      "Schedule a consultation to review layout options, materials, and phased installation timelines for your property.",
  },

  "retaining-walls-tacoma": {
    slug: "retaining-walls-tacoma",
    metaTitle: "Retaining Walls Tacoma | Engineered Wall Systems",
    metaDescription:
      "Retaining wall design and installation in Tacoma and Pierce County. Segmental block systems, drainage planning, and code-conscious construction.",
    heroKicker: "Slope & Grade Control",
    heroTitle: "Retaining Walls in Tacoma Designed for Structural Confidence.",
    heroDescription:
      "Velocity Landscapes installs retaining wall systems that stabilize slopes, protect hardscape investments, and elevate the visual structure of your property.",
    heroImage: "/images/projects/retaining-walls/hero.avif",
    projectGallery: [
      {
        src: "/images/projects/retaining-walls/hero.avif",
        alt: "Retaining wall installation project view in Tacoma WA",
        caption: "Feature View",
      },
      {
        src: "/images/projects/retaining-walls/SCR-20260225-lsig.jpeg",
        alt: "Completed retaining wall and patio installation in Tacoma WA",
        caption: "Finished Wall + Patio",
      },
      {
        src: "/images/projects/retaining-walls/SCR-20260226-rxni.png",
        alt: "Curved retaining wall detail with stair transition in Tacoma WA",
        caption: "Curved Wall Detail",
      },
      {
        src: "/images/projects/retaining-walls/SCR-20260226-tlvr.jpeg",
        alt: "Retaining wall and step geometry from side angle in Tacoma WA",
        caption: "Side Angle",
      },
      {
        src: "/images/projects/retaining-walls/SCR-20260221-owbv.png",
        alt: "Retaining wall construction phase with grade and step framing in Tacoma WA",
        caption: "Construction Phase",
      },
      {
        src: "/images/projects/retaining-walls/SCR-20260221-owys.jpeg",
        alt: "Retaining wall installation progress with site grading in Tacoma WA",
        caption: "Installation Progress",
      },
      {
        src: "/images/projects/retaining-walls/sand%20wall.jpg",
        alt: "Retaining wall build in coastal sand conditions",
        caption: "Sand Wall Build",
      },
    ],
    benefits: [
      {
        title: "Planned the Right Way Up Front",
        description:
          "We review wall height, grade pressure, and permit needs before work starts, so you avoid surprises later.",
      },
      {
        title: "Drainage Behind the Wall",
        description:
          "We add drainage behind the wall to relieve pressure and help prevent future movement.",
      },
      {
        title: "Clean Finished Look",
        description:
          "You get clean lines, straight caps, and crisp step transitions that look finished from every angle.",
      },
    ],
    longCopy: [
      "Retaining walls in Tacoma are rarely just decorative. Most properties in Pierce County include grade changes that affect drainage, access, and long-term soil stability. When those transitions are not controlled correctly, you see the same problems repeat: slumping areas, cracked surfaces, poor runoff behavior, and unattractive patch repairs. Velocity Landscapes builds retaining wall systems to solve those issues at the source. Our focus is engineering-first installation with architectural finish quality, so the wall performs structurally while contributing to a calm, intentional landscape design.",
      "Every wall project starts with clear site analysis. We review existing slope, setback constraints, nearby hardscape loads, and how water currently moves during heavy weather. In Tacoma, rainfall intensity and prolonged saturation can put significant stress behind wall systems that were not designed with robust drainage. We integrate backfill specification, drain rock zones, and outlet planning into the project from day one. This is one of the biggest differences between short-term wall construction and a wall system meant to perform for years without progressive movement.",
      "Wall selection depends on both engineering demand and design language. Segmental retaining block, stepped terraces, and integrated stair transitions each serve different functional roles. We align wall style with your home architecture and circulation needs so the finished structure feels built-in rather than added later. If the wall needs to tie into driveway edges, patio pads, or planting beds, we coordinate those transitions in the design phase. That integration is essential for high-end results where form and function need to read as one system.",
      "Construction sequencing is deliberate. Excavation depth, base compaction, and first-course accuracy establish the geometry that everything else depends on. We do not rush these early phases, because wall failures almost always begin with hidden installation shortcuts. As courses rise, geogrid reinforcement and drainage layers are installed per the required design intent. Cap alignment and corner details are finished with the same precision, ensuring your wall looks refined from both close-range inspection and broader property views.",
      "Clients in Tacoma and Lakewood often request retaining walls as part of larger property upgrades, including paver approaches, planting plans, and yard regrading. Our process supports phased delivery so wall infrastructure can be completed first, followed by finish-level landscape work. This reduces rework and protects project predictability. We document project boundaries clearly so you know where structural work ends and optional enhancements begin. That clarity helps homeowners and property managers make confident decisions at each stage.",
      "A properly engineered retaining wall increases more than safety. It creates usable land, cleaner circulation, and stronger long-term property value. It can also reduce future maintenance burden by controlling erosion and runoff where recurring damage usually starts. If your site includes visible grade pressure, failing old wall sections, or hardscape that depends on slope control, our Tacoma retaining wall team can map a reliable solution that performs and looks exceptional over time.",
    ],
    process: [
      {
        step: "01",
        title: "Site Evaluation & Wall Intent",
        description:
          "We assess slopes, neighboring loads, drainage routes, and access conditions to define the right wall system for your property.",
      },
      {
        step: "02",
        title: "Engineering Alignment",
        description:
          "When needed, we coordinate design criteria for height, reinforcement, and permitting requirements before work begins.",
      },
      {
        step: "03",
        title: "Foundation & Drainage",
        description:
          "Excavation, base prep, and rear drainage zones are built to resist movement and reduce pressure behind the wall.",
      },
      {
        step: "04",
        title: "Wall Installation",
        description:
          "Courses, reinforcement layers, and cap elements are installed with strict attention to line, level, and transition detail.",
      },
      {
        step: "05",
        title: "Stability Review",
        description:
          "Final walkthrough confirms grading, water control, and integration points with adjacent hardscape and landscape zones.",
      },
    ],
    beforeAfter: [
      {
        label: "Construction Phase to Finished Installation",
        outcome: "From early retaining wall build stage to a completed wall system with clean hardscape integration.",
        before: {
          src: "/images/projects/retaining-walls/SCR-20260221-owbv.png",
          alt: "Retaining wall project during early construction in Tacoma WA",
        },
        after: {
          src: "/images/projects/retaining-walls/SCR-20260225-lsig.jpeg",
          alt: "Completed retaining wall and hardscape installation in Tacoma WA",
        },
      },
      {
        label: "Retaining Wall Geometry Upgrade",
        outcome: "Curved wall layout and cap alignment improved structure, transitions, and curb-side presentation.",
        before: {
          src: "/images/projects/retaining-walls/SCR-20260221-owbv.png",
          alt: "Retaining wall area before final finish details in Tacoma WA",
        },
        after: {
          src: "/images/projects/retaining-walls/SCR-20260226-rxni.png",
          alt: "Finished curved retaining wall and stair transition in Tacoma WA",
        },
      },
    ],
    faqs: [
      {
        question: "Do retaining wall projects in Tacoma require permits?",
        answer:
          "Some do, depending on wall height and site conditions. We identify permit and engineering triggers early during planning.",
      },
      {
        question: "How do you prevent retaining walls from failing over time?",
        answer:
          "Proper footing prep, reinforcement, and drainage installation are critical. We build each component as a system, not as isolated tasks.",
      },
      {
        question: "Can you replace an old timber wall with block?",
        answer:
          "Yes. We commonly replace failing timber systems with modern segmental block walls designed for stronger long-term performance.",
      },
      {
        question: "Do you also handle landscaping after the wall is complete?",
        answer:
          "Yes. Many clients move into planting, pavers, or maintenance phases once structural grade work is complete.",
      },
      {
        question: "What areas do you serve for retaining wall installation?",
        answer:
          "We serve Tacoma, Lakewood, Puyallup, Spanaway, and broader Pierce County communities.",
      },
    ],
    ctaTitle: "Stabilize Your Tacoma Property with a Proper Wall System",
    ctaBody:
      "Book a retaining wall consultation to review site conditions, project options, and a practical path to long-term stability.",
  },

  "commercial-landscaping-tacoma": {
    slug: "commercial-landscaping-tacoma",
    metaTitle: "Commercial Landscaping Tacoma | Property Maintenance",
    metaDescription:
      "Commercial landscaping in Tacoma for multifamily, HOA, retail, and office properties. Reliable maintenance schedules and professional standards.",
    heroKicker: "Commercial Property Care",
    heroTitle: "Commercial Landscaping in Tacoma That Protects Property Image.",
    heroDescription:
      "Velocity Landscapes delivers dependable commercial landscape service for properties that need consistent execution, clean presentation, and proactive communication.",
    heroImage: "/images/velocity/placeholder-landscape.svg",
    benefits: [
      {
        title: "Consistent Service Schedule",
        description:
          "Service is scheduled and consistent, so your property stays clean and presentable without constant follow-up.",
      },
      {
        title: "Professional Crew Standards",
        description:
          "Crews show up professional, work cleanly, and respect tenants, staff, and visitors.",
      },
      {
        title: "Clear Service Updates",
        description:
          "You get clear updates on what was done and what needs attention next.",
      },
    ],
    longCopy: [
      "Commercial landscaping in Tacoma is not only about appearance. For property owners and managers, exterior condition influences leasing outcomes, tenant retention, safety perception, and brand confidence. When maintenance quality fluctuates, even high-value properties begin to feel neglected. Velocity Landscapes provides structured commercial landscape programs designed for consistency. We focus on dependable execution, direct communication, and site standards that hold up week after week. Our team supports multifamily, office, retail, and mixed-use properties across Tacoma and Pierce County with a calm, professional operating model.",
      "Each property has a different operational rhythm. Some sites need weekly polish with strong curb appeal at every entrance. Others require technical attention around drainage corridors, slope plantings, or high-traffic pedestrian zones. We start by mapping your site priorities, service frequencies, and inspection criteria. That becomes the baseline maintenance framework your team can rely on. By defining standards early, we reduce service drift and create a shared expectation for what done-right looks like. This clarity is essential for managers responsible for multiple stakeholders.",
      "Our recurring service can include mowing, edge refinement, pruning, bed care, debris management, and irrigation observation. Seasonal enhancements are coordinated around growth cycles and tenant activity windows to minimize disruption. In Tacoma’s climate, deferred pruning and irregular bed management quickly turn into costlier corrective work, so we keep a proactive cadence that protects landscape health and visual order. We also note risk items early, such as visibility obstructions, drainage concerns, or failing hardscape transitions that could create safety or liability issues.",
      "Communication is a core part of commercial service quality. We provide straightforward updates so property teams know what was completed, what needs attention next, and where optional improvements would deliver the strongest return. This helps ownership groups and managers make decisions with less friction. We avoid vague recommendations and instead provide practical options tied to operational priorities. When landscape service is transparent and accountable, your internal teams spend less time chasing updates and more time managing outcomes.",
      "For class-A and premium multifamily properties, refinement details matter. Clean lines along curbs, controlled growth at signage zones, and consistent treatment around shared amenities all shape resident experience. We design maintenance protocols to protect that visual quality over time. For value-add properties, our work often focuses on improving first-impression areas quickly while stabilizing broader maintenance cost through predictable scheduling. In both cases, the objective is the same: protect property image and avoid the expense of reactive landscaping.",
      "Velocity Landscapes serves Tacoma, Lakewood, Puyallup, Spanaway, and surrounding Pierce County markets with a contractor relationship model built on reliability. We show up on schedule, execute cleanly, and maintain direct accountability for work quality. If your commercial site needs a maintenance partner that treats landscape as an operational asset rather than a checkbox task, we can build a service plan aligned with your standards and timeline.",
    ],
    process: [
      {
        step: "01",
        title: "Property Walkthrough",
        description:
          "We review site layout, exposure zones, safety concerns, and current maintenance gaps with your management team.",
      },
      {
        step: "02",
        title: "Service Plan Build",
        description:
          "A custom schedule is created for weekly, monthly, and seasonal tasks based on property class and operational goals.",
      },
      {
        step: "03",
        title: "Operational Launch",
        description:
          "Crews begin recurring service with clear standards for finish quality, timing, and on-site professionalism.",
      },
      {
        step: "04",
        title: "Quality Review Loop",
        description:
          "We track site condition and highlight adjustment opportunities to keep outcomes aligned with your goals.",
      },
      {
        step: "05",
        title: "Seasonal Optimization",
        description:
          "Enhancement recommendations are scheduled in advance to avoid last-minute reactive maintenance costs.",
      },
    ],
    beforeAfter: [
      {
        label: "Entry Corridor Refresh",
        outcome: "Improved arrival presentation with cleaner lines, better edge definition, and controlled growth near walk zones.",
        before: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "Before image of basic perimeter edge conditions",
        },
        after: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "After image of improved commercial frontage appearance",
        },
      },
      {
        label: "Amenity Zone Cleanup",
        outcome: "Stronger visual order and lower maintenance burden with refined planting and hardscape transitions.",
        before: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "Before image of unmanaged side amenity area",
        },
        after: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "After image showing upgraded pathway and bed transition",
        },
      },
    ],
    faqs: [
      {
        question: "Do you service HOAs and multifamily properties in Tacoma?",
        answer:
          "Yes. We support HOA, multifamily, retail, and office properties throughout Tacoma and surrounding Pierce County areas.",
      },
      {
        question: "Can you handle recurring maintenance and enhancement projects?",
        answer:
          "Yes. We combine recurring maintenance with phased enhancements like planting refreshes, hardscape updates, and irrigation adjustments.",
      },
      {
        question: "How often do commercial sites need service?",
        answer:
          "Most properties run weekly in peak growth season, with customized intervals during slower months based on site requirements.",
      },
      {
        question: "Do you provide updates for property managers?",
        answer:
          "Yes. We keep communication concise and actionable so management teams can track project completion and upcoming priorities.",
      },
      {
        question: "What is the first step to start service?",
        answer:
          "Schedule a walkthrough so we can map service frequency, standards, and project priorities specific to your property portfolio.",
      },
    ],
    ctaTitle: "Protect Your Property Image with Reliable Commercial Service",
    ctaBody:
      "Request a commercial landscape consultation to build a maintenance cadence aligned with tenant expectations and ownership goals.",
  },

  "weekly-landscape-maintenance-tacoma": {
    slug: "weekly-landscape-maintenance-tacoma",
    metaTitle: "Weekly Landscape Maintenance Tacoma | Reliable Yard Care",
    metaDescription:
      "Weekly landscape maintenance in Tacoma with reliable scheduling, clean finish standards, and proactive seasonal care for residential properties.",
    heroKicker: "Residential Recurring Service",
    heroTitle: "Weekly Landscape Maintenance in Tacoma You Can Depend On.",
    heroDescription:
      "From lawn and bed care to seasonal detailing, Velocity Landscapes delivers consistent weekly service that keeps Tacoma properties sharp and manageable.",
    heroImage: "/images/velocity/placeholder-landscape.svg",
    benefits: [
      {
        title: "Dependable Weekly Visits",
        description:
          "We show up on schedule so your yard stays maintained without gaps.",
      },
      {
        title: "Clean, Detailed Finish",
        description:
          "Every visit includes clean edging, tidy beds, and a polished finish you can see.",
      },
      {
        title: "Seasonal Care That Makes Sense",
        description:
          "We adjust the weekly checklist by season so your landscape stays healthy year-round.",
      },
    ],
    longCopy: [
      "Weekly landscape maintenance in Tacoma is about consistency more than complexity. Most homeowners do not need dramatic redesign every month. They need dependable service that keeps the property clean, safe, and presentable through changing weather and growth cycles. Velocity Landscapes provides weekly maintenance programs built around reliability, communication, and execution quality. Our team handles recurring care so your landscape remains an asset instead of another ongoing management task. We focus on clean standards and predictable results, not rushed visits or inconsistent service windows.",
      "In Pierce County neighborhoods, growth patterns shift quickly between seasons. What looks controlled in one week can feel overgrown by the next, especially around edges, walkways, and entry planting beds. Our weekly service rhythm is designed to stay ahead of that curve. We combine mowing and trimming with targeted detailing where appearance and safety matter most, including fence lines, sidewalk boundaries, and drainage-sensitive corners. This layered approach helps your property look intentionally maintained rather than periodically corrected.",
      "A dependable maintenance program also protects long-term landscape health. Over-pruning, delayed cleanup, and inconsistent bed care can weaken plant performance and create avoidable replacement costs. We observe plant condition over time and adjust care intensity based on season, moisture, and growth rate. That means you get steadier performance without overworking the landscape. When improvements are needed, we recommend practical upgrades with clear pricing and timing, so decisions are easy and performance-focused.",
      "Homeowners often tell us their previous service provider was difficult to rely on. Missed visits, unclear communication, and variable quality create frustration even on smaller properties. We built our Tacoma weekly maintenance offering to solve that problem directly. Service expectations are defined clearly, and our crew standards stay consistent across every visit. If a weather event or schedule shift requires an adjustment, we communicate early so you are never left guessing what will happen next.",
      "Weekly service can also be the foundation for staged property upgrades. Many clients begin with recurring maintenance, then add targeted projects such as walkway refinements, bed redesign, turf improvements, or hardscape cleanup once baseline care is stable. Because we already understand the site, those upgrades can be planned faster and integrated without disrupting ongoing service. This creates a practical path from maintenance to enhancement without starting over with a new contractor relationship.",
      "Our weekly programs are designed to balance affordability and finish quality. We do not overload visits with unnecessary tasks, and we do not cut corners on visible standards that influence curb appeal. Each visit is focused on the high-impact details that keep your property looking intentionally maintained. Over time, that consistency protects not only appearance but also resale confidence, because buyers and appraisers notice when exterior maintenance has been disciplined. For clients who want reliable results without managing every detail themselves, this service model creates real peace of mind.",
      "If your goal is simple, reliable, high-quality weekly landscape care in Tacoma, Velocity Landscapes provides the structure to make that happen. We serve Tacoma, Lakewood, Puyallup, Spanaway, and nearby Pierce County communities with maintenance programs that prioritize consistency, respect for your property, and long-term exterior value.",
    ],
    process: [
      {
        step: "01",
        title: "Property Setup Visit",
        description:
          "We review your site layout, priorities, and current condition to define a practical weekly service plan.",
      },
      {
        step: "02",
        title: "Routine Launch",
        description:
          "Weekly maintenance begins with consistent execution around lawn, bed, edge, and cleanup standards.",
      },
      {
        step: "03",
        title: "Seasonal Adjustments",
        description:
          "Tasks are shifted by season to match growth intensity, weather exposure, and plant health needs.",
      },
      {
        step: "04",
        title: "Condition Monitoring",
        description:
          "We identify issues early, from irrigation concerns to bed decline, before they become expensive repairs.",
      },
      {
        step: "05",
        title: "Optional Enhancements",
        description:
          "When needed, we phase in focused upgrades that improve curb appeal without disrupting regular service.",
      },
    ],
    beforeAfter: [
      {
        label: "Perimeter Cleanup",
        outcome: "Improved boundary clarity and curb-facing presentation through consistent edge and fence-line care.",
        before: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "Before image of basic perimeter lawn condition",
        },
        after: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "After image showing a refined fence-line maintenance finish",
        },
      },
      {
        label: "Entry Path Polish",
        outcome: "Better walkway definition and cleaner approach visibility for daily use and guest arrival.",
        before: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "Before image of side path and planting condition",
        },
        after: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "After image of cleaned and refined pathway area",
        },
      },
    ],
    faqs: [
      {
        question: "What is included in weekly landscape maintenance?",
        answer:
          "Typical service includes mowing, trimming, edging, bed touch-up, and site cleanup, customized to your property needs.",
      },
      {
        question: "Do you offer service outside Tacoma?",
        answer:
          "Yes. We serve Tacoma plus nearby areas including Lakewood, Puyallup, Spanaway, and other Pierce County communities.",
      },
      {
        question: "Can weekly service include seasonal cleanup visits?",
        answer:
          "Yes. Seasonal cleanups and enhancement tasks can be integrated into your ongoing maintenance plan.",
      },
      {
        question: "Is this service suitable for small properties?",
        answer:
          "Yes. We support compact residential properties as well as larger homes that need dependable weekly care.",
      },
      {
        question: "How quickly can service start?",
        answer:
          "Start timelines depend on current route capacity, but we can typically schedule setup consultations promptly.",
      },
    ],
    ctaTitle: "Get Reliable Weekly Landscape Care in Tacoma",
    ctaBody:
      "Request a maintenance consultation to build a weekly service plan matched to your property goals and schedule.",
  },

  "artificial-turf-installation-tacoma": {
    slug: "artificial-turf-installation-tacoma",
    metaTitle: "Artificial Turf Installation Tacoma | Low-Maintenance Lawns",
    metaDescription:
      "Artificial turf installation in Tacoma with proper base prep, drainage design, and clean edge integration for long-lasting low-maintenance landscapes.",
    heroKicker: "Low-Maintenance Lawn Systems",
    heroTitle: "Artificial Turf Installation in Tacoma with True Base Integrity.",
    heroDescription:
      "Velocity Landscapes installs premium artificial turf systems for Tacoma properties that need clean appearance, low upkeep, and reliable drainage performance.",
    heroImage: "/images/projects/turf-project-01/turf.jpeg",
    projectGallery: [
      {
        src: "/images/projects/turf-project-01/turf.jpeg",
        alt: "Completed turf project view in Tacoma",
        caption: "Finished View",
      },
      {
        src: "/images/projects/turf-project-01/SCR-20260225-jsxd.jpeg",
        alt: "Turf project angle showing yard condition",
        caption: "Project Angle 1",
      },
      {
        src: "/images/projects/turf-project-01/SCR-20260225-jtmo.jpeg",
        alt: "Turf project angle showing perimeter and lawn",
        caption: "Project Angle 2",
      },
      {
        src: "/images/projects/turf-project-01/SCR-20260225-juam.jpeg",
        alt: "Turf project image showing lawn coverage",
        caption: "Project Angle 3",
      },
      {
        src: "/images/projects/turf-project-01/SCR-20260225-jwfl.jpeg",
        alt: "Turf project detail from additional view",
        caption: "Project Angle 4",
      },
      {
        src: "/images/projects/turf-project-01/SCR-20260225-jwmf.png",
        alt: "Turf project final image showing completed surface",
        caption: "Project Angle 5",
      },
    ],
    benefits: [
      {
        title: "Strong Base Under the Turf",
        description:
          "We prepare and compact the base correctly so turf stays smooth and drains well.",
      },
      {
        title: "Clean Edges and Transitions",
        description:
          "Edges are finished cleanly against patios, beds, and walkways for a natural finished look.",
      },
      {
        title: "Green Look All Year",
        description:
          "Your lawn keeps a clean, green look through wet winters and dry summer months.",
      },
    ],
    longCopy: [
      "Artificial turf installation in Tacoma has evolved well beyond basic roll-out products. Property owners now expect turf systems that look natural, drain effectively, and integrate cleanly with architecture and hardscape. Velocity Landscapes delivers artificial turf projects that start with correct sub-base preparation and finish with refined edge detailing. We do not treat turf as a shortcut. It is a technical landscape system that requires proper grading, compaction, and material selection to perform over time in Pierce County weather.",
      "Many turf failures come from what you cannot see after installation. Uneven excavation depth, weak compaction, and poor drainage pathways create rippling, puddling, and seam visibility within a short timeframe. We avoid those issues by building a stable base profile tailored to site conditions. In Tacoma’s rainfall patterns, drainage planning is essential. We evaluate where runoff should move and how adjacent surfaces influence water behavior so the finished lawn remains usable and visually clean after storms.",
      "Product selection is matched to your property goals. Some clients prioritize a highly manicured look for front-yard presentation. Others need child- and pet-friendly performance for active backyard use. We review pile height, density, color blend, and infill strategy to align with those priorities. Edge conditions are also planned in detail. Turf that terminates abruptly or loosely around beds and hardscape tends to look unfinished. Our installations focus on tight transitions, secure perimeter treatment, and calm geometry.",
      "Artificial turf is often paired with broader low-maintenance landscape upgrades. In Tacoma and Lakewood projects, we frequently combine turf installation with paver pathways, retaining transitions, and modern planting beds to create a complete exterior environment. This integrated approach improves functionality while keeping future upkeep manageable. Rather than replacing one maintenance burden with another, the landscape is designed for long-term simplicity and visual balance.",
      "We keep the project transparent from consultation through completion. Estimates include preparation assumptions, materials, and finishing details so you can compare options clearly. During construction, we manage staging and cleanup carefully to reduce disruption. If subgrade surprises are uncovered, we explain practical correction paths before proceeding. This disciplined communication helps clients make confident decisions without the stress that usually comes from vague landscaping bids.",
      "Maintenance for artificial turf is straightforward but still important. We provide practical guidance on brushing cadence, debris removal, and periodic inspections at seams and edges so the surface keeps its clean profile. For pet zones, we outline rinse and sanitation routines that protect comfort and hygiene. This post-installation support helps clients protect the value of their investment and avoid premature wear. The result is a low-maintenance lawn system that stays attractive in all seasons without the weekly mowing, patching, and fertilization demands of natural turf.",
      "For homeowners and property managers who want a polished, low-maintenance lawn appearance without weekly mowing demands, artificial turf can be an excellent fit. The key is installation quality. Velocity Landscapes provides Tacoma artificial turf systems built on proper base engineering, drainage logic, and design-focused finishing so the result stays durable, clean, and visually consistent year-round.",
    ],
    process: [
      {
        step: "01",
        title: "Site Review & Use Planning",
        description:
          "We evaluate how the turf zone will be used and map drainage and transition requirements before design is finalized.",
      },
      {
        step: "02",
        title: "Excavation & Base Build",
        description:
          "Unsuitable material is removed and replaced with compacted base layers shaped for stability and runoff control.",
      },
      {
        step: "03",
        title: "Turf Layout & Seaming",
        description:
          "Panels are positioned for minimal seam visibility and secured for long-term consistency under regular use.",
      },
      {
        step: "04",
        title: "Infill & Grooming",
        description:
          "Appropriate infill is applied and brushed to support blade posture, comfort, and appearance.",
      },
      {
        step: "05",
        title: "Edge & Drainage Verification",
        description:
          "Final review confirms transition quality and drainage behavior so your turf performs as designed.",
      },
    ],
    beforeAfter: [
      {
        label: "Patchy Lawn to Structured Surface",
        outcome: "Converted high-maintenance lawn section into a clean, low-upkeep turf zone with controlled edge transitions.",
        before: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "Before image of inconsistent lawn conditions",
        },
        after: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "After image showing structured landscape transitions",
        },
      },
      {
        label: "Utility Side Yard Upgrade",
        outcome: "Improved usability in a narrow side yard with clear walk paths and cleaner visual structure.",
        before: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "Before image of narrow side yard before turf installation",
        },
        after: {
          src: "/images/velocity/placeholder-landscape.svg",
          alt: "After image of upgraded side yard with cleaner finish",
        },
      },
    ],
    faqs: [
      {
        question: "How long does artificial turf last in Tacoma conditions?",
        answer:
          "With quality materials and proper installation, residential turf systems can perform well for many years with minimal upkeep.",
      },
      {
        question: "Will artificial turf drain during heavy rain?",
        answer:
          "Yes, when the base and grading are constructed correctly. Drainage planning is a key part of our installation approach.",
      },
      {
        question: "Is turf suitable for pet areas?",
        answer:
          "Yes. We can specify turf and infill options appropriate for pets and provide maintenance guidance for odor control and hygiene.",
      },
      {
        question: "Can turf be installed with paver or retaining wall features?",
        answer:
          "Absolutely. Turf is often integrated with pavers, edging, and wall systems for a cohesive low-maintenance design.",
      },
      {
        question: "Do you serve all of Pierce County for turf projects?",
        answer:
          "We serve Tacoma and nearby Pierce County communities including Lakewood, Puyallup, and Spanaway.",
      },
    ],
    ctaTitle: "Design a Low-Maintenance Tacoma Turf System",
    ctaBody:
      "Schedule a consultation to review turf options, drainage strategy, and integration details for your exterior plan.",
  },

  "sod-installation-tacoma": {
    slug: "sod-installation-tacoma",
    metaTitle: "Sod Installation Tacoma & Pierce County | Lawn Install Contractor",
    metaDescription:
      "Professional sod installation and lawn install service in Tacoma and Pierce County. Owner-led prep, grading, and installation for durable, finished lawn results.",
    heroKicker: "Lawn Install Contractor",
    heroTitle: "Sod Installation in Tacoma & Pierce County",
    heroDescription:
      "Owner-led sod projects backed by 10+ years in the trades, with experienced crew support when needed for larger installs across Tacoma and Pierce County.",
    heroImage: "/images/projects/Sod/sod-after1.jpeg",
    projectGallery: [
      {
        src: "/images/projects/Sod/sod-before1.jpeg",
        alt: "Sod installation site preparation before lawn install in Tacoma WA",
        caption: "Before Install",
      },
      {
        src: "/images/projects/Sod/sod-after1.jpeg",
        alt: "Completed sod installation and finished lawn in Tacoma WA",
        caption: "After Install",
      },
    ],
    benefits: [
      {
        title: "Soil Prep That Helps Sod Root",
        description:
          "We prep and level the soil first so new sod roots faster and lasts longer.",
      },
      {
        title: "Clean Edges Around Hardscape",
        description:
          "Edges are trimmed and aligned cleanly around patios, beds, and walkways.",
      },
      {
        title: "Owner-Supervised Install",
        description:
          "The owner oversees installation so quality stays consistent from prep to final walkthrough.",
      },
    ],
    includedItems: [
      "On-site estimate and lawn layout planning",
      "Removal of failed turf and rough debris as needed",
      "Grade correction and soil prep for sod acceptance",
      "Sod delivery, layout, and seam alignment",
      "First watering sequence and establishment guidance",
      "Final walkthrough with care instructions",
    ],
    commonProblems: [
      "Patchy or thinning lawns that never fill in evenly",
      "Uneven yard areas that collect water or scalp during mowing",
      "Old lawns with poor root zone and compacted soil",
      "Visible transition issues along patios, walkways, and fences",
      "Inconsistent irrigation coverage causing stressed turf zones",
    ],
    longCopy: [
      "Sod installation in Tacoma is often treated like a cosmetic refresh, but long-term results depend on preparation quality. Most lawns that fail early were installed over weak subgrade, shallow prep, or inconsistent moisture management. Velocity Landscapes approaches lawn installs as a construction project, not a quick roll-out. We evaluate grade behavior, remove weak surface layers where needed, and build a stable base so the sod can establish quickly. This is how we deliver lawns that look finished at install and continue to perform after the first season.",
      "Every yard has a different constraint profile. Some properties have low corners where water sits after rain. Others have compacted areas from repeated traffic, pets, or prior equipment use. In Tacoma and Pierce County, those conditions are common and directly affect sod performance. During the estimate, we map problem zones and define whether regrading, soil amendment, or drainage adjustment should be included before installation. Correcting those issues up front is more cost-effective than replacing failed sections later.",
      "Execution quality during installation is where projects are won or lost. We sequence prep so grading, leveling, and moisture control are aligned before the first roll goes down. Sod layout is planned for clean seam orientation and controlled edge conditions at patios, beds, and fences. We avoid rushed cuts and uneven patching that create visible lines after establishment. The result is a cleaner visual field with better root contact across the full lawn footprint.",
      "Water startup is equally important. New sod in Tacoma can fail from under-watering or over-watering in the first establishment window. We provide a practical initial watering strategy based on season and exposure so the turf can knit into the prepared base. If irrigation adjustments are needed, we can include that work in the same plan so coverage is not left to chance. This coordinated approach reduces stress and protects the investment from day one.",
      "For homeowners planning broader exterior upgrades, sod installation can be phased with retaining walls, pavers, and drainage corrections. Completing structural work first and finishing with lawn installation usually yields better results and fewer rework costs. We routinely coordinate these phases so your project stays cleanly sequenced and visually consistent at completion. That coordination is a major difference between generic lawn installs and contractor-led outdoor construction.",
      "If your goal is a finished lawn that actually holds quality over time, prep discipline matters as much as the sod itself. Velocity Landscapes delivers Tacoma and Pierce County sod installation with clear planning, predictable sequencing, and owner-led quality control from estimate through final walkthrough.",
    ],
    process: [
      {
        step: "01",
        title: "Estimate",
        description:
          "Assess lawn condition, grade behavior, and drainage needs to define the correct installation plan.",
      },
      {
        step: "02",
        title: "Prep",
        description:
          "Complete demolition and base preparation, including grading and soil conditioning for sod acceptance.",
      },
      {
        step: "03",
        title: "Install",
        description:
          "Lay sod with seam control, edge detailing, and startup watering sequence for stable establishment.",
      },
      {
        step: "04",
        title: "Final Walkthrough",
        description:
          "Review irrigation guidance, first-weeks care steps, and finish quality with the owner on site.",
      },
    ],
    beforeAfter: [
      {
        label: "Tacoma Lawn Transformation",
        outcome: "Upgraded from rough yard condition to a clean, fully installed lawn with stabilized finish grading.",
        before: {
          src: "/images/projects/Sod/sod-before1.jpeg",
          alt: "Before sod installation showing site prep condition in Tacoma WA",
        },
        after: {
          src: "/images/projects/Sod/sod-after1.jpeg",
          alt: "After sod installation showing completed green lawn in Tacoma WA",
        },
      },
    ],
    internalLinks: [
      { label: "All Services", href: "/services" },
      { label: "Retaining Walls Tacoma", href: "/retaining-walls-tacoma" },
      { label: "Pavers Tacoma", href: "/pavers-tacoma" },
      { label: "Project Portfolio", href: "/projects" },
    ],
    faqs: [
      {
        question: "How soon can you install sod after the estimate?",
        answer:
          "Scheduling depends on route and material availability, but most Tacoma-area sod projects can be started quickly once project is approved.",
      },
      {
        question: "Do you handle grade correction before sod installation?",
        answer:
          "Yes. Grade prep is part of the core installation when needed because sod performance depends on the underlying surface.",
      },
      {
        question: "Can sod installation be combined with irrigation work?",
        answer:
          "Yes. We can include irrigation updates in the same plan so coverage aligns with the new lawn footprint.",
      },
      {
        question: "How long does a new sod lawn take to establish?",
        answer:
          "Initial establishment usually happens within a few weeks, with full rooting and durability improving over the first growth cycle.",
      },
      {
        question: "Do you serve both Tacoma and surrounding Pierce County cities?",
        answer:
          "Yes. We provide sod installation across Tacoma, Lakewood, Puyallup, Spanaway, and nearby Pierce County neighborhoods.",
      },
    ],
    ctaTitle: "Get a Contractor-Level Lawn Install Plan",
    ctaBody:
      "Request a consultation for sod installation in Tacoma and Pierce County with prep, install, and walkthrough steps clearly defined.",
  },

  "irrigation-tacoma": {
    slug: "irrigation-tacoma",
    metaTitle: "Irrigation Installation & Repair Tacoma | Pierce County",
    metaDescription:
      "Irrigation installation and repair in Tacoma and Pierce County. Zone planning, controller setup, leak correction, and owner-led system walkthroughs.",
    heroKicker: "Irrigation Installation & Repair",
    heroTitle: "Irrigation Services in Tacoma & Pierce County",
    heroDescription:
      "Owner-led irrigation projects backed by 10+ years in the trades, with experienced crew support when needed for larger install and repair projects.",
    heroImage: "/images/landing/project-1-after-1.png",
    benefits: [
      {
        title: "Right Water in the Right Areas",
        description:
          "We set zones based on sun and shade so each area gets the water it actually needs.",
      },
      {
        title: "Repairs and Upgrades in One Visit",
        description:
          "We fix broken parts and upgrade old components so the system runs reliably.",
      },
      {
        title: "Water-Smart Settings",
        description:
          "Settings are dialed in to keep plants healthy while reducing wasted water.",
      },
    ],
    includedItems: [
      "System estimate and coverage review",
      "Zone layout and component planning",
      "Pipe, valve, and sprinkler head install or replacement",
      "Controller setup and schedule calibration",
      "Leak and pressure performance checks",
      "Final walkthrough with operating instructions",
    ],
    commonProblems: [
      "Dry spots and inconsistent lawn coverage",
      "Overspray onto sidewalks, fences, and hardscape",
      "Broken sprinkler heads and recurring leaks",
      "Controller schedules that waste water or miss zones",
      "Uneven pressure causing weak or flooded spray patterns",
    ],
    longCopy: [
      "Irrigation installation and repair in Tacoma is less about hardware and more about coverage logic. Many systems fail because zones were never mapped for real site conditions. Velocity Landscapes projects irrigation with the same contractor discipline used on hardscape projects: assess demand by area, build clean routing, and verify performance before turnover. Whether you need a new installation or targeted repair work, our goal is straightforward: reliable watering, controlled usage, and clean integration with your overall landscape plan.",
      "Tacoma and Pierce County properties often have mixed exposure zones with different sun, slope, and soil behavior. A flat, shaded side yard should not be watered the same as a full-sun frontage. We evaluate those conditions during the estimate and align zone design accordingly. This reduces overwatering, runoff, and plant stress while improving visual consistency across turf and beds. Good irrigation should feel invisible in operation but obvious in results.",
      "Repair work demands diagnostic discipline. Replacing heads without checking pressure, valve function, and controller programming usually creates repeat failures. We trace issues to their source before recommending fixes, then provide clear options for repair versus upgrade where appropriate. That transparency is important for clients managing investment priorities while still needing long-term reliability. You should know exactly what is being fixed and why it matters.",
      "For installations, we coordinate pipe routing and component placement to avoid unnecessary disruption while protecting serviceability. Heads are aligned for even arc coverage, and controller programming is set with practical baseline schedules that can be adjusted by season. If drainage behavior or grade constraints affect irrigation performance, we flag those issues during planning so the finished system is not working against site conditions.",
      "Irrigation often works best as part of a broader build sequence. During sod installation, drainage correction, or hardscape upgrades, we can align irrigation work so your entire landscape system performs together. This avoids rework and eliminates the common issue of finished surfaces being reopened for utility corrections later. Coordinated sequencing protects schedule, planning control, and finish quality.",
      "If your current system is unreliable or your property needs irrigation designed correctly from the start, Velocity Landscapes provides Tacoma and Pierce County service with clear planning, disciplined installation, and owner-led communication through final walkthrough.",
    ],
    process: [
      {
        step: "01",
        title: "Estimate",
        description:
          "Review current coverage, pressure behavior, and system goals to define an install or repair plan.",
      },
      {
        step: "02",
        title: "Prep",
        description:
          "Plan zones, route lines, and stage components so installation or repair work is cleanly sequenced.",
      },
      {
        step: "03",
        title: "Install",
        description:
          "Complete system installation or targeted repairs, then calibrate heads and controller settings.",
      },
      {
        step: "04",
        title: "Final Walkthrough",
        description:
          "Confirm zone operation, explain controller settings, and hand off a practical maintenance routine.",
      },
    ],
    beforeAfter: [
      {
        label: "Irrigation-Covered Lawn Recovery",
        outcome: "Improved lawn quality and consistency after system correction and coverage alignment.",
        before: {
          src: "/images/landing/project-1-before-1.png",
          alt: "Before irrigation correction with inconsistent lawn condition in Tacoma",
        },
        after: {
          src: "/images/landing/project-1-after-1.png",
          alt: "After irrigation correction with healthier lawn coverage in Tacoma",
        },
      },
    ],
    internalLinks: [
      { label: "All Services", href: "/services" },
      { label: "Retaining Walls Tacoma", href: "/retaining-walls-tacoma" },
      { label: "Pavers Tacoma", href: "/pavers-tacoma" },
      { label: "Project Portfolio", href: "/projects" },
    ],
    faqs: [
      {
        question: "Do you handle both irrigation installs and repairs?",
        answer:
          "Yes. We provide new system installation, troubleshooting, component replacement, and controller upgrades.",
      },
      {
        question: "Can you fix zones that are overwatering or missing areas?",
        answer:
          "Yes. We rebalance coverage by adjusting zones, pressure behavior, and head configuration for more consistent results.",
      },
      {
        question: "Do you provide controller setup and programming?",
        answer:
          "Yes. We configure baseline schedules and explain how to adjust settings for Tacoma seasonal changes.",
      },
      {
        question: "Can irrigation work be combined with sod or drainage projects?",
        answer:
          "Absolutely. Coordinating irrigation with sod and drainage usually improves performance and avoids rework.",
      },
      {
        question: "Do you service properties outside Tacoma proper?",
        answer:
          "Yes. We serve Tacoma plus surrounding Pierce County areas including Lakewood, Puyallup, and Spanaway.",
      },
    ],
    ctaTitle: "Book an Irrigation Estimate in Tacoma",
    ctaBody:
      "Request a consultation for irrigation installation or repair in Tacoma and Pierce County with pricing, timeline, and system guidance clearly outlined.",
  },

  "drainage-tacoma": {
    slug: "drainage-tacoma",
    metaTitle: "Yard Drainage Solutions Tacoma | Pierce County Drainage",
    metaDescription:
      "Yard drainage solutions in Tacoma and Pierce County including grading correction, catch basins, and drainage routing to prevent pooling and runoff damage.",
    heroKicker: "Drainage & Water Control",
    heroTitle: "Yard Drainage Solutions in Tacoma & Pierce County",
    heroDescription:
      "Owner-led drainage projects backed by 10+ years in the trades, with experienced crew support when needed for larger correction and rebuild projects.",
    heroImage: "/images/landing/project-1-after-2.png",
    benefits: [
      {
        title: "Find the Real Source of Water Problems",
        description:
          "We track where water starts, where it collects, and where it should go before recommending fixes.",
      },
      {
        title: "Drainage That Works With the Whole Yard",
        description:
          "Drainage is planned with retaining walls, pavers, and grading so everything works together.",
      },
      {
        title: "Built for Tacoma Rain",
        description:
          "We install durable drainage solutions built for Tacoma rain and saturated soil conditions.",
      },
    ],
    includedItems: [
      "On-site drainage estimate and problem mapping",
      "Grade correction planning and slope strategy",
      "Drainage component selection (catch, channel, or subsurface routes)",
      "Excavation, install, and outlet integration",
      "Surface restoration at transition points",
      "Final walkthrough with water-flow verification",
    ],
    commonProblems: [
      "Standing water near patios, walkways, and entries",
      "Runoff moving toward home foundations or crawl areas",
      "Saturated lawn zones that stay muddy after rain",
      "Erosion at edges, side yards, or grade transitions",
      "Recurring puddling around retaining or hardscape sections",
    ],
    longCopy: [
      "Drainage problems in Tacoma rarely stay small. What starts as occasional puddling often becomes erosion, soft subgrade, and damage to hardscape or lawn areas. Velocity Landscapes approaches drainage as a structural problem first, then a finish-detail problem second. We diagnose how water is moving across the property, identify failure points, and build correction paths that align with existing grades and site use. This contractor approach prevents short-term patch fixes that fail during the next heavy rain cycle.",
      "Pierce County properties often combine flat zones with abrupt transitions, creating hidden flow issues around fences, side yards, and walkways. During estimate we map high-to-low movement, pooling points, and surface constraints before recommending solutions. Depending on conditions, the plan may include grading adjustments, catch systems, controlled outlets, and transition integration with existing hardscape. Clear diagnosis at this stage is critical because the wrong fix can redirect water to a worse area.",
      "Execution quality is what separates drainage corrections that last from ones that need repeated rework. We build with sequence discipline: establish correct grades, install routing components, and protect outlet function before restoring surfaces. If paver or retaining elements are involved, we coordinate those details so finished geometry supports water movement instead of blocking it. This integrated sequencing protects both performance and visual quality.",
      "Many clients contact us after multiple failed attempts by general landscape crews that addressed symptoms instead of source conditions. We avoid that by tying recommendations directly to observed site behavior and practical construction methods. You receive clear pricing and work boundaries so you can evaluate options with confidence. If larger reconstruction is needed, we phase work so water control infrastructure is completed before finish-level upgrades.",
      "Drainage correction is also a strong foundation for other improvements. Sod installation, irrigation upgrades, and hardscape projects all perform better when water is managed correctly first. We can combine projects where it makes sense so your project moves in a single coordinated build path rather than disconnected fixes. That approach usually improves both timeline and total cost predictability.",
      "If your yard has persistent pooling, runoff pressure, or erosion concerns, Velocity Landscapes provides Tacoma and Pierce County drainage solutions with owner-led communication, code-conscious installation, and final walkthrough verification focused on long-term reliability.",
    ],
    process: [
      {
        step: "01",
        title: "Estimate",
        description:
          "Document water behavior, pooling zones, and risk points to define the right correction strategy.",
      },
      {
        step: "02",
        title: "Prep",
        description:
          "Set grade targets, mark routing paths, and prepare excavation areas for clean installation.",
      },
      {
        step: "03",
        title: "Install",
        description:
          "Install drainage components, adjust grades, and integrate outlets with surrounding surfaces.",
      },
      {
        step: "04",
        title: "Final Walkthrough",
        description:
          "Review flow paths, explain maintenance points, and confirm completion against plan.",
      },
    ],
    beforeAfter: [
      {
        label: "Drainage + Hardscape Correction",
        outcome: "Stabilized edge condition and improved water behavior with corrected surface alignment.",
        before: {
          src: "/images/landing/project-1-before-2.png",
          alt: "Before yard drainage correction with unstable edge condition in Tacoma",
        },
        after: {
          src: "/images/landing/project-1-after-2.png",
          alt: "After drainage correction with completed edge and paver alignment in Tacoma",
        },
      },
    ],
    internalLinks: [
      { label: "All Services", href: "/services" },
      { label: "Retaining Walls Tacoma", href: "/retaining-walls-tacoma" },
      { label: "Pavers Tacoma", href: "/pavers-tacoma" },
      { label: "Project Portfolio", href: "/projects" },
    ],
    faqs: [
      {
        question: "How do you determine the right drainage solution?",
        answer:
          "We map how water behaves on site and recommend correction based on source conditions, grade constraints, and property use.",
      },
      {
        question: "Do you install French drains, catch basins, and grading corrections?",
        answer:
          "Yes. We project the appropriate combination depending on the problem instead of applying a one-size-fits-all approach.",
      },
      {
        question: "Can drainage work be done with retaining walls or pavers?",
        answer:
          "Yes. We frequently integrate drainage with retaining and hardscape projects so systems perform together.",
      },
      {
        question: "Will drainage correction tear up the whole yard?",
        answer:
          "Project depends on severity, but we stage work to solve the issue while minimizing unnecessary disturbance.",
      },
      {
        question: "Do you serve all of Tacoma and Pierce County for drainage projects?",
        answer:
          "Yes. We provide drainage estimates and installation across Tacoma and surrounding Pierce County service areas.",
      },
    ],
    ctaTitle: "Fix Drainage Problems Before They Become Structural Costs",
    ctaBody:
      "Request a free drainage estimate in Tacoma and Pierce County with clear correction project, install sequence, and final verification.",
  },

  "concrete-driveways-tacoma": {
    slug: "concrete-driveways-tacoma",
    metaTitle: "Concrete Driveways Tacoma | Concrete Patios & Walkways",
    metaDescription:
      "Owner-led concrete driveway, patio, and walkway installation in Tacoma and Pierce County with structural prep, drainage planning, and clean finish execution.",
    heroKicker: "Concrete Flatwork Contractor",
    heroTitle: "Concrete Driveways, Patios & Walkways in Tacoma",
    heroDescription:
      "Velocity Landscapes installs engineered concrete flatwork with disciplined base prep, control-joint planning, and finish detail for long-term performance.",
    heroImage: "/images/projects/concrete-driveway/drivewayafter.jpeg",
    projectGallery: [
      {
        src: "/images/projects/concrete-driveway/drivewaybefore.jpeg",
        alt: "Before concrete driveway replacement in Tacoma WA",
        caption: "Before Driveway",
      },
      {
        src: "/images/projects/concrete-driveway/drivewayafter.jpeg",
        alt: "Completed concrete driveway replacement in Tacoma WA",
        caption: "After Driveway",
      },
      {
        src: "/images/projects/concrete-driveway/SCR-20260226-ukiw.jpeg",
        alt: "Completed concrete walkway and driveway transition in Tacoma WA",
        caption: "Finished Walkway",
      },
      {
        src: "/images/projects/concrete-driveway/SCR-20260226-ukbt.jpeg",
        alt: "Concrete driveway demolition phase in Tacoma WA",
        caption: "Demolition View 1",
      },
      {
        src: "/images/projects/concrete-driveway/SCR-20260226-ukfs.jpeg",
        alt: "Driveway demolition and base prep phase in Tacoma WA",
        caption: "Demolition View 2",
      },
      {
        src: "/images/projects/concrete-driveway/SCR-20260226-ukbt.jpeg",
        alt: "Concrete removal and grading layout in Tacoma WA",
        caption: "Demolition View 3",
      },
    ],
    benefits: [
      {
        title: "Strong Prep Under Every Slab",
        description:
          "We prep the base correctly so driveways and walkways stay stronger over time.",
      },
      {
        title: "Proper Slope and Water Runoff",
        description:
          "We set proper slope so water drains off the slab instead of pooling.",
      },
      {
        title: "Clean Finish You Can See",
        description:
          "You get clean joints, straight edges, and a finished look that holds up.",
      },
    ],
    includedItems: [
      "On-site consultation and project planning",
      "Demolition and base preparation as required",
      "Forming, reinforcement, and joint layout",
      "Concrete placement and finish detailing",
      "Cure protection and final walkthrough",
    ],
    commonProblems: [
      "Cracked or uneven driveways causing drainage issues",
      "Failing patio slabs with edge separation",
      "Walkways with poor slope and recurring puddling",
      "Mismatched transitions between concrete and hardscape",
    ],
    longCopy: [
      "Concrete work in Tacoma should be treated as structural construction, not just a surface replacement. Most flatwork problems begin below the visible finish: weak base prep, inconsistent compaction, or poor slope control. Velocity Landscapes handles concrete driveways, patios, and walkways with an owner-led process that prioritizes long-term slab behavior before finish details are applied.",
      "For each project we assess access loads, site drainage movement, and adjacent grades before the pour sequence is finalized. This planning stage determines where joints belong, how transitions should be formed, and what slope is needed for reliable runoff behavior in Pierce County weather conditions.",
      "Construction sequencing is disciplined. We establish stable subgrade, install reinforcement where needed, and form edges for clean alignment with existing structures. During placement and finishing, we maintain control over surface consistency and transition geometry so the finished slab looks composed and performs as expected.",
      "Our quoting process is transparent and practical. Clients receive clear pricing boundaries and timeline expectations before work starts. Whether your project is a driveway rebuild, patio extension, or full concrete circulation upgrade, we execute with the same performance-first standard from consultation to final walkthrough.",
    ],
    process: [
      {
        step: "01",
        title: "Consultation",
        description:
          "Review slab conditions, traffic loads, and drainage constraints to define the right concrete plan.",
      },
      {
        step: "02",
        title: "Project Plan & Estimate",
        description:
          "Confirm dimensions, reinforcement strategy, finish options, and sequencing before construction starts.",
      },
      {
        step: "03",
        title: "Construction",
        description:
          "Complete prep, forming, pour, and finish with owner-supervised quality control.",
      },
      {
        step: "04",
        title: "Final Walkthrough",
        description:
          "Review finish details, cure guidance, and long-term maintenance recommendations.",
      },
    ],
    beforeAfter: [
      {
        label: "Driveway Replacement Progression",
        outcome: "Removed cracked slab sections and rebuilt the driveway with clean finish and reinforced edges.",
        before: {
          src: "/images/projects/concrete-driveway/drivewaybefore.jpeg",
          alt: "Before concrete driveway replacement in Tacoma WA",
        },
        after: {
          src: "/images/projects/concrete-driveway/drivewayafter.jpeg",
          alt: "After completed concrete driveway replacement in Tacoma WA",
        },
      },
      {
        label: "Walkway + Access Upgrade",
        outcome: "Reworked access path and slab transitions for cleaner circulation and long-term durability.",
        before: {
          src: "/images/projects/concrete-driveway/SCR-20260226-ukfs.jpeg",
          alt: "Before driveway and walkway demolition layout in Tacoma WA",
        },
        after: {
          src: "/images/projects/concrete-driveway/SCR-20260226-ukiw.jpeg",
          alt: "After concrete walkway and side access installation in Tacoma WA",
        },
      },
    ],
    internalLinks: [
      { label: "All Services", href: "/services" },
      { label: "Retaining Walls Tacoma", href: "/retaining-walls-tacoma" },
      { label: "Paver Patios Tacoma", href: "/paver-patios-tacoma" },
      { label: "Project Portfolio", href: "/projects" },
    ],
    faqs: [
      {
        question: "Do you install both concrete driveways and patios?",
        answer:
          "Yes. We handle driveway slabs, patio pours, walkways, and connected concrete circulation projects.",
      },
      {
        question: "How do you reduce concrete cracking risk?",
        answer:
          "We control prep quality, reinforcement, and joint spacing so slabs can perform with less stress over time.",
      },
      {
        question: "Can concrete be integrated with pavers or retaining walls?",
        answer:
          "Yes. We frequently coordinate concrete with hardscape and retaining projects for one cohesive build.",
      },
      {
        question: "Do you serve Tacoma and surrounding Pierce County cities?",
        answer:
          "Yes. We serve Tacoma, Lakewood, Puyallup, Spanaway, and nearby Pierce County communities.",
      },
      {
        question: "Can I request phased concrete upgrades?",
        answer:
          "Absolutely. We can phase driveway, patio, and walkway projects to align with timeline and property priorities.",
      },
    ],
    ctaTitle: "Plan Concrete Flatwork That Performs for Years",
    ctaBody:
      "Request a consultation for concrete driveway, patio, or walkway project in Tacoma and Pierce County.",
  },

  "landscape-renovations-tacoma": {
    slug: "landscape-renovations-tacoma",
    metaTitle: "Landscape Renovations Tacoma | Design + Build Contractor",
    metaDescription:
      "Full landscape renovation and design-build service in Tacoma and Pierce County, including grading, hardscape, sod, irrigation, and drainage integration.",
    heroKicker: "Design + Build Renovations",
    heroTitle: "Full Landscape Renovations in Tacoma",
    heroDescription:
      "Owner-led renovations from concept through installation, delivering grading, hardscape, lawn systems, and utility coordination in one build path.",
    heroImage: "/images/projects/full-renovation/SCR-20260226-unuw.jpeg",
    projectGallery: [
      {
        src: "/images/projects/full-renovation/SCR-20260226-unuw.jpeg",
        alt: "Completed full landscape renovation with finished lawn in Tacoma WA",
        caption: "Finished Lawn View",
      },
      {
        src: "/images/projects/full-renovation/project-1-after-1.png",
        alt: "Completed backyard renovation with patio cover and lawn in Tacoma WA",
        caption: "Finished Backyard View",
      },
      {
        src: "/images/projects/full-renovation/SCR-20260225-kaav.png",
        alt: "Aerial view of full yard renovation site before final install in Tacoma WA",
        caption: "Pre-Install Drone View",
      },
      {
        src: "/images/projects/full-renovation/project-1-before-1.png",
        alt: "Overgrown backyard condition before full landscape renovation in Tacoma WA",
        caption: "Before View 1",
      },
      {
        src: "/images/projects/full-renovation/project-1-before-2.png",
        alt: "Rough yard condition before full landscape renovation in Tacoma WA",
        caption: "Before View 2",
      },
    ],
    benefits: [
      {
        title: "One Team, One Plan",
        description:
          "One team plans and builds the whole project so phases stay organized and on schedule.",
      },
      {
        title: "Grade and Drainage Solved First",
        description:
          "We solve grade and drainage first so finished materials perform better long-term.",
      },
      {
        title: "Owner-Led From Start to Finish",
        description:
          "Owner-led oversight keeps communication clear and quality consistent.",
      },
    ],
    includedItems: [
      "Site walkthrough and renovation planning",
      "Grading and layout correction",
      "Hardscape and structural feature installation",
      "Sod, irrigation, and drainage integration",
      "Final detailing and walkthrough handoff",
    ],
    commonProblems: [
      "Yards with mixed failures across grade, drainage, and hardscape",
      "Fragmented installs from multiple contractors with no unified plan",
      "Outdoor spaces that feel unfinished or hard to maintain",
      "Recurring water issues damaging landscape investments",
    ],
    longCopy: [
      "Full landscape renovations in Tacoma require more than cosmetic upgrades. When grading, drainage, and hardscape are not planned as one system, projects look good briefly but underperform over time. Velocity Landscapes approaches renovations with contractor-level sequencing so structural fundamentals are addressed before finish-level materials are installed.",
      "Our renovation process starts with practical site analysis: movement flow, slope behavior, drainage pressure, and project priorities. From there we define a build path that can include retaining structures, paver or concrete surfaces, lawn installation, irrigation upgrades, and finishing details. This integrated approach keeps execution efficient and reduces change-order risk.",
      "Because renovations often involve multiple trades and constraints, owner-led oversight matters. We keep communication direct, provide clear pricing boundaries, and adjust sequencing when site conditions change. That reduces downtime and keeps progress aligned with quality standards rather than rushing toward short-term completion.",
      "Whether you are rebuilding a tired yard or planning a full exterior reset for long-term value, our Tacoma renovation service is designed to deliver stable performance, clean finish quality, and predictable project flow.",
    ],
    process: [
      {
        step: "01",
        title: "Consultation",
        description:
          "Walk the property, define priorities, and map constraints that affect planning and sequencing.",
      },
      {
        step: "02",
        title: "Project Plan & Estimate",
        description:
          "Build a phased or full renovation plan with clear deliverables and timeline.",
      },
      {
        step: "03",
        title: "Construction",
        description:
          "Execute structural prep, surface installation, and systems integration with owner-led oversight.",
      },
      {
        step: "04",
        title: "Final Walkthrough",
        description:
          "Confirm finish quality, drainage behavior, and maintenance guidance for long-term performance.",
      },
    ],
    beforeAfter: [
      {
        label: "Yard Condition to Finished Lawn",
        outcome: "Transformed an overgrown yard into a clean, usable outdoor space with completed lawn installation.",
        before: {
          src: "/images/projects/full-renovation/project-1-before-1.png",
          alt: "Before image of overgrown Tacoma yard before full renovation",
        },
        after: {
          src: "/images/projects/full-renovation/project-1-after-1.png",
          alt: "After image of completed Tacoma landscape renovation",
        },
      },
      {
        label: "Pre-Install Layout to Final Presentation",
        outcome: "Upgraded bare layout conditions into a finished, homeowner-ready lawn environment.",
        before: {
          src: "/images/projects/full-renovation/SCR-20260225-kaav.png",
          alt: "Before aerial site layout for Tacoma full landscape renovation",
        },
        after: {
          src: "/images/projects/full-renovation/SCR-20260226-unuw.jpeg",
          alt: "After completed full landscape renovation lawn in Tacoma WA",
        },
      },
    ],
    internalLinks: [
      { label: "All Services", href: "/services" },
      { label: "Concrete Flatwork Tacoma", href: "/concrete-driveways-tacoma" },
      { label: "Retaining Walls Tacoma", href: "/retaining-walls-tacoma" },
      { label: "Project Portfolio", href: "/projects" },
    ],
    faqs: [
      {
        question: "What is included in a full landscape renovation?",
        answer:
          "Typical projects include grading, hardscape, lawn installation, irrigation updates, and drainage correction.",
      },
      {
        question: "Can you phase renovations across multiple stages?",
        answer:
          "Yes. We can prioritize structural phases first, then complete finish work in planned stages.",
      },
      {
        question: "Do you handle both design direction and construction?",
        answer:
          "Yes. We provide design-build planning and owner-led installation coordination in one process.",
      },
      {
        question: "Do renovations require tearing everything out?",
        answer:
          "Not always. We evaluate what can be retained and what should be rebuilt for long-term performance.",
      },
      {
        question: "What areas do you serve?",
        answer:
          "We serve Tacoma and nearby Pierce County areas including Lakewood, Puyallup, and Spanaway.",
      },
    ],
    ctaTitle: "Build a Complete Outdoor Renovation Plan",
    ctaBody:
      "Request a consultation for full landscape renovation project in Tacoma and Pierce County.",
  },

  "new-construction-landscape-tacoma": {
    slug: "new-construction-landscape-tacoma",
    metaTitle: "New Construction Landscape Tacoma | Development Installations",
    metaDescription:
      "New construction landscaping in Tacoma and Pierce County for builders, developments, and commercial properties needing reliable install execution.",
    heroKicker: "Builder + Development Partner",
    heroTitle: "New Construction Landscape Installation in Tacoma",
    heroDescription:
      "Velocity Landscapes supports builders and developers with scalable crews, schedule alignment, and quality-controlled landscape installation.",
    heroImage: "/images/projects/NEW-construction/newafter2.png",
    projectGallery: [
      {
        src: "/images/projects/NEW-construction/newbefore1.jpeg",
        alt: "Before new construction landscape condition in Tacoma WA",
        caption: "Site Condition 1",
      },
      {
        src: "/images/projects/NEW-construction/newbefore2.jpeg",
        alt: "Before grading and exterior prep at Tacoma new construction site",
        caption: "Site Condition 2",
      },
      {
        src: "/images/projects/NEW-construction/newbefore3.jpeg",
        alt: "Before hardscape and landscape completion at Tacoma new build",
        caption: "Site Condition 3",
      },
      {
        src: "/images/projects/NEW-construction/newafter1.jpeg",
        alt: "Completed new construction landscape installation in Tacoma WA",
        caption: "Completed View 1",
      },
      {
        src: "/images/projects/NEW-construction/newafter2.png",
        alt: "Completed grading and landscape finish for new construction in Tacoma WA",
        caption: "Completed View 2",
      },
      {
        src: "/images/projects/NEW-construction/newafter3.jpeg",
        alt: "Finished new development landscape detail in Tacoma WA",
        caption: "Completed View 3",
      },
      {
        src: "/images/projects/NEW-construction/newafter4.jpeg",
        alt: "Final exterior landscape finish at Tacoma new construction property",
        caption: "Completed View 4",
      },
      {
        src: "/images/projects/NEW-construction/SCR-20260225-luog.jpeg",
        alt: "New construction project photo from Tacoma installation sequence",
        caption: "Field Progress",
      },
      {
        src: "/images/projects/NEW-construction/SCR-20260225-mdbw.jpeg",
        alt: "New construction landscape field progress in Tacoma WA",
        caption: "Site Progress",
      },
    ],
    benefits: [
      {
        title: "Built to Match Construction Schedules",
        description:
          "We stay aligned with build milestones so landscape work does not delay closeout.",
      },
      {
        title: "Right-Sized Crew Support",
        description:
          "Owner-led oversight with extra crew support keeps larger jobs moving smoothly.",
      },
      {
        title: "Consistent Quality Across Phases",
        description:
          "Quality standards stay consistent across every phase from mobilization to turnover.",
      },
    ],
    includedItems: [
      "Pre-install coordination with builder or site superintendent",
      "Site prep, rough grading, and finish grading",
      "Hardscape and softscape installation by phase",
      "Irrigation and drainage components as planned",
      "Punch-list response and project turnover support",
    ],
    commonProblems: [
      "Missed handoff dates due to poor contractor coordination",
      "Inconsistent installation quality across multiple lots or phases",
      "Drainage and grade failures discovered late in closeout",
      "Communication gaps between field crews and project management",
    ],
    longCopy: [
      "New construction landscaping requires contractor discipline, not reactive yard service. Builders and developers need install teams that can coordinate with evolving schedules, maintain quality standards, and close projects cleanly. Velocity Landscapes provides owner-led execution with scalable field support for Tacoma and Pierce County development projects.",
      "Our process begins with planning alignment and sequencing. We review grading targets, access constraints, handoff milestones, and required finish standards before mobilization. This reduces field conflicts and keeps landscape work integrated with broader construction workflow.",
      "During execution, we focus on repeatable quality and direct communication. Whether the project involves model homes, production lots, or mixed-use site areas, our team tracks phase completion and addresses punch items quickly. We prioritize long-term performance, not short-term shortcutting that creates callbacks later.",
      "If your project needs a landscape partner that can support schedule pressure without losing workmanship standards, we can provide structured delivery from initial coordination through final turnover.",
    ],
    process: [
      {
        step: "01",
        title: "Consultation",
        description:
          "Review site plans, milestones, and installation priorities with your project team.",
      },
      {
        step: "02",
        title: "Project Plan & Estimate",
        description:
          "Define phase-based deliverables, material assumptions, and installation sequencing.",
      },
      {
        step: "03",
        title: "Construction",
        description:
          "Execute with owner-led field control and scalable crew deployment for larger projects.",
      },
      {
        step: "04",
        title: "Final Walkthrough",
        description:
          "Complete closeout review, punch-list items, and handoff documentation.",
      },
    ],
    beforeAfter: [
      {
        label: "New Build Exterior Completion",
        outcome: "Converted rough exterior conditions into a completed landscape-ready presentation for turnover.",
        before: {
          src: "/images/projects/NEW-construction/newbefore1.jpeg",
          alt: "Before image of rough new construction exterior condition in Tacoma WA",
        },
        after: {
          src: "/images/projects/NEW-construction/newafter1.jpeg",
          alt: "After image of completed landscape and hardscape installation in Tacoma WA",
        },
      },
      {
        label: "Site Prep to Turnover Finish",
        outcome: "Improved grade control, finish continuity, and final curb presentation for project handoff.",
        before: {
          src: "/images/projects/NEW-construction/newbefore2.jpeg",
          alt: "Before image of Tacoma new development site before final landscape completion",
        },
        after: {
          src: "/images/projects/NEW-construction/newafter2.png",
          alt: "After image of Tacoma new development site with completed landscape installation",
        },
      },
    ],
    internalLinks: [
      { label: "Commercial Landscaping Tacoma", href: "/commercial-landscaping-tacoma" },
      { label: "Landscape Renovations Tacoma", href: "/landscape-renovations-tacoma" },
      { label: "All Services", href: "/services" },
      { label: "Project Portfolio", href: "/projects" },
    ],
    faqs: [
      {
        question: "Do you work with builders and developers?",
        answer:
          "Yes. We support residential and commercial development teams with planned installation sequencing.",
      },
      {
        question: "Can you scale for multi-lot or phased projects?",
        answer:
          "Yes. We deploy additional experienced crews while maintaining owner-supervised quality control.",
      },
      {
        question: "Do you handle drainage and grading in new construction projects?",
        answer:
          "Yes. Grade and water control components are integrated where needed for long-term performance.",
      },
      {
        question: "How do you handle punch-list items?",
        answer:
          "We provide structured closeout support and timely punch completion based on agreed milestones.",
      },
      {
        question: "What service area do you cover?",
        answer:
          "We provide new construction landscape installation across Tacoma and Pierce County.",
      },
    ],
    ctaTitle: "Coordinate Your Landscape Project with a Reliable Build Partner",
    ctaBody:
      "Request a consultation for new construction landscape installation in Tacoma and Pierce County.",
  },

  "yard-cleanup-tacoma": {
    slug: "yard-cleanup-tacoma",
    metaTitle: "Property Cleanup Tacoma | Seasonal Site Work & Refreshes",
    metaDescription:
      "Seasonal property cleanup and site work in Tacoma, including grading adjustments, drainage corrections, and exterior refreshes for residential and commercial properties.",
    heroKicker: "Property Enhancements & Site Work",
    heroTitle: "Seasonal Property Cleanup and Site Work in Tacoma",
    heroDescription:
      "Owner-led cleanup and refresh projects focused on restoring site function, presentation, and readiness for larger landscape improvements.",
    heroImage: "/images/landing/project-1-after-1.png",
    benefits: [
      {
        title: "Cleanup With a Clear Plan",
        description:
          "We start with a clear plan so cleanup work is efficient and high-impact.",
      },
      {
        title: "Ready for the Next Upgrade",
        description:
          "Cleanup can be phased to support future hardscape, lawn, or drainage upgrades.",
      },
      {
        title: "Owner-Checked Quality",
        description:
          "Owner oversight keeps quality and communication consistent from estimate to completion.",
      },
    ],
    includedItems: [
      "Seasonal property cleanup planning",
      "Debris and overgrowth reduction",
      "Site preparation and grade touch-ups",
      "Drainage correction and runoff management",
      "Property refresh detailing for resale or occupancy",
    ],
    commonProblems: [
      "Overgrown or neglected exterior conditions reducing curb appeal",
      "Yard areas that need prep before major installation work",
      "Minor grade and drainage issues causing muddy or unusable zones",
      "Property refresh needs before listing, leasing, or handoff",
    ],
    longCopy: [
      "Property cleanup in Tacoma can be strategic when it is handled as site work rather than low-detail labor. Velocity Landscapes provides owner-led cleanup and refresh projects designed to restore order, improve usability, and prepare properties for next-phase improvements.",
      "Our approach prioritizes structural and functional issues first: overgrowth that blocks circulation, drainage trouble spots, unstable grade transitions, and neglected edges that reduce property presentation. Once those fundamentals are addressed, we complete finish-level cleanup that makes the site visibly ready.",
      "This service is often used as a first phase before retaining walls, concrete, pavers, sod, or full renovations. By cleaning and stabilizing the site first, installation work moves faster and with fewer cost surprises. We provide clear pricing and deliverables so you know what is included and what optional upgrades are available.",
      "For homeowners, investors, and property managers who need reliable exterior reset work in Tacoma and Pierce County, we deliver practical cleanup and site enhancement solutions with contractor-level execution.",
    ],
    process: [
      {
        step: "01",
        title: "Consultation",
        description:
          "Review site condition, cleanup priorities, and any next-phase construction goals.",
      },
      {
        step: "02",
        title: "Project Plan & Estimate",
        description:
          "Define cleanup, site work, and optional enhancement items with clear deliverables.",
      },
      {
        step: "03",
        title: "Construction",
        description:
          "Complete cleanup, prep, and correction work with owner-led quality checks.",
      },
      {
        step: "04",
        title: "Final Walkthrough",
        description:
          "Verify site condition and review recommended next-phase upgrades if needed.",
      },
    ],
    beforeAfter: [
      {
        label: "Property Refresh Progression",
        outcome: "Moved from neglected yard conditions to a clean, prepared site with better function and presentation.",
        before: {
          src: "/images/landing/project-1-before-1.png",
          alt: "Before image of overgrown Tacoma property condition",
        },
        after: {
          src: "/images/landing/project-1-after-1.png",
          alt: "After image of cleaned and refreshed Tacoma property",
        },
      },
    ],
    internalLinks: [
      { label: "Landscape Renovations Tacoma", href: "/landscape-renovations-tacoma" },
      { label: "Drainage Solutions Tacoma", href: "/services/drainage" },
      { label: "All Services", href: "/services" },
      { label: "Project Portfolio", href: "/projects" },
    ],
    faqs: [
      {
        question: "What is included in a seasonal property cleanup?",
        answer:
          "Typical project includes overgrowth reduction, debris removal, edge cleanup, and functional site reset items.",
      },
      {
        question: "Can cleanup be combined with grading or drainage corrections?",
        answer:
          "Yes. We frequently pair cleanup with grading and drainage improvements for better long-term results.",
      },
      {
        question: "Do you offer cleanup for commercial properties?",
        answer:
          "Yes. We support residential, commercial, and development properties depending on project requirements.",
      },
      {
        question: "Is this only for one-time jobs?",
        answer:
          "No. One-time refreshes and recurring maintenance transitions are both available.",
      },
      {
        question: "Do you serve all of Pierce County?",
        answer:
          "We serve Tacoma and surrounding Pierce County cities including Lakewood, Puyallup, and Spanaway.",
      },
    ],
    ctaTitle: "Schedule a Property Cleanup and Site Work Consultation",
    ctaBody:
      "Request a consultation for seasonal cleanup, prep, and exterior refresh work in Tacoma and Pierce County.",
  },
};
