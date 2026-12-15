import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { ReputationView } from "./_components/reputation-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "Quản Lý Đánh Giá & Uy Tín Thương Hiệu (Reputation Management) — OPERO"
      : "Restaurant Reputation Management & AI Review Responses — OPERO",
    description: isVi
      ? "Gom mọi đánh giá từ Google, Facebook, GrabFood, ShopeeFood về một hộp thư; dùng AI tự động phản hồi chuẩn giọng thương hiệu, phân tích cảm xúc và đồng bộ thông tin chi nhánh."
      : "Centralize reviews from Google, Facebook, TripAdvisor & delivery apps, draft AI brand-aligned replies, track guest sentiment, and sync 70+ local listings.",
    path: "/platform/reputation-management",
  });
}

export default function PlatformReputationManagementPage() {
  return <ReputationView />;
}
