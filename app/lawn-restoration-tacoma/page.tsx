import { AdLandingPageTemplate } from "@/src/components/AdLandingPageTemplate";
import { adLandingPages } from "@/src/content/adLandingPages";
import { pageMetadata } from "@/src/seo";

const content = adLandingPages["lawn-restoration-tacoma"];

export const metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
  image: content.beforeAfter[0]?.after.src,
  noIndex: true,
});

export default function Page() {
  return <AdLandingPageTemplate content={content} />;
}
