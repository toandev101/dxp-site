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

const PARTNER_LOGOS = [
  { name: "ZaloPay", tag: "Payments", color: "text-[#0068FF]" },
  { name: "VietQR", tag: "Banking", color: "text-[#D91842]" },
  { name: "MoMo", tag: "Wallet", color: "text-[#AE2070]" },
  { name: "GrabExpress", tag: "3PL", color: "text-[#00B14F]" },
  { name: "Ahamove", tag: "3PL", color: "text-[#F26522]" },
  { name: "Oracle Simphony", tag: "POS", color: "text-[#C74634]" },
  { name: "Toast POS", tag: "POS", color: "text-[#FF4C00]" },
  { name: "Stripe", tag: "Payments", color: "text-[#635BFF]" },
  { name: "Uber Direct", tag: "3PL", color: "text-[#151417] dark:text-white" },
  { name: "HubSpot", tag: "CRM", color: "text-[#FF7A59]" },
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
                  ? "Mở rộng thêm 6 kênh đặt hàng trực tiếp ngoài POS & Food Apps."
                  : "Add 6 direct ordering channels beyond your POS & food apps."}
              </h2>
              <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.55] text-[var(--ink-2)]">
                {isVi
                  ? "Không chỉ dừng ở POS tại quầy hay sàn giao đồ ăn. Kích hoạt đồng bộ Website, Zalo Mini App, App di động, Kiosk, Tổng đài và AI đặt món mang trọn thương hiệu của bạn — 0% hoa hồng, gợi ý bán kèm thông minh và đổ thẳng về bếp."
                  : "Go beyond in-store POS and third-party food apps. Launch branded Website, Zalo Mini App, Mobile App, Kiosk, Call Center, and AI ordering channels—at 0% commission, synced straight to your kitchen."}
              </p>
              <div className="mt-8">
                <DarkPillCta
                  href="/platform/ordering"
                  label={isVi ? "Khám phá thêm 6 kênh đặt hàng" : "Explore 6+ ordering channels"}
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
       * Feature Block 2 — Catering & Large Group Ordering (/platform/catering)
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-medium tracking-[-0.02em] leading-[1.1] text-[var(--ink)]">
                {isVi
                  ? "Tối ưu lợi nhuận với Đặt tiệc & Đơn nhóm lớn."
                  : "Maximize profitability with integrated catering."}
              </h2>
              <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.55] text-[var(--ink-2)]">
                {isVi
                  ? "Khai thác trọn vẹn phân khúc đơn tiệc văn phòng và sự kiện giá trị cao với tài khoản công nợ doanh nghiệp, xuất hóa đơn VAT tự động, lịch sản xuất bếp và giao hàng đa kiện — 0% hoa hồng sàn."
                  : "Capture high-margin corporate spreads and group events with B2B house accounts, automated invoicing, kitchen production sheets, and multi-box delivery—at 0% commission."}
              </p>
              <div className="mt-8">
                <DarkPillCta
                  href="/platform/catering"
                  label={isVi ? "Khám phá Đặt tiệc & Đơn nhóm lớn" : "Explore Catering & Group Ordering"}
                />
              </div>
            </div>

            {/* Right Visual Collage: Schedule UI Card + 2 Circular Medallions */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-[560px] py-6 sm:py-10">
                <div className="relative z-10 ml-0 sm:ml-6 w-[280px] sm:w-[340px] rounded-[16px] border border-[var(--line-soft)] bg-[var(--canvas)] p-5 shadow-[0_18px_46px_rgba(21,20,23,0.12)]">
                  <div className="flex items-center justify-between pb-3 border-b border-[var(--line-soft)]">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#D91842]" />
                      <span className="text-[13.5px] font-semibold text-[var(--ink)]">
                        {isVi ? "Lịch Đặt Tiệc & Production Sheet" : "Catering Calendar & Prep"}
                      </span>
                    </div>
                    <span className="text-[11.5px] font-medium text-[#3F7A1C]">
                      {isVi ? "Đúng giờ 99,4%" : "99.4% On-Time"}
                    </span>
                  </div>

                  <div className="mt-3.5 space-y-2.5">
                    {[
                      {
                        time: "11:30",
                        title: isVi ? "Tiệc văn phòng · 45 suất" : "Corporate Catering · 45 trays",
                        amount: "6.450.000 ₫",
                        status: isVi ? "House Account · Công nợ" : "House Account · Net 30",
                      },
                      {
                        time: "12:15",
                        title: isVi ? "Hội thảo Q.1 · 90 suất" : "Downtown Summit · 90 guests",
                        amount: "14.200.000 ₫",
                        status: isVi ? "Đã in Production Sheet" : "Prep Sheet Printed",
                      },
                      {
                        time: "17:45",
                        title: isVi ? "Đặt nhóm sự kiện · 30 suất" : "Team Event Spread · 30 trays",
                        amount: "4.890.000 ₫",
                        status: isVi ? "Xe van 3PL đã đặt" : "Van Dispatch Confirmed",
                      },
                    ].map((row) => (
                      <div
                        key={row.time}
                        className="flex items-center justify-between gap-3 rounded-[10px] bg-[var(--canvas-soft)] px-3 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="tnum text-[11.5px] font-bold text-[#D91842]">
                              {row.time}
                            </span>
                            <span className="truncate text-[12.5px] font-semibold text-[var(--ink)]">
                              {row.title}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-[var(--ink-mute)]">{row.status}</p>
                        </div>
                        <span className="tnum shrink-0 text-[12px] font-semibold text-[var(--ink)]">
                          {row.amount}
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
                <span className={`text-[18px] font-bold tracking-tight ${partner.color}`}>
                  {partner.name}
                </span>
                <span className="rounded-full bg-[var(--canvas-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-mute)]">
                  {partner.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Container className="mt-10 text-center">
          <Link
            href="/integrations"
            className="group inline-flex h-[50px] items-center justify-center gap-3 rounded-full border border-[var(--ink)] bg-transparent px-7 text-[15px] font-semibold text-[var(--ink)] transition-colors duration-150 hover:bg-[var(--ink)] hover:text-[var(--canvas)]"
          >
            <span>
              {isVi ? "Tìm hiểu hệ sinh thái tích hợp OPERO" : "Learn more about OPERO Connect"}
            </span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </Container>
      </section>

      {/* =====================================================================
       * Feature Block 3 — Payments & VietQR
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-medium tracking-[-0.02em] leading-[1.1] text-[var(--ink)]">
                {isVi
                  ? "Mở khóa doanh thu với thanh toán chuyên biệt cho F&B."
                  : "Unlock revenue with restaurant-specific payments."}
              </h2>
              <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.55] text-[var(--ink-2)]">
                {isVi
                  ? "Hỗ trợ trọn bộ VietQR tự động gạch nợ, ZaloPay, MoMo, thẻ quốc tế và Apple Pay giúp giảm tỷ lệ bỏ giỏ, chống gian lận và đối soát tự động theo từng chi nhánh."
                  : "Accept VietQR, digital wallets, Apple Pay, Google Pay, and cards with higher authorization rates, built-in fraud prevention, and automated store reconciliation."}
              </p>
              <div className="mt-8">
                <DarkPillCta
                  href="/integrations/payments"
                  label={isVi ? "Khám phá Thanh toán" : "Explore Payments"}
                />
              </div>
            </div>

            {/* Right Visual Collage: Checkout Card + Terminal Card + 2 Circular Medallions */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-[560px] py-6 sm:py-10">
                <div className="relative z-10 ml-0 sm:ml-8 w-[275px] sm:w-[310px] rounded-[16px] border border-[var(--line-soft)] bg-[var(--canvas)] p-5 shadow-[0_18px_46px_rgba(21,20,23,0.12)]">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--ink)]">
                      <CreditCard className="h-4 w-4 text-[#D91842]" />
                      {isVi ? "Thanh toán 1 chạm" : "1-Tap Checkout"}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF6E8] px-2.5 py-0.5 text-[11px] font-semibold text-[#3F7A1C]">
                      <Check className="h-3 w-3" />
                      {isVi ? "Đã xác thực" : "Verified"}
                    </span>
                  </div>

                  <div className="mt-4 rounded-[12px] bg-[var(--canvas-soft)] p-3.5 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[10px] bg-white text-[#151417] shadow-sm">
                      <QrCode className="h-7 w-7" />
                    </div>
                    <p className="mt-2 text-[12px] font-medium text-[var(--ink-mute)]">
                      {isVi ? "Quét VietQR · Tự động xác nhận" : "Scan VietQR · Instant Match"}
                    </p>
                    <p className="mt-1 tnum text-[22px] font-bold text-[var(--ink)]">285.000 ₫</p>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-[8px] bg-[#151417] py-2 text-center text-[12px] font-semibold text-white">
                      Apple Pay
                    </div>
                    <div className="rounded-[8px] border border-[var(--line)] py-2 text-center text-[12px] font-semibold text-[var(--ink)]">
                      ZaloPay / MoMo
                    </div>
                  </div>
                </div>

                {/* Circular Photo 1 with floating green check badge */}
                <div className="absolute right-0 top-0 z-20">
                  <div className="relative h-[142px] w-[142px] sm:h-[178px] sm:w-[178px] overflow-hidden rounded-full border-[6px] border-[var(--canvas)] shadow-[0_14px_34px_rgba(21,20,23,0.16)]">
                    <Image
                      src="/images/bowl-mediterranean.jpg"
                      alt={isVi ? "Thanh toán nhanh" : "Fast checkout"}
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
                    alt={isVi ? "Đóng gói sẵn sàng giao" : "Order packed"}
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
       * Feature Block 4 — Delivery (2 Stacked Dark Pill CTAs)
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy + 2 Stacked CTAs (Exact Olo Pattern) */}
            <div className="lg:col-span-5">
              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-medium tracking-[-0.02em] leading-[1.1] text-[var(--ink)]">
                {isVi
                  ? "Biến mọi đơn giao hàng thành nguồn lợi nhuận."
                  : "Make every delivery more profitable."}
              </h2>
              <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.55] text-[var(--ink-2)]">
                {isVi
                  ? "Điều phối đội tài xế nội bộ hoặc tự động so sánh cước và gọi GrabExpress, Ahamove, Uber Direct vào giờ cao điểm — khách hàng luôn theo dõi được hành trình trực tiếp."
                  : "Dispatch your in-house drivers or automatically tap into GrabExpress, Ahamove, and Uber Direct during peak rush—with one live tracking link for guests."}
              </p>
              <div className="mt-8 flex flex-col items-start gap-3.5">
                <DarkPillCta
                  href="/platform/ordering-delivery"
                  label={isVi ? "Khám phá Giao hàng trực tiếp" : "Explore Direct Delivery"}
                />
                <DarkPillCta
                  href="/platform/third-party-delivery"
                  label={isVi ? "Khám phá Kết nối hãng giao 3PL" : "Explore Marketplace Delivery"}
                />
              </div>
            </div>

            {/* Right Visual Collage: Dispatch Dashboard Card + Large Circular Photo */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-[560px] py-6 sm:py-10">
                <div className="relative z-10 w-[285px] sm:w-[345px] rounded-[16px] border border-[var(--line-soft)] bg-[var(--canvas)] p-5 shadow-[0_18px_46px_rgba(21,20,23,0.12)]">
                  <div className="flex items-center justify-between pb-3 border-b border-[var(--line-soft)]">
                    <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[var(--ink)]">
                      <Truck className="h-4 w-4 text-[#D91842]" />
                      {isVi ? "Điều phối giao vận trực tiếp" : "Live Dispatch Console"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#3F7A1C]">
                      <span className="h-2 w-2 rounded-full bg-[#5E9B2E]" />
                      14 active
                    </span>
                  </div>

                  <div className="mt-3.5 space-y-2.5">
                    {[
                      {
                        id: "#OP-904",
                        courier: "GrabExpress",
                        eta: isVi ? "8 phút" : "8 min",
                        fee: "22.000 ₫",
                      },
                      {
                        id: "#OP-905",
                        courier: isVi ? "Tài xế nội bộ" : "In-House Fleet",
                        eta: isVi ? "12 phút" : "12 min",
                        fee: "0 ₫",
                      },
                      {
                        id: "#OP-906",
                        courier: "Ahamove",
                        eta: isVi ? "15 phút" : "15 min",
                        fee: "19.000 ₫",
                      },
                    ].map((trip) => (
                      <div
                        key={trip.id}
                        className="flex items-center justify-between rounded-[10px] bg-[var(--canvas-soft)] px-3.5 py-2.5"
                      >
                        <div>
                          <p className="text-[12.5px] font-semibold text-[var(--ink)]">
                            {trip.id} · {trip.courier}
                          </p>
                          <p className="inline-flex items-center gap-1 text-[11px] text-[var(--ink-mute)]">
                            <MapPin className="h-3 w-3 text-[#5E9B2E]" />
                            ETA {trip.eta}
                          </p>
                        </div>
                        <span className="tnum text-[12px] font-semibold text-[var(--ink)]">
                          {trip.fee}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Large Circular Operator/Delivery Photo */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20 h-[185px] w-[185px] sm:h-[245px] sm:w-[245px] overflow-hidden rounded-full border-[6px] border-[var(--canvas)] shadow-[0_18px_40px_rgba(21,20,23,0.18)]">
                  <Image
                    src="/images/journey-delivery.jpg"
                    alt={isVi ? "Giao hàng nhanh chóng" : "Delivery handoff"}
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
       * Feature Block 5 — Guest Data (CDP) & Loyalty / AI Marketing
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy + 2 Stacked CTAs */}
            <div className="lg:col-span-5">
              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-medium tracking-[-0.02em] leading-[1.1] text-[var(--ink)]">
                {isVi
                  ? "Tăng khách quay lại nhờ dữ liệu thực khách & AI."
                  : "Boost traffic and profits with repeat business."}
              </h2>
              <p className="mt-5 text-[17px] sm:text-[18.5px] leading-[1.55] text-[var(--ink-2)]">
                {isVi
                  ? "Sở hữu trọn vẹn hồ sơ khách hàng đa kênh (CDP), tự động phân tệp VIP, gửi voucher sinh nhật qua Zalo ZNS và để AI Ordering Agents chăm sóc 24/7."
                  : "Own 100% of your guest data across every channel. Segment high-value regulars, automate birthday and win-back campaigns, and deploy AI Ordering Agents 24/7."}
              </p>
              <div className="mt-8 flex flex-col items-start gap-3.5">
                <DarkPillCta
                  href="/integrations/loyalty"
                  label={isVi ? "Khám phá Nền tảng Dữ liệu & Loyalty" : "Explore Guest Data Platform"}
                />
                <DarkPillCta
                  href="/platform/ai-ordering-agents"
                  label={isVi ? "Khám phá AI Ordering Agents" : "Explore AI Ordering Agents"}
                />
              </div>
            </div>

            {/* Right Visual Collage: Guest Profile Card + Birthday Promo + Circular Photos */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-[560px] py-6 sm:py-10">
                {/* Circular Lifestyle Photo top-left */}
                <div className="relative z-10 h-[150px] w-[150px] sm:h-[185px] sm:w-[185px] overflow-hidden rounded-full border-[6px] border-[var(--canvas)] shadow-[0_14px_34px_rgba(21,20,23,0.16)]">
                  <Image
                    src="/images/audience-operator.jpg"
                    alt={isVi ? "Chăm sóc khách hàng thân thiết" : "Guest loyalty"}
                    fill
                    className="object-cover"
                    sizes="190px"
                  />
                </div>

                {/* Floating Guest Profile Card (Olo Predicted GLV / Avg Spend) */}
                <div className="relative z-20 -mt-12 ml-14 sm:ml-24 w-[275px] sm:w-[325px] rounded-[16px] border border-[var(--line-soft)] bg-[var(--canvas)] p-5 shadow-[0_18px_46px_rgba(21,20,23,0.14)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[14px] font-bold text-[var(--ink)]">
                        {isVi ? "Nguyễn Thảo Vy" : "Sarah Chen"}
                      </p>
                      <p className="text-[11.5px] text-[var(--ink-mute)]">
                        {isVi ? "Hạng Vàng · 24 đơn trực tiếp" : "Gold Tier · 24 Direct Orders"}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--brand-red-50)] px-2.5 py-1 text-[11px] font-semibold text-[#D91842]">
                      <Sparkles className="h-3 w-3" />
                      VIP
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 border-y border-[var(--line-soft)] py-3">
                    <div>
                      <p className="text-[11px] text-[var(--ink-mute)]">
                        {isVi ? "Giá trị vòng đời" : "Predicted GLV"}
                      </p>
                      <p className="tnum mt-0.5 text-[18px] font-bold text-[var(--ink)]">
                        8.450.000 ₫
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[var(--ink-mute)]">
                        {isVi ? "Chi tiêu trung bình" : "Average Spend"}
                      </p>
                      <p className="tnum mt-0.5 text-[18px] font-bold text-[#3F7A1C]">
                        352.000 ₫
                      </p>
                    </div>
                  </div>

                  {/* Mini Automated Birthday / ZNS Card */}
                  <div className="mt-3.5 flex items-center gap-3 rounded-[10px] bg-[#151417] p-3 text-white">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D91842]">
                      <Gift className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-semibold">
                        {isVi ? "Tự động gửi voucher sinh nhật" : "Auto Birthday Offer Sent"}
                      </p>
                      <p className="text-[11px] text-[#A9A8AF]">
                        {isVi ? "Qua Zalo ZNS · Tỷ lệ dùng 48%" : "Via Zalo ZNS · 48% redeemed"}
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
