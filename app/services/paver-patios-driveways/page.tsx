import { ServicePageTemplate } from "@/src/components/ServicePageTemplate";
import { servicePages } from "@/src/content/servicePages";
import { pageMetadata } from "@/src/seo";

const content = servicePages["paver-patios-tacoma"];

export const metadata = pageMetadata({
  title: "Paver Patio and Driveway Services in Tacoma",
  description: content.metaDescription,
  path: "/services/paver-patios-driveways",
  image: content.heroImage,
});

export default function Page() {
  return <ServicePageTemplate content={content} />;
}
