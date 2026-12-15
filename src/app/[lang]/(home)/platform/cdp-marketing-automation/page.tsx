import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { CdpMarketingView } from "./_components/cdp-marketing-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "CDP & Marketing Automation cho F&B — Dữ Liệu Khách Hàng & AI Marketing | OPERO"
      : "Restaurant CDP & Marketing Automation — Guest Data & AI Campaigns | OPERO",
    description: isVi
      ? "Hợp nhất hồ sơ thực khách 360° (CDP/GDP) cùng Marketing Automation & AI Marketing: dự báo giá trị vòng đời (GLV), phân tệp thông minh và tự động chạy chiến dịch Zalo ZNS, Email, SMS, Push & Social."
      : "Unify 360° guest profiles (CDP/GDP) with AI-powered Marketing Automation: predictive GLV, dynamic segmentation, and automated Email, SMS, Zalo ZNS, Push, and social campaigns.",
    path: "/platform/cdp-marketing-automation",
  });
}

export default function PlatformCdpMarketingAutomationPage() {
  return <CdpMarketingView />;
}
