import { ContactInquiryForm } from "@/src/components/ContactInquiryForm";
import { SiteFooter } from "@/src/components/SiteFooter";
import { SiteHeader } from "@/src/components/SiteHeader";
import { pageMetadata } from "@/src/seo";
import { siteConfig } from "@/src/siteConfig";

export const metadata = pageMetadata({
  title: "Request a Landscape Consultation",
  description:
    "Contact Velocity Landscapes for retaining walls, pavers, commercial landscaping, and maintenance services in Tacoma and Pierce County.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-pad service-hero">
          <div className="container contact-grid">
            <div>
              <p className="eyebrow">Contact Velocity</p>
              <h1>Request your consultation.</h1>
              <p className="lede">
                Tell us about your project goals, timeline, and location. We will follow up with pricing and planning
                guidance for Tacoma and Pierce County service areas.
              </p>
              <p>
                Phone: <a href={`tel:${siteConfig.phoneE164}`}>{siteConfig.phone}</a>
              </p>
            </div>
            <ContactInquiryForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
