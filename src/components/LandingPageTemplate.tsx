import Image from "next/image";
import Link from "next/link";
import { LandingEstimateForm } from "@/src/components/LandingEstimateForm";
import type { LandingPageContent } from "@/src/content/landingPages";
import { siteConfig } from "@/src/siteConfig";

type Props = {
  content: LandingPageContent;
};

export function LandingPageTemplate({ content }: Props) {
  return (
    <main className="lp-page">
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
          <div>
            <p className="eyebrow">{content.eyebrow}</p>
            <h1>{content.headline}</h1>
            <p className="lede">{content.subhead}</p>
            <ul className="lp-bullets">
              {content.heroBullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="lp-inline-cta">
              <a href={`tel:${siteConfig.phoneE164}`}>{content.phoneLabel}</a>
            </div>
          </div>

          <div className="lp-form-wrap" id="quote-form">
            <h2>{content.ctaLabel}</h2>
            <p className="lp-form-sub">Fast response from our Tacoma team.</p>
            <LandingEstimateForm
              formId={`${content.slug}-form`}
              serviceLabel={content.headline}
              ctaLabel={content.ctaLabel}
            />
          </div>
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

      {content.reviewSnippets?.length ? (
        <section className="section-pad lp-reviews">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Recent client feedback</p>
              <h2>Trusted across Tacoma and Pierce County</h2>
            </div>
            <div className="review-grid">
              {content.reviewSnippets.map((review) => (
                <article className="card" key={review.quote}>
                  <p className="review-quote">&quot;{review.quote}&quot;</p>
                  <p className="review-byline">{review.byline}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="lp-cta-repeat">
        <div className="container lp-cta-repeat-inner">
          <p>Need pricing clarity before you decide? We break down timeline and project details on your first call.</p>
          <a className="btn btn-primary" href="#quote-form">
            {content.ctaLabel}
          </a>
        </div>
      </section>

      <section className="section-pad section-alt">
        <div className="container lp-process-grid">
          <div className="media-card">
            <Image
              src={content.image}
              alt={content.headline}
              width={1200}
              height={900}
              sizes="(max-width: 960px) 100vw, 50vw"
              loading="lazy"
            />
          </div>
          <div>
            <div className="section-heading left">
              <p className="eyebrow">How fast this moves</p>
              <h2>Simple conversion path designed for speed</h2>
            </div>
            <ul className="lp-process-list">
              {content.process.map((item) => (
                <li key={item.title}>
                  <h3 className="t-card-title">{item.title}</h3>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
            <a className="btn btn-primary" href="#quote-form">
              {content.ctaLabel}
            </a>
          </div>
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
    </main>
  );
}
