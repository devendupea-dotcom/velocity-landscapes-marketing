import Link from "next/link";
import { SiteFooter } from "@/src/components/SiteFooter";
import { SiteHeader } from "@/src/components/SiteHeader";
import { pageMetadata } from "@/src/seo";
import { siteConfig } from "@/src/siteConfig";

export const metadata = pageMetadata({
  title: "About Cesar and Velocity Landscapes",
  description:
    "Meet Cesar Velazquez, owner of Velocity Landscapes, with 10+ years of union trade experience and owner-led landscape construction across Tacoma and Pierce County.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-pad about-story-hero">
          <div className="container about-story-shell">
            <p className="eyebrow">About Velocity</p>
            <h1>Cesar Velazquez leads every project with trade-level discipline.</h1>
            <p className="about-story-lede">
              After more than 10 years in union trade work, Cesar started Velocity Landscapes to deliver clean, reliable
              landscape construction for Tacoma and Pierce County properties.
            </p>
            <div className="about-story-copy">
              <p>
                Velocity was built to keep quality high and communication direct. Cesar stays involved from consultation
                through final walkthrough, so clients always know who is responsible for the work on site.
              </p>
              <p>
                The standard is simple: do clean work, build it right, and treat people the right way. For larger projects,
                experienced crew support is brought in while execution stays owner-supervised.
              </p>
            </div>
            <ul className="about-story-points">
              <li>10+ years in union trade work</li>
              <li>Owner-led construction from start to finish</li>
              <li>Clean, durable workmanship with clear communication</li>
            </ul>
            <div className="section-actions">
              <Link href="/projects" className="btn btn-ghost">
                View Projects
              </Link>
              <Link href="/contact" className="btn btn-primary">
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </section>

        <section className="section-pad section-alt">
          <div className="container about-approach-grid">
            <article>
              <p className="eyebrow">How We Work</p>
              <h2>Built to code. Built to last.</h2>
              <p className="lede">
                Every build is planned around long-term performance, clean jobsite standards, and straightforward execution.
              </p>
              <p className="t-muted">
                Service area includes {siteConfig.serviceAreas.join(", ")} with work across retaining walls, pavers,
                concrete, and full landscape renovations.
              </p>
            </article>
            <ul className="about-approach-list">
              <li>
                <span>01</span>
                <div>
                  <h3>Direct communication</h3>
                  <p>You work directly with Cesar from estimate through completion.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Structured execution</h3>
                  <p>Prep, grading, drainage, and finish details are handled in the right order.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Clean final result</h3>
                  <p>The goal is work that looks sharp, performs well, and holds up over time.</p>
                </div>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
