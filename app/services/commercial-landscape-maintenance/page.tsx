import { ServicePageTemplate } from "@/src/components/ServicePageTemplate";
import { servicePages } from "@/src/content/servicePages";
import { pageMetadata } from "@/src/seo";

const content = servicePages["commercial-landscaping-tacoma"];

export const metadata = pageMetadata({
  title: "Commercial Landscape Maintenance in Tacoma",
  description: content.metaDescription,
  path: "/services/commercial-landscape-maintenance",
  image: content.heroImage,
});

export default function Page() {
  return <ServicePageTemplate content={content} />;
}
