import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/src/components/SiteFooter";
import { SiteHeader } from "@/src/components/SiteHeader";
import type { ServicePageContent } from "@/src/content/servicePages";
import { siteConfig } from "@/src/siteConfig";

type Props = {
  content: ServicePageContent;
};

type FaqItem = { question: string; answer: string };

const fallbackServiceAreas = ["Tacoma", "Lakewood", "Puyallup", "Spanaway", "Gig Harbor", "University Place"] as const;

function isProjectImage(src: string): boolean {
  return src.startsWith("/images/projects/");
}

function getServiceLabel(content: ServicePageContent): string {
  return content.heroTitle
    .replace(/\.$/, "")
    .replace(/\sin Tacoma.*$/i, "")
    .replace(/\sin Pierce County.*$/i, "");
}

function getExtendedFaqs(content: ServicePageContent, serviceLabel: string): FaqItem[] {
  const fallbackFaqs: FaqItem[] = [
    {
      question: `How much does ${serviceLabel.toLowerCase()} cost in Tacoma?`,
      answer:
        "Pricing depends on site conditions, material selections, and total build size. We provide a consultation-first estimate so you can make a clear decision.",
    },
    {
      question: "Do I need a permit for this project?",
      answer:
        "Some projects do require permits. We identify permit triggers early and coordinate next steps before construction starts.",
    },
    {
      question: "What materials last the longest in Tacoma weather?",
      answer:
        "We recommend materials based on drainage exposure, soil behavior, and long-term durability for Pacific Northwest conditions.",
    },
    {
      question: "How long does installation typically take?",
      answer:
        "Project timelines vary by site complexity and project size. We outline sequencing and expected durations during consultation.",
    },
    {
      question: "Do you handle drainage as part of the build?",
      answer:
        "Yes. Drainage and base performance are integrated into planning and installation to protect long-term results.",
    },
    {
      question: "What warranty coverage do you offer?",
      answer:
        "We review workmanship coverage and material guidance during the consultation process.",
    },
  ];

  const combined = [...content.faqs, ...fallbackFaqs];
  const deduped = combined.filter(
    (item, index, array) =>
      array.findIndex((candidate) => candidate.question.toLowerCase() === item.question.toLowerCase()) === index
  );

  return deduped.slice(0, 8);
}

export function ServicePageTemplate({ content }: Props) {
  const serviceLabel = getServiceLabel(content);
  const serviceAreas = Array.from(new Set([...siteConfig.serviceAreas, ...fallbackServiceAreas]));
  const heroImage = isProjectImage(content.heroImage) ? content.heroImage : null;
  const galleryItems = (content.projectGallery || []).filter((item) => isProjectImage(item.src));
  const beforeAfterItems = content.beforeAfter.filter(
    (item) => isProjectImage(item.before.src) && isProjectImage(item.after.src)
  );
  const reviewSnippets = content.reviewSnippets || [];
  const faqs = getExtendedFaqs(content, serviceLabel);
  const relatedLinks =
    content.internalLinks?.length
      ? content.internalLinks
      : [
          { label: "All Services", href: "/services" },
          { label: "Project Portfolio", href: "/projects" },
          { label: "Request Consultation", href: "/contact" },
        ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${serviceLabel} in Tacoma`,
    serviceType: serviceLabel,
    description: content.metaDescription,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      telephone: siteConfig.phone,
      email: siteConfig.email,
      areaServed: serviceAreas,
    },
    areaServed: serviceAreas,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <SiteHeader />

      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

        <section className="service-hero section-pad">
          <div className="container service-hero-grid">
            <div>
              <p className="eyebrow">{content.heroKicker}</p>
              <h1>{content.heroTitle}</h1>
              <p className="lede">{content.heroDescription}</p>
              <div className="hero-actions">
                <Link href="/contact" className="btn btn-primary">
                  Request Consultation
                </Link>
                <a href={`tel:${siteConfig.phoneE164}`} className="btn btn-ghost">
                  Call {siteConfig.phone}
                </a>
              </div>
            </div>
            <div className="media-card">
              {heroImage ? (
                <Image
                  src={heroImage}
                  alt={`${serviceLabel} project in Tacoma WA`}
                  width={1200}
                  height={900}
                  priority
                  sizes="(max-width: 960px) 100vw, 48vw"
                />
              ) : (
                <div className="service-photo-empty">
                  <p>Project photo not added yet.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="service-gallery-section section-pad">
          <div className="container">
            <div className="section-heading left">
              <p className="eyebrow">Project Gallery</p>
              <h2>Swipe through recent project images.</h2>
            </div>
            {galleryItems.length ? (
              <div className="service-gallery-carousel" aria-label="Service project image carousel">
                {galleryItems.map((image) => (
                  <figure className="service-gallery-slide" key={image.src}>
                    <Image
                      src={image.src}
                      alt={
                        image.alt.toLowerCase().includes("tacoma") || image.alt.toLowerCase().includes("pierce county")
                          ? image.alt
                          : `${serviceLabel} project in Tacoma WA`
                      }
                      width={1200}
                      height={900}
                      loading="lazy"
                      sizes="(max-width: 760px) 85vw, (max-width: 1060px) 62vw, 40vw"
                    />
                    {image.caption ? <figcaption>{image.caption}</figcaption> : null}
                  </figure>
                ))}
              </div>
            ) : (
              <article className="card service-photo-empty-card">
                <p>Project photos for this service will appear here once uploaded to `/public/images/projects`.</p>
              </article>
            )}
          </div>
        </section>

        <section className="section-pad section-alt">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Why homeowners and managers choose Velocity</p>
              <h2>Built for Tacoma conditions and long-term results</h2>
            </div>
            <div className="benefit-grid">
              {content.benefits.map((benefit) => (
                <article className="card" key={benefit.title}>
                  <h3 className="t-card-title">{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {content.includedItems?.length || content.commonProblems?.length ? (
          <section className="section-pad">
            <div className="container two-col-grid">
              <article className="card">
                <p className="eyebrow">What&apos;s Included</p>
                <h2>Clear deliverables from day one.</h2>
                <ul className="service-checklist">
                  {(content.includedItems || []).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="card">
                <p className="eyebrow">Common Problems We Solve</p>
                <h2>Frequent Tacoma and Pierce County field issues.</h2>
                <ul className="service-checklist">
                  {(content.commonProblems || []).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
          </section>
        ) : null}

        <section className="section-pad">
          <div className="container reading-column">
            {content.longCopy.map((paragraph) => (
              <p key={paragraph.slice(0, 30)}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="section-pad section-alt">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Our process</p>
              <h2>From initial assessment to finished installation</h2>
            </div>
            <div className="process-grid">
              {content.process.map((step) => (
                <article className="process-card" key={step.step}>
                  <p className="process-step">Step {step.step}</p>
                  <h3 className="t-card-title">{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="container">
            <article className="card service-mid-cta">
              <h2>Need pricing clarity before you commit?</h2>
              <p>
                Request a consultation for Tacoma and Pierce County service with owner-led planning, clear pricing, and
                long-term performance guidance.
              </p>
              <div className="hero-actions">
                <Link href="/contact" className="btn btn-primary">
                  Request Consultation
                </Link>
                <a href={`tel:${siteConfig.phoneE164}`} className="btn btn-ghost">
                  Call {siteConfig.phone}
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="section-pad">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Before and after</p>
              <h2>Recent Tacoma-area transformations</h2>
            </div>
            {beforeAfterItems.length ? (
              <div className="before-after-grid">
                {beforeAfterItems.map((item) => (
                  <article className="before-after-card" key={item.label}>
                    <div className="before-after-head">
                      <h3 className="t-card-title">{item.label}</h3>
                      <p>{item.outcome}</p>
                    </div>
                    <div className="before-after-images">
                      <figure>
                        <Image
                          src={item.before.src}
                          alt={item.before.alt}
                          width={900}
                          height={700}
                          sizes="(max-width: 960px) 100vw, 45vw"
                          loading="lazy"
                        />
                        <figcaption>Before</figcaption>
                      </figure>
                      <figure>
                        <Image
                          src={item.after.src}
                          alt={item.after.alt}
                          width={900}
                          height={700}
                          sizes="(max-width: 960px) 100vw, 45vw"
                          loading="lazy"
                        />
                        <figcaption>After</figcaption>
                      </figure>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <article className="card service-photo-empty-card">
                <p>Before/after photos for this service have not been added yet.</p>
              </article>
            )}
          </div>
        </section>

        {reviewSnippets.length ? (
          <section className="section-pad section-alt">
            <div className="container">
              <div className="section-heading">
                <p className="eyebrow">Client Reviews</p>
                <h2>Recent feedback from Tacoma-area projects</h2>
              </div>
              <div className="review-grid">
                {reviewSnippets.map((review) => (
                  <article className="card review-card" key={review.quote}>
                    <p className="review-quote">&quot;{review.quote}&quot;</p>
                    <p className="review-byline">{review.byline}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="section-pad">
          <div className="container">
            <article className="card service-area-block">
              <p className="eyebrow">Service Areas</p>
              <h2>Serving Tacoma, Lakewood, Puyallup, Spanaway, Gig Harbor, and University Place.</h2>
              <div className="service-area-pills">
                {serviceAreas.map((area) => (
                  <span key={area} className="service-links-pill">
                    {area}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="section-pad section-alt">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">FAQs</p>
              <h2>Answers for Tacoma and Pierce County clients</h2>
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

        <section className="section-pad">
          <div className="container">
            <div className="section-heading left">
              <p className="eyebrow">Related Pages</p>
              <h2>Continue planning your project.</h2>
            </div>
            <div className="service-links-row">
              {relatedLinks.map((item) => (
                <Link key={item.href} href={item.href} className="service-links-pill">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad final-cta-block">
          <div className="container final-cta-inner">
            <h2>{content.ctaTitle}</h2>
            <p>{content.ctaBody}</p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-primary">
                Request Consultation
              </Link>
              <a href={`tel:${siteConfig.phoneE164}`} className="btn btn-ghost">
                Call {siteConfig.phone}
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
