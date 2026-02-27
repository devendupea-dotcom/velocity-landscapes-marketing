import { ServicePageTemplate } from "@/src/components/ServicePageTemplate";
import { servicePages } from "@/src/content/servicePages";
import { pageMetadata } from "@/src/seo";

const content = servicePages["irrigation-tacoma"];

export const metadata = pageMetadata({
  title: "Irrigation Installation & Repair in Tacoma",
  description: content.metaDescription,
  path: "/services/irrigation",
  image: content.heroImage,
});

export default function Page() {
  return <ServicePageTemplate content={content} />;
}
