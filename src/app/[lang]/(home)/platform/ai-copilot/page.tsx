import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { AiCopilotView } from "./_components/ai-copilot-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "OPERO Copilot — Trợ Lý AI Vận Hành Chuỗi F&B | OPERO"
      : "OPERO Copilot — Your AI Operations Assistant for F&B | OPERO",
    description: isVi
      ? "Trợ lý AI tích hợp trực tiếp trong OPERO Console: hỏi báo cáo doanh thu bằng ngôn ngữ tự nhiên, tạo mã ưu đãi, cập nhật thực đơn hàng loạt, thiết lập quy trình tự động và duyệt chỉ trong 1 chạm."
      : "An AI operations assistant built into OPERO Console: query live sales in plain language, build promotions, update menus in bulk, automate workflows, and approve every action in one click.",
    path: "/platform/ai-copilot",
  });
}

export default function PlatformAiCopilotPage() {
  return <AiCopilotView />;
}
