import Image from "next/image";
import Link from "next/link";
import { LandingEstimateForm } from "@/src/components/LandingEstimateForm";
import type { AdLandingContent } from "@/src/content/adLandingPages";
import { siteConfig } from "@/src/siteConfig";

type Props = {
  content: AdLandingContent;
};

export function AdLandingPageTemplate({ content }: Props) {
  return (
    <main className="lp-page lp-page-premium">
      <section className="lp-topbar">
        <div className="container lp-topbar-inner">
          <Link href="/" className="lp-brand" aria-label={`${siteConfig.name} home`}>
            <span className="brand-mark brand-mark-small" aria-hidden="true">
              <Image src="/brand/velocity/mark1.png" alt="" width={36} height={36} />
            </span>
            <span className="brand-name">{siteConfig.name}</span>
          </Link>
          <a href={`tel:${siteConfig.phoneE164}`}>{siteConfig.phone}</a>
        </div>
      </section>

      <section className="lp-hero section-pad">
        <div className="container lp-hero-grid">
          <div className="lp-hero-copy">
            <p className="eyebrow">{content.eyebrow}</p>
            <h1>{content.headline}</h1>
            <p className="lede">{content.subhead}</p>

            <ul className="lp-bullets">
              {content.heroBullets.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>

            <div className="hero-actions">
              <a href="#quote-form" className="btn btn-primary">
                {content.ctaLabel}
              </a>
              <a href={`tel:${siteConfig.phoneE164}`} className="btn btn-ghost">
                Call {siteConfig.phone}
              </a>
            </div>

            {content.reviews?.length ? (
              <div className="lp-review-strip">
                {content.reviews.map((review) => (
                  <article className="card" key={review.quote}>
                    <p className="review-quote">&quot;{review.quote}&quot;</p>
                    <p className="review-byline">{review.byline}</p>
                  </article>
                ))}
              </div>
            ) : null}
          </div>

          <aside className="lp-form-wrap" id="quote-form">
            <h2>{content.ctaLabel}</h2>
            <p className="lp-form-sub">Fast response with pricing, timeline, and materials guidance.</p>
            <LandingEstimateForm formId={`${content.slug}-form`} serviceLabel={content.serviceLabel} ctaLabel={content.ctaLabel} />
          </aside>
        </div>
      </section>

      <section className="lp-cta-repeat">
        <div className="container lp-cta-repeat-inner">
          <p>{content.urgency}</p>
          <a className="btn btn-primary" href="#quote-form">
            {content.ctaLabel}
          </a>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="section-heading left">
            <p className="eyebrow">Transformation Proof</p>
            <h2>Recent before-and-after work for this service.</h2>
            <p className="proof-note">
              Current site imagery is from a small set of Tacoma projects and will expand as additional project galleries
              are documented.
            </p>
          </div>

          <div className="before-after-grid">
            {content.beforeAfter.map((item) => (
              <article className="before-after-card" key={item.title}>
                <div className="before-after-head">
                  <h3 className="t-card-title">{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
                <div className="before-after-images">
                  <figure>
                    <Image
                      src={item.before.src}
                      alt={item.before.alt}
                      width={1024}
                      height={768}
                      sizes="(max-width: 960px) 100vw, 45vw"
                      loading="lazy"
                    />
                    <figcaption>Before</figcaption>
                  </figure>
                  <figure>
                    <Image
                      src={item.after.src}
                      alt={item.after.alt}
                      width={1024}
                      height={768}
                      sizes="(max-width: 960px) 100vw, 45vw"
                      loading="lazy"
                    />
                    <figcaption>After</figcaption>
                  </figure>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad section-alt">
        <div className="container">
          <div className="section-heading left">
            <p className="eyebrow">What Your Quote Includes</p>
            <h2>Clear plan and execution path.</h2>
          </div>

          <div className="two-col-grid">
            {content.includedItems.map((item) => (
              <article className="card" key={item.title}>
                <h3 className="t-card-title">{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-cta-repeat">
        <div className="container lp-cta-repeat-inner">
          <p>Need clarity on timeline and materials before committing? Start with a consultation.</p>
          <a className="btn btn-primary" href="#quote-form">
            {content.ctaLabel}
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
              {content.process.map((step) => (
                <li key={step.title}>
                  <h3 className="t-card-title">{step.title}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ul>
            <a className="btn btn-primary" href="#quote-form">
              {content.ctaLabel}
            </a>
          </div>

          <div className="faq-stack">
            {content.faqs.map((faq) => (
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
          <p>Prefer to talk now? Call directly and we can pre-qualify your project today.</p>
          <a className="btn btn-primary" href={`tel:${siteConfig.phoneE164}`}>
            Call {siteConfig.phone}
          </a>
        </div>
      </section>

      <div className="lp-sticky-cta">
        <div className="container lp-sticky-inner">
          <a href="#quote-form" className="btn btn-primary">
            {content.ctaLabel}
          </a>
          <a href={`tel:${siteConfig.phoneE164}`} className="btn btn-ghost">
            Call Now
          </a>
        </div>
      </div>
    </main>
  );
}
