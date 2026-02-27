import { ServicePageTemplate } from "@/src/components/ServicePageTemplate";
import { servicePages } from "@/src/content/servicePages";
import { pageMetadata } from "@/src/seo";

const content = servicePages["retaining-walls-tacoma"];

export const metadata = pageMetadata({
  title: "Retaining Wall Services in Tacoma",
  description: content.metaDescription,
  path: "/services/retaining-walls",
  image: content.heroImage,
});

export default function Page() {
  return <ServicePageTemplate content={content} />;
}
