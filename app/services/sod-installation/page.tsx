import { ServicePageTemplate } from "@/src/components/ServicePageTemplate";
import { servicePages } from "@/src/content/servicePages";
import { pageMetadata } from "@/src/seo";

const content = servicePages["sod-installation-tacoma"];

export const metadata = pageMetadata({
  title: "Sod Installation in Tacoma",
  description: content.metaDescription,
  path: "/services/sod-installation",
  image: content.heroImage,
});

export default function Page() {
  return <ServicePageTemplate content={content} />;
}
