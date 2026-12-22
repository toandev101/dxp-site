import type { Metadata } from "next";

import { buildPageMetadata } from "@/utils/metadata";
import { PricingHeroAndTiers } from "./_components/pricing-hero-tiers";
import { PricingRoiCalculator } from "./_components/pricing-roi-calculator";
import { PricingMatrixTokenFaq } from "./_components/pricing-matrix-token-faq";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "Bảng giá minh bạch — 0% hoa hồng đơn hàng"
      : "Transparent Pricing — 0% Order Commission",
    description: isVi
      ? "Chọn gói phù hợp cho chuỗi F&B: Opero Lite (1–2 cửa hàng, Shared SaaS), Opero Growth (từ 3 cửa hàng, Dedicated riêng + DB Key + Sandbox) và Opero Enterprise."
      : "Compare OPERO plans for F&B brands: Opero Lite (1–2 stores, Shared SaaS), Opero Growth (3+ stores, Dedicated instance + own DB keys + Sandbox), and Opero Enterprise.",
    path: "/pricing",
  });
}

export default function PricingPage() {
  return (
    <div className="bg-[var(--od-bg)] text-[var(--od-text)]">
      {/* 1. Hero & Yearly/Quarterly Toggle + 2. 3-Column Pricing Cards (Lite / Growth / Enterprise) */}
      <PricingHeroAndTiers />
      {/* 3. Interactive ROI Mini-Calculator */}
      <PricingRoiCalculator />
      {/* 4. 5-Group Feature Matrix + CDP Token/Credit Model + 5. Pricing FAQ & Closing CTA */}
      <PricingMatrixTokenFaq />
    </div>
  );
}
