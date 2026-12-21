import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { ZoneRoutingView } from "./_components/zone-routing-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "Điều Tuyến Đơn Theo Zone (Delivery & Pick Up) — Định Vị Lat/Long Cho Chuỗi F&B"
      : "Zone Routing (Delivery & Pickup) — GPS Geofencing & Store Routing for F&B Chains",
    description: isVi
      ? "Cho phép khách chọn Đặt giao hàng (Delivery) hoặc Mua mang về (Pick Up), định vị tọa độ Lat/Long và tự động đẩy đơn về đúng chi nhánh trong Zone — chuẩn vận hành chuỗi QSR như Pizza, Gà rán."
      : "Let guests choose Delivery or Pickup with GPS Lat/Long geofencing, custom polygon zones, tiered fees, and automatic nearest-store routing built for enterprise QSR chains.",
    path: "/platform/zone-routing",
  });
}

export default function PlatformZoneRoutingPage() {
  return <ZoneRoutingView />;
}
