import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { SeoAeoGeoView } from "./_components/seo-aeo-geo-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "SEO, AEO & GEO cho Nhà Hàng — Tối Ưu Tìm Kiếm Google & AI | OPERO"
      : "Restaurant SEO, AEO & GEO — AI Search Optimization | OPERO",
    description: isVi
      ? "Giúp thương hiệu F&B xuất hiện đầu tiên trên Google Search, Google Maps, AI Overviews, ChatGPT và Gemini với thực đơn HTML chuẩn Schema.org và dữ liệu chi nhánh đồng bộ."
      : "Rank higher across Google Search, Google Maps, AI Overviews, ChatGPT, and Gemini with crawlable structured menus, Schema.org markup, and synced local listings.",
    path: "/platform/seo-aeo-geo",
  });
}

export default function PlatformSeoAeoGeoPage() {
  return <SeoAeoGeoView />;
}
