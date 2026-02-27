import Link from "next/link";
import { SiteFooter } from "@/src/components/SiteFooter";
import { SiteHeader } from "@/src/components/SiteHeader";
import { pageMetadata } from "@/src/seo";
import { siteConfig } from "@/src/siteConfig";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Velocity Landscapes privacy policy covering data collected through forms, communications, and service-related interactions.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-pad service-hero">
          <div className="container legal-shell">
            <p className="eyebrow">Legal</p>
            <h1>Privacy Policy</h1>
            <p className="lede">
              This summary explains what information we collect and how we use it for estimates, service communication,
              and customer support.
            </p>
            <p className="legal-effective">Effective Date: February 24, 2026</p>
          </div>
        </section>

        <section className="section-pad section-alt">
          <div className="container legal-shell legal-content">
            <h2>Information We Collect</h2>
            <p>
              We collect information you submit through our forms, calls, or messages such as name, phone number,
              email, property address, and project details.
            </p>

            <h2>How We Use Information</h2>
            <p>We use your information to:</p>
            <ul className="legal-list">
              <li>Provide estimates and project recommendations</li>
              <li>Schedule appointments and service visits</li>
              <li>Send service updates and customer support communications</li>
              <li>Maintain business records required for operations and compliance</li>
            </ul>

            <h2>SMS and Email Service Providers</h2>
            <p>
              We may use trusted service providers (such as SMS and email platforms) to deliver communications on our
              behalf.
            </p>

            <h2>Data Retention</h2>
            <p>
              We retain data only as long as needed for business, legal, accounting, and support purposes.
            </p>

            <h2>Sales of Personal Information</h2>
            <p>We do not sell your personal information.</p>

            <h2>Contact</h2>
            <ul className="legal-list">
              <li>
                Phone: <a href={`tel:${siteConfig.phoneE164}`}>{siteConfig.phone}</a>
              </li>
              <li>
                Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
            </ul>

            <p>
              For SMS-specific rules, see <Link href="/terms/sms">SMS Messaging Terms &amp; Conditions</Link>.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
