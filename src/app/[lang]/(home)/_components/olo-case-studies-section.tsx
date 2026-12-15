"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";

const CASE_STUDIES = [
  {
    id: "urbanbite",
    brand: "UrbanBite Kitchens",
    image: "/images/case-alsea.jpg",
    metricVi: "Tiết kiệm 1,1 tỷ ₫/tháng",
    metricEn: "$48k/mo saved",
    quoteVi:
      "Chúng tôi chuyển đổi 42 chi nhánh sang kênh đặt hàng trực tiếp chỉ trong 6 tuần. Tỷ trọng đơn trực tiếp tăng từ 18% lên 61%, giữ trọn dữ liệu thực khách và tiết kiệm hàng tỷ đồng hoa hồng mỗi tháng.",
    quoteEn:
      "We moved 42 locations off third-party delivery apps in six weeks. Our direct order share jumped from 18% to 61%, saving over $48,000 every single month in commissions.",
    author: "Marcus Vance",
    roleVi: "Phó Chủ Tịch Vận Hành Số",
    roleEn: "VP of Digital Operations",
    href: "/customers",
  },
  {
    id: "pacific-eats",
    brand: "Pacific Eats Group",
    image: "/images/case-kiosk.jpg",
    metricVi: "Gấp 2,1x công suất giờ cao điểm",
    metricEn: "2.1x peak throughput",
    quoteVi:
      "Triển khai Zalo Mini App kết hợp Kiosk tự phục vụ và AI Ordering Agents giúp chuỗi nhân đôi công suất cuối tuần mà không cần tuyển thêm nhân sự thu ngân hay trực tổng đài.",
    quoteEn:
      "Deploying Zalo Mini App alongside our in-store kiosks and AI Ordering Agents doubled our weekend rush capacity without adding a single cashier or phone agent.",
    author: "David Nguyen",
    roleVi: "Giám Đốc Công Nghệ Chuỗi",
    roleEn: "Head of Franchise Technology",
    href: "/customers",
  },
  {
    id: "saigon-brew",
    brand: "Saigon Brew & Bakery",
    image: "/images/journey-merchant.jpg",
    metricVi: "+38% khách đặt lại sau 30 ngày",
    metricEn: "+38% 30-day repeat rate",
    quoteVi:
      "Thay vì quản lý rời rạc 4 phần mềm khác nhau, toàn bộ đơn từ Website, App và giao vận 3PL giờ đổ thẳng vào POS và màn hình bếp chỉ trong chưa đầy nửa giây.",
    quoteEn:
      "Instead of juggling four disconnected tools, every order from our website, mobile app, and 3PL couriers now fires straight into our POS and kitchen screen in under half a second.",
    author: "Trần Minh Quân",
    roleVi: "Giám Đốc Điều Hành (COO)",
    roleEn: "Chief Operating Officer",
    href: "/customers",
  },
];

export function OloCaseStudiesSection() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? CASE_STUDIES.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === CASE_STUDIES.length - 1 ? 0 : i + 1));

  const current = CASE_STUDIES[activeIndex];
  const peek = CASE_STUDIES[(activeIndex + 1) % CASE_STUDIES.length];

  return (
    <section className="overflow-hidden bg-[var(--brand-red-50)] py-20 sm:py-24 lg:py-28">
      <Container>
        {/* Centered Header */}
        <div className="text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
            {isVi ? "CÂU CHUYỆN KHÁCH HÀNG" : "CASE STUDIES"}
          </p>
          <h2 className="mt-3 text-[30px] sm:text-[40px] lg:text-[44px] font-medium tracking-[-0.02em] leading-[1.12] text-[var(--ink)]">
            {isVi
              ? "Được tin dùng bởi các thương hiệu F&B hàng đầu"
              : "Trusted by leading restaurant brands"}
          </h2>
        </div>

        {/* Main 50/50 Card + Subtle Next-Card Peek on Desktop (Olo Carousel Anatomy) */}
        <div className="relative mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Active Wide 50/50 White Card */}
            <div className="lg:col-span-10 overflow-hidden rounded-[12px] bg-[var(--canvas)] shadow-[0_14px_40px_rgba(21,20,23,0.08)]">
              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[420px]">
                {/* Left Half: Full-Bleed Photography */}
                <div className="relative md:col-span-5 min-h-[240px] md:min-h-full">
                  <Image
                    src={current.image}
                    alt={current.brand}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 480px"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-[#151417]/85 px-3.5 py-1.5 text-[12px] font-semibold text-white">
                    {isVi ? current.metricVi : current.metricEn}
                  </div>
                </div>

                {/* Right Half: Quote Mark, Top-Right Link, Quote Body, Attribution & Brand */}
                <div className="md:col-span-7 flex flex-col justify-between p-7 sm:p-10">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span
                        aria-hidden="true"
                        className="text-[64px] leading-[0.7] font-serif text-[#D91842] select-none"
                      >
                        “
                      </span>
                      <Link
                        href={current.href}
                        className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--ink)] hover:text-[#D91842] transition-colors"
                      >
                        <span>{isVi ? "Xem câu chuyện" : "Read case study"}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>

                    <blockquote className="mt-5 text-[18px] sm:text-[21px] font-normal leading-[1.5] text-[var(--ink)]">
                      {isVi ? current.quoteVi : current.quoteEn}
                    </blockquote>
                  </div>

                  <div className="mt-8 flex flex-wrap items-end justify-between gap-4 pt-6 border-t border-[var(--line-soft)]">
                    <div>
                      <p className="text-[15px] font-semibold text-[var(--ink)]">
                        {current.author}
                      </p>
                      <p className="text-[13.5px] text-[var(--ink-mute)]">
                        {isVi ? current.roleVi : current.roleEn}, {current.brand}
                      </p>
                    </div>
                    <span className="text-[18px] font-extrabold tracking-tight text-[var(--ink)]">
                      {current.brand}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Peek Card (Desktop only, clickable to advance) */}
            <button
              type="button"
              onClick={next}
              aria-label={isVi ? "Xem câu chuyện tiếp theo" : "Next case study"}
              className="hidden lg:block lg:col-span-2 relative overflow-hidden rounded-[12px] bg-[var(--canvas)] opacity-55 hover:opacity-85 transition-opacity cursor-pointer text-left"
            >
              <Image
                src={peek.image}
                alt={peek.brand}
                fill
                className="object-cover"
                sizes="220px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111013]/80 via-[#111013]/20 to-transparent" />
              <div className="absolute bottom-5 left-4 right-4 text-white">
                <p className="text-[12px] uppercase tracking-wider text-white/75">
                  {isVi ? "Tiếp theo" : "Next"}
                </p>
                <p className="mt-1 text-[15px] font-bold leading-snug">{peek.brand}</p>
              </div>
            </button>
          </div>

          {/* Bottom Controls: Circular Prev/Next Buttons + Centered Outlined Pill CTA */}
          <div className="mt-10 flex flex-col items-center gap-6">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={prev}
                aria-label={isVi ? "Câu chuyện trước" : "Previous case study"}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--ink)] text-[var(--ink)] transition-colors duration-150 hover:bg-[var(--ink)] hover:text-[var(--canvas)] cursor-pointer"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2">
                {CASE_STUDIES.map((cs, idx) => (
                  <button
                    key={cs.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={cs.brand}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? "w-7 bg-[#D91842]"
                        : "w-2.5 bg-[var(--ink)]/25 hover:bg-[var(--ink)]/50"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={next}
                aria-label={isVi ? "Câu chuyện tiếp theo" : "Next case study"}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--ink)] text-[var(--ink)] transition-colors duration-150 hover:bg-[var(--ink)] hover:text-[var(--canvas)] cursor-pointer"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>

            <Link
              href="/customers"
              className="inline-flex h-[48px] items-center justify-center rounded-full border border-[var(--ink)] px-7 text-[15px] font-semibold text-[var(--ink)] transition-colors duration-150 hover:bg-[var(--ink)] hover:text-[var(--canvas)]"
            >
              {isVi ? "Xem tất cả câu chuyện khách hàng" : "See All Case Studies"}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
