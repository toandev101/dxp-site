import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { AboutPageView } from "./_components/about-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "Về OPERO | Tầm nhìn, Sứ mệnh & Câu chuyện phát triển"
      : "About OPERO | Vision, Mission & Story",
    description: isVi
      ? "OPERO trao quyền cho thương hiệu F&B sở hữu +4 kênh đặt hàng trực tiếp, điều tuyến giao hàng theo Zone, Loyalty, CDP và AI Marketing trên một nền tảng hợp nhất."
      : "OPERO empowers F&B brands with 4 direct ordering channels, GPS zone routing, omnichannel loyalty, CDP, and AI Marketing on one unified platform.",
    path: "/company/about",
  });
}

export default function CompanyAboutPage() {
  return <AboutPageView />;
}
