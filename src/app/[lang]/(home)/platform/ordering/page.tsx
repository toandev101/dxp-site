import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { OrderingHubView } from "./_components/ordering-hub-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "+6 Kênh Đặt Hàng Trực Tiếp — Website, Zalo Mini App, App, Kiosk, Tổng đài & AI"
      : "6+ Direct Ordering Channels — Web, Zalo Mini App, Mobile App, Kiosk, Call Center & AI",
    description: isVi
      ? "Hợp nhất cả 6 kênh đặt hàng trên một nền tảng OPERO: Website nhà hàng, Zalo Mini App, Mobile App iOS/Android, Kiosk tự phục vụ, Tổng đài đặt hàng và AI Ordering Agents."
      : "Unify all 6 direct ordering channels on OPERO: Restaurant Website, Zalo Mini App, Native Mobile App, Self-Ordering Kiosk, Call Center, and AI Ordering Agents.",
    path: "/platform/ordering",
  });
}

export default function PlatformOrderingPage() {
  return <OrderingHubView />;
}
