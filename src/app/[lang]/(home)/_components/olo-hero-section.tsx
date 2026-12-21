"use client";

import { useState } from "react";
import { ArrowRight, Play, X } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";

export function OloHeroSection() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";
  const [videoOpen, setVideoOpen] = useState(false);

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
                ? "Nền tảng đặt hàng & tăng trưởng cho chuỗi F&B"
                : "The Digital Commerce Platform for Restaurants"}
            </h1>

            <p className="mt-5 max-w-[540px] text-[18px] sm:text-[20px] leading-[1.48] text-white/90 font-normal">
              {isVi
                ? "Giảm phụ thuộc sàn giao đồ ăn với +4 kênh đặt hàng thương hiệu riêng, tự động kéo khách quay lại bằng CDP Marketing Automation và tối ưu vận hành 24/7 cùng Bộ 4 AI Agents (Copilot, Đặt món, Đặt bàn, Marketing)."
                : "Break free from marketplace commissions with 4+ direct ordering channels, automate repeat sales via CDP Marketing Automation, and run 24/7 with 4 AI Agents for ops, ordering, reservations, and marketing."}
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

          {/* Right Looping 22s OPERO Flywheel Video Card (Exact Olo Hero Video Style) */}
          <div className="lg:col-span-6">
            <div className="group relative aspect-video w-full overflow-hidden rounded-[12px] bg-[#111013] shadow-[0_24px_60px_rgba(17,16,19,0.38)] border border-white/15">
              <video
                src="/videos/opero-flywheel-22s.mp4"
                poster="/images/hero-bowl-main.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />

              {/* Subtle vignette so centered play pill always pops cleanly */}
              <div className="pointer-events-none absolute inset-0 bg-[#111013]/15 transition-colors duration-200 group-hover:bg-[#111013]/25" />

              {/* Centered Olo-style Vibrant Play Pill CTA */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="inline-flex h-[54px] items-center gap-3 rounded-full bg-[#D91842] pl-6 pr-5 text-[15.5px] font-semibold text-white shadow-[0_12px_32px_rgba(217,24,66,0.55)] transition-all duration-150 hover:bg-[#B8123A] hover:scale-[1.03] cursor-pointer"
                >
                  <span>{isVi ? "Xem OPERO hoạt động" : "See OPERO in Action"}</span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#D91842]">
                    <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Lightbox Modal for Full-Screen 22s Video Playback */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isVi ? "Video giới thiệu OPERO" : "OPERO Explainer Video"}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8 backdrop-blur-sm"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-[1040px] overflow-hidden rounded-[16px] bg-[#111013] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <span className="text-[14px] font-semibold text-white">
                {isVi
                  ? "OPERO — +4 Kênh đặt hàng · CDP · Bộ 4 AI Agents (0:22)"
                  : "OPERO — 4+ Ordering Channels · CDP · 4 AI Agents (0:22)"}
              </span>
              <div className="flex items-center gap-3">
                <Link
                  href="/demo"
                  onClick={() => setVideoOpen(false)}
                  className="hidden sm:inline-flex h-8 items-center rounded-full bg-[#D91842] px-4 text-[12.5px] font-semibold text-white hover:bg-[#B8123A]"
                >
                  {isVi ? "Dùng thử live demo" : "Try live demo"}
                </Link>
                <button
                  type="button"
                  onClick={() => setVideoOpen(false)}
                  aria-label={isVi ? "Đóng video" : "Close video"}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="aspect-video w-full bg-black">
              <video
                src="/videos/opero-flywheel-22s.mp4"
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
