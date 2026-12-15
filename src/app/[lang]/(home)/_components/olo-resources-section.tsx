"use client";

import Image from "next/image";
import { Clock } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";

const RESOURCES = [
  {
    id: "zalo-mini-app-growth",
    image: "/images/hero-bowl-main.jpg",
    dateVi: "12 THG 12 2026",
    dateEn: "DEC 12 2026",
    readVi: "5 PHÚT ĐỌC",
    readEn: "5 MINUTE READ",
    titleVi: "Cách chuỗi F&B chuyển 60% đơn hàng về Zalo Mini App để tối ưu biên lợi nhuận",
    titleEn: "How F&B chains shift 60% of delivery volume to direct channels and protect margins",
    href: "/blog",
  },
  {
    id: "ai-ordering-agents",
    image: "/images/ai-table-backdrop.jpg",
    dateVi: "04 THG 12 2026",
    dateEn: "DEC 04 2026",
    readVi: "6 PHÚT ĐỌC",
    readEn: "6 MINUTE READ",
    titleVi: "AI Ordering Agents: Tương lai của đặt món hội thoại trên Web, Zalo và Tổng đài",
    titleEn: "AI Ordering Agents: The future of conversational commerce across web, chat, and voice",
    href: "/blog",
  },
  {
    id: "loyalty-cdp-playbook",
    image: "/images/audience-operator.jpg",
    dateVi: "21 THG 11 2026",
    dateEn: "NOV 21 2026",
    readVi: "4 PHÚT ĐỌC",
    readEn: "4 MINUTE READ",
    titleVi: "Cẩm nang dữ liệu thực khách (CDP): Tăng 34% tần suất quay lại trong 90 ngày",
    titleEn: "The Guest Data Playbook: Driving 34% higher repeat order frequency in 90 days",
    href: "/blog",
  },
];

export function OloResourcesSection() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  return (
    <section className="bg-[#1B1A1F] py-20 sm:py-24 lg:py-28 text-white">
      <Container>
        {/* Split Header Row (Olo exact layout) */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="max-w-[540px] text-[32px] sm:text-[40px] lg:text-[44px] font-medium tracking-[-0.02em] leading-[1.12] text-white">
            {isVi
              ? "Tài nguyên giúp thương hiệu F&B tăng trưởng."
              : "Resources to help your restaurant grow."}
          </h2>

          <Link
            href="/blog"
            className="inline-flex h-[48px] shrink-0 items-center justify-center rounded-full border border-white px-7 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-white hover:text-[#151417]"
          >
            {isVi ? "Đọc thêm" : "Keep Reading"}
          </Link>
        </div>

        {/* 3-Column Equal Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {RESOURCES.map((post) => (
            <Link
              key={post.id}
              href={post.href}
              className="group flex flex-col"
            >
              {/* 16:9 Rounded Thumbnail with Subtle Brand Geometric Accent */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#111013]">
                <Image
                  src={post.image}
                  alt={isVi ? post.titleVi : post.titleEn}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 100vw, 380px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111013]/50 via-transparent to-transparent" />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full border-[14px] border-[#D91842]/75"
                />
              </div>

              {/* Title & Muted Uppercase Metadata */}
              <h3 className="mt-5 text-[21px] sm:text-[23px] font-normal leading-[1.32] text-white transition-colors duration-150 group-hover:text-[#F9D0D8]">
                {isVi ? post.titleVi : post.titleEn}
              </h3>

              <div className="mt-4 flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#A9A8AF]">
                <span>{isVi ? post.dateVi : post.dateEn}</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{isVi ? post.readVi : post.readEn}</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
