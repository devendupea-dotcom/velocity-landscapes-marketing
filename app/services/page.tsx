import Link from "next/link";
import { SiteFooter } from "@/src/components/SiteFooter";
import { SiteHeader } from "@/src/components/SiteHeader";
import { pageMetadata } from "@/src/seo";

export const metadata = pageMetadata({
  title: "Landscape Services in Tacoma",
  description:
    "Explore Velocity Landscapes services including sod installation, irrigation, drainage, retaining walls, paver systems, and maintenance in Tacoma and Pierce County.",
  path: "/services",
});

const services = [
  {
    title: "Concrete Driveways, Patios and Walkways",
    description: "Concrete driveways, patios and walkways with structural prep and drainage-aware finish planning.",
    href: "/concrete-driveways-tacoma",
  },
  {
    title: "Full Landscape Renovations",
    description: "Full landscape renovations from start to finish with landscape design and complete installation.",
    href: "/landscape-renovations-tacoma",
  },
  {
    title: "New Construction Landscape",
    description: "New construction landscape for new developments and commercial construction projects.",
    href: "/new-construction-landscape-tacoma",
  },
  {
    title: "Sod Installation / Lawn Install",
    description: "Contractor-level lawn installation with base prep, grade correction, and clean finished transitions.",
    href: "/services/sod-installation",
  },
  {
    title: "Irrigation Installation & Repair",
    description: "Zone-based irrigation installs and repairs for reliable coverage and reduced water waste.",
    href: "/services/irrigation",
  },
  {
    title: "Drainage / Yard Drainage Solutions",
    description: "Water control planning and installation to resolve pooling, runoff pressure, and erosion risks.",
    href: "/services/drainage",
  },
  {
    title: "Retaining Walls",
    description: "Structural wall systems for slope control, drainage, and long-term property stability.",
    href: "/services/retaining-walls",
  },
  {
    title: "Paver Patios & Driveways",
    description: "Architectural hardscape construction with precision base prep and edge detailing.",
    href: "/services/paver-patios-driveways",
  },
  {
    title: "Commercial Landscape Maintenance",
    description: "Recurring service programs for multifamily, retail, office, and HOA properties.",
    href: "/services/commercial-landscape-maintenance",
  },
  {
    title: "Weekly Landscape Maintenance",
    description: "Reliable residential route-based care for consistent curb presentation.",
    href: "/services/weekly-landscape-maintenance",
  },
  {
    title: "Artificial Turf Installation",
    description: "Low-maintenance turf and lawn restoration systems built for year-round use.",
    href: "/services/artificial-turf-installation",
  },
  {
    title: "Property Cleanup & Site Work",
    description: "Seasonal cleanups, site prep, grading adjustments, and property refreshes.",
    href: "/yard-cleanup-tacoma",
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-pad service-hero">
          <div className="container">
            <p className="eyebrow">Services</p>
            <h1>Premium Landscape Services for Tacoma and Pierce County.</h1>
            <p className="lede">
              Velocity Landscapes delivers owner-led construction and maintenance services for homeowners and property managers
              who prioritize clean execution and long-term durability.
            </p>
          </div>
        </section>

        <section className="section-pad section-alt">
          <div className="container three-col-grid">
            {services.map((service) => (
              <article className="card service-list-card" key={service.title}>
                <h3 className="service-list-card-title">{service.title}</h3>
                <p>{service.description}</p>
                <Link href={service.href}>View details</Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
