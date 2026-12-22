"use client";

import { useState } from "react";
import { ArrowRight, Calculator, TrendingUp } from "lucide-react";

import { Container } from "@/components/ui/container";
import useDictionaries from "@/hooks/useDictionaries";
import { useUiStore } from "@/stores/ui-store";

const COMMISSION_RATE = 0.25; // 25% average marketplace commission
const CONVERSION_SHARE = 0.3; // 30% repeat orders shifted to direct channels
const GROWTH_SAAS_PER_BRANCH = 890_000;
const LITE_SAAS_TOTAL = 390_000;
const GROWTH_SETUP_FEE = 25_000_000;

function formatVnd(amount: number): string {
  return `${Math.round(amount).toLocaleString("vi-VN")}đ`;
}

export function PricingRoiCalculator() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";
  const { openDemoModal } = useUiStore();

  const [branches, setBranches] = useState(5);
  const [ordersPerDay, setOrdersPerDay] = useState(40);
  const [avgOrderValue, setAvgOrderValue] = useState(120_000);

  // Calculations
  const shiftedOrdersPerMonth = branches * ordersPerDay * 30 * CONVERSION_SHARE;
  const grossCommissionSaved = shiftedOrdersPerMonth * avgOrderValue * COMMISSION_RATE;

  const isLiteRecommended = branches <= 2;
  const monthlySoftwareCost = isLiteRecommended
    ? LITE_SAAS_TOTAL
    : branches * GROWTH_SAAS_PER_BRANCH;
  const netMonthlyProfitRetained = Math.max(0, grossCommissionSaved - monthlySoftwareCost);
  const setupFee = isLiteRecommended ? 0 : GROWTH_SETUP_FEE;
  const paybackDays =
    setupFee === 0
      ? 0
      : netMonthlyProfitRetained > 0
        ? Math.max(1, Math.ceil((setupFee / netMonthlyProfitRetained) * 30))
        : 999;

  return (
    <section
      id="roi-calculator"
      className="scroll-mt-24 border-y border-[var(--od-border-soft)] bg-[var(--od-surface)] py-16 sm:py-20"
    >
      <Container>
        <div className="max-w-[740px]">
          <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
            <Calculator className="h-4 w-4" />
            <span>{isVi ? "CÔNG CỤ TÍNH HOÀN VỐN NHANH (ROI)" : "INTERACTIVE ROI CALCULATOR"}</span>
          </span>
          <h2 className="mt-3 text-[28px] sm:text-[38px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--od-text)]">
            {isVi
              ? "Tính ngay lợi nhuận giữ lại khi kéo 30% khách quen về kênh riêng."
              : "Estimate the margin you reclaim by shifting 30% of repeat orders direct."}
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-[var(--od-text-muted)]">
            {isVi
              ? "Kéo 3 thanh trượt theo số liệu thực tế của chuỗi bạn (giả định phí sàn trung bình 25% và chuyển đổi 30% đơn khách quen về Zalo Mini App / Website)."
              : "Adjust the sliders to your chain's numbers (assuming 25% average app commission and 30% repeat-guest shift to direct channels)."}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Sliders Column */}
          <div className="lg:col-span-7 rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6 sm:p-8 space-y-7">
            {/* Slider 1: Branches */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="roi-branches" className="text-[14.5px] font-semibold text-[var(--od-text)]">
                  {isVi ? "Số lượng chi nhánh" : "Number of locations"}
                </label>
                <span className="tnum rounded-full bg-[var(--brand-red-50)] px-3 py-1 text-[14px] font-bold text-[#D91842]">
                  {branches} {isVi ? "chi nhánh" : "stores"}
                </span>
              </div>
              <input
                id="roi-branches"
                type="range"
                min={1}
                max={30}
                step={1}
                value={branches}
                onChange={(e) => setBranches(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[var(--od-border-soft)] accent-[#D91842]"
              />
              <div className="mt-1.5 flex justify-between text-[12px] text-[var(--od-text-muted)] tnum">
                <span>1</span>
                <span>10</span>
                <span>20</span>
                <span>30</span>
              </div>
            </div>

            {/* Slider 2: Marketplace orders / day / store */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="roi-orders" className="text-[14.5px] font-semibold text-[var(--od-text)]">
                  {isVi ? "Số đơn sàn / ngày / chi nhánh" : "Marketplace orders / day / store"}
                </label>
                <span className="tnum rounded-full bg-[var(--brand-red-50)] px-3 py-1 text-[14px] font-bold text-[#D91842]">
                  {ordersPerDay} {isVi ? "đơn/ngày" : "orders/day"}
                </span>
              </div>
              <input
                id="roi-orders"
                type="range"
                min={10}
                max={200}
                step={5}
                value={ordersPerDay}
                onChange={(e) => setOrdersPerDay(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[var(--od-border-soft)] accent-[#D91842]"
              />
              <div className="mt-1.5 flex justify-between text-[12px] text-[var(--od-text-muted)] tnum">
                <span>10</span>
                <span>50</span>
                <span>100</span>
                <span>200</span>
              </div>
            </div>

            {/* Slider 3: Average Order Value */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="roi-aov" className="text-[14.5px] font-semibold text-[var(--od-text)]">
                  {isVi ? "Giá trị đơn hàng trung bình" : "Average order value"}
                </label>
                <span className="tnum rounded-full bg-[var(--brand-red-50)] px-3 py-1 text-[14px] font-bold text-[#D91842]">
                  {formatVnd(avgOrderValue)}
                </span>
              </div>
              <input
                id="roi-aov"
                type="range"
                min={50_000}
                max={300_000}
                step={10_000}
                value={avgOrderValue}
                onChange={(e) => setAvgOrderValue(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[var(--od-border-soft)] accent-[#D91842]"
              />
              <div className="mt-1.5 flex justify-between text-[12px] text-[var(--od-text-muted)] tnum">
                <span>50.000đ</span>
                <span>120.000đ</span>
                <span>200.000đ</span>
                <span>300.000đ</span>
              </div>
            </div>

            {/* Recommended Plan Strip */}
            <div className="rounded-[12px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] px-4 py-3 text-[13px] text-[var(--od-text-secondary)] flex flex-wrap items-center justify-between gap-2">
              <span>
                {isVi ? "Gói phù hợp:" : "Suggested plan:"}{" "}
                <strong className="text-[var(--od-text)]">
                  {isLiteRecommended ? "Opero Lite (Shared SaaS)" : "Opero Growth (Dedicated)"}
                </strong>
              </span>
              <span className="tnum font-semibold text-[var(--od-text)]">
                {isVi ? "Phí SaaS/tháng: " : "Monthly SaaS: "}
                {formatVnd(monthlySoftwareCost)}
              </span>
            </div>
          </div>

          {/* Result Card Column */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-[20px] bg-[#151417] p-7 sm:p-8 text-white shadow-[0_20px_50px_rgba(21,20,23,0.18)]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold text-[#86C556]">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>{isVi ? "ƯỚC TÍNH HIỆU QUẢ TÀI CHÍNH" : "ESTIMATED FINANCIAL IMPACT"}</span>
              </div>

              <div className="mt-6">
                <p className="text-[13.5px] font-medium text-white/70">
                  {isVi
                    ? "Lợi nhuận ròng giữ lại mỗi tháng (đã trừ phí SaaS)"
                    : "Net monthly margin reclaimed (after SaaS fee)"}
                </p>
                <p className="tnum mt-1.5 text-[38px] sm:text-[44px] font-bold tracking-[-0.03em] text-[#86C556] leading-none">
                  +{formatVnd(netMonthlyProfitRetained)}
                </p>
                <p className="mt-2 text-[13px] text-white/60 tnum">
                  {isVi
                    ? `Tương đương ~${formatVnd(netMonthlyProfitRetained * 12)} / năm`
                    : `Approx. ${formatVnd(netMonthlyProfitRetained * 12)} / year`}
                </p>
              </div>

              <div className="mt-6 border-t border-white/15 pt-6 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[12px] text-white/65">
                    {isVi ? "Thời gian hoàn vốn Setup" : "Setup Payback Time"}
                  </p>
                  <p className="tnum mt-1 text-[26px] font-bold text-white">
                    {setupFee === 0
                      ? isVi
                        ? "0 ngày"
                        : "Day 1"
                      : `${paybackDays} ${isVi ? "ngày" : "days"}`}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-white/55">
                    {setupFee === 0
                      ? isVi
                        ? "Lite miễn phí khởi tạo"
                        : "Lite has $0 setup fee"
                      : isVi
                        ? "Trên phí khởi tạo 25tr"
                        : "On 25M VND setup fee"}
                  </p>
                </div>

                <div>
                  <p className="text-[12px] text-white/65">
                    {isVi ? "Đơn chuyển về kênh riêng" : "Direct orders / month"}
                  </p>
                  <p className="tnum mt-1 text-[26px] font-bold text-white">
                    {Math.round(shiftedOrdersPerMonth).toLocaleString("vi-VN")}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-white/55">
                    {isVi ? "30% đơn khách quen / tháng" : "30% repeat share / mo"}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openDemoModal(`pricing-roi:${branches}-branches`)}
              className="group mt-8 inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#D91842] px-6 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#B8123A] cursor-pointer"
            >
              <span>
                {isVi ? "Nhận bảng tính ROI chi tiết cho chuỗi bạn" : "Get a custom ROI projection"}
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
