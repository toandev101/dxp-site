import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { ContactPageView } from "./_components/contact-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi ? "Liên hệ — Tư vấn giải pháp & Hỗ trợ khách hàng" : "Contact — Sales, Support & Partnerships",
    description: isVi
      ? "Liên hệ đội ngũ OPERO qua hotline 1900 6066, email hoặc biểu mẫu trực tuyến để được tư vấn giải pháp đặt hàng, vận hành chuỗi F&B và hỗ trợ kỹ thuật."
      : "Contact OPERO via hotline, email, or our online form for F&B ordering solutions, technical support, or partner inquiries.",
    path: "/contact",
  });
}

export default function ContactPage() {
  return <ContactPageView />;
}
