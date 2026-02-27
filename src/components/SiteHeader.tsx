"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, siteConfig } from "@/src/siteConfig";

export function SiteHeader() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    if (pathname === href || pathname.startsWith(`${href}/`)) {
      return true;
    }

    if (
      href === "/services" &&
      /^\/(retaining-walls-tacoma|paver-patios-tacoma|concrete-driveways-tacoma|landscape-renovations-tacoma|new-construction-landscape-tacoma|yard-cleanup-tacoma|services\/)/.test(
        pathname
      )
    ) {
      return true;
    }

    return false;
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label={`${siteConfig.name} home`}>
            <span className="brand-mark" aria-hidden="true">
              <Image src="/brand/velocity/mark1.png" alt="" width={44} height={44} />
            </span>
            <span className="brand-name">{siteConfig.name}</span>
          </Link>

          <nav className="main-nav" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={`nav-link ${isActive(link.href) ? "is-active" : ""}`}>
                {link.label}
              </Link>
            ))}
          </nav>

          <a className="phone-pill" href={`tel:${siteConfig.phoneE164}`}>
            {siteConfig.phone}
          </a>
        </div>
      </header>

      <a className="floating-call-cta" href={`tel:${siteConfig.phoneE164}`} aria-label={`Call ${siteConfig.phone}`}>
        Call
      </a>
    </>
  );
}
