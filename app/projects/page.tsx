import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/src/components/SiteFooter";
import { SiteHeader } from "@/src/components/SiteHeader";
import { pageMetadata } from "@/src/seo";

export const metadata = pageMetadata({
  title: "Tacoma Landscape Project Case Study",
  description:
    "Featured Tacoma project case studies showing yard transformation and new-construction before/after progress.",
  path: "/projects",
  image: "/images/landing/project-1-after-2.png",
});

const projectHighlights = [
  {
    title: "Tacoma Yard Transformation - Secondary View",
    location: "Tacoma, WA",
    summary: "Preferred angle showing the full transition from overgrown condition to clean finished lawn presentation.",
    before: "/images/landing/project-1-before-2.png",
    after: "/images/landing/project-1-after-2.png",
  },
  {
    title: "New Construction Landscape Build",
    location: "Tacoma, WA",
    summary:
      "New-construction progression from rough site condition to completed landscape installation ready for occupancy.",
    before: "/images/projects/NEW-construction/newbefore1.jpeg",
    after: "/images/projects/NEW-construction/newafter1.jpeg",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-pad service-hero projects-hero">
          <div className="container projects-hero-shell">
            <div className="projects-hero-copy">
              <p className="eyebrow">Portfolio</p>
              <h1>Featured Tacoma Projects</h1>
              <p className="projects-hero-subhead">
                Real before-and-after progressions from rough conditions to finished outdoor spaces.
              </p>
              <p className="lede">
                This page currently highlights your preferred yard transformation angle and a separate new-construction
                before/after sequence.
              </p>
            </div>
            <aside className="projects-hero-preview">
              <p className="projects-preview-eyebrow">Featured Preview</p>
              <figure className="projects-preview-media">
                <Image
                  src="/images/landing/project-1-after-2.png"
                  alt="Completed Tacoma yard renovation with clean lawn and graded outdoor layout"
                  width={1200}
                  height={900}
                  priority
                  sizes="(max-width: 1060px) 100vw, 36vw"
                />
                <span className="projects-preview-badge">After</span>
              </figure>
              <div className="projects-preview-pills">
                <span>Before / During / After</span>
                <span>Tacoma, WA</span>
              </div>
            </aside>
          </div>
        </section>

        <section className="section-pad section-alt">
          <div className="container before-after-grid">
            {projectHighlights.map((project) => (
              <article className="before-after-card" key={project.title}>
                <div className="before-after-head">
                  <p className="project-location">{project.location}</p>
                  <h2>{project.title}</h2>
                  <p>{project.summary}</p>
                </div>

                <div className="before-after-images">
                  <figure className="before-panel">
                    <span className="proof-badge">Before</span>
                    <Image
                      src={project.before}
                      alt={`${project.title} before`}
                      width={1200}
                      height={900}
                      sizes="(max-width: 960px) 100vw, 45vw"
                    />
                    <figcaption>Before</figcaption>
                  </figure>

                  <figure className="after-panel">
                    <span className="proof-badge">After</span>
                    <Image
                      src={project.after}
                      alt={`${project.title} after`}
                      width={1200}
                      height={900}
                      sizes="(max-width: 960px) 100vw, 45vw"
                    />
                    <figcaption>After</figcaption>
                  </figure>
                </div>
              </article>
            ))}
          </div>
          <div className="container section-actions center">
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
