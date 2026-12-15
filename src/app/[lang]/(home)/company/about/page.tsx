import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { AboutPageView } from "./_components/about-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi ? "Về OPERO | Nền tảng công nghệ cho nhà hàng" : "About OPERO | Restaurant Technology Platform",
    description: isVi
      ? "Xây dựng cho nhà hàng. Ám ảnh với kết quả. Công nghệ dễ dùng giúp thu hút thực khách, tăng giao dịch và xây dựng lòng trung thành dài lâu."
      : "Built for restaurants. Obsessed with results. Easy-to-use technology that attracts guests, drives more transactions, and builds long-term loyalty.",
    path: "/company/about",
  });
}

export default function CompanyAboutPage() {
  return <AboutPageView />;
}
