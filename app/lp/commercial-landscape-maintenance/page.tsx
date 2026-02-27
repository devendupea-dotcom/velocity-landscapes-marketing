import { LandingPageTemplate } from "@/src/components/LandingPageTemplate";
import { landingPages } from "@/src/content/landingPages";
import { pageMetadata } from "@/src/seo";

const content = landingPages["commercial-landscape-maintenance"];

export const metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: "/lp/commercial-landscape-maintenance",
  image: content.image,
  noIndex: true,
});

export default function Page() {
  return <LandingPageTemplate content={content} />;
}
