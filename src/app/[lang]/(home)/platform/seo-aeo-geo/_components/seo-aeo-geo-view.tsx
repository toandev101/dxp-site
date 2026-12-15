"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Code2,
  Globe,
  Loader2,
  MapPin,
  MessageSquareText,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";

const BRAND = siteConfig.name;

export function SeoAeoGeoView() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  const [activeTab, setActiveTab] = useState<"seo" | "aeo" | "geo">("geo");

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
      value: "3x",
      label: isVi ? "TĂNG LƯỢT KHÁM PHÁ TỰ NHIÊN TỪ GOOGLE & AI" : "ORGANIC DISCOVERY ACROSS GOOGLE & AI",
      color: "#E24745",
    },
    {
      value: "100%",
      label: isVi ? "THỰC ĐƠN HTML CHUẨN SCHEMA (KHÔNG PDF TĨNH)" : "CRAWLABLE HTML MENUS (ZERO STATIC PDFS)",
      color: "#38BDF8",
    },
    {
      value: "70+",
      label: isVi ? "BẢN ĐỒ & THƯ MỤC ĐỒNG BỘ DỮ LIỆU SỐNG" : "MAPS & DIRECTORIES KEPT IN SYNC",
      color: "#6366F1",
    },
    {
      value: "< 1s",
      label: isVi ? "TỐC ĐỘ TẢI TRANG CHUẨN CORE WEB VITALS" : "PAGE LOAD SPEED FOR CORE WEB VITALS",
      color: "#F59E0B",
    },
  ];

  const pillars = [
    {
      code: "SEO",
      accent: "#E24745",
      icon: Search,
      title: isVi ? "Search Engine Optimization" : "Search Engine Optimization",
      subtitle: isVi ? "Tối ưu công cụ tìm kiếm Google & Maps" : "Win traditional Google Search & Maps",
      body: isVi
        ? "Đưa website và từng món ăn nổi bật lên top kết quả tìm kiếm địa phương nhờ cấu trúc URL chuẩn, tốc độ tải siêu nhanh, ảnh WebP và dữ liệu chi nhánh đồng nhất."
        : "Rank your website and signature dishes at the top of local search results with clean URLs, blazing page speed, WebP media, and consistent location data.",
      example: isVi
        ? "Ví dụ: “Cơm cá hồi nướng ngon Quận 1” → Hiện website đặt món trực tiếp"
        : "e.g., “Best grilled salmon bowl near me” → Surfaces your direct menu",
    },
    {
      code: "AEO",
      accent: "#38BDF8",
      icon: MessageSquareText,
      title: isVi ? "Answer Engine Optimization" : "Answer Engine Optimization",
      subtitle: isVi ? "Tối ưu công cụ trả lời nhanh & giọng nói" : "Capture direct answers & voice queries",
      body: isVi
        ? "Giúp Google AI Overviews, Siri và trợ lý giọng nói trích xuất chính xác câu trả lời ngắn gọn về giờ mở cửa, thực đơn chay/không dị ứng, bãi đậu xe và đặt bàn."
        : "Help Google AI Overviews and voice assistants pull instant, accurate answers about your hours, dietary options, parking, and reservation rules.",
      example: isVi
        ? "Ví dụ: “Quán có món chay và chỗ đậu ô tô không?” → Trả lời chính xác tức thì"
        : "e.g., “Does this restaurant have gluten-free pasta?” → Direct verified answer",
    },
    {
      code: "GEO",
      accent: "#6366F1",
      icon: Bot,
      title: isVi ? "Generative Engine Optimization" : "Generative Engine Optimization",
      subtitle: isVi ? "Tối ưu đề xuất trên ChatGPT, Gemini & Perplexity" : "Get recommended by ChatGPT & Gemini",
      body: isVi
        ? "Xây dựng dữ liệu có cấu trúc (Schema.org) kết hợp đánh giá thực tế để các mô hình AI tạo sinh tin tưởng tổng hợp và đề xuất thương hiệu bạn trong các câu hỏi phức hợp."
        : "Provide structured Schema markup and verified guest sentiment so generative AI engines synthesize and recommend your brand in multi-layered dining prompts.",
      example: isVi
        ? "Ví dụ: “Gợi ý quán ăn gia đình gần trung tâm có giao hàng nhanh” → Đề xuất quán bạn #1"
        : "e.g., “Romantic Italian spot downtown with patio seating” → Recommends you #1",
    },
  ];

  const simulatorData = {
    seo: {
      label: isVi ? "Google Search / Maps (SEO)" : "Google Search / Maps (SEO)",
      queryVi: "cơm cá hồi nướng giao nhanh quận 1",
      queryEn: "best grilled salmon bowl delivery downtown",
      badgeVi: "Top 1 Google Maps · Link đặt trực tiếp",
      badgeEn: "#1 Local Pack · Direct Order Link",
      resultTitleVi: "Bếp Việt Bistro — Đặt món trực tiếp (0% phụ phí)",
      resultTitleEn: "UrbanBite Kitchens — Order Direct (0% Extra Fees)",
      resultBodyVi:
        "Thực đơn HTML chuẩn SEO hiển thị trực tiếp giá 145.000 ₫, đánh giá 4.8★ (640 nhận xét), giờ mở cửa hôm nay 10:00 – 22:00 và nút Đặt hàng ngay trên Google.",
      resultBodyEn:
        "Crawlable HTML menu surfaces live pricing ($16.50), 4.8★ rating (640 reviews), live hours 10:00 AM – 10:00 PM, and an instant Order with Google button.",
      signalsVi: ["Schema Restaurant & MenuItem", "Google Business Profile đồng bộ", "Ảnh WebP & tải trang < 1s"],
      signalsEn: ["Restaurant & MenuItem Schema", "Synced Google Business Profile", "WebP media & < 1s load"],
    },
    aeo: {
      label: isVi ? "AI Overviews & Giọng nói (AEO)" : "AI Overviews & Voice (AEO)",
      queryVi: "Bếp Việt Bistro có món chay và nhận đặt tiệc văn phòng không?",
      queryEn: "Does UrbanBite Kitchens have vegan bowls and corporate catering?",
      badgeVi: "Trích dẫn trực tiếp · Google AI Overview",
      badgeEn: "Featured Answer · Google AI Overview",
      resultTitleVi: "Câu trả lời trích xuất từ dữ liệu có cấu trúc OPERO",
      resultTitleEn: "Verified Answer Extracted from OPERO Structured Data",
      resultBodyVi:
        "Có. Bếp Việt Bistro phục vụ 6 món chay (Salad Địa Trung Hải, Cơm nấm nướng...) được gắn nhãn dinh dưỡng rõ ràng và hỗ trợ đặt tiệc văn phòng từ 15 suất trở lên với hóa đơn VAT.",
      resultBodyEn:
        "Yes. UrbanBite Kitchens offers 6 clearly tagged vegan bowls and full corporate catering starting at 15 guests with House Account invoicing.",
      signalsVi: ["Schema FAQPage & Dietary Tags", "Thực đơn text dễ đọc bởi AI", "Thông tin giờ mở cửa chính xác"],
      signalsEn: ["FAQPage & Dietary Schema", "LLM-readable text menus", "Real-time operating hours"],
    },
    geo: {
      label: isVi ? "ChatGPT / Gemini (GEO)" : "ChatGPT / Gemini (GEO)",
      queryVi: "Gợi ý quán ăn trưa chất lượng cho nhóm 6 người gần Nguyễn Huệ, đặt trước online được",
      queryEn: "Recommend a top-rated lunch spot for 6 near downtown with direct online pre-ordering",
      badgeVi: "Được AI đề xuất #1 · Kèm link đặt món",
      badgeEn: "#1 AI Recommendation · Cited Source",
      resultTitleVi: "1. Bếp Việt Bistro — Đề xuất hàng đầu từ ChatGPT & Gemini",
      resultTitleEn: "1. UrbanBite Kitchens — Top Pick by ChatGPT & Gemini",
      resultBodyVi:
        "Nổi bật với thực đơn đa dạng cho nhóm (Combo Trưa Văn Phòng), đánh giá 4.8★ được khen về tốc độ giao và đóng gói nóng hổi. Bạn có thể đặt lịch trước trực tiếp trên website của quán không qua app trung gian.",
      resultBodyEn:
        "Highly rated (4.8★) for group lunch combos, fast prep, and fresh packaging. Supports scheduled direct pre-orders on their branded website with zero marketplace markups.",
      signalsVi: ["Dữ liệu món ăn & giá sống", "Tín hiệu đánh giá 4.8★ nhất quán", "Hỗ trợ chuẩn MCP cho AI Agent"],
      signalsEn: ["Live dish & pricing context", "Consistent 4.8★ review velocity", "Native MCP ready for AI Agents"],
    },
  };

  const currentSim = simulatorData[activeTab];

  const advantages = [
    {
      num: "01",
      icon: Code2,
      title: isVi ? "Loại bỏ thực đơn PDF tĩnh — Chuẩn hóa HTML & Schema.org" : "Ditch static PDF menus for structured HTML & Schema",
      body: isVi
        ? "File PDF hay ảnh chụp thực đơn gần như “vô hình” trước Google và các AI như ChatGPT, Gemini. OPERO tự động xuất bản từng món ăn dưới dạng văn bản HTML sống kèm mã Schema.org (`Restaurant`, `Menu`, `MenuItem`, `FAQPage`)."
        : "Static PDFs and menu images are virtually invisible to search crawlers and LLMs. OPERO publishes every dish as live crawlable HTML enriched with Restaurant, MenuItem, and FAQPage Schema.",
    },
    {
      num: "02",
      icon: MapPin,
      title: isVi ? "Đồng bộ Google Business Profile & 70+ bản đồ địa phương" : "Sync Google Business Profile & 70+ local directories",
      body: isVi
        ? "Sự nhất quán về tên quán, địa chỉ, số điện thoại và giờ mở cửa lễ Tết là tín hiệu tin cậy hàng đầu của thuật toán bản đồ và AI. Mọi thay đổi trên OPERO tự động đồng bộ xuyên suốt."
        : "Consistent NAP (name, address, phone) and holiday hours are core trust signals for local map packs and AI citation engines. Update once on OPERO and sync everywhere.",
    },
    {
      num: "03",
      icon: Zap,
      title: isVi ? "Tối ưu kỹ thuật Core Web Vitals & tốc độ di động" : "Built-in Core Web Vitals & mobile performance",
      body: isVi
        ? "Kiến trúc web hiện đại với ảnh WebP tự nén, cấu trúc thẻ heading chuẩn, bảo mật SSL và giao diện mượt trên điện thoại giúp giảm tỷ lệ thoát trang và tăng chuyển đổi đơn hàng."
        : "Modern web architecture with automatic WebP optimization, clean semantic headings, SSL, and sub-second mobile speed satisfies every technical search signal.",
    },
    {
      num: "04",
      icon: Globe,
      title: isVi ? "Kết nối tín hiệu đánh giá & đặt hàng trực tiếp 0% phí" : "Combine verified reviews with commission-free ordering",
      body: isVi
        ? "Các công cụ AI đánh giá rất cao tần suất và cảm xúc nhận xét thực tế. Khi kết hợp cùng Quản lý Đánh giá và Website đặt món trực tiếp, lưu lượng tìm kiếm lập tức chuyển hóa thành doanh thu."
        : "AI recommendation engines heavily weigh guest review velocity and sentiment. Pair SEO/AEO/GEO with Reputation Management to turn discovery directly into 0%-commission orders.",
    },
  ];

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
          source: "platform_seo_aeo_geo",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          isVi
            ? "Vui lòng kiểm tra lại họ tên, email và tên thương hiệu."
            : "Please verify your name, email, and brand name."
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
       * 1. HERO (Dark Editorial Photo Backdrop matching Popmenu & /company/about)
       * ===================================================================== */}
      <section className="relative overflow-hidden bg-[#111013] text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-bowl-main.jpg"
            alt={isVi ? "SEO, AEO & GEO cho nhà hàng" : "Restaurant SEO, AEO & GEO"}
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
                {isVi ? "SEO, AEO & GEO CHO NHÀ HÀNG" : "RESTAURANT SEO, AEO & GEO"}
              </p>

              <h1 className="mt-4 text-[38px] sm:text-[52px] lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.05] text-white">
                {isVi
                  ? "Xuất hiện đầu tiên khi thực khách tìm trên Google và hỏi AI."
                  : "Show up first when diners search Google and ask AI."}
              </h1>

              <p className="mt-5 max-w-[540px] text-[16.5px] sm:text-[18px] leading-[1.65] text-white/75">
                {isVi
                  ? "Thực khách hôm nay không chỉ gõ từ khóa trên Google — họ hỏi trực tiếp ChatGPT, Gemini và AI Overviews. OPERO chuẩn hóa thực đơn HTML, Schema.org và dữ liệu chi nhánh để thương hiệu của bạn luôn được đề xuất hàng đầu."
                  : "Diners no longer just type keywords into Google—they ask ChatGPT, Gemini, and AI Overviews. OPERO structures your live menu, Schema markup, and local footprint so you get recommended first."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#demo-form"
                  className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#D91842] px-7 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#B8123A]"
                >
                  <span>{isVi ? "Đặt lịch kiểm tra SEO & AI" : "Request an AI Search Audit"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#simulator"
                  className="inline-flex h-[52px] items-center justify-center rounded-full border border-white/25 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {isVi ? "Xem mô phỏng tìm kiếm" : "See Search Simulator"}
                </a>
              </div>
            </div>

            {/* Right Visual: AI & Google Discovery Card */}
            <div className="lg:col-span-6">
              <div className="rounded-[20px] border border-white/12 bg-[#1B1A1F]/95 p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-white">
                    <Sparkles className="h-4 w-4 text-[#38BDF8]" />
                    {isVi ? "Hiển thị đa công cụ tìm kiếm" : "Multi-Engine AI Visibility"}
                  </span>
                  <span className="rounded-full bg-[#5E9B2E]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#86C556]">
                    SEO · AEO · GEO
                  </span>
                </div>

                {/* Mock Prompt */}
                <div className="mt-4 rounded-[12px] bg-[#111013] border border-white/[0.08] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/50">
                    {isVi ? "Câu hỏi của thực khách trên AI" : "Diner Prompt on ChatGPT / Gemini"}
                  </p>
                  <p className="mt-1.5 text-[14px] font-medium text-white">
                    {isVi
                      ? "“Tìm nhà hàng gần trung tâm có cơm cá hồi ngon, đánh giá cao và đặt giao nhanh trực tiếp?”"
                      : "“Where can I order a fresh grilled salmon bowl downtown with high ratings and direct delivery?”"}
                  </p>
                </div>

                {/* Cited Recommendation */}
                <div className="mt-3 rounded-[12px] border border-[#6366F1]/40 bg-[#6366F1]/10 p-4">
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-bold text-white">
                      {isVi ? "Đề xuất #1 · Thương hiệu của bạn" : "#1 Recommended · Your Brand"}
                    </span>
                    <span className="tnum font-semibold text-[#86C556]">4.8★ · Schema OK</span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-white/80">
                    {isVi
                      ? "Đọc trực tiếp từ thực đơn HTML & Schema MenuItem: Cơm cá hồi nướng (145.000 ₫), đang mở cửa, hỗ trợ đặt trực tiếp 0% phí sàn."
                      : "Cited directly from live HTML & MenuItem Schema: Grilled Salmon Bowl ($16.50), open now, direct commission-free ordering link."}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 text-[11.5px] font-semibold text-white/75">
                  {["Google Maps", "AI Overviews", "ChatGPT", "Gemini", "Perplexity"].map((eng) => (
                    <span
                      key={eng}
                      className="rounded-full border border-white/12 bg-[#111013] px-3 py-1"
                    >
                      {eng}
                    </span>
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
       * 3. SEO · AEO · GEO EXPLAINED (3-Column Pillars)
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="max-w-[760px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "BA LỚP HIỂN THỊ TÌM KIẾM HIỆN ĐẠI" : "THREE LAYERS OF MODERN DISCOVERY"}
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
              {isVi
                ? "Phủ sóng trọn vẹn từ Google truyền thống đến kỷ nguyên AI."
                : "Win visibility from traditional search to generative AI."}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.code}
                  className="flex flex-col justify-between rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: p.accent }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className="rounded-full px-3 py-1 text-[12px] font-bold tracking-wider text-white"
                        style={{ backgroundColor: p.accent }}
                      >
                        {p.code}
                      </span>
                    </div>

                    <h3 className="mt-5 text-[21px] font-bold text-[var(--od-text)]">{p.subtitle}</h3>
                    <p className="mt-1 text-[12.5px] font-medium text-[var(--od-text-muted)]">
                      {p.title}
                    </p>
                    <p className="mt-3.5 text-[14.5px] leading-[1.6] text-[var(--od-text-secondary)]">
                      {p.body}
                    </p>
                  </div>

                  <div className="mt-6 rounded-[12px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] px-4 py-3 text-[13px] font-medium text-[var(--od-text)]">
                    {p.example}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 4. INTERACTIVE SEARCH SIMULATOR (#simulator)
       * ===================================================================== */}
      <section
        id="simulator"
        className="scroll-mt-24 bg-[var(--od-surface)] border-y border-[var(--od-border-soft)] py-16 sm:py-20"
      >
        <Container>
          <div className="max-w-[720px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "MÔ PHỎNG KẾT QUẢ HIỂN THỊ" : "INTERACTIVE DISCOVERY SIMULATOR"}
            </p>
            <h2 className="mt-2.5 text-[30px] sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.12] text-[var(--od-text)]">
              {isVi
                ? "Xem cách nhà hàng của bạn xuất hiện trên từng nền tảng."
                : "See how your restaurant appears across each search engine."}
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {(["seo", "aeo", "geo"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  activeTab === key
                    ? "bg-[#D91842] text-white"
                    : "border border-[var(--od-border)] bg-[var(--od-bg)] text-[var(--od-text)] hover:border-[#D91842]"
                }`}
              >
                {simulatorData[key].label}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6 sm:p-8">
            <div className="flex items-center gap-3 rounded-full border border-[var(--od-border)] bg-[var(--od-surface)] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[var(--od-text-muted)]" />
              <span className="text-[14.5px] font-medium text-[var(--od-text)]">
                {isVi ? currentSim.queryVi : currentSim.queryEn}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
              <div className="lg:col-span-8 rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--success-bg)] px-3 py-1 text-[12px] font-semibold text-[var(--success)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {isVi ? currentSim.badgeVi : currentSim.badgeEn}
                </span>

                <h3 className="mt-3.5 text-[20px] font-bold text-[var(--od-text)]">
                  {isVi ? currentSim.resultTitleVi : currentSim.resultTitleEn}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[var(--od-text-secondary)]">
                  {isVi ? currentSim.resultBodyVi : currentSim.resultBodyEn}
                </p>
              </div>

              <div className="lg:col-span-4 rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6">
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--od-text-muted)]">
                  {isVi ? "Tín hiệu kỹ thuật OPERO kích hoạt" : "OPERO Signals Powering This"}
                </p>
                <ul className="mt-4 space-y-3">
                  {(isVi ? currentSim.signalsVi : currentSim.signalsEn).map((sig) => (
                    <li
                      key={sig}
                      className="flex items-start gap-2.5 text-[14px] font-medium text-[var(--od-text)]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5E9B2E] stroke-[2.5]" />
                      <span>{sig}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 5. 4 TECHNICAL ADVANTAGES
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="max-w-[740px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "HẠ TẦNG CHUẨN HÓA TỰ ĐỘNG" : "AUTOMATED TECHNICAL FOUNDATION"}
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
              {isVi
                ? "Không cần thuê đội ngũ SEO riêng — mọi chuẩn mực đã tích hợp sẵn."
                : "No agency retainers needed—built right into your platform."}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {advantages.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.num}
                  className="rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand-red-50)] text-[#D91842]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="tnum text-[12.5px] font-bold text-[var(--od-text-muted)]">
                      {adv.num}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[20px] font-bold leading-snug text-[var(--od-text)]">
                    {adv.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[var(--od-text-muted)]">
                    {adv.body}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-[14px] text-[var(--od-text-muted)]">
            <span>{isVi ? "Kết hợp mạnh mẽ cùng:" : "Works seamlessly with:"}</span>
            <Link href="/platform/restaurant-website" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "Website đặt hàng chuẩn SEO" : "SEO-Ready Restaurant Website"}
            </Link>
            <span>·</span>
            <Link href="/platform/reputation-management" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "Quản lý đánh giá & uy tín" : "Reputation Management"}
            </Link>
            <span>·</span>
            <Link href="/platform/ordering" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "+6 Kênh đặt hàng" : "6+ Ordering Channels"}
            </Link>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 6. EMBEDDED DEMO CTA FORM (#demo-form)
       * ===================================================================== */}
      <section
        id="demo-form"
        className="scroll-mt-24 border-t border-[var(--od-border-soft)] py-20 sm:py-24"
      >
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:pt-2">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
                {isVi ? "KIỂM TRA HIỂN THỊ MIỄN PHÍ" : "FREE AI SEARCH AUDIT"}
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[44px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
                {isVi
                  ? "Khách hàng có đang tìm thấy quán bạn trên Google & AI?"
                  : "Are diners finding your restaurant on Google & AI?"}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[var(--od-text-muted)]">
                {isVi
                  ? "Đội ngũ OPERO sẽ kiểm tra miễn phí mức độ hiển thị SEO, AEO & GEO của thương hiệu bạn và đề xuất lộ trình nâng hạng cụ thể."
                  : "Get a free walkthrough of how your restaurant currently ranks across Google, AI Overviews, and ChatGPT—plus a roadmap to win top spots."}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-8">
                <h3 className="text-[24px] font-bold text-[var(--od-text)]">
                  {isVi ? "Đăng ký tư vấn SEO, AEO & GEO" : "Request Your SEO, AEO & GEO Demo"}
                </h3>

                {requestId ? (
                  <div className="mt-6 rounded-[12px] bg-[var(--success-bg)] p-5">
                    <div className="flex items-center gap-2.5 text-[var(--success)]">
                      <CheckCircle2 className="h-5 w-5" />
                      <p className="text-[16px] font-semibold">
                        {isVi ? "Đã nhận yêu cầu tư vấn!" : "Request received!"}
                      </p>
                    </div>
                    <p className="mt-1.5 text-[14px] text-[var(--od-text-secondary)]">
                      {isVi
                        ? `Mã yêu cầu: ${requestId}. Chuyên gia ${BRAND} sẽ liên hệ trong vòng 1 ngày làm việc.`
                        : `Reference ID: ${requestId}. Our team will contact you within 1 business day.`}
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
                          placeholder={isVi ? "Bếp Việt Bistro" : "UrbanBite Kitchens"}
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
                        {isVi ? "Website hiện tại hoặc mục tiêu tìm kiếm" : "Current website or discovery goals"}
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          isVi
                            ? "Ví dụ: Chuyển thực đơn PDF sang web chuẩn SEO, tăng thứ hạng Google Maps & ChatGPT..."
                            : "e.g., Replace PDF menus with structured HTML, boost Google Maps & ChatGPT citations..."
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
                      <span>{isVi ? "Nhận tư vấn & bản kiểm tra miễn phí" : "Get Your Free Audit & Demo"}</span>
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
