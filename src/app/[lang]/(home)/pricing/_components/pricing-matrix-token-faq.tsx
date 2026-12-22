"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Coins,
  Cpu,
  Minus,
  Sparkles,
  Wallet,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { useUiStore } from "@/stores/ui-store";
import { cn } from "@/lib/utils";
import {
  FEATURE_MATRIX_GROUPS,
  PRICING_FAQS,
  type MatrixCell,
} from "../_data/pricing-data";

function renderCell(val: MatrixCell) {
  if (val === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#EEF6E8] text-[#3F7A1C]">
        <Check className="h-3.5 w-3.5 stroke-[2.75]" />
      </span>
    );
  }
  if (val === false) {
    return <Minus className="mx-auto h-4 w-4 text-[var(--od-text-muted)]/40" />;
  }
  return (
    <span className="text-[13px] font-semibold text-[var(--od-text)]">{val}</span>
  );
}

export function PricingMatrixTokenFaq() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";
  const { openDemoModal } = useUiStore();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <>
      {/* =====================================================================
       * 4. FEATURE COMPARISON MATRIX (5 GROUPS)
       * ===================================================================== */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-[740px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "SO SÁNH CHI TIẾT CÁC GÓI" : "DETAILED FEATURE COMPARISON"}
            </p>
            <h2 className="mt-3 text-[28px] sm:text-[38px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--od-text)]">
              {isVi
                ? "Mọi tính năng bạn cần từ quán đơn lẻ đến chuỗi nhượng quyền."
                : "Every capability you need from a single store to a franchise group."}
            </h2>
          </div>

          <div className="mt-10 overflow-x-auto rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-bg)]">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--od-border-soft)] bg-[var(--od-surface)]">
                  <th className="w-[42%] py-4 px-5 text-[13px] font-bold uppercase tracking-[0.06em] text-[var(--od-text-muted)]">
                    {isVi ? "Tính năng & Hạ tầng" : "Feature & Infrastructure"}
                  </th>
                  <th className="w-[19%] py-4 px-4 text-center text-[14.5px] font-bold text-[var(--od-text)]">
                    Opero Lite
                    <span className="block text-[11.5px] font-medium text-[var(--od-text-muted)]">
                      {isVi ? "1 – 2 cửa hàng" : "1 – 2 stores"}
                    </span>
                  </th>
                  <th className="w-[20%] py-4 px-4 text-center text-[14.5px] font-bold text-[#D91842] bg-[var(--brand-red-50)]/45">
                    Opero Growth
                    <span className="block text-[11.5px] font-semibold text-[#D91842]/80">
                      {isVi ? "Từ 3 cửa hàng · Dedicated" : "3+ stores · Dedicated"}
                    </span>
                  </th>
                  <th className="w-[19%] py-4 px-4 text-center text-[14.5px] font-bold text-[var(--od-text)]">
                    Opero Enterprise
                    <span className="block text-[11.5px] font-medium text-[var(--od-text-muted)]">
                      {isVi ? "Chuỗi lớn / Nhượng quyền" : "Chains & Franchises"}
                    </span>
                  </th>
                </tr>
              </thead>

              <tbody>
                {FEATURE_MATRIX_GROUPS.map((group) => (
                  <FragmentGroup key={group.groupVi} group={group} isVi={isVi} />
                ))}
              </tbody>
            </table>
          </div>

          {/* =================================================================
           * CDP MARKETING AUTOMATION — TOKEN & CREDIT PRICING MODEL (CNV-STYLE)
           * ================================================================= */}
          <div className="mt-14 rounded-[22px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-7 sm:p-10">
            <div className="max-w-[760px]">
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-red-50)] px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#D91842]">
                <Coins className="h-3.5 w-3.5" />
                <span>
                  {isVi
                    ? "CDP MARKETING AUTOMATION · CƠ CHẾ TOKEN & CREDIT"
                    : "CDP MARKETING AUTOMATION · TOKEN & CREDIT MODEL"}
                </span>
              </span>
              <h3 className="mt-3 text-[24px] sm:text-[30px] font-bold tracking-[-0.02em] leading-[1.2] text-[var(--od-text)]">
                {isVi
                  ? "Minh bạch từng lượt chạy tự động & cước gửi tin — dùng bao nhiêu trả bấy nhiêu."
                  : "Transparent usage wallets for automation runs, messaging & AI."}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--od-text-muted)]">
                {isVi
                  ? "Tách bạch rõ ràng 3 ví hạn mức để doanh nghiệp dễ dự trù ngân sách Marketing Automation: không ẩn phí, không thu chênh lệch cước Zalo ZNS / SMS."
                  : "Separated into 3 clear wallets so you can budget Marketing Automation cleanly with zero markup on Zalo ZNS or SMS."}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {/* Wallet 1: Token */}
              <div className="rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[var(--brand-red-50)] text-[#D91842]">
                  <Cpu className="h-5 w-5" />
                </span>
                <h4 className="mt-4 text-[17px] font-bold text-[var(--od-text)]">
                  {isVi ? "1. Token (Lượt chạy Automation)" : "1. Automation Tokens"}
                </h4>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--od-text-muted)]">
                  {isVi
                    ? "Tính theo số bước hành động thực thi trong các kịch bản CDP (phân tệp RFM, kích hoạt ưu đãi, nhắc khách quay lại)."
                    : "Consumed per workflow step executed across CDP journeys (RFM tagging, triggers, win-back flows)."}
                </p>
                <div className="mt-4 space-y-1.5 border-t border-[var(--od-border-soft)] pt-3.5 text-[13px]">
                  <div className="flex justify-between">
                    <span className="text-[var(--od-text-muted)]">Opero Lite</span>
                    <span className="tnum font-semibold text-[var(--od-text)]">300K / năm (~16đ)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--od-text-muted)]">Opero Growth</span>
                    <span className="tnum font-semibold text-[#D91842]">1,2M / năm (~13đ)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--od-text-muted)]">Opero Enterprise</span>
                    <span className="tnum font-semibold text-[var(--od-text)]">3M+ / năm (~8đ)</span>
                  </div>
                </div>
              </div>

              {/* Wallet 2: Credit */}
              <div className="rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[var(--brand-red-50)] text-[#D91842]">
                  <Wallet className="h-5 w-5" />
                </span>
                <h4 className="mt-4 text-[17px] font-bold text-[var(--od-text)]">
                  {isVi ? "2. Credit (Cước gửi ZNS & SMS)" : "2. Messaging Credits"}
                </h4>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--od-text-muted)]">
                  {isVi
                    ? "Ví tiền nạp trước (1.000đ = 1.000 Credit) dùng chi trả đúng biểu giá nhà cung cấp khi gửi Zalo ZNS, OTP hoặc SMS."
                    : "Prepaid balance (1,000 VND = 1,000 Credits) paying exact pass-through carrier fees for Zalo ZNS & SMS."}
                </p>
                <div className="mt-4 space-y-1.5 border-t border-[var(--od-border-soft)] pt-3.5 text-[13px]">
                  <div className="flex justify-between">
                    <span className="text-[var(--od-text-muted)]">{isVi ? "Quy đổi" : "Rate"}</span>
                    <span className="tnum font-semibold text-[var(--od-text)]">1.000đ = 1.000 Credit</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--od-text-muted)]">Zalo ZNS</span>
                    <span className="tnum font-semibold text-[var(--od-text)]">~350đ – 450đ / tin</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--od-text-muted)]">{isVi ? "Chênh lệch OPERO" : "OPERO Markup"}</span>
                    <span className="tnum font-semibold text-[#3F7A1C]">0đ (Đúng giá gốc)</span>
                  </div>
                </div>
              </div>

              {/* Wallet 3: AI Credit */}
              <div className="rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[var(--brand-red-50)] text-[#D91842]">
                  <Sparkles className="h-5 w-5" />
                </span>
                <h4 className="mt-4 text-[17px] font-bold text-[var(--od-text)]">
                  {isVi ? "3. AI Credit (AI Marketing)" : "3. AI Marketing Credits"}
                </h4>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--od-text-muted)]">
                  {isVi
                    ? "Hạn mức riêng cho tác vụ AI tự động soạn nội dung Email, Zalo ZNS, bài đăng Social và lên lịch chiến dịch cả tháng."
                    : "Dedicated balance for AI Marketing drafting Email, Zalo ZNS, social posts, and full monthly campaign calendars."}
                </p>
                <div className="mt-4 space-y-1.5 border-t border-[var(--od-border-soft)] pt-3.5 text-[13px]">
                  <div className="flex justify-between">
                    <span className="text-[var(--od-text-muted)]">{isVi ? "Tính phí" : "Billing"}</span>
                    <span className="font-semibold text-[var(--od-text)]">
                      {isVi ? "Trừ theo lượt chạy thực tế" : "Pay per generation"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--od-text-muted)]">{isVi ? "Nạp thêm" : "Top-up"}</span>
                    <span className="font-semibold text-[var(--od-text)]">
                      {isVi ? "Linh hoạt bất kỳ lúc nào" : "Flexible on demand"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 5. PRICING FAQ (6 QUESTIONS ACCORDION)
       * ===================================================================== */}
      <section className="border-t border-[var(--od-border-soft)] bg-[var(--od-surface)] py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
                {isVi ? "CÂU HỎI THƯỜNG GẶP" : "PRICING FAQ"}
              </p>
              <h2 className="mt-3 text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] leading-[1.15] text-[var(--od-text)]">
                {isVi ? "Giải đáp mọi thắc mắc về chi phí & hạ tầng." : "Answers to common pricing & hosting questions."}
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[var(--od-text-muted)]">
                {isVi
                  ? "Cần bảng báo giá chi tiết theo số lượng chi nhánh hoặc lộ trình tích hợp POS riêng?"
                  : "Need a tailored quote for your branch count or custom POS integration?"}
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#D91842] hover:underline"
              >
                <span>{isVi ? "Liên hệ đội ngũ tư vấn" : "Talk to our sales team"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-8 divide-y divide-[var(--od-border-soft)] rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] px-6 sm:px-8">
              {PRICING_FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.qVi} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-[15.5px] sm:text-[16.5px] font-bold text-[var(--od-text)]">
                        {isVi ? item.qVi : item.qEn}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-[var(--od-text-muted)] transition-transform duration-200",
                          isOpen && "rotate-180 text-[#D91842]"
                        )}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 pr-6 text-[14.5px] leading-[1.68] text-[var(--od-text-muted)]">
                        {isVi ? item.aVi : item.aEn}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 6. CLOSING CTA BAND
       * ===================================================================== */}
      <section className="bg-[#151417] py-16 sm:py-20 text-white">
        <Container className="text-center">
          <h2 className="mx-auto max-w-[740px] text-[30px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.12] text-white">
            {isVi
              ? "Sẵn sàng giữ trọn biên lợi nhuận với 0% hoa hồng đơn hàng?"
              : "Ready to keep 100% of your direct order margins?"}
          </h2>
          <p className="mx-auto mt-4 max-w-[600px] text-[16px] leading-[1.6] text-[#D4D3D8]">
            {isVi
              ? "Đặt lịch demo 1-1 để trải nghiệm thực tế +4 kênh đặt hàng, điều tuyến theo Zone, hạ tầng Dedicated & Sandbox riêng cho thương hiệu của bạn."
              : "Book a 1-on-1 demo to see our 4 direct channels, GPS zone routing, Dedicated deployment, and private Sandbox in action."}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => openDemoModal("pricing-bottom-cta")}
              className="group inline-flex h-[50px] items-center justify-center gap-2 rounded-full bg-[#D91842] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#B8123A] cursor-pointer"
            >
              <span>{isVi ? "Đặt lịch Demo & Nhận báo giá" : "Book Demo & Get Quote"}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <Link
              href="/contact"
              className="inline-flex h-[50px] items-center justify-center rounded-full border border-white/30 px-7 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              {isVi ? "Liên hệ tư vấn" : "Contact Sales"}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

function FragmentGroup({
  group,
  isVi,
}: {
  group: (typeof FEATURE_MATRIX_GROUPS)[number];
  isVi: boolean;
}) {
  return (
    <>
      <tr className="border-y border-[var(--od-border-soft)] bg-[var(--od-surface)]/70">
        <td
          colSpan={4}
          className="py-3 px-5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#D91842]"
        >
          {isVi ? group.groupVi : group.groupEn}
        </td>
      </tr>
      {group.rows.map((row) => (
        <tr
          key={row.nameVi}
          className="border-b border-[var(--od-border-soft)] last:border-b-0 hover:bg-[var(--od-surface)]/40 transition-colors"
        >
          <td className="py-3.5 px-5 text-[14px] font-medium text-[var(--od-text)]">
            {isVi ? row.nameVi : row.nameEn}
          </td>
          <td className="py-3.5 px-4 text-center">{renderCell(row.lite)}</td>
          <td className="py-3.5 px-4 text-center bg-[var(--brand-red-50)]/25">
            {renderCell(row.growth)}
          </td>
          <td className="py-3.5 px-4 text-center">{renderCell(row.enterprise)}</td>
        </tr>
      ))}
    </>
  );
}
