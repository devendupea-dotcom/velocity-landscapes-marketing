import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  CalendarDays,
  Layers,
  LayoutGrid,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { QuickConsultationForm } from "@/src/components/QuickConsultationForm";
import { SiteFooter } from "@/src/components/SiteFooter";
import { SiteHeader } from "@/src/components/SiteHeader";
import { pageMetadata } from "@/src/seo";
import { siteConfig } from "@/src/siteConfig";

export const metadata = pageMetadata({
  title: "Landscape Construction Tacoma | Retaining Walls, Concrete Driveways & Renovations",
  description:
    "Owner-led landscape construction specializing in retaining walls, concrete driveways, and full outdoor renovations across Tacoma and Pierce County.",
  path: "/",
  image: "/images/hero-retaining-wall.jpg",
});

const signatureServices = [
  {
    title: "Structural Hardscape",
    description:
      "Retaining walls, paver patios, walkways, and concrete driveways built for durability and long-term performance.",
    links: [
      { label: "Retaining Walls (Tacoma)", href: "/retaining-walls-tacoma" },
      { label: "Paver Patios & Walkways", href: "/paver-patios-tacoma" },
      { label: "Concrete Driveways, Patios & Walkways", href: "/concrete-driveways-tacoma" },
    ],
  },
  {
    title: "Full Landscape Renovations",
    description: "Complete yard renovations from design and grading to final installation.",
    links: [
      { label: "Landscape Design + Build", href: "/landscape-renovations-tacoma" },
      { label: "Full Yard Renovations", href: "/landscape-renovations-tacoma" },
      { label: "Sod Installation", href: "/services/sod-installation" },
      { label: "Irrigation & Drainage", href: "/services/irrigation" },
    ],
  },
  {
    title: "Commercial & Development Work",
    description: "New construction landscaping for developments, builders, and commercial properties.",
    links: [
      { label: "New Construction Landscaping", href: "/new-construction-landscape-tacoma" },
      { label: "Commercial Landscape Installation", href: "/commercial-landscaping-tacoma" },
      { label: "HOA / Property Maintenance", href: "/services/commercial-landscape-maintenance" },
    ],
  },
  {
    title: "Property Enhancements & Site Work",
    description: "Site improvements that solve drainage issues, improve grading, and enhance curb appeal.",
    links: [
      { label: "Seasonal Property Cleanups", href: "/yard-cleanup-tacoma" },
      { label: "Site Preparation", href: "/landscape-renovations-tacoma" },
      { label: "Grading Adjustments", href: "/services/drainage" },
      { label: "Drainage Corrections", href: "/services/drainage" },
      { label: "Property Refreshes", href: "/projects" },
    ],
  },
] as const;

const serviceCardIcons: LucideIcon[] = [Layers, LayoutGrid, Building2, Wrench];

const featuredTransformation = {
  location: "Tacoma, WA",
  before: "/images/landing/project-1-before-2.png",
  during: "/images/projects/full-renovation/project-2-during.jpeg",
  after: "/images/landing/project-1-after-2.png",
  outcome: "Full-yard progression showing before, during build, and finished result in one timeline view.",
} as const;

const heroTrustPoints: ReadonlyArray<{ icon: LucideIcon; label: string }> = [
  { icon: UserCheck, label: "Owner-Led Projects" },
  { icon: ShieldCheck, label: "Licensed & Insured" },
  { icon: MapPin, label: "Serving Tacoma & Pierce County" },
];

const whyPoints = [
  {
    title: "Owner-Led Projects",
    detail: "Direct owner oversight from consultation through final walkthrough.",
  },
  {
    title: "Built for Tacoma Soil & Weather",
    detail: "Installation methods are tuned for local rainfall, grade pressure, and seasonal cycles.",
  },
  {
    title: "Clear Pricing & Communication",
    detail: "You get straightforward pricing, clear updates, and no guessing about next steps.",
  },
  {
    title: "Experienced Crews for Any Scale",
    detail: "Skilled crews are deployed as needed for small upgrades or larger phased builds.",
  },
] as const;

const processSteps = [
  {
    step: "01",
    title: "Consultation",
    detail: "On-site review of goals, constraints, and performance priorities.",
  },
  {
    step: "02",
    title: "Project Plan & Estimate",
    detail: "We outline the materials, timeline, and total cost before construction begins.",
  },
  {
    step: "03",
    title: "Construction",
    detail: "Owner-supervised execution with disciplined prep and clean staging.",
  },
  {
    step: "04",
    title: "Final Walkthrough",
    detail: "Finish check, performance review, and handoff guidance.",
  },
] as const;

const serviceAreaCities = ["Tacoma", "Lakewood", "Puyallup", "Spanaway"] as const;

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main className="home-main">
        <section className="home-hero home-hero-full">
          <div className="hero-media-layer" aria-hidden="true">
            <picture className="hero-picture">
              <source media="(max-width: 760px)" srcSet="/images/hero-retaining-wall-mobile.jpg" />
              <img src="/images/hero-retaining-wall.jpg" alt="" className="hero-bg-image" loading="eager" fetchPriority="high" />
            </picture>
            <div className="hero-overlay-base" />
            <div className="hero-overlay-left" />
            <div className="hero-overlay-vignette" />
          </div>
          <div className="hero-full-content">
            <div className="hero-center-shell">
              <div className="hero-copy-block">
                <p className="eyebrow">Tacoma & Pierce County Landscape Construction</p>
                <h1>
                  <span className="hero-headline-line">Built to Last.</span>
                  <span className="hero-headline-line">Designed to Elevate.</span>
                </h1>
                <p className="lede">
                  Retaining walls, paver patios, concrete driveways, and full yard renovations built for long-term
                  durability.
                </p>

                <div className="hero-actions">
                  <Link href="/contact" className="btn btn-primary hero-cta-primary">
                    <CalendarDays size={18} aria-hidden="true" />
                    Schedule a Consultation
                  </Link>
                  <a href={`tel:${siteConfig.phoneE164}`} className="btn btn-ghost">
                    <Phone size={17} aria-hidden="true" />
                    Call {siteConfig.phone}
                  </a>
                </div>

                <ul className="hero-trust-strip">
                  {heroTrustPoints.map((item) => (
                    <li key={item.label}>
                      <span className="hero-trust-icon" aria-hidden="true">
                        <item.icon size={14} strokeWidth={2} />
                      </span>
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad section-alt reveal-section" id="proof" data-reveal>
          <div className="container">
            <div className="section-heading left proof-heading">
              <p className="eyebrow">Proof</p>
              <h2>Real Projects. Real Results.</h2>
              <p className="proof-note">{featuredTransformation.outcome}</p>
            </div>

            <div className="before-after-grid">
              <article className="before-after-card">
                <div className="before-after-head">
                  <p className="project-location">{featuredTransformation.location}</p>
                  <p>{featuredTransformation.outcome}</p>
                </div>
                <div className="before-after-images before-after-images-process">
                  <figure className="before-panel">
                    <span className="proof-badge">Before</span>
                    <Image
                      src={featuredTransformation.before}
                      alt="Before full yard renovation with overgrown lawn condition in Tacoma WA"
                      width={1024}
                      height={768}
                      loading="lazy"
                      sizes="(max-width: 960px) 100vw, 30vw"
                    />
                    <figcaption>Before</figcaption>
                  </figure>
                  <figure className="during-panel">
                    <span className="proof-badge">During</span>
                    <Image
                      src={featuredTransformation.during}
                      alt="During full yard renovation showing active grading and site preparation in Tacoma WA"
                      width={1024}
                      height={768}
                      loading="lazy"
                      sizes="(max-width: 960px) 100vw, 30vw"
                    />
                    <figcaption>During</figcaption>
                  </figure>
                  <figure className="after-panel">
                    <span className="proof-badge">After</span>
                    <Image
                      src={featuredTransformation.after}
                      alt="After full yard renovation with finished lawn installation in Tacoma WA"
                      width={1024}
                      height={768}
                      loading="lazy"
                      sizes="(max-width: 960px) 100vw, 30vw"
                    />
                    <figcaption>After</figcaption>
                  </figure>
                </div>
              </article>
            </div>

            <div className="section-actions">
              <Link href="/projects" className="btn btn-ghost">
                View More Projects
              </Link>
            </div>
          </div>
        </section>

        <section className="section-pad reveal-section" id="services" data-reveal>
          <div className="container">
            <div className="section-heading left">
              <p className="eyebrow">Signature Services</p>
              <h2>What We Build</h2>
            </div>

            <div className="signature-grid">
              {signatureServices.map((service, index) => {
                const ServiceIcon = serviceCardIcons[index];

                return (
                  <article
                    className={`card service-card signature-card ${index === 0 ? "service-card-featured" : ""}`}
                    key={service.title}
                  >
                    <span className="service-icon-badge" aria-hidden="true">
                      <ServiceIcon className="service-icon-svg" />
                    </span>
                    <h3 className="t-card-title">{service.title}</h3>
                    <p className="signature-card-description">{service.description}</p>
                    <ul className="signature-link-list">
                      {service.links.map((item) => (
                        <li key={`${item.href}-${item.label}`}>
                          <span className="signature-link-marker" aria-hidden="true" />
                          <Link href={item.href}>{item.label}</Link>
                        </li>
                      ))}
                    </ul>
                    <Link href={service.links[0].href} className="card-learn-more">
                      <span>Learn More</span>
                      <span className="card-learn-more-arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-pad section-alt reveal-section" id="why-velocity" data-reveal>
          <div className="container">
            <div className="section-heading left">
              <p className="eyebrow">Why Velocity</p>
              <h2>Why Homeowners &amp; Builders Choose Velocity</h2>
            </div>
            <div className="why-grid">
              {whyPoints.map((point, index) => (
                <article className="why-card" key={point.title}>
                  <span className={`why-icon why-icon-${index + 1}`} aria-hidden="true" />
                  <h3 className="t-card-title">{point.title}</h3>
                  <p>{point.detail}</p>
                </article>
              ))}
            </div>
            <p className="why-filter-line">
              We prioritize long-term structural performance over short-term cost cutting.
            </p>
          </div>
        </section>

        <section className="section-pad home-process reveal-section" data-reveal>
          <div className="container">
            <div className="section-heading left">
              <p className="eyebrow">Process</p>
              <h2>From Consultation to Final Walkthrough</h2>
              <p>A simple, organized process from start to finish.</p>
            </div>
            <div className="timeline-grid">
              {processSteps.map((item) => (
                <article className="timeline-step" key={item.step}>
                  <p className="timeline-number">{item.step}</p>
                  <h3 className="t-card-title">{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="service-area-strip reveal-section" id="service-areas" data-reveal>
          <div className="container service-area-strip-inner">
            <p className="service-area-strip-title">Serving Tacoma + Pierce County</p>
            <p className="service-area-strip-copy">
              Serving {serviceAreaCities.join(", ")}, and wider Pierce County.
            </p>
          </div>
        </section>

        <section className="section-pad final-cta-block reveal-section" data-reveal>
          <div className="container final-cta-inner">
            <h2>Planning a retaining wall, driveway, or full yard renovation?</h2>
            <p>
              Schedule a consultation to review your project details, materials, and timeline.
            </p>
            <p className="cta-response-time">We typically respond within 24 hours.</p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-primary final-cta-primary">
                Schedule a Consultation
              </Link>
              <a href={`tel:${siteConfig.phoneE164}`} className="btn btn-ghost">
                Call {siteConfig.phone}
              </a>
            </div>
            <div className="quick-consultation-shell">
              <p className="quick-consultation-title">Tell Us About Your Project</p>
              <QuickConsultationForm />
            </div>
          </div>
        </section>
      </main>

      <div className="mobile-hero-cta-bar" role="region" aria-label="Quick actions">
        <a href={`tel:${siteConfig.phoneE164}`} className="mobile-hero-cta mobile-hero-cta-call">
          <Phone size={16} aria-hidden="true" />
          <span>Call</span>
        </a>
        <Link href="/contact" className="mobile-hero-cta mobile-hero-cta-schedule">
          <CalendarDays size={16} aria-hidden="true" />
          <span>Schedule</span>
        </Link>
      </div>

      <SiteFooter />
    </>
  );
}
