import Link from "next/link";
import { SiteFooter } from "@/src/components/SiteFooter";
import { SiteHeader } from "@/src/components/SiteHeader";
import { pageMetadata } from "@/src/seo";
import { siteConfig } from "@/src/siteConfig";

export const metadata = pageMetadata({
  title: "About Cesar and Velocity Landscapes",
  description:
    "Meet Cesar, owner of Velocity Landscapes, and learn how the team delivers premium landscape construction and maintenance across Tacoma and Pierce County.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-pad service-hero">
          <div className="container two-col-grid">
            <article className="card">
              <p className="eyebrow">About Cesar</p>
              <h1>Owner-led landscape construction with architectural discipline.</h1>
              <p className="lede">
                Velocity Landscapes is led by Cesar, a Tacoma contractor focused on quality execution, transparent pricing,
                and durable build standards.
              </p>
            </article>
            <article className="card">
              <p className="eyebrow">Company Values</p>
              <div className="faq-stack">
                <div className="faq-item">
                  <h3 className="t-card-title">Precision First</h3>
                  <p>We prioritize grade control, drainage behavior, and finish alignment before cosmetic details.</p>
                </div>
                <div className="faq-item">
                  <h3 className="t-card-title">Direct Communication</h3>
                  <p>Clients get clear pricing and scheduling updates throughout each project stage.</p>
                </div>
                <div className="faq-item">
                  <h3 className="t-card-title">Built for Tacoma Conditions</h3>
                  <p>Material and installation decisions are made for Pierce County weather cycles and long-term performance.</p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section-pad section-alt">
          <div className="container reading-column">
            <p>
              We do not operate as a discount volume crew. Velocity is built for clients who want their exterior project
              handled as a long-term investment, from excavation and structural prep to final finish and maintenance planning.
            </p>
            <p>
              Our core service area includes {siteConfig.serviceAreas.join(", ")}, and we support residential and commercial
              properties with retaining walls, paver systems, lawn restoration, and recurring landscape programs.
            </p>
          </div>
          <div className="container section-actions">
            <Link href="/projects" className="btn btn-ghost">
              View Projects
            </Link>
            <Link href="/contact" className="btn btn-primary">
              Request Consultation
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
