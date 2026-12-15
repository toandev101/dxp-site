"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2, Play, ShoppingBag, Smartphone } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";

export function OloHeroSection() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#D91842] text-white py-14 sm:py-16 lg:py-[72px]"
    >
      {/* Subtle geometric background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full border-[56px] border-white/[0.08]"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column (Olo span6) */}
          <div className="lg:col-span-6 text-left">
            <h1 className="text-[38px] sm:text-[48px] lg:text-[56px] font-semibold tracking-[-0.025em] leading-[1.06] text-white">
              {isVi
                ? "Nền tảng thương mại số cho thương hiệu F&B"
                : "The Digital Commerce Platform for Restaurants"}
            </h1>

            <p className="mt-5 max-w-[520px] text-[18px] sm:text-[20px] leading-[1.45] text-white/90 font-normal">
              {isVi
                ? "Biến từng vị khách thành khách quen trung thành. Kết nối Website, Zalo Mini App, Mobile App, Kiosk, Thanh toán và Giao vận trên một nền tảng duy nhất."
                : "Turn every guest into a regular. Unify online ordering, branded apps, kiosks, payments, delivery, and guest data on one open platform."}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#request-demo"
                className="group inline-flex h-[54px] items-center justify-center gap-3 rounded-full bg-white px-7 text-[16px] font-semibold text-[#151417] transition-all duration-150 hover:bg-[#F5F5F6] active:scale-[0.98]"
              >
                <span>{isVi ? "Đặt lịch demo" : "Request a Demo"}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* Right Layered Product Preview Card + Play Pill (Olo Video Preview Card) */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[12px] bg-[#111013] p-4 sm:p-6 shadow-[0_24px_60px_rgba(17,16,19,0.38)] border border-white/15">
              {/* Background lifestyle food image with dark overlay */}
              <div className="relative h-[300px] sm:h-[340px] w-full overflow-hidden rounded-[10px] bg-[#1B1A1F]">
                <Image
                  src="/images/hero-bowl-main.jpg"
                  alt={isVi ? "Trải nghiệm đặt món OPERO" : "OPERO digital ordering preview"}
                  fill
                  priority
                  className="object-cover opacity-55"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#111013]/90 via-[#111013]/45 to-[#D91842]/25" />

                {/* Floating Layered UI Frame 1 — Mobile Checkout */}
                <div className="absolute left-3 sm:left-5 top-4 sm:top-5 w-[178px] sm:w-[205px] rounded-[12px] bg-white p-3.5 text-[#151417] shadow-[0_14px_34px_rgba(0,0,0,0.35)]">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#6E6D75]">
                    <span className="inline-flex items-center gap-1 text-[#151417]">
                      <Smartphone className="h-3.5 w-3.5 text-[#D91842]" />
                      Zalo Mini App
                    </span>
                    <span className="rounded-full bg-[#EEF6E8] px-2 py-0.5 text-[10px] font-semibold text-[#3F7A1C]">
                      Live
                    </span>
                  </div>
                  <div className="mt-2.5 space-y-1.5 border-y border-[#EBEBED] py-2">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-medium truncate">
                        {isVi ? "Cơm cá hồi nướng" : "Grilled Salmon Bowl"}
                      </span>
                      <span className="tnum font-semibold">145.000 ₫</span>
                    </div>
                    <div className="flex items-center justify-between text-[11.5px] text-[#6E6D75]">
                      <span>{isVi ? "Trà đào cam sả" : "Peach Citrus Tea"}</span>
                      <span className="tnum">45.000 ₫</span>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between rounded-[8px] bg-[#151417] px-3 py-2 text-[11.5px] font-semibold text-white">
                    <span>{isVi ? "Thanh toán VietQR" : "Pay with Apple Pay"}</span>
                    <span className="tnum">190.000 ₫</span>
                  </div>
                </div>

                {/* Floating Layered UI Frame 2 — Kiosk / Kitchen Status */}
                <div className="hidden sm:block absolute right-5 bottom-5 w-[215px] rounded-[12px] bg-[#1B1A1F]/95 border border-white/15 p-3.5 text-white shadow-[0_14px_34px_rgba(0,0,0,0.4)]">
                  <div className="flex items-center justify-between text-[11px] text-[#A9A8AF]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                      <ShoppingBag className="h-3.5 w-3.5 text-[#5E9B2E]" />
                      {isVi ? "Đồng bộ POS & Bếp" : "POS & Kitchen Sync"}
                    </span>
                    <span className="tnum text-[#86C556]">0.4s</span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2 text-[12px] text-[#D4D3D8]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5E9B2E]" />
                    <span>
                      {isVi ? "Đơn #4821 đã đẩy vào KDS" : "Order #4821 fired to KDS"}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-4/5 rounded-full bg-[#5E9B2E]" />
                  </div>
                </div>

                {/* Centered Olo-style Vibrant Play Pill CTA */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Link
                    href="/demo"
                    className="group inline-flex h-[52px] items-center gap-3 rounded-full bg-[#D91842] pl-6 pr-5 text-[15px] font-semibold text-white shadow-[0_12px_32px_rgba(217,24,66,0.5)] transition-all duration-150 hover:bg-[#B8123A] hover:scale-[1.03]"
                  >
                    <span>{isVi ? "Xem OPERO hoạt động" : "See OPERO in Action"}</span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#D91842]">
                      <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
