import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { AiMarketingView } from "./_components/ai-marketing-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "AI Marketing cho Nhà Hàng — Tự Động Soạn & Chạy Chiến Dịch | OPERO"
      : "Restaurant AI Marketing — Automated Multi-Channel Campaigns | OPERO",
    description: isVi
      ? "Trợ lý AI tự động quét thực đơn sống, đánh giá khách hàng và dịp lễ để soạn trọn bộ chiến dịch Email, Zalo ZNS, SMS và bài đăng mạng xã hội chỉ trong vài phút."
      : "AI scans your live menu, guest reviews, and upcoming holidays to draft a full month of emails, texts, social posts, and smart offers in minutes.",
    path: "/platform/ai-marketing",
  });
}

export default function PlatformAiMarketingPage() {
  return <AiMarketingView />;
}
