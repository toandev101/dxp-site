"use client";

import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  Check,
  CreditCard,
  Gift,
  MapPin,
  QrCode,
  Sparkles,
  Truck,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";

const PARTNER_TAG_COLORS: Record<string, string> = {
  "Thanh toán": "text-[#D91842]",
  "Giao hàng": "text-[#00994D]",
  POS: "text-[#E85D04]",
  "Tổng đài": "text-[#0284C7]",
  "SMS/ZNS": "text-[#2563EB]",
  Email: "text-[#7C3AED]",
};

const PARTNER_LOGOS = [
  { name: "MoMo", tag: "Thanh toán" },
  { name: "ShopeePay", tag: "Thanh toán" },
  { name: "ZaloPay", tag: "Thanh toán" },
  { name: "VietQR", tag: "Thanh toán" },
  { name: "Ahamove", tag: "Giao hàng" },
  { name: "GrabExpress", tag: "Giao hàng" },
  { name: "GreenSMExpress", tag: "Giao hàng" },
  { name: "KiotViet", tag: "POS" },
  { name: "iPOS", tag: "POS" },
  { name: "Dcorp R-Keeper", tag: "POS" },
  { name: "OMICALL", tag: "Tổng đài" },
  { name: "eSMS", tag: "SMS/ZNS" },
  { name: "VietGuys", tag: "SMS/ZNS" },
  { name: "Resend", tag: "Email" },
  { name: "Amazon SES", tag: "Email" },
  { name: "Mailchimp", tag: "Email" },
];

function DarkPillCta({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex h-[52px] items-center justify-between gap-5 rounded-full bg-[var(--btn-app-bg)] pl-6 pr-5 text-[15.5px] font-semibold text-[var(--btn-app-fg)] transition-all duration-150 hover:opacity-90 active:scale-[0.98]"
    >
      <span>{label}</span>
      <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function OloFeatureShowcaseSection() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  return (
    <div className="bg-[var(--canvas)] text-[var(--ink)]">
      {/* =====================================================================
       * Feature Block 1 — Online Ordering & Zalo Mini App
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-medium tracking-[-0.02em] leading-[1.1] text-[var(--ink)]">
                {isVi
                  ? "Mở rộng thêm 4 kênh đặt hàng trực tiếp ngoài POS & Food Apps."
                  : "Add 4 direct ordering channels beyond your POS & food apps."}
              </h2>
              <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.55] text-[var(--ink-2)]">
                {isVi
                  ? "Không chỉ dừng ở POS tại quầy hay sàn giao đồ ăn. Kích hoạt đồng bộ Website, Zalo Mini App, App di động và Tổng đài mang trọn thương hiệu của bạn — 0% hoa hồng, gợi ý bán kèm thông minh và đổ thẳng về bếp."
                  : "Go beyond in-store POS and third-party food apps. Launch branded Website, Zalo Mini App, Mobile App, and Call Center ordering channels—at 0% commission, synced straight to your kitchen."}
              </p>
              <div className="mt-8">
                <DarkPillCta
                  href="/platform/ordering"
                  label={isVi ? "Khám phá thêm 4 kênh đặt hàng" : "Explore 4+ ordering channels"}
                />
              </div>
            </div>

            {/* Right Visual Collage: UI Card + 2 Circular Lifestyle Medallions */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-[560px] py-6 sm:py-10">
                {/* Floating Mobile Ordering UI Card */}
                <div className="relative z-10 ml-0 sm:ml-10 w-[260px] sm:w-[295px] rounded-[16px] border border-[var(--line-soft)] bg-[var(--canvas)] p-4 shadow-[0_18px_46px_rgba(21,20,23,0.12)]">
                  <div className="flex items-center justify-between pb-3 border-b border-[var(--line-soft)]">
                    <span className="text-[13px] font-semibold text-[var(--ink)]">
                      {isVi ? "Thực đơn giao nhanh" : "Express Menu"}
                    </span>
                    <span className="rounded-full bg-[var(--brand-red-50)] px-2.5 py-0.5 text-[11px] font-semibold text-[#D91842]">
                      0% fee
                    </span>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {[
                      {
                        name: isVi ? "Cơm cá hồi sốt Teriyaki" : "Teriyaki Salmon Bowl",
                        price: "145.000 ₫",
                        tag: isVi ? "Bán chạy" : "Popular",
                      },
                      {
                        name: isVi ? "Salad Địa Trung Hải" : "Mediterranean Bowl",
                        price: "118.000 ₫",
                        tag: isVi ? "Mới" : "New",
                      },
                      {
                        name: isVi ? "Combo Trưa Văn Phòng" : "Signature Lunch Combo",
                        price: "189.000 ₫",
                        tag: "+22% AOV",
                      },
                    ].map((dish) => (
                      <div
                        key={dish.name}
                        className="flex items-center justify-between rounded-[10px] bg-[var(--canvas-soft)] px-3 py-2.5"
                      >
                        <div className="min-w-0 pr-2">
                          <p className="truncate text-[13px] font-semibold text-[var(--ink)]">
                            {dish.name}
                          </p>
                          <p className="text-[11px] text-[var(--ink-mute)]">{dish.tag}</p>
                        </div>
                        <span className="tnum shrink-0 text-[12.5px] font-semibold text-[var(--ink)]">
                          {dish.price}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3.5 flex items-center justify-between rounded-full bg-[#D91842] px-4 py-2.5 text-[12.5px] font-semibold text-white">
                    <span>{isVi ? "Đặt ngay · 3 món" : "Checkout · 3 items"}</span>
                    <span className="tnum">452.000 ₫</span>
                  </div>
                </div>

                {/* Top-Right Circular Photo Medallion 1 */}
                <div className="absolute right-0 sm:right-2 top-0 z-20 h-[150px] w-[150px] sm:h-[195px] sm:w-[195px] overflow-hidden rounded-full border-[6px] border-[var(--canvas)] shadow-[0_14px_34px_rgba(21,20,23,0.16)]">
                  <Image
                    src="/images/hero-bowl-main.jpg"
                    alt={isVi ? "Món ăn đặt trực tuyến" : "Fresh digital order"}
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </div>

                {/* Bottom-Right Circular Photo Medallion 2 */}
                <div className="absolute right-6 sm:right-10 bottom-0 z-20 h-[126px] w-[126px] sm:h-[158px] sm:w-[158px] overflow-hidden rounded-full border-[6px] border-[var(--canvas)] shadow-[0_14px_34px_rgba(21,20,23,0.16)]">
                  <Image
                    src="/images/case-kiosk.jpg"
                    alt={isVi ? "Khách đặt món tại Kiosk" : "Guest ordering at kiosk"}
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * Feature Block 2 — Zone-Based Delivery & Pickup (/platform/zone-routing)
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-medium tracking-[-0.02em] leading-[1.1] text-[var(--ink)]">
                {isVi
                  ? "Giao hàng & Mang về theo Zone — chuẩn xác từng tọa độ."
                  : "Zone-based Delivery & Pickup — exact store routing by GPS."}
              </h2>
              <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.55] text-[var(--ink-2)]">
                {isVi
                  ? "Kiến trúc điều tuyến đặc thù cho chuỗi QSR đa chi nhánh: khách chọn Đặt giao hàng (Delivery) hoặc Mua mang về (Pick Up), hệ thống tự định vị tọa độ Lat/Long theo bản đồ Polygon Zone và đẩy đơn thẳng về đúng chi nhánh phụ trách."
                  : "Built for multi-location QSR chains: guests choose Delivery or Pickup, GPS Lat/Long geofencing resolves the exact store polygon, and orders fire straight to the right branch POS with tiered zone fees and peak-hour failover."}
              </p>
              <div className="mt-8">
                <DarkPillCta
                  href="/platform/zone-routing"
                  label={
                    isVi
                      ? "Khám phá Giao hàng & Mang về theo Zone"
                      : "Explore Zone Routing (Delivery & Pickup)"
                  }
                />
              </div>
            </div>

            {/* Right Visual Collage: Zone Routing UI Card + 2 Circular Medallions */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-[560px] py-6 sm:py-10">
                <div className="relative z-10 ml-0 sm:ml-6 w-[280px] sm:w-[340px] rounded-[16px] border border-[var(--line-soft)] bg-[var(--canvas)] p-5 shadow-[0_18px_46px_rgba(21,20,23,0.12)]">
                  <div className="flex items-center justify-between pb-3 border-b border-[var(--line-soft)]">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#D91842]" />
                      <span className="text-[13.5px] font-semibold text-[var(--ink)]">
                        {isVi ? "Điều tuyến theo Zone · GPS" : "Zone Geo-Routing · GPS"}
                      </span>
                    </div>
                    <span className="tnum text-[11.5px] font-medium text-[#3F7A1C]">
                      &lt; 120ms
                    </span>
                  </div>

                  <div className="mt-3.5 space-y-2.5">
                    {[
                      {
                        tag: "Zone A",
                        title: isVi ? "Delivery · CN Quận 1 (#HCM-01)" : "Delivery · District 1 (#HCM-01)",
                        metric: "1.2 km",
                        status: isVi
                          ? "10.7743° N, 106.7037° E · Đẩy thẳng POS"
                          : "10.7743° N, 106.7037° E · Fired to POS",
                      },
                      {
                        tag: "Zone B",
                        title: isVi ? "Delivery · CN Landmark 81 (#HCM-07)" : "Delivery · Landmark 81 (#HCM-07)",
                        metric: "1.8 km",
                        status: isVi
                          ? "Tự động cân tải khi CN chính đầy bếp"
                          : "Auto-routed on primary KDS load",
                      },
                      {
                        tag: "Pick Up",
                        title: isVi ? "Mua mang về · CN Quận 3 (#HCM-03)" : "Pickup · District 3 (#HCM-03)",
                        metric: "450 m",
                        status: isVi
                          ? "Sẵn sàng sau 12 phút · 0 ₫ phí ship"
                          : "Ready in 12 min · $0 delivery fee",
                      },
                    ].map((row) => (
                      <div
                        key={row.tag}
                        className="flex items-center justify-between gap-3 rounded-[10px] bg-[var(--canvas-soft)] px-3 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="tnum shrink-0 text-[11px] font-bold text-[#D91842]">
                              {row.tag}
                            </span>
                            <span className="truncate text-[12.5px] font-semibold text-[var(--ink)]">
                              {row.title}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-[11px] text-[var(--ink-mute)]">
                            {row.status}
                          </p>
                        </div>
                        <span className="tnum shrink-0 text-[12px] font-semibold text-[var(--ink)]">
                          {row.metric}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top-Right Circular Medallion */}
                <div className="absolute right-0 top-0 z-20 h-[142px] w-[142px] sm:h-[180px] sm:w-[180px] overflow-hidden rounded-full border-[6px] border-[var(--canvas)] shadow-[0_14px_34px_rgba(21,20,23,0.16)]">
                  <Image
                    src="/images/hero-prep.jpg"
                    alt={isVi ? "Chuẩn bị món tại bếp" : "Kitchen preparation"}
                    fill
                    className="object-cover"
                    sizes="180px"
                  />
                </div>

                {/* Bottom-Right Circular Medallion */}
                <div className="absolute right-8 bottom-0 z-20 h-[120px] w-[120px] sm:h-[150px] sm:w-[150px] overflow-hidden rounded-full border-[6px] border-[var(--canvas)] shadow-[0_14px_34px_rgba(21,20,23,0.16)]">
                  <Image
                    src="/images/bowl-salmon.jpg"
                    alt={isVi ? "Suất ăn cao cấp" : "Catering bowl"}
                    fill
                    className="object-cover"
                    sizes="150px"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * Mid-page Partners / Integrations Marquee (Olo Soft Ice Band)
       * ===================================================================== */}
      <section className="bg-[var(--canvas-soft)] py-16 sm:py-20 lg:py-24">
        <Container className="text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
            {isVi ? "ĐỐI TÁC TÍCH HỢP" : "PARTNERS"}
          </p>
          <h2 className="mt-3 text-[30px] sm:text-[38px] lg:text-[44px] font-medium tracking-[-0.02em] leading-[1.12] text-[var(--ink)]">
            {isVi
              ? "Kết nối sẵn với công cụ bạn đang dùng"
              : "Connect with the tools you already use"}
          </h2>
        </Container>

        <div className="mt-10 sm:mt-12 overflow-hidden opero-marquee-mask">
          <div className="opero-marquee-track items-center gap-6 px-6">
            {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                className="flex shrink-0 items-center gap-3 rounded-[12px] border border-[var(--line-soft)] bg-[var(--canvas)] px-6 py-4"
              >
                <span
                  className={`text-[18px] font-bold tracking-tight ${
                    PARTNER_TAG_COLORS[partner.tag] ?? "text-[var(--ink)]"
                  }`}
                >
                  {partner.name}
                </span>
                <span className="rounded-full bg-[var(--canvas-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-mute)]">
                  {partner.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* <Container className="mt-10 text-center">
          <Link
            href="/integrations"
            className="group inline-flex h-[50px] items-center justify-center gap-3 rounded-full border border-[var(--ink)] bg-transparent px-7 text-[15px] font-semibold text-[var(--ink)] transition-colors duration-150 hover:bg-[var(--ink)] hover:text-[var(--canvas)]"
          >
            <span>
              {isVi ? "Tìm hiểu hệ sinh thái tích hợp OPERO" : "Learn more about OPERO Connect"}
            </span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </Container> */}
      </section>

      {/* =====================================================================
       * Feature Block 3 — Loyalty & Member Rewards (/integrations/loyalty)
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-medium tracking-[-0.02em] leading-[1.1] text-[var(--ink)]">
                {isVi
                  ? "Giữ chân khách quen với Tích điểm thành viên (Loyalty)."
                  : "Turn first-time diners into regulars with Loyalty."}
              </h2>
              <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.55] text-[var(--ink-2)]">
                {isVi
                  ? "Xây dựng chương trình tích điểm, phân hạng thành viên VIP, ví hoàn tiền, voucher sinh nhật và thẻ quà tặng đồng bộ xuyên suốt Website, Zalo Mini App, App di động và tại quầy POS — tự động kéo khách quay lại thường xuyên."
                  : "Launch points wallets, VIP tiers, cashback rewards, birthday vouchers, and digital gift cards synced seamlessly across Website, Zalo Mini App, Mobile App, and in-store POS to drive repeat visits."}
              </p>
              <div className="mt-8">
                <DarkPillCta
                  href="/integrations/loyalty"
                  label={
                    isVi ? "Khám phá Tích điểm thành viên (Loyalty)" : "Explore Loyalty"
                  }
                />
              </div>
            </div>

            {/* Right Visual Collage: Loyalty Card + 2 Circular Medallions */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-[560px] py-6 sm:py-10">
                <div className="relative z-10 ml-0 sm:ml-8 w-[275px] sm:w-[310px] rounded-[16px] border border-[var(--line-soft)] bg-[var(--canvas)] p-5 shadow-[0_18px_46px_rgba(21,20,23,0.12)]">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--ink)]">
                      <Gift className="h-4 w-4 text-[#D91842]" />
                      {isVi ? "Thành viên Hạng Vàng" : "Gold Member Wallet"}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF6E8] px-2.5 py-0.5 text-[11px] font-semibold text-[#3F7A1C] tnum">
                      <Check className="h-3 w-3" />
                      {isVi ? "+120 điểm" : "+120 pts"}
                    </span>
                  </div>

                  <div className="mt-4 rounded-[12px] bg-[var(--canvas-soft)] p-3.5 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[10px] bg-white text-[#D91842] shadow-sm">
                      <Sparkles className="h-6 w-6" />
                    </div>
                    <p className="mt-2 text-[12px] font-medium text-[var(--ink-mute)]">
                      {isVi
                        ? "Tích điểm đồng bộ Web · Zalo · App · POS"
                        : "Synced across Web · Zalo · App · POS"}
                    </p>
                    <p className="mt-1 tnum text-[22px] font-bold text-[var(--ink)]">
                      {isVi ? "1.850 điểm" : "1,850 pts"}
                    </p>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-[8px] bg-[#151417] py-2 text-center text-[12px] font-semibold text-white">
                      {isVi ? "Đổi voucher -50K" : "Redeem $5 Off"}
                    </div>
                    <div className="rounded-[8px] border border-[var(--line)] py-2 text-center text-[12px] font-semibold text-[var(--ink)]">
                      {isVi ? "Hoàn tiền 85K" : "Cashback $8.50"}
                    </div>
                  </div>
                </div>

                {/* Circular Photo 1 with floating green check badge */}
                <div className="absolute right-0 top-0 z-20">
                  <div className="relative h-[142px] w-[142px] sm:h-[178px] sm:w-[178px] overflow-hidden rounded-full border-[6px] border-[var(--canvas)] shadow-[0_14px_34px_rgba(21,20,23,0.16)]">
                    <Image
                      src="/images/bowl-mediterranean.jpg"
                      alt={isVi ? "Ưu đãi thành viên" : "Member rewards"}
                      fill
                      className="object-cover"
                      sizes="180px"
                    />
                  </div>
                  <span className="absolute -left-2 bottom-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#5E9B2E] text-white shadow-md">
                    <Check className="h-5 w-5 stroke-[2.75]" />
                  </span>
                </div>

                {/* Circular Photo 2 */}
                <div className="absolute right-10 bottom-0 z-20 h-[116px] w-[116px] sm:h-[146px] sm:w-[146px] overflow-hidden rounded-full border-[6px] border-[var(--canvas)] shadow-[0_14px_34px_rgba(21,20,23,0.16)]">
                  <Image
                    src="/images/closing-packaging.jpg"
                    alt={isVi ? "Đơn hàng khách hàng thân thiết" : "Repeat guest order"}
                    fill
                    className="object-cover"
                    sizes="150px"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * Feature Block 4 — CDP Marketing Automation (/platform/cdp-marketing-automation)
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-medium tracking-[-0.02em] leading-[1.1] text-[var(--ink)]">
                {isVi
                  ? "Tự động hóa tăng trưởng với CDP Marketing Automation."
                  : "Automate repeat revenue with CDP Marketing Automation."}
              </h2>
              <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.55] text-[var(--ink-2)]">
                {isVi
                  ? "Hợp nhất dữ liệu thực khách 360° từ POS và 4 kênh đặt hàng thành hồ sơ duy nhất — tự động phân khúc khách VIP, khách lâu chưa quay lại và kích hoạt chiến dịch Zalo ZNS, Email, SMS, Push đúng thời điểm."
                  : "Unify 360° guest profiles from POS and all 4 direct channels—automatically segment VIPs and lapsed diners, and trigger personalized Zalo ZNS, Email, SMS, and Push campaigns on autopilot."}
              </p>
              <div className="mt-8 flex flex-col items-start gap-3.5">
                <DarkPillCta
                  href="/platform/cdp-marketing-automation"
                  label={
                    isVi ? "Khám phá CDP Marketing Automation" : "Explore CDP Marketing Automation"
                  }
                />
              </div>
            </div>

            {/* Right Visual Collage: CDP Automation Card + Large Circular Photo */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-[560px] py-6 sm:py-10">
                <div className="relative z-10 w-[285px] sm:w-[345px] rounded-[16px] border border-[var(--line-soft)] bg-[var(--canvas)] p-5 shadow-[0_18px_46px_rgba(21,20,23,0.12)]">
                  <div className="flex items-center justify-between pb-3 border-b border-[var(--line-soft)]">
                    <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[var(--ink)]">
                      <Sparkles className="h-4 w-4 text-[#D91842]" />
                      {isVi ? "Chiến dịch CDP Tự động" : "Automated CDP Flows"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#3F7A1C]">
                      <span className="h-2 w-2 rounded-full bg-[#5E9B2E]" />
                      Live 24/7
                    </span>
                  </div>

                  <div className="mt-3.5 space-y-2.5">
                    {[
                      {
                        channel: "Zalo ZNS",
                        title: isVi ? "Kéo khách 30 ngày chưa đặt" : "30-Day Win-Back Flow",
                        detail: isVi ? "Tự gửi voucher -15% đúng món hay ăn" : "Auto 15% off favorite dish",
                        metric: isVi ? "42% mở" : "42% open",
                      },
                      {
                        channel: "App Push",
                        title: isVi ? "Kích đơn giờ thấp điểm 14h–16h" : "Off-Peak 2–4 PM Boost",
                        detail: isVi ? "Nhắm tệp văn phòng gần chi nhánh" : "Targets nearby office regulars",
                        metric: isVi ? "+28% đơn" : "+28% orders",
                      },
                      {
                        channel: "Email & SMS",
                        title: isVi ? "Chăm sóc sinh nhật khách VIP" : "VIP Birthday Automation",
                        detail: isVi ? "Tự động cộng điểm & tặng món" : "Auto points & free dessert",
                        metric: isVi ? "48% đổi" : "48% redeem",
                      },
                    ].map((flow) => (
                      <div
                        key={flow.channel}
                        className="flex items-center justify-between gap-3 rounded-[10px] bg-[var(--canvas-soft)] px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[12.5px] font-semibold text-[var(--ink)]">
                            <span className="text-[#D91842]">{flow.channel}</span> · {flow.title}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] text-[var(--ink-mute)]">
                            {flow.detail}
                          </p>
                        </div>
                        <span className="tnum shrink-0 text-[12px] font-semibold text-[#3F7A1C]">
                          {flow.metric}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Large Circular Photo */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20 h-[185px] w-[185px] sm:h-[245px] sm:w-[245px] overflow-hidden rounded-full border-[6px] border-[var(--canvas)] shadow-[0_18px_40px_rgba(21,20,23,0.18)]">
                  <Image
                    src="/images/journey-delivery.jpg"
                    alt={isVi ? "Tự động hóa chăm sóc khách hàng" : "Automated guest engagement"}
                    fill
                    className="object-cover"
                    sizes="250px"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * Feature Block 5 — AI Marketing (/platform/ai-marketing)
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-medium tracking-[-0.02em] leading-[1.1] text-[var(--ink)]">
                {isVi
                  ? "Tự động lên lịch chiến dịch cả tháng với AI Marketing."
                  : "Build a full month of campaigns in seconds with AI Marketing."}
              </h2>
              <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.55] text-[var(--ink-2)]">
                {isVi
                  ? "Biến thực đơn và ưu đãi của nhà hàng thành kế hoạch marketing hoàn chỉnh chỉ trong vài giây — AI tự soạn Email, Zalo ZNS, SMS và bài đăng Social đúng giọng thương hiệu để bạn duyệt 1 chạm và chạy tự động."
                  : "Turn your live menu and promos into a complete monthly marketing calendar in seconds—AI drafts on-brand Email, SMS, Zalo ZNS, and social posts ready for 1-click approval and automated scheduling."}
              </p>
              <div className="mt-8 flex flex-col items-start gap-3.5">
                <DarkPillCta
                  href="/platform/ai-marketing"
                  label={isVi ? "Khám phá AI Marketing" : "Explore AI Marketing"}
                />
              </div>
            </div>

            {/* Right Visual Collage: AI Marketing Generator Card + Circular Photos */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-[560px] py-6 sm:py-10">
                {/* Circular Lifestyle Photo top-left */}
                <div className="relative z-10 h-[150px] w-[150px] sm:h-[185px] sm:w-[185px] overflow-hidden rounded-full border-[6px] border-[var(--canvas)] shadow-[0_14px_34px_rgba(21,20,23,0.16)]">
                  <Image
                    src="/images/audience-operator.jpg"
                    alt={isVi ? "AI Marketing cho nhà hàng" : "Restaurant AI Marketing"}
                    fill
                    className="object-cover"
                    sizes="190px"
                  />
                </div>

                {/* Floating AI Marketing Draft & Schedule Card */}
                <div className="relative z-20 -mt-12 ml-14 sm:ml-24 w-[275px] sm:w-[325px] rounded-[16px] border border-[var(--line-soft)] bg-[var(--canvas)] p-5 shadow-[0_18px_46px_rgba(21,20,23,0.14)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[14px] font-bold text-[var(--ink)]">
                        {isVi ? "Lịch Chiến Dịch Tháng Này" : "Monthly AI Campaign Plan"}
                      </p>
                      <p className="text-[11.5px] text-[var(--ink-mute)]">
                        {isVi ? "Đã soạn sẵn 12 chiến dịch đa kênh" : "12 multi-channel drafts ready"}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--brand-red-50)] px-2.5 py-1 text-[11px] font-semibold text-[#D91842]">
                      <Sparkles className="h-3 w-3" />
                      AI
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 border-y border-[var(--line-soft)] py-3">
                    <div>
                      <p className="text-[11px] text-[var(--ink-mute)]">
                        {isVi ? "Thời gian soạn bài" : "Drafting Time"}
                      </p>
                      <p className="tnum mt-0.5 text-[18px] font-bold text-[var(--ink)]">
                        {isVi ? "15 giây" : "15 sec"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[var(--ink-mute)]">
                        {isVi ? "Doanh thu tăng thêm" : "Attributed Lift"}
                      </p>
                      <p className="tnum mt-0.5 text-[18px] font-bold text-[#3F7A1C]">
                        +24%
                      </p>
                    </div>
                  </div>

                  {/* Mini AI Generated Campaign Bar */}
                  <div className="mt-3.5 flex items-center gap-3 rounded-[10px] bg-[#151417] p-3 text-white">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D91842]">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-semibold">
                        {isVi
                          ? "Combo Tối Thứ 5 · Giảm 15%"
                          : "Thursday Dinner Promo · 15% Off"}
                      </p>
                      <p className="text-[11px] text-[#A9A8AF]">
                        {isVi
                          ? "Email + Zalo ZNS + Facebook · Hẹn gửi 16:00"
                          : "Email + SMS + Social · Scheduled 4:00 PM"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Second Circular Photo top-right */}
                <div className="hidden sm:block absolute right-0 top-4 z-10 h-[136px] w-[136px] overflow-hidden rounded-full border-[6px] border-[var(--canvas)] shadow-[0_14px_34px_rgba(21,20,23,0.16)]">
                  <Image
                    src="/images/ai-table-backdrop.jpg"
                    alt={isVi ? "Không gian ẩm thực" : "Dining atmosphere"}
                    fill
                    className="object-cover"
                    sizes="140px"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
