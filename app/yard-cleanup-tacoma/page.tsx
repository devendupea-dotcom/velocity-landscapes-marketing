import { ServicePageTemplate } from "@/src/components/ServicePageTemplate";
import { servicePages } from "@/src/content/servicePages";
import { pageMetadata } from "@/src/seo";

const content = servicePages["yard-cleanup-tacoma"];

export const metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: "/yard-cleanup-tacoma",
  image: content.heroImage,
});

export default function Page() {
  return <ServicePageTemplate content={content} />;
}
