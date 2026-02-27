import Link from "next/link";
import { Instagram as Ig } from "lucide-react";
import { siteConfig } from "@/src/siteConfig";

const serviceLinks = [
  { href: "/retaining-walls-tacoma", label: "Retaining Walls Tacoma" },
  { href: "/paver-patios-tacoma", label: "Paver Patios Tacoma" },
  { href: "/concrete-driveways-tacoma", label: "Concrete Driveways Tacoma" },
  { href: "/landscape-renovations-tacoma", label: "Landscape Renovations Tacoma" },
  { href: "/new-construction-landscape-tacoma", label: "New Construction Landscaping Tacoma" },
  { href: "/yard-cleanup-tacoma", label: "Property Cleanup Tacoma" },
  { href: "/services/sod-installation", label: "Sod Installation Tacoma" },
  { href: "/services/irrigation", label: "Irrigation Tacoma" },
  { href: "/services/drainage", label: "Drainage Tacoma" },
  { href: "/services/commercial-landscape-maintenance", label: "Commercial Landscaping Tacoma" },
  { href: "/services/weekly-landscape-maintenance", label: "Weekly Landscape Maintenance Tacoma" },
  { href: "/services/artificial-turf-installation", label: "Artificial Turf Installation Tacoma" },
];

const companyLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms/sms", label: "SMS Terms" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-eyebrow">{siteConfig.name}</p>
          <p className="footer-text">
            Luxury hardscape and landscape renovation construction throughout Tacoma and Pierce County.
          </p>
          <a className="footer-phone" href={`tel:${siteConfig.phoneE164}`}>
            {siteConfig.phone}
          </a>
          <div className="footer-social-row">
            <a
              href="https://www.instagram.com/velocitylandscapesllc/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Velocity Landscapes Instagram"
              className="footer-social-link"
            >
              <Ig className="footer-social-icon" />
            </a>
          </div>
        </div>

        <div>
          <p className="footer-eyebrow">Services</p>
          <ul className="footer-list">
            {serviceLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer-eyebrow">Company</p>
          <ul className="footer-list">
            {companyLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>(c) {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <p>Built by TieGui</p>
      </div>
    </footer>
  );
}
