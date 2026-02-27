import Image from "next/image";
import Link from "next/link";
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
  image: "/images/projects/turf-project-01/turf.jpeg",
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

const featuredTransformation = {
  location: "Tacoma, WA",
  before: "/images/projects/NEW-construction/newbefore1.jpeg",
  after: "/images/projects/NEW-construction/newafter1.jpeg",
  outcome: "See how we transform properties from rough ground to finished outdoor spaces.",
  highlights: ["Engineered retaining wall", "Drainage correction", "New hardscape, turf, and grading"],
} as const;

const heroTrustPoints = [
  { icon: "▣", label: "Owner-Led Projects" },
  { icon: "✓", label: "Licensed & Insured" },
  { icon: "◉", label: "Serving Tacoma & Pierce County" },
] as const;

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

      <main>
        <section className="home-hero home-hero-full">
          <div className="hero-media-layer" aria-hidden="true">
            <video
              className="hero-video"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster="/images/hero-poster.jpg"
            >
              <source media="(min-width: 761px)" src="/video/hero-video.webm" type="video/webm" />
              <source media="(min-width: 761px)" src="/video/hero-video.mp4" type="video/mp4" />
            </video>
            <Image
              src="/images/projects/turf-project-01/turf.jpeg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="hero-mobile-fallback"
            />
            <div className="hero-overlay" />
          </div>
          <div className="container hero-full-content">
            <div className="hero-copy-block">
              <p className="eyebrow">Tacoma & Pierce County Landscape Construction</p>
              <h1>Built to Last. Designed to Elevate.</h1>
              <p className="lede">
                Retaining walls, paver patios, concrete driveways, and full yard renovations built for long-term
                performance.
              </p>

              <div className="hero-actions">
                <Link href="/contact" className="btn btn-primary hero-cta-primary">
                  Schedule a Consultation
                </Link>
                <a href={`tel:${siteConfig.phoneE164}`} className="btn btn-ghost">
                  Call {siteConfig.phone}
                </a>
              </div>

              <ul className="hero-trust-strip">
                {heroTrustPoints.map((item) => (
                  <li key={item.label}>
                    <span className="hero-trust-icon" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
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
                <div className="proof-project-layout">
                  <div className="before-after-images">
                    <figure className="before-panel">
                      <span className="proof-badge">Before</span>
                      <Image
                        src={featuredTransformation.before}
                        alt="Before new construction landscape condition in Tacoma WA"
                        width={1024}
                        height={768}
                        loading="lazy"
                        sizes="(max-width: 960px) 100vw, 45vw"
                      />
                      <figcaption>Before</figcaption>
                    </figure>
                    <figure className="after-panel">
                      <span className="proof-badge">After</span>
                      <Image
                        src={featuredTransformation.after}
                        alt="After new construction landscape installation in Tacoma WA"
                        width={1024}
                        height={768}
                        loading="lazy"
                        sizes="(max-width: 960px) 100vw, 45vw"
                      />
                      <figcaption>After</figcaption>
                    </figure>
                  </div>

                  <aside className="project-highlights">
                    <p className="project-highlights-kicker">Project Highlights</p>
                    <ul>
                      {featuredTransformation.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </aside>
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
              {signatureServices.map((service, index) => (
                <article
                  className={`card service-card signature-card ${index === 0 ? "service-card-featured" : ""}`}
                  key={service.title}
                >
                  <span className={`service-icon service-icon-${index + 1}`} aria-hidden="true" />
                  <h3 className="t-card-title">{service.title}</h3>
                  <p>{service.description}</p>
                  <ul className="signature-link-list">
                    {service.links.map((item) => (
                      <li key={`${item.href}-${item.label}`}>
                        <Link href={item.href}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                  <Link href={service.links[0].href} className="card-learn-more">
                    Learn More <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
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

      <SiteFooter />
    </>
  );
}
