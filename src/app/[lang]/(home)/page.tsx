import type { Metadata } from "next";

import { getDictionary } from "../dictionaries";
import { buildPageMetadata } from "@/utils/metadata";
import { OloHeroSection } from "./_components/olo-hero-section";
import { OloTrustMarqueeSection } from "./_components/olo-trust-marquee-section";
import { OloValueDemoSection } from "./_components/olo-value-demo-section";
import { OloFeatureShowcaseSection } from "./_components/olo-feature-showcase-section";
import { OloCaseStudiesSection } from "./_components/olo-case-studies-section";
import { OloResourcesSection } from "./_components/olo-resources-section";

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = await getDictionary(lang);
  return buildPageMetadata({
    title: t.meta_home_title,
    description: t.meta_home_desc,
    path: "/",
  });
}

export default function HomePage() {
  return (
    <>
      {/* 1. Full-Bleed Brand Hero (Olo Electric Band -> OPERO #D91842) */}
      <OloHeroSection />
      {/* 2. Uptime Metric & Customer Logo Marquee (White Band) */}
      <OloTrustMarqueeSection />
      {/* 3. Value Pillars + Embedded Request a Demo Form (Dark Charcoal Band) */}
      <OloValueDemoSection />
      {/* 4. 5 Feature Collages (Ordering, Kiosk/Catering, Payments, Delivery, CDP/AI) + Mid-Page Partners Marquee */}
      <OloFeatureShowcaseSection />
      {/* 5. Case Studies Carousel (Soft Rose-Tint Band) */}
      {/* <OloCaseStudiesSection /> */}
      {/* 6. Resources / Blog Editorial Grid (Dark Charcoal Band) */}
      {/* <OloResourcesSection /> */}
    </>
  );
}
