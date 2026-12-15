import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { AiSuiteLaunchView } from "./_components/ai-suite-launch-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "Ra Mắt Bộ 4 AI Agents OPERO — Copilot, Đặt Món, Đặt Bàn & AI Marketing"
      : "Introducing OPERO AI Suite — 4 Purpose-Built AI Agents for Restaurants",
    description: isVi
      ? "Khám phá bộ 4 AI Agents chính thức ra mắt của OPERO: OPERO Copilot vận hành chuỗi, AI Đặt món 24/7, AI Đặt bàn lễ tân và AI Marketing tự động — kết nối trực tiếp POS & CDP."
      : "Meet the 4 new AI Agents from OPERO: OPERO Copilot for operations, AI Ordering Agents, AI Reservations, and AI Marketing—natively connected to your live menu, POS, and CDP.",
    path: "/platform/ai",
  });
}

export default function PlatformAiSuitePage() {
  return <AiSuiteLaunchView />;
}
