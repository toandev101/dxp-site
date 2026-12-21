"use client";

import { Container } from "@/components/ui/container";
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

export function OloTrustMarqueeSection() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  return (
    <section className="bg-[var(--canvas)] py-16 sm:py-20 lg:py-24">
      <Container className="text-center">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
          {isVi ? "TÍCH HỢP" : "INTEGRATIONS"}
        </p>
        <h2 className="mx-auto mt-3 max-w-[820px] text-[26px] sm:text-[34px] lg:text-[40px] font-medium tracking-[-0.02em] leading-[1.15] text-[var(--ink)]">
          {isVi
            ? "Kết nối liền mạch với nhiều đối tác nhất về thanh toán, giao vận và quản lý uy tín thương hiệu."
            : "Tap into the most integrations for payment, delivery and reputation management."}
        </h2>
      </Container>

      {/* Full-width continuous horizontal partner logo marquee */}
      <div className="mt-10 sm:mt-12 overflow-hidden opero-marquee-mask">
        <div className="opero-marquee-track items-center gap-6 px-6">
          {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="flex shrink-0 items-center gap-3 rounded-[12px] border border-[var(--line-soft)] bg-[var(--canvas-soft)] px-6 py-4 select-none"
            >
              <span
                className={`text-[18px] font-bold tracking-tight whitespace-nowrap ${
                  PARTNER_TAG_COLORS[partner.tag] ?? "text-[var(--ink)]"
                }`}
              >
                {partner.name}
              </span>
              <span className="rounded-full bg-[var(--canvas)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-mute)]">
                {partner.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
