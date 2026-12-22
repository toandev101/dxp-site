"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  Database,
  FlaskConical,
  Info,
  KeyRound,
  Server,
  Sparkles,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import useDictionaries from "@/hooks/useDictionaries";
import { useUiStore } from "@/stores/ui-store";
import { cn } from "@/lib/utils";
import { OPERO_PRICING_TIERS, type BillingCycle } from "../_data/pricing-data";

function formatVnd(amount: number): string {
  return `${amount.toLocaleString("vi-VN")}đ`;
}

export function PricingHeroAndTiers() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";
  const { openDemoModal } = useUiStore();
  const [billing, setBilling] = useState<BillingCycle>("yearly");

  return (
    <>
      {/* =====================================================================
       * 1. PRICING HERO & BILLING TOGGLE
       * ===================================================================== */}
      <section className="relative overflow-hidden border-b border-[var(--od-border-soft)] bg-[var(--od-surface)] pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-[#D91842]/[0.07] blur-3xl"
        />

        <Container className="relative z-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-red-50)] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{isVi ? "0% HOA HỒNG ĐƠN HÀNG" : "0% ORDER COMMISSION"}</span>
          </span>

          <h1 className="mx-auto mt-5 max-w-[820px] text-[36px] sm:text-[48px] lg:text-[56px] font-bold tracking-[-0.03em] leading-[1.07] text-[var(--od-text)]">
            {isVi
              ? "Bảng giá minh bạch. 0% hoa hồng trên mọi đơn hàng."
              : "Transparent pricing. 0% commission on every order."}
          </h1>

          <p className="mx-auto mt-4 max-w-[660px] text-[16.5px] sm:text-[18.5px] leading-[1.6] text-[var(--od-text-muted)]">
            {isVi
              ? "Chọn gói phù hợp với quy mô chuỗi F&B của bạn. Trả phí cố định theo chi nhánh — không phí ẩn, không chia sẻ doanh thu khi quán bán chạy hơn."
              : "Pick the right plan for your F&B scale. Flat monthly fee per location—no hidden fees and no revenue share as you grow."}
          </p>

          {/* Psychological Anchor Pill */}
          <div className="mx-auto mt-6 inline-flex max-w-[680px] items-center gap-2 rounded-full border border-[#5E9B2E]/30 bg-[#EEF6E8] px-4 py-2 text-[13px] sm:text-[13.5px] font-medium text-[#2F6112]">
            <Check className="h-4 w-4 shrink-0 text-[#3F7A1C]" />
            <span>
              {isVi
                ? "Chỉ cần kéo trung bình 2 đơn/ngày từ sàn về Zalo Mini App là đã dư tiền trả phí phần mềm cả tháng."
                : "Converting just 2 orders/day from food apps to direct channels pays for your entire monthly software fee."}
            </span>
          </div>

          {/* Billing Cycle Toggle */}
          <div className="mt-9 flex flex-col items-center justify-center gap-2.5">
            <div className="inline-flex items-center rounded-full border border-[var(--od-border)] bg-[var(--od-bg)] p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setBilling("yearly")}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-all cursor-pointer",
                  billing === "yearly"
                    ? "bg-[#151417] text-white shadow-sm"
                    : "text-[var(--od-text-muted)] hover:text-[var(--od-text)]"
                )}
              >
                <span>{isVi ? "Thanh toán theo Năm" : "Annual Billing"}</span>
                <span className="rounded-full bg-[#D91842] px-2 py-0.5 text-[11px] font-bold text-white">
                  {isVi ? "-20% + Tặng 2 tháng" : "Save 20% + 2 mo free"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setBilling("quarterly")}
                className={cn(
                  "rounded-full px-5 py-2.5 text-[14px] font-semibold transition-all cursor-pointer",
                  billing === "quarterly"
                    ? "bg-[#151417] text-white shadow-sm"
                    : "text-[var(--od-text-muted)] hover:text-[var(--od-text)]"
                )}
              >
                {isVi ? "Thanh toán theo Quý" : "Quarterly Billing"}
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 2. 3-COLUMN PRICING CARDS
       * ===================================================================== */}
      <section className="py-14 sm:py-18">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
            {OPERO_PRICING_TIERS.map((tier) => {
              const price = billing === "yearly" ? tier.priceYearly : tier.priceQuarterly;
              const isGrowth = tier.isPopular;

              return (
                <div
                  key={tier.id}
                  className={cn(
                    "relative flex flex-col justify-between rounded-[22px] border p-7 sm:p-8 transition-all",
                    isGrowth
                      ? "border-[#D91842] bg-[var(--od-bg)] shadow-[0_20px_50px_rgba(217,24,66,0.12)] ring-1 ring-[#D91842]/20"
                      : "border-[var(--od-border-soft)] bg-[var(--od-surface)]"
                  )}
                >
                  {isGrowth && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D91842] px-4 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] text-white shadow-sm whitespace-nowrap">
                        {isVi ? "Phổ biến nhất · Dedicated riêng" : "Most Popular · Dedicated"}
                      </span>
                    </div>
                  )}

                  <div>
                    {/* Header */}
                    <div>
                      <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#D91842]">
                        {isVi ? tier.positioningVi : tier.positioningEn}
                      </p>
                      <h2 className="mt-2 text-[28px] font-bold tracking-[-0.02em] leading-[1.15] text-[var(--od-text)]">
                        {tier.name}
                      </h2>
                      <span className="mt-2.5 inline-flex items-center whitespace-nowrap rounded-full border border-[var(--od-border-soft)] bg-[var(--od-bg)] px-3 py-1 text-[12px] font-semibold text-[var(--od-text-secondary)]">
                        {isVi ? tier.targetAudienceVi : tier.targetAudienceEn}
                      </span>
                    </div>
                    <p className="mt-3 text-[14px] leading-[1.55] text-[var(--od-text-muted)]">
                      {isVi ? tier.taglineVi : tier.taglineEn}
                    </p>

                    {/* Price */}
                    <div className="mt-6 border-y border-[var(--od-border-soft)] py-5">
                      {price !== null ? (
                        <div className="flex items-baseline gap-1.5 flex-wrap">
                          <span className="tnum text-[36px] sm:text-[40px] font-bold tracking-[-0.03em] text-[var(--od-text)]">
                            {formatVnd(price)}
                          </span>
                          <span className="text-[14px] font-medium text-[var(--od-text-muted)]">
                            {isVi ? tier.priceUnitVi : tier.priceUnitEn}
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-baseline gap-2">
                          <span className="text-[34px] sm:text-[38px] font-bold tracking-[-0.02em] text-[var(--od-text)]">
                            {isVi ? "Liên hệ" : "Custom"}
                          </span>
                          <span className="text-[13.5px] font-medium text-[var(--od-text-muted)]">
                            {isVi ? tier.priceUnitVi : tier.priceUnitEn}
                          </span>
                        </div>
                      )}

                      <p className="mt-2 text-[13px] font-semibold text-[var(--od-text-secondary)]">
                        {isVi ? tier.setupFeeVi : tier.setupFeeEn}
                      </p>
                      <p className="mt-1 text-[12.5px] text-[var(--od-text-muted)]">
                        {isVi ? tier.tokenQuotaVi : tier.tokenQuotaEn}
                      </p>
                    </div>

                    {/* Infrastructure Sovereignty Callout */}
                    <div
                      className={cn(
                        "mt-5 space-y-2 rounded-[14px] p-4 text-[12.5px]",
                        tier.id === "lite"
                          ? "bg-[var(--od-bg)] border border-[var(--od-border-soft)] text-[var(--od-text-secondary)]"
                          : "bg-[#151417] text-white"
                      )}
                    >
                      <div className="flex items-start gap-2">
                        <Server
                          className={cn(
                            "mt-0.5 h-3.5 w-3.5 shrink-0",
                            tier.id === "lite" ? "text-[var(--od-text-muted)]" : "text-[#F9D0D8]"
                          )}
                        />
                        <span className="font-semibold">
                          {isVi ? tier.infraBadgeVi : tier.infraBadgeEn}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <KeyRound
                          className={cn(
                            "mt-0.5 h-3.5 w-3.5 shrink-0",
                            tier.id === "lite" ? "text-[var(--od-text-muted)]" : "text-[#86C556]"
                          )}
                        />
                        <span className={tier.id === "lite" ? "text-[var(--od-text-muted)]" : "text-white/85"}>
                          {isVi ? tier.dbOwnershipVi : tier.dbOwnershipEn}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <FlaskConical
                          className={cn(
                            "mt-0.5 h-3.5 w-3.5 shrink-0",
                            tier.id === "lite" ? "text-[var(--od-text-muted)]" : "text-[#86C556]"
                          )}
                        />
                        <span className={tier.id === "lite" ? "text-[var(--od-text-muted)]" : "text-white/85"}>
                          {isVi ? tier.sandboxVi : tier.sandboxEn}
                        </span>
                      </div>
                    </div>

                    {/* Highlights */}
                    <ul className="mt-6 space-y-2.5">
                      {(isVi ? tier.highlightsVi : tier.highlightsEn).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[var(--od-text-secondary)]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5E9B2E] stroke-[2.5]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <div className="mt-8 pt-2">
                    <button
                      type="button"
                      onClick={() => openDemoModal(`pricing:${tier.id}:${billing}`)}
                      className={cn(
                        "group inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 text-[14.5px] font-semibold transition-all cursor-pointer",
                        isGrowth
                          ? "bg-[#D91842] text-white hover:bg-[#B8123A]"
                          : "bg-[#151417] text-white hover:opacity-90"
                      )}
                    >
                      <span>{isVi ? tier.ctaTextVi : tier.ctaTextEn}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 1-2 Store vs 3+ Dedicated Guidance Note */}
          <div className="mt-8 rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-red-50)] text-[#D91842]">
              <Info className="h-4 w-4" />
            </span>
            <p className="text-[14px] leading-[1.6] text-[var(--od-text-secondary)]">
              {isVi ? (
                <>
                  <strong className="text-[var(--od-text)]">Gợi ý chọn gói theo quy mô:</strong>{" "}
                  Thương hiệu có <strong>1 – 2 cửa hàng</strong> nên sử dụng{" "}
                  <strong>Opero Lite</strong> trên hạ tầng Shared SaaS để tiết kiệm tối đa chi phí khởi tạo.{" "}
                  Từ <strong>3 cửa hàng trở lên</strong>, chọn <strong>Opero Growth</strong> để được triển khai hệ thống{" "}
                  <strong>Dedicated độc lập</strong>, tự giữ chìa khóa Database riêng và có môi trường{" "}
                  <strong>Sandbox</strong> đào tạo đội ngũ.
                </>
              ) : (
                <>
                  <strong className="text-[var(--od-text)]">Sizing guidance:</strong> Brands with{" "}
                  <strong>1–2 locations</strong> should start on <strong>Opero Lite</strong> (Shared SaaS, zero setup fee).{" "}
                  From <strong>3+ locations</strong>, upgrade to <strong>Opero Growth</strong> for a{" "}
                  <strong>Dedicated single-tenant install</strong>, customer-owned database keys, and a private{" "}
                  <strong>Sandbox</strong> for training &amp; testing.
                </>
              )}
            </p>
            <Database className="hidden lg:block h-5 w-5 shrink-0 text-[var(--od-text-muted)]" />
          </div>
        </Container>
      </section>
    </>
  );
}
