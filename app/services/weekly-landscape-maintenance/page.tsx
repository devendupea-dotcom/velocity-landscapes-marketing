import { ServicePageTemplate } from "@/src/components/ServicePageTemplate";
import { servicePages } from "@/src/content/servicePages";
import { pageMetadata } from "@/src/seo";

const content = servicePages["weekly-landscape-maintenance-tacoma"];

export const metadata = pageMetadata({
  title: "Weekly Landscape Maintenance in Tacoma",
  description: content.metaDescription,
  path: "/services/weekly-landscape-maintenance",
  image: content.heroImage,
});

export default function Page() {
  return <ServicePageTemplate content={content} />;
}
