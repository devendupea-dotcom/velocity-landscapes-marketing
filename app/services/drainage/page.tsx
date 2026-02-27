import { ServicePageTemplate } from "@/src/components/ServicePageTemplate";
import { servicePages } from "@/src/content/servicePages";
import { pageMetadata } from "@/src/seo";

const content = servicePages["drainage-tacoma"];

export const metadata = pageMetadata({
  title: "Yard Drainage Solutions in Tacoma",
  description: content.metaDescription,
  path: "/services/drainage",
  image: content.heroImage,
});

export default function Page() {
  return <ServicePageTemplate content={content} />;
}
