import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { CateringView } from "./_components/catering-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "Đặt Tiệc & Đơn Nhóm Lớn (Catering+) — Giải pháp cho chuỗi F&B"
      : "Catering & Large Group Ordering (Catering+) — OPERO Platform",
    description: isVi
      ? "Tối ưu doanh thu đặt tiệc và đơn hàng doanh nghiệp số lượng lớn với lịch sản xuất bếp, tài khoản công nợ B2B, xuất hóa đơn tự động và điều phối giao hàng đa kiện."
      : "Maximize high-margin catering and large group ordering with production sheets, B2B house accounts, automated invoicing, and multi-box delivery orchestration.",
    path: "/platform/catering",
  });
}

export default function PlatformCateringPage() {
  return <CateringView />;
}
