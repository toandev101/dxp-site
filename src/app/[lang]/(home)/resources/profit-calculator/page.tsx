import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { ProfitCalculatorView } from "./_components/profit-calculator-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "Công cụ tính lợi nhuận đặt hàng & giao vận"
      : "Delivery marketplace profit calculator",
    description: isVi
      ? "Tính ngay lợi nhuận trên từng đơn hàng, điểm hòa vốn và dự phóng 12 tháng cho mô hình giao nhận của bạn. Miễn phí, không cần đăng ký, tải về dạng bảng tính."
      : "Work out profit per order, break-even orders and a 12-month projection for your delivery marketplace. Free, no sign-up, download as a spreadsheet.",
    path: "/resources/profit-calculator",
  });
}

export default function ProfitCalculatorPage() {
  return <ProfitCalculatorView />;
}
