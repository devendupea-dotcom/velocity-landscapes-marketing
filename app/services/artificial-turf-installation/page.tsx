import { ServicePageTemplate } from "@/src/components/ServicePageTemplate";
import { servicePages } from "@/src/content/servicePages";
import { pageMetadata } from "@/src/seo";

const content = servicePages["artificial-turf-installation-tacoma"];

export const metadata = pageMetadata({
  title: "Artificial Turf Installation in Tacoma",
  description: content.metaDescription,
  path: "/services/artificial-turf-installation",
  image: content.heroImage,
});

export default function Page() {
  return <ServicePageTemplate content={content} />;
}
