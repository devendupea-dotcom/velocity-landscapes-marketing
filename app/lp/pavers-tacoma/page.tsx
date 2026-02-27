import { LandingPageTemplate } from "@/src/components/LandingPageTemplate";
import { landingPages } from "@/src/content/landingPages";
import { pageMetadata } from "@/src/seo";

const content = landingPages["pavers-tacoma"];

export const metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: "/lp/pavers-tacoma",
  image: content.image,
  noIndex: true,
});

export default function Page() {
  return <LandingPageTemplate content={content} />;
}
