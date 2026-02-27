import Link from "next/link";
import { SiteFooter } from "@/src/components/SiteFooter";
import { SiteHeader } from "@/src/components/SiteHeader";
import { pageMetadata } from "@/src/seo";
import { siteConfig } from "@/src/siteConfig";

export const metadata = pageMetadata({
  title: "SMS Messaging Terms & Conditions",
  description:
    "Velocity Landscapes SMS messaging terms and conditions for appointment updates, estimates, service notices, and customer support communication.",
  path: "/terms/sms",
});

export default function SmsTermsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-pad service-hero">
          <div className="container legal-shell">
            <p className="eyebrow">Legal</p>
            <h1>SMS Messaging Terms &amp; Conditions</h1>
            <p className="lede">
              By providing your mobile phone number and opting in to receive text messages from Velocity Landscapes
              (&quot;we,&quot; &quot;us,&quot; &quot;our&quot;), you agree to these SMS Messaging Terms &amp;
              Conditions.
            </p>
            <p className="legal-effective">Effective Date: February 24, 2026</p>
          </div>
        </section>

        <section className="section-pad section-alt">
          <div className="container legal-shell legal-content">
            <h2>1) Program Description</h2>
            <p>If you opt in, we may send you text messages related to:</p>
            <ul className="legal-list">
              <li>Appointment scheduling and confirmations</li>
              <li>Estimates and project communications</li>
              <li>Service updates (arrival windows, reschedules, completion notices)</li>
              <li>Customer support and follow-ups</li>
            </ul>

            <h2>2) Opt-In Consent</h2>
            <p>You can opt in by:</p>
            <ul className="legal-list">
              <li>Submitting a website form that includes an SMS consent checkbox,</li>
              <li>Requesting communication by text, or</li>
              <li>Providing your number during a phone call and confirming you want SMS updates.</li>
            </ul>
            <p>Consent is not a condition of purchase.</p>

            <h2>3) Message Frequency</h2>
            <p>Message frequency varies based on your request and your project/service activity.</p>

            <h2>4) Costs</h2>
            <p>Message and data rates may apply. Your mobile carrier may charge fees according to your plan.</p>

            <h2>5) Opt-Out Instructions</h2>
            <p>
              You can opt out at any time by replying STOP to any message. After you send STOP, you may receive one
              final confirmation message. No further messages will be sent unless you opt in again.
            </p>

            <h2>6) Help</h2>
            <p>For help, reply HELP to any message, or contact us at:</p>
            <ul className="legal-list">
              <li>
                Phone: <a href={`tel:${siteConfig.phoneE164}`}>{siteConfig.phone}</a>
              </li>
              <li>
                Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
            </ul>

            <h2>7) Supported Carriers / Delivery</h2>
            <p>
              Carriers are not liable for delayed or undelivered messages. Message delivery may vary based on your
              device, carrier, and network availability.
            </p>

            <h2>8) Privacy</h2>
            <p>
              We respect your privacy. We use your phone number to communicate with you about your inquiry,
              appointment, estimate, or services. We do not sell your personal information.
            </p>
            <p>
              For more information, see our Privacy Policy: <Link href="/privacy">/privacy</Link>
            </p>

            <h2>9) Eligibility</h2>
            <p>
              You must be at least 18 years old (or have permission of a parent/guardian) to opt in to SMS messages.
            </p>

            <h2>10) Changes to These Terms</h2>
            <p>
              We may update these SMS Terms from time to time. Any changes will be posted on this page with an updated
              effective date.
            </p>

            <h2>Privacy (Short Form)</h2>
            <p>
              We collect information you submit through our forms (such as name, phone number, address, and project
              details) to provide estimates, schedule work, and communicate about services. We may use service
              providers (such as SMS and email platforms) to deliver communications. We retain data only as long as
              needed for business, legal, or support purposes.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
