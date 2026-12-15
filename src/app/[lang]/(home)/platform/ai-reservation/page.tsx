import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { AiReservationView } from "./_components/ai-reservation-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "AI Đặt Bàn & Vận Hành Tại Quán (Front of House) — OPERO"
      : "AI Reservations, Waitlist & Front of House — OPERO",
    description: isVi
      ? "Hệ thống đặt bàn trực tuyến, xếp hàng chờ thông minh (Waitlist), trợ lý AI nghe máy 24/7 và sơ đồ bàn thời gian thực giúp lấp đầy bàn trống và giảm 40% tỷ lệ bỏ bàn."
      : "Online reservations, smart digital waitlist, 24/7 AI phone answering, and real-time floor & POS sync built to fill more tables with zero cover fees.",
    path: "/platform/ai-reservation",
  });
}

export default function PlatformAiReservationPage() {
  return <AiReservationView />;
}
