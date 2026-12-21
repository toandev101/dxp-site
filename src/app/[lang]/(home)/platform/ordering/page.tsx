import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { OrderingHubView } from "./_components/ordering-hub-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "+4 Kênh Đặt Hàng Trực Tiếp — Website, Zalo Mini App, App & Tổng đài"
      : "4+ Direct Ordering Channels — Web, Zalo Mini App, Mobile App & Call Center",
    description: isVi
      ? "Hợp nhất cả 4 kênh đặt hàng trên một nền tảng OPERO: Website nhà hàng, Zalo Mini App, Mobile App iOS/Android và Tổng đài đặt hàng."
      : "Unify all 4 direct ordering channels on OPERO: Restaurant Website, Zalo Mini App, Native Mobile App, and Ordering Call Center.",
    path: "/platform/ordering",
  });
}

export default function PlatformOrderingPage() {
  return <OrderingHubView />;
}
