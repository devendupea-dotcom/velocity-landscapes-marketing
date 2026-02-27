import Image from "next/image";
import Link from "next/link";
import { LandingEstimateForm } from "@/src/components/LandingEstimateForm";
import { pageMetadata } from "@/src/seo";
import { siteConfig } from "@/src/siteConfig";

export const metadata = pageMetadata({
  title: "Tacoma Retaining Wall Installation Specialists",
  description:
    "Conversion-focused retaining wall estimate page for Tacoma homeowners. Structural wall systems, drainage-first installation, and rapid consultation scheduling.",
  path: "/lp/retaining-walls-tacoma",
  image: "/images/landing/project-1-after-1.png",
  noIndex: true,
});

const benefits = [
  "Drainage and reinforcement built into the core installation",
  "Owner-led retaining wall installations",
  "Clear quote structure with no pricing ambiguity",
  "Tacoma and Pierce County site consultations",
] as const;

const reviews: Array<{ quote: string; byline: string }> = [];

const includedItems = [
  {
    title: "Site Assessment",
    detail: "Evaluate grade pressure, water flow, access limits, and wall alignment options.",
  },
  {
    title: "Drainage Strategy",
    detail: "Set rear-drainage and outlet planning to reduce hydrostatic pressure behind the wall.",
  },
  {
    title: "Structural Build",
    detail: "Install base, courses, and caps with stability-first sequencing and clean finish control.",
  },
  {
    title: "Final Review",
    detail: "Walk through completed project, performance details, and long-term maintenance guidance.",
  },
] as const;

const faqs = [
  {
    question: "How quickly can we get a retaining wall estimate in Tacoma?",
    answer:
      "Most estimate requests are reviewed within one business day, with site consultations scheduled based on route availability.",
  },
  {
    question: "Do you handle drainage as part of retaining wall installation?",
    answer:
      "Yes. Drainage planning is built into our wall plan to protect long-term structural performance.",
  },
  {
    question: "Can you replace an older or failing wall system?",
    answer:
      "Yes. We regularly replace deteriorated walls and rework adjacent grades to improve stability and runoff control.",
  },
] as const;

export default function RetainingWallsLandingPage() {
  return (
    <main className="lp-page lp-page-premium">
      <section className="lp-topbar">
        <div className="container lp-topbar-inner">
          <Link href="/" className="lp-brand" aria-label={`${siteConfig.name} home`}>
            <Image src="/brand/velocity/logo.png" alt={siteConfig.name} width={40} height={40} priority />
            <span>{siteConfig.name}</span>
          </Link>
          <a href={`tel:${siteConfig.phoneE164}`}>{siteConfig.phone}</a>
        </div>
      </section>

      <section className="lp-hero section-pad">
        <div className="container lp-hero-grid">
          <div className="lp-hero-copy">
            <p className="eyebrow">Tacoma Retaining Wall Specialists</p>
            <h1>Retaining Walls Built for Structural Confidence in Tacoma.</h1>
            <p className="lede">
              Protect your property from slope movement and runoff damage with engineered wall systems designed for
              Tacoma and Pierce County conditions.
            </p>

            <ul className="lp-bullets">
              {benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>

            <div className="hero-actions">
              <a href="#quote-form" className="btn btn-primary">
                Request Wall Quote
              </a>
              <a href={`tel:${siteConfig.phoneE164}`} className="btn btn-ghost">
                Call {siteConfig.phone}
              </a>
            </div>

            {reviews.length ? (
              <div className="lp-review-strip">
                {reviews.map((review) => (
                  <article className="card" key={review.quote}>
                    <p className="review-quote">&quot;{review.quote}&quot;</p>
                    <p className="review-byline">{review.byline}</p>
                  </article>
                ))}
              </div>
            ) : null}
          </div>

          <aside className="lp-form-wrap" id="quote-form">
            <h2>Request Your Retaining Wall Estimate</h2>
            <p className="lp-form-sub">Fast response with project, materials, and installation path.</p>
            <LandingEstimateForm
              formId="retaining-wall-lp-form"
              serviceLabel="Retaining Walls Tacoma"
              ctaLabel="Request Consultation"
            />
          </aside>
        </div>
      </section>

      <section className="lp-cta-repeat">
        <div className="container lp-cta-repeat-inner">
          <p>Current retaining wall install windows are limited. Reserve your site review while this schedule block is open.</p>
          <a className="btn btn-primary" href="#quote-form">
            Request Consultation
          </a>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="section-heading left">
            <p className="eyebrow">Before/After Transformation</p>
            <h2>One Tacoma project progression from unstable edge to finished wall system.</h2>
          </div>

          <div className="before-after-grid">
            <article className="before-after-card">
              <div className="before-after-head">
                <h3>Grade Stabilization Phase</h3>
                <p>Initial condition and structural upgrade after installation.</p>
              </div>
              <div className="before-after-images">
                <figure>
                  <Image
                    src="/images/landing/project-1-before-1.png"
                    alt="Before retaining wall installation in Tacoma"
                    width={1024}
                    height={768}
                    sizes="(max-width: 960px) 100vw, 45vw"
                    loading="lazy"
                  />
                  <figcaption>Before</figcaption>
                </figure>
                <figure>
                  <Image
                    src="/images/landing/project-1-after-1.png"
                    alt="After retaining wall installation in Tacoma"
                    width={1024}
                    height={768}
                    sizes="(max-width: 960px) 100vw, 45vw"
                    loading="lazy"
                  />
                  <figcaption>After</figcaption>
                </figure>
              </div>
            </article>

            <article className="before-after-card">
              <div className="before-after-head">
                <h3>Hardscape Finish Phase</h3>
                <p>Final paver and wall detail alignment after structural build completion.</p>
              </div>
              <div className="before-after-images">
                <figure>
                  <Image
                    src="/images/landing/project-1-before-2.png"
                    alt="Before hardscape finishing around retaining area"
                    width={1024}
                    height={768}
                    sizes="(max-width: 960px) 100vw, 45vw"
                    loading="lazy"
                  />
                  <figcaption>Before</figcaption>
                </figure>
                <figure>
                  <Image
                    src="/images/landing/project-1-after-2.png"
                    alt="After hardscape finishing around retaining area"
                    width={1024}
                    height={768}
                    sizes="(max-width: 960px) 100vw, 45vw"
                    loading="lazy"
                  />
                  <figcaption>After</figcaption>
                </figure>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section-pad section-alt">
        <div className="container">
          <div className="section-heading left">
            <p className="eyebrow">What Your Quote Includes</p>
            <h2>A complete retaining wall project, not fragmented line items.</h2>
          </div>

          <div className="two-col-grid">
            {includedItems.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-cta-repeat">
        <div className="container lp-cta-repeat-inner">
          <p>Need clarity on timeline and materials before you commit? Start with a consultation.</p>
          <a className="btn btn-primary" href="#quote-form">
            Request Wall Quote
          </a>
        </div>
      </section>

      <section className="section-pad">
        <div className="container lp-process-grid">
          <div>
            <div className="section-heading left">
              <p className="eyebrow">Process</p>
              <h2>Fast conversion path from inquiry to install schedule.</h2>
            </div>
            <ul className="lp-process-list">
              <li>
                <h3>1. Site Review</h3>
                <p>We assess grade pressure, drainage behavior, and structural requirements.</p>
              </li>
              <li>
                <h3>2. Project Plan & Estimate</h3>
                <p>You receive a clear proposal with timeline and materials guidance.</p>
              </li>
              <li>
                <h3>3. Build Execution</h3>
                <p>Owner-led installation with stability-first sequencing and finish quality control.</p>
              </li>
            </ul>
            <a className="btn btn-primary" href="#quote-form">
              Request Consultation
            </a>
          </div>

          <div className="faq-stack">
            {faqs.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-cta-repeat">
        <div className="container lp-cta-repeat-inner">
          <p>Prefer to talk now? Call directly and we can pre-qualify your retaining wall project today.</p>
          <a className="btn btn-primary" href={`tel:${siteConfig.phoneE164}`}>
            Call {siteConfig.phone}
          </a>
        </div>
      </section>

      <div className="lp-sticky-cta">
        <div className="container lp-sticky-inner">
          <a href="#quote-form" className="btn btn-primary">
            Request Consultation
          </a>
          <a href={`tel:${siteConfig.phoneE164}`} className="btn btn-ghost">
            Call Now
          </a>
        </div>
      </div>
    </main>
  );
}
