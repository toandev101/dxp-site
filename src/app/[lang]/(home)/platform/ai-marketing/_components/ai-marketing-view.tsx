"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MessageSquare,
  Share2,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";

const BRAND = siteConfig.name;

export function AiMarketingView() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  const [activeChannel, setActiveChannel] = useState<"email" | "zns" | "social">("email");

  // Demo form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [locations, setLocations] = useState("1-9");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);

  const stats = [
    {
      value: isVi ? "5 phút" : "5 min",
      label: isVi ? "DUYỆT XONG LỊCH MARKETING CẢ THÁNG" : "TO APPROVE A FULL MONTH OF CAMPAIGNS",
      color: "#E24745",
    },
    {
      value: "4",
      label: isVi ? "KÊNH ĐỒNG BỘ: EMAIL · ZNS · SMS · SOCIAL" : "COHESIVE CHANNELS IN ONE CALENDAR",
      color: "#38BDF8",
    },
    {
      value: "+28%",
      label: isVi ? "TỶ LỆ MỞ & CHỐT ĐƠN NHỜ AI CHỌN GIỜ VÀNG" : "HIGHER CONVERSION WITH AI SEND-TIME",
      color: "#6366F1",
    },
    {
      value: "0%",
      label: isVi ? "HOA HỒNG KHI KHÁCH ĐẶT TỪ CHIẾN DỊCH" : "COMMISSION ON CAMPAIGN-DRIVEN ORDERS",
      color: "#F59E0B",
    },
  ];

  const capabilities = [
    {
      num: "01",
      icon: Sparkles,
      title: isVi
        ? "AI đọc thực đơn sống & đánh giá để viết đúng chất quán"
        : "AI scans your live menu & reviews for context-aware copy",
      body: isVi
        ? "Không dùng mẫu câu chung chung. AI trực tiếp đọc danh sách món bán chạy, món mới theo mùa, lời khen 5 sao của thực khách và lịch sự kiện sắp tới để viết nội dung đúng giọng văn thương hiệu."
        : "No generic templates. AI pulls directly from your top-rated dishes, seasonal specials, guest reviews, and upcoming holidays to craft authentic copy and imagery suggestions.",
      bullets: isVi
        ? [
            "Tự động gợi ý tôn vinh các món có biên lợi nhuận cao và được khen nhiều nhất",
            "Giữ đồng nhất phong cách thương hiệu trên từng câu chữ và hình ảnh",
            "Tự động gắn đường dẫn đặt món trực tiếp 0% hoa hồng vào mọi bài viết",
          ]
        : [
            "Automatically spotlights high-margin dishes and guest favorites",
            "Matches your restaurant's unique tone across every touchpoint",
            "Embeds direct commission-free ordering links into every asset",
          ],
    },
    {
      num: "02",
      icon: Calendar,
      title: isVi
        ? "Lập lịch chiến dịch 30 ngày tự động — duyệt trong 1 chạm"
        : "Pre-mapped 30-day calendar with 1-click approval",
      body: isVi
        ? "Thay vì tốn hàng ngày lên kế hoạch từ trang giấy trắng, đầu mỗi tháng bạn nhận ngay một lịch nội dung hoàn chỉnh cho Email, Zalo ZNS, SMS và Social — chỉ cần xem, chỉnh nhẹ nếu muốn và bấm duyệt."
        : "Instead of starting from a blank page, receive a ready-to-launch monthly marketing calendar where you review, tweak, and approve emails, texts, and social posts in clicks.",
      bullets: isVi
        ? [
            "Bao phủ trọn vẹn các khung giờ vắng khách, cuối tuần và ngày lễ lớn",
            "Tự động lên lịch đăng đồng thời trên nhiều chi nhánh cùng lúc",
            "Dễ dàng tạm dừng hoặc thay đổi ưu đãi theo tình trạng tồn kho thực tế",
          ]
        : [
            "Covers slow weekdays, weekend specials, and major holiday surges",
            "Publishes seamlessly across single stores or multi-unit chains",
            "Pause or swap promotions anytime based on live kitchen capacity",
          ],
    },
    {
      num: "03",
      icon: Clock,
      title: isVi
        ? "AI chọn đúng ngày giờ gửi & đề xuất chạy lại ưu đãi thắng lớn"
        : "Data-informed send times & winning offer recommendations",
      body: isVi
        ? "AI phân tích hành vi mở tin, lịch sử đặt món và doanh thu các chiến dịch cũ để chọn chính xác khung giờ khách dễ đói bụng nhất và gợi ý nhân bản những ưu đãi từng mang về ROI cao nhất."
        : "AI evaluates past campaign opens, order timing, and redemption ROI to suggest the exact day and hour to reach guests—and recommends re-running your highest-performing offers.",
      bullets: isVi
        ? [
            "Tự chọn khung giờ vàng (ví dụ 10:15 trưa hoặc 16:45 chiều trước giờ tan tầm)",
            "Cảnh báo tần suất gửi để tăng doanh thu mà không làm phiền khách",
            "Tự học liên tục từ dữ liệu chốt đơn thực tế trên POS & online",
          ]
        : [
            "Targets peak craving windows (e.g., 10:15 AM lunch or 4:45 PM dinner)",
            "Built-in frequency caps protect guest trust and prevent unsubscribes",
            "Continuously learns from real POS and online order redemptions",
          ],
    },
    {
      num: "04",
      icon: TrendingUp,
      title: isVi
        ? "Đo lường chính xác doanh thu từ từng tin nhắn & bài đăng"
        : "Clear revenue attribution for every message sent",
      body: isVi
        ? "Nhìn rõ từng chiến dịch AI mang về bao nhiêu lượt mở, lượt bấm đặt món và tổng doanh thu thực tế để chứng minh hiệu quả marketing rõ ràng theo từng đồng ngân sách."
        : "See exactly how many opens, clicks, redemptions, and real revenue dollars each AI-generated campaign drives across online ordering and in-store visits.",
      bullets: isVi
        ? [
            "Báo cáo trực quan theo từng kênh Email, Zalo ZNS, SMS và Social",
            "Kết nối liền mạch với dữ liệu hồ sơ 360° của OPERO CDP",
            "Tối ưu chi phí quảng cáo khi chuyển dịch dần sang tệp khách quen sở hữu",
          ]
        : [
            "Channel-by-channel breakdown for Email, SMS, ZNS, and Social",
            "Powered natively by OPERO CDP 360° guest profiles",
            "Reduces paid ad spend by monetizing your owned guest database",
          ],
    },
  ];

  const studioSamples = {
    email: {
      label: "Email Marketing",
      icon: Mail,
      timingVi: "AI đề xuất gửi: Thứ 5 · 10:15 sáng (Tỷ lệ mở dự kiến 46%)",
      timingEn: "AI Send Time: Thu · 10:15 AM (Predicted 46% Open Rate)",
      subjectVi: "Trưa nay ăn gì? Cơm cá hồi nướng nóng hổi + Tặng trà đào cam sả 🍑",
      subjectEn: "Lunch solved: Fresh Grilled Salmon Bowl + Complimentary Citrus Tea 🍑",
      bodyVi:
        "Chào Minh Anh, cuối tuần sắp tới rồi — tự thưởng bữa trưa đầy năng lượng với món Cơm cá hồi nướng sốt Teriyaki được đánh giá 4.9★ tại Chi nhánh Quận 1. Đặt trực tiếp trên website trước 11:30 để nhận miễn phí 1 ly Trà đào cam sả nhé!",
      bodyEn:
        "Hi Alex, almost the weekend—treat yourself to our 4.9★ Grilled Salmon Bowl, freshly seared to order. Place a direct order before 11:30 AM today and enjoy a complimentary Citrus Tea on us!",
      ctaVi: "Đặt ngay · 0% phụ phí",
      ctaEn: "Order Direct Now",
    },
    zns: {
      label: "Zalo ZNS / SMS",
      icon: MessageSquare,
      timingVi: "AI đề xuất gửi: Thứ 6 · 16:45 chiều (Chốt đơn cao điểm tối)",
      timingEn: "AI Send Time: Fri · 4:45 PM (Peak Dinner Conversion)",
      subjectVi: "Tin nhắn Zalo ZNS · Ưu đãi thành viên Vàng",
      subjectEn: "SMS Text Offer · Gold Member Exclusive",
      bodyVi:
        "[OPERO Bistro] Tối thứ 6 không cần nấu nướng! Tặng riêng bạn mã WEEKEND50 giảm 50.000 ₫ cho đơn giao từ 250.000 ₫ khi đặt trực tiếp trên Zalo Mini App trước 20:00 tối nay.",
      bodyEn:
        "[OPERO Bistro] Skip cooking tonight! Enjoy $10 off your direct delivery order of $45+ with code WEEKEND10 before 8 PM. Tap to reorder your favorites in 1 click.",
      ctaVi: "Mở Zalo Mini App đặt ngay",
      ctaEn: "Tap to Order Direct",
    },
    social: {
      label: isVi ? "Facebook / Instagram" : "Social Post",
      icon: Share2,
      timingVi: "AI đề xuất đăng: Thứ 7 · 11:00 trưa (Tương tác cao nhất tuần)",
      timingEn: "AI Post Time: Sat · 11:00 AM (Peak Weekly Engagement)",
      subjectVi: "Bài đăng Social · Đẩy món bán chạy + Review 5★ thật",
      subjectEn: "Social Post · Best-Seller Spotlight + Verified 5★ Quote",
      bodyVi:
        "“Đóng gói còn nóng hổi, cá hồi tươi mềm và nước sốt cực kỳ vừa miệng!” — cảm ơn nhận xét 5★ của thực khách tuần này. Cuối tuần ghé quán hoặc bấm link đặt giao trực tiếp chỉ trong 30 giây! #ComCaHoi #AmThucSaiGon",
      bodyEn:
        "“Arrived piping hot, super fresh salmon, and the glaze is unreal!” — thanks for this week's 5★ love. Dine in with us or tap the link in bio to order direct in 30 seconds!",
      ctaVi: "Gắn link đặt món trực tiếp",
      ctaEn: "Direct Ordering Link Attached",
    },
  };

  const currentSample = studioSamples[activeChannel];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          company: company.trim(),
          locations,
          notes,
          source: "platform_ai_marketing",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          isVi
            ? "Vui lòng kiểm tra lại họ tên, email và tên thương hiệu."
            : "Please verify your name, email, and restaurant name."
        );
      } else {
        setRequestId(data.requestId);
      }
    } catch {
      setError(
        isVi
          ? "Không thể gửi yêu cầu lúc này. Vui lòng thử lại."
          : "Unable to submit right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-[var(--od-bg)] text-[var(--od-text)]">
      {/* =====================================================================
       * 1. HERO (Dark Editorial Photo Backdrop matching Popmenu)
       * ===================================================================== */}
      <section className="relative overflow-hidden bg-[#111013] text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/bowl-salmon.jpg"
            alt={isVi ? "AI Marketing cho nhà hàng" : "Restaurant AI Marketing"}
            fill
            priority
            className="object-cover object-center opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111013] via-[#111013]/90 to-[#111013]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111013] via-transparent to-[#111013]/40" />
        </div>

        <Container className="relative z-10 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#E24745]">
                {isVi ? `${BRAND} AI MARKETING` : `${BRAND} AI MARKETING`}
              </p>

              <h1 className="mt-4 text-[38px] sm:text-[52px] lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.05] text-white">
                {isVi
                  ? "Trợ lý AI chạy marketing cả tháng chỉ trong vài phút."
                  : "AI that builds a month of restaurant marketing in minutes."}
              </h1>

              <p className="mt-5 max-w-[540px] text-[16.5px] sm:text-[18px] leading-[1.65] text-white/75">
                {isVi
                  ? "AI tự động đọc thực đơn sống, món bán chạy, đánh giá 5 sao và các ngày lễ để soạn trọn bộ Email, Zalo ZNS, SMS và bài đăng mạng xã hội — bạn chỉ cần duyệt trong 1 chạm."
                  : "AI scans your live menu, top reviews, and upcoming holidays to draft a full month of emails, texts, social posts, and smart offers—ready for 1-click approval."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#demo-form"
                  className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#D91842] px-7 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#B8123A]"
                >
                  <span>{isVi ? "Trải nghiệm AI Marketing" : "See AI Marketing Live"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#ai-studio"
                  className="inline-flex h-[52px] items-center justify-center rounded-full border border-white/25 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {isVi ? "Xem mẫu AI tự soạn" : "Preview AI Drafts"}
                </a>
              </div>
            </div>

            {/* Right Visual: Live AI Monthly Campaign Queue */}
            <div className="lg:col-span-6">
              <div className="rounded-[20px] border border-white/12 bg-[#1B1A1F]/95 p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-white">
                    <Sparkles className="h-4 w-4 text-[#E24745]" />
                    {isVi ? "Lịch chiến dịch AI · Tháng 12" : "AI Campaign Queue · December"}
                  </span>
                  <span className="rounded-full bg-[#5E9B2E]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#86C556]">
                    {isVi ? "12 nội dung sẵn sàng" : "12 Assets Ready"}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {[
                    {
                      channel: "Email",
                      title: isVi ? "Combo Trưa Văn Phòng · Tặng trà đào" : "Weekday Lunch Combo + Free Tea",
                      time: isVi ? "Thứ 5 · 10:15" : "Thu · 10:15 AM",
                      status: isVi ? "Đã duyệt" : "Approved",
                    },
                    {
                      channel: "Zalo ZNS",
                      title: isVi ? "Nhắc khách VIP 21 ngày · Voucher 50K" : "21-Day VIP Win-Back · $10 Off",
                      time: isVi ? "Thứ 6 · 16:45" : "Fri · 4:45 PM",
                      status: isVi ? "Tự động gửi" : "Auto-Scheduled",
                    },
                    {
                      channel: "Social",
                      title: isVi ? "Tôn vinh món Cơm cá hồi 4.9★ cuối tuần" : "Weekend 4.9★ Dish Spotlight",
                      time: isVi ? "Thứ 7 · 11:00" : "Sat · 11:00 AM",
                      status: isVi ? "Chờ duyệt 1 chạm" : "1-Click Approve",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[12px] border border-white/[0.08] bg-[#111013] p-3.5"
                    >
                      <div className="flex items-center justify-between text-[11.5px]">
                        <span className="font-bold text-[#F9D0D8]">{item.channel}</span>
                        <span className="tnum text-white/55">{item.time}</span>
                      </div>
                      <p className="mt-1 text-[13.5px] font-semibold text-white">{item.title}</p>
                      <p className="mt-1 text-[11.5px] font-medium text-[#86C556]">{item.status}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 2. 4-COLUMN STATS STRIP (--od-bg border-y)
       * ===================================================================== */}
      <section className="bg-[var(--od-bg)] border-y border-[var(--od-border-soft)]">
        <Container className="py-10 sm:py-12">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((item) => (
              <div key={item.label} className="text-left lg:text-center">
                <p
                  className="tnum text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] leading-[1.15]"
                  style={{ color: item.color }}
                >
                  {item.value}
                </p>
                <p className="mt-2 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--od-text-muted)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 3. 4 CORE AI MARKETING CAPABILITIES
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="max-w-[740px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "CÁCH AI MARKETING VẬN HÀNH" : "HOW AI MARKETING WORKS"}
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
              {isVi
                ? "Marketing đều đặn mỗi tuần mà không tốn hàng giờ viết bài."
                : "Consistent weekly marketing without spending hours writing copy."}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.num}
                  className="rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-7 sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand-red-50)] text-[#D91842]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="tnum text-[12.5px] font-bold text-[var(--od-text-muted)]">
                      {cap.num}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[22px] font-bold leading-snug text-[var(--od-text)]">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--od-text-muted)]">
                    {cap.body}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {cap.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-[14px] text-[var(--od-text-secondary)]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5E9B2E] stroke-[2.5]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 4. INTERACTIVE AI CONTENT STUDIO PREVIEW (#ai-studio)
       * ===================================================================== */}
      <section
        id="ai-studio"
        className="scroll-mt-24 bg-[var(--od-surface)] border-y border-[var(--od-border-soft)] py-16 sm:py-20"
      >
        <Container>
          <div className="max-w-[720px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "XEM TRƯỚC NỘI DUNG AI TỰ SOẠN" : "AI CONTENT STUDIO PREVIEW"}
            </p>
            <h2 className="mt-2.5 text-[30px] sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.12] text-[var(--od-text)]">
              {isVi
                ? "Một cú click — có ngay nội dung chuẩn cho từng kênh."
                : "One menu, cohesive AI-crafted campaigns across every channel."}
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {(["email", "zns", "social"] as const).map((key) => {
              const Icon = studioSamples[key].icon;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveChannel(key)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                    activeChannel === key
                      ? "bg-[#D91842] text-white"
                      : "border border-[var(--od-border)] bg-[var(--od-bg)] text-[var(--od-text)] hover:border-[#D91842]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{studioSamples[key].label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--od-border-soft)]">
              <span className="inline-flex items-center gap-2 text-[13px] font-bold text-[#D91842]">
                <Sparkles className="h-4 w-4" />
                {isVi ? currentSample.timingVi : currentSample.timingEn}
              </span>
              <span className="rounded-full bg-[var(--success-bg)] px-3 py-1 text-[12px] font-semibold text-[var(--success)]">
                {isVi ? "Sẵn sàng duyệt & gửi" : "Ready for 1-Click Approval"}
              </span>
            </div>

            <h3 className="mt-5 text-[20px] font-bold text-[var(--od-text)]">
              {isVi ? currentSample.subjectVi : currentSample.subjectEn}
            </h3>
            <p className="mt-3 max-w-[760px] text-[15.5px] leading-[1.68] text-[var(--od-text-secondary)]">
              {isVi ? currentSample.bodyVi : currentSample.bodyEn}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--od-border-soft)] pt-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#D91842] px-4 py-2 text-[13px] font-semibold text-white">
                <span>{isVi ? currentSample.ctaVi : currentSample.ctaEn}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <Link
                href="/platform/cdp-marketing-automation"
                className="text-[13.5px] font-semibold text-[#D91842] hover:underline"
              >
                {isVi ? "Xem kết nối với CDP Marketing Automation →" : "See CDP Marketing Automation →"}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 5. EMBEDDED DEMO CTA FORM (#demo-form)
       * ===================================================================== */}
      <section id="demo-form" className="scroll-mt-24 py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:pt-2">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
                {isVi ? `${BRAND} AI MARKETING` : `${BRAND} AI MARKETING`}
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[44px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
                {isVi
                  ? "Để AI chạy marketing đều đặn mỗi ngày cho nhà hàng của bạn."
                  : "Put your restaurant's monthly marketing on autopilot."}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[var(--od-text-muted)]">
                {isVi
                  ? "Đặt lịch xem demo trực tiếp cách AI tạo trọn bộ chiến dịch Email, Zalo ZNS, SMS và bài đăng Social từ chính thực đơn của bạn."
                  : "See AI draft a full month of emails, texts, and social posts directly from your own menu in a 20-minute walkthrough."}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-8">
                <h3 className="text-[24px] font-bold text-[var(--od-text)]">
                  {isVi ? "Đặt lịch demo AI Marketing" : "Request an AI Marketing Demo"}
                </h3>

                {requestId ? (
                  <div className="mt-6 rounded-[12px] bg-[var(--success-bg)] p-5">
                    <div className="flex items-center gap-2.5 text-[var(--success)]">
                      <CheckCircle2 className="h-5 w-5" />
                      <p className="text-[16px] font-semibold">
                        {isVi ? "Đã nhận yêu cầu đặt lịch demo!" : "Demo request received!"}
                      </p>
                    </div>
                    <p className="mt-1.5 text-[14px] text-[var(--od-text-secondary)]">
                      {isVi
                        ? `Mã yêu cầu: ${requestId}. Chuyên gia ${BRAND} sẽ liên hệ trong vòng 1 ngày làm việc.`
                        : `Reference ID: ${requestId}. Our team will reach out within 1 business day.`}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[var(--od-text-secondary)]">
                          {isVi ? "Họ và tên *" : "Full Name *"}
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={isVi ? "Nguyễn Minh Anh" : "Alex Morgan"}
                          className="h-[44px] w-full rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] focus:border-[var(--od-text)] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[var(--od-text-secondary)]">
                          {isVi ? "Email công việc *" : "Work Email *"}
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="minhanh@nhahang.vn"
                          className="h-[44px] w-full rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] focus:border-[var(--od-text)] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[var(--od-text-secondary)]">
                          {isVi ? "Tên thương hiệu / Nhà hàng *" : "Restaurant Brand *"}
                        </label>
                        <input
                          type="text"
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder={isVi ? "Bếp Việt Bistro" : "Emporium Kitchen"}
                          className="h-[44px] w-full rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] focus:border-[var(--od-text)] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[var(--od-text-secondary)]">
                          {isVi ? "Số lượng chi nhánh" : "Number of Locations"}
                        </label>
                        <select
                          value={locations}
                          onChange={(e) => setLocations(e.target.value)}
                          className="h-[44px] w-full rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] focus:border-[var(--od-text)] focus:outline-none"
                        >
                          <option value="1-9">{isVi ? "1 – 9 chi nhánh" : "1 – 9 locations"}</option>
                          <option value="10-50">{isVi ? "10 – 50 chi nhánh" : "10 – 50 locations"}</option>
                          <option value="51+">{isVi ? "Trên 50 chi nhánh" : "51+ locations"}</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[13px] font-medium text-[var(--od-text-secondary)]">
                        {isVi ? "Kênh marketing bạn muốn tự động hóa" : "Marketing channels you want to automate"}
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          isVi
                            ? "Ví dụ: Email hàng tuần, Zalo ZNS giờ thấp điểm, bài đăng Facebook..."
                            : "e.g., Weekly emails, SMS offers, automated social calendar..."
                        }
                        className="w-full rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] p-3.5 text-[14.5px] text-[var(--od-text)] focus:border-[var(--od-text)] focus:outline-none"
                      />
                    </div>

                    {error && <p className="text-[13.5px] font-medium text-[var(--danger)]">{error}</p>}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#D91842] px-7 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#B8123A] disabled:opacity-60 cursor-pointer"
                    >
                      {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                      <span>{isVi ? "Đặt lịch demo ngay" : "Request a Demo"}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
