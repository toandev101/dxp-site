"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Bot,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Cpu,
  Loader2,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";

const BRAND = siteConfig.name;

type AgentSpec = {
  id: string;
  num: string;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
  roleVi: string;
  roleEn: string;
  nameVi: string;
  nameEn: string;
  headlineVi: string;
  headlineEn: string;
  descVi: string;
  descEn: string;
  metricVi: string;
  metricEn: string;
  href: string;
  bulletsVi: string[];
  bulletsEn: string[];
  liveTitleVi: string;
  liveTitleEn: string;
  liveInputVi: string;
  liveInputEn: string;
  liveOutputVi: string;
  liveOutputEn: string;
};

const AGENTS: AgentSpec[] = [
  {
    id: "ai-copilot",
    num: "01",
    accent: "#E24745",
    icon: Terminal,
    roleVi: "Cho Chủ chuỗi & Quản lý",
    roleEn: "For Owners & Operators",
    nameVi: "OPERO Copilot (AI vận hành)",
    nameEn: "OPERO Copilot",
    headlineVi: "Cánh tay phải AI ngay trong bảng điều khiển quản trị.",
    headlineEn: "Your AI operations sidekick inside OPERO Console.",
    descVi:
      "Hỏi báo cáo doanh thu bằng tiếng Việt tự nhiên, phát hiện nguyên nhân biến động ca bán, tạo mã khuyến mãi, cập nhật thực đơn hàng loạt và dựng quy trình tự động chỉ bằng một câu lệnh.",
    descEn:
      "Query live POS & online sales in plain language, diagnose store dips, draft promotions, bulk-edit menus, and build automation workflows—all with 1-click approval.",
    metricVi: "10x tốc độ xử lý vận hành",
    metricEn: "10x faster store operations",
    href: "/platform/ai-copilot",
    bulletsVi: [
      "Truy vấn doanh thu, biên lợi nhuận & cảnh báo Pulse 24/7",
      "Tạo mã ưu đãi, ẩn món hết hàng loạt trên cả 6 kênh",
      "Human-in-the-Loop: luôn duyệt trước khi áp dụng thật",
    ],
    bulletsEn: [
      "Natural-language analytics & proactive Pulse alerts 24/7",
      "Instant promo drafting & bulk menu edits across all channels",
      "Human-in-the-Loop approval & strict staff RBAC guardrails",
    ],
    liveTitleVi: "Trong OPERO Console",
    liveTitleEn: "Inside OPERO Console",
    liveInputVi: "“Chi nhánh nào trưa nay giảm doanh thu và tạo giúp mã freeship cho khu vực đó?”",
    liveInputEn: "“Which store trailed lunch sales today, and draft a free-delivery promo for it?”",
    liveOutputVi:
      "CN Thảo Điền giảm 14% do mưa lớn. Đã tạo bản nháp mã FREESHIPTD (17:30–21:00) cho 640 khách quen gần quán — bấm Duyệt để kích hoạt.",
    liveOutputEn:
      "Westside Store is down 14% due to rain. Drafted code FREESHIPW (5:30–9 PM) for 640 nearby regulars—click Approve to launch.",
  },
  {
    id: "ai-ordering",
    num: "02",
    accent: "#38BDF8",
    icon: Bot,
    roleVi: "Cho Kênh chốt đơn trực tiếp",
    roleEn: "For Direct Ordering",
    nameVi: "AI Đặt món (AI Ordering Agents)",
    nameEn: "AI Ordering Agents",
    headlineVi: "Biến mọi cuộc trò chuyện thành đơn hàng đẩy thẳng xuống bếp.",
    headlineEn: "Turn every guest conversation into a live kitchen ticket.",
    descVi:
      "Tư vấn thực đơn, chọn topping, kiểm tra vùng giao hàng và gửi link thanh toán trực tiếp qua Web Chat, Zalo, WhatsApp và kênh thoại — đồng bộ thời gian thực với tồn kho chi nhánh qua chuẩn MCP.",
    descEn:
      "Guide guests through menus, modifiers, delivery zone checks, and checkout links across Web Chat, Zalo, WhatsApp, and Voice—powered by live MCP menu context.",
    metricVi: "Chốt đơn 24/7 · 0% hoa hồng",
    metricEn: "24/7 Ordering · 0% fee",
    href: "/platform/ai-ordering-agents",
    bulletsVi: [
      "Đọc trực tiếp thực đơn sống, topping, dị ứng và món tạm hết",
      "Tự chọn chi nhánh gần nhất & gửi link thanh toán VietQR / Thẻ",
      "Bàn giao mượt mà cho nhân viên khi có yêu cầu đặc biệt",
    ],
    bulletsEn: [
      "Reads live catalog, modifiers, allergens & real-time 86'd items",
      "Matches nearest store & sends instant 1-tap checkout links",
      "Configurable human handoff for complex guest requests",
    ],
    liveTitleVi: "Zalo / Web Chat / Thoại",
    liveTitleEn: "Zalo / Web Chat / Voice",
    liveInputVi: "“Cho mình 2 pizza hải sản size lớn ít cay giao 14 Nguyễn Huệ lúc 19h nhé”",
    liveInputEn: "“Two large seafood pizzas, mild spice, delivered to 14 Elm St at 7 PM”",
    liveOutputVi:
      "Đã tạo đơn #4912 từ CN Quận 1 · Tổng 420.000 ₫, dự kiến giao 19:00. Mời bạn bấm link thanh toán VietQR để bếp bắt đầu nướng nhé!",
    liveOutputEn:
      "Order #4912 ready from Downtown · Total $36.90, ETA 7:00 PM. Tap your Apple Pay link to fire it straight to the oven!",
  },
  {
    id: "ai-reservation",
    num: "03",
    accent: "#6366F1",
    icon: CalendarCheck2,
    roleVi: "Cho Quầy lễ tân & Tại quán",
    roleEn: "For Front of House",
    nameVi: "AI Đặt bàn (AI Reservation Agents)",
    nameEn: "AI Reservation Agents",
    headlineVi: "Lấp đầy bàn trống, nghe máy 24/7 và xóa bỏ cảnh bỏ lỡ cuộc gọi.",
    headlineEn: "Fill more tables, answer every call 24/7, and cut no-shows.",
    descVi:
      "Tự động nghe điện thoại và nhận đặt bàn trực tuyến 0đ phí đầu khách, gợi ý khung giờ thay thế khi kín chỗ, vận hành hàng chờ điện tử (Waitlist) và đồng bộ trực tiếp sơ đồ bàn POS.",
    descEn:
      "Answers calls and web chats 24/7, books commission-free reservations, suggests alternate times when full, manages digital waitlists, and syncs live floor status.",
    metricVi: "-40% bỏ bàn · 0đ phí đầu khách",
    metricEn: "-40% no-shows · $0 cover fee",
    href: "/platform/ai-reservation",
    bulletsVi: [
      "Nghe đồng thời nhiều cuộc gọi hotline giờ cao điểm không báo bận",
      "Nhắc lịch ZNS/SMS tự động giúp giảm 40% tỷ lệ khách bỏ bàn",
      "Nhắn tin gọi bàn tự động ngay khi bàn trước vừa thanh toán POS",
    ],
    bulletsEn: [
      "Unlimited simultaneous hotline calls with zero busy signals",
      "Automated SMS/ZNS reminders slash no-shows by 40%",
      "Instant table-ready texts triggered when POS closes out a check",
    ],
    liveTitleVi: "Hotline & Sơ đồ bàn trực tiếp",
    liveTitleEn: "Hotline & Live Floor Plan",
    liveInputVi: "“Đặt bàn 6 người tối nay 19:30, có 1 ghế trẻ em được không em?”",
    liveInputEn: "“Can I book a table for 6 tonight at 7:30 PM with one high chair?”",
    liveOutputVi:
      "19:30 đã kín bàn lớn, AI đã giữ bàn góc #B12 lúc 19:45 kèm 1 ghế trẻ em và gửi vé xác nhận qua Zalo ZNS cho anh ngay rồi ạ!",
    liveOutputEn:
      "7:30 PM is full for 6-tops—booked spacious booth #B12 at 7:45 PM with a high chair and texted your confirmation!",
  },
  {
    id: "ai-marketing",
    num: "04",
    accent: "#F59E0B",
    icon: Megaphone,
    roleVi: "Cho Tăng trưởng & Giữ chân",
    roleEn: "For Growth & Retention",
    nameVi: "AI Marketing",
    nameEn: "AI Marketing",
    headlineVi: "Tự động soạn và chạy trọn bộ lịch marketing cả tháng trong 5 phút.",
    headlineEn: "Draft and launch a full month of restaurant marketing in 5 minutes.",
    descVi:
      "AI tự quét thực đơn sống, món bán chạy, đánh giá 5 sao và dữ liệu CDP để soạn sẵn Email, Zalo ZNS, SMS và bài đăng Social theo đúng giờ vàng — chủ quán chỉ cần duyệt 1 chạm và xem doanh thu đổ về.",
    descEn:
      "Scans your live menu, 5-star reviews, and CDP segments to craft cohesive Emails, SMS/ZNS texts, and social posts—approved in clicks with closed-loop ROI tracking.",
    metricVi: "5 phút duyệt lịch cả tháng",
    metricEn: "5 min monthly approval",
    href: "/platform/ai-marketing",
    bulletsVi: [
      "Tự động tạo 12+ nội dung đa kênh mỗi tháng từ thực đơn & review thật",
      "AI tự chọn khung giờ vàng gửi tin giúp tăng +28% tỷ lệ chốt đơn",
      "Tự chạy kịch bản sinh nhật, kéo khách VIP rời bỏ & đo ROI khép kín",
    ],
    bulletsEn: [
      "Auto-generates 12+ cohesive multi-channel assets every month",
      "AI send-time optimization lifts open and order conversion by +28%",
      "Always-on birthday & VIP win-back flows with exact POS attribution",
    ],
    liveTitleVi: "Lịch chiến dịch AI · Tháng 12",
    liveTitleEn: "AI Content Calendar · Dec",
    liveInputVi: "AI tự quét 18 món bán chạy + 42 đánh giá 5★ tuần này + 1.420 khách VIP",
    liveInputEn: "AI scans 18 top dishes + 42 new 5★ reviews + 1,420 VIP guests",
    liveOutputVi:
      "Đã soạn xong 4 Email, 4 Zalo ZNS và 4 bài Facebook gắn sẵn link đặt trực tiếp 0% phí — sẵn sàng duyệt 1 chạm.",
    liveOutputEn:
      "Drafted 4 Emails, 4 SMS/ZNS offers, and 4 Social posts with direct ordering links—ready for 1-click approval.",
  },
];

export function AiSuiteLaunchView() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  const [activePhase, setActivePhase] = useState(0);

  // Demo form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [locations, setLocations] = useState("10-50");
  const [selectedAgents, setSelectedAgents] = useState<string[]>([
    "ai-copilot",
    "ai-ordering",
    "ai-reservation",
    "ai-marketing",
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);

  const toggleAgent = (id: string) => {
    setSelectedAgents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const dayPhases = [
    {
      time: "10:00",
      titleVi: "Chuẩn bị ca trưa",
      titleEn: "Pre-Lunch Prep",
      agentVi: "AI Marketing + OPERO Copilot",
      agentEn: "AI Marketing + OPERO Copilot",
      descVi:
        "AI Marketing tự gửi ưu đãi Combo Trưa Văn Phòng lúc 10:15 tới 4.800 khách khu vực trung tâm; OPERO Copilot nhắc bếp chuẩn bị tăng 25% định lượng món bán chạy dựa trên dự báo thời tiết.",
      descEn:
        "AI Marketing sends the 10:15 AM Office Lunch promo to 4,800 nearby diners while OPERO Copilot alerts kitchen leads to prep +25% par levels for top sellers.",
    },
    {
      time: "12:15",
      titleVi: "Cao điểm bữa trưa",
      titleEn: "Peak Lunch Rush",
      agentVi: "AI Đặt món + OPERO Copilot",
      agentEn: "AI Ordering + OPERO Copilot",
      descVi:
        "AI Đặt món xử lý đồng thời hàng chục đơn qua Zalo & Web Chat đẩy thẳng xuống POS; khi bếp chạm ngưỡng 18 phút, Copilot tự đề xuất cộng thêm 10 phút ETA để không khách nào phải chờ hụt hẫng.",
      descEn:
        "AI Ordering processes dozens of simultaneous chat orders straight to POS; when prep hits 18 min, Copilot pads delivery ETAs automatically to protect guest trust.",
    },
    {
      time: "18:30",
      titleVi: "Kín bàn tối cuối tuần",
      titleEn: "Packed Friday Dinner",
      agentVi: "AI Đặt bàn (Front of House)",
      agentEn: "AI Reservations",
      descVi:
        "Hotline reo liên tục không lỡ cuộc nào: AI Đặt bàn chốt lịch nhóm 6 người, sắp xếp hàng chờ điện tử cho khách vãng lai và tự nhắn tin gọi bàn ngay khi POS vừa thanh toán bàn trước.",
      descEn:
        "Zero missed hotline calls: AI Reservations books a party of 6, runs the digital waitlist, and texts waiting parties the second POS closes a table.",
    },
    {
      time: "22:30",
      titleVi: "Chốt ca & Tối ưu ngày mai",
      titleEn: "Close & Tomorrow's Plan",
      agentVi: "OPERO Copilot + AI Marketing",
      agentEn: "OPERO Copilot + AI Marketing",
      descVi:
        "Chủ chuỗi hỏi 1 câu trên điện thoại: Copilot tóm tắt ngay doanh thu toàn chuỗi, món biên lợi nhuận cao nhất và chuẩn bị sẵn kịch bản chăm sóc lại nhóm khách mới ghé hôm nay.",
      descEn:
        "One prompt on mobile: Copilot summarizes multi-unit revenue, top margin dishes, and queues personalized follow-ups for today's first-time guests.",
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
          notes: `AI Suite Interest: ${selectedAgents.join(", ")}`,
          source: "platform_ai_suite_launch",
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
       * 1. KEYNOTE LAUNCH HERO (Dark Editorial Backdrop + Live 4-Agent Grid)
       * ===================================================================== */}
      <section className="relative overflow-hidden bg-[#111013] text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/ai-table-backdrop.jpg"
            alt={isVi ? "Ra mắt Bộ 4 AI Agents OPERO" : "Introducing OPERO AI Suite"}
            fill
            priority
            className="object-cover object-center opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#111013]/85 via-[#111013]/90 to-[#111013]" />
        </div>

        <Container className="relative z-10 py-16 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-[900px] text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D91842]/50 bg-[#D91842]/15 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F9D0D8]">
              <Sparkles className="h-3.5 w-3.5 text-[#E24745]" />
              <span>
                {isVi
                  ? "CHÍNH THỨC RA MẮT · BỘ 4 AI AGENTS CHO F&B"
                  : "OFFICIAL LAUNCH · THE OPERO AI SUITE"}
              </span>
            </div>

            <h1 className="mt-6 text-[40px] sm:text-[56px] lg:text-[68px] font-bold tracking-[-0.03em] leading-[1.04] text-white">
              {isVi
                ? "4 Trợ lý AI chuyên biệt. Một chuỗi F&B tự vận hành."
                : "4 Purpose-Built AI Agents. One Autonomous Restaurant Engine."}
            </h1>

            <p className="mx-auto mt-6 max-w-[700px] text-[17px] sm:text-[19px] leading-[1.6] text-white/75">
              {isVi
                ? "Lần đầu tiên, toàn bộ quy trình từ vận hành Console, chốt đơn trực tuyến, nghe máy đặt bàn đến chạy chiến dịch marketing đều có trợ lý AI riêng — kết nối trực tiếp thực đơn sống, POS và dữ liệu khách hàng 360°."
                : "For the first time, every pillar of your restaurant—operations, ordering, reservations, and marketing—has a dedicated AI agent wired directly into your live menu, POS, and guest CDP."}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#demo-form"
                className="group inline-flex h-[54px] items-center justify-center gap-2.5 rounded-full bg-[#D91842] px-8 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#B8123A]"
              >
                <span>{isVi ? "Đăng ký trải nghiệm Bộ 4 AI" : "Book an AI Suite Demo"}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#four-agents"
                className="inline-flex h-[54px] items-center justify-center rounded-full border border-white/25 px-7 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                {isVi ? "Khám phá từng AI Agent" : "Meet all 4 AI Agents"}
              </a>
            </div>
          </div>

          {/* Live 4-Agent Overview Strip */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AGENTS.map((agent) => {
              const Icon = agent.icon;
              return (
                <a
                  key={agent.id}
                  href={`#${agent.id}`}
                  className="group rounded-[18px] border border-white/12 bg-[#1B1A1F]/90 p-5 text-left transition-all hover:border-white/30 hover:bg-[#1B1A1F]"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: agent.accent }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="tnum text-[11.5px] font-bold text-white/45">{agent.num}</span>
                  </div>
                  <p className="mt-4 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white/55">
                    {isVi ? agent.roleVi : agent.roleEn}
                  </p>
                  <h2 className="mt-1 text-[17px] font-bold text-white group-hover:text-[#F9D0D8] transition-colors">
                    {isVi ? agent.nameVi : agent.nameEn}
                  </h2>
                  <p className="mt-2 text-[12.5px] font-semibold" style={{ color: agent.accent }}>
                    {isVi ? agent.metricVi : agent.metricEn}
                  </p>
                </a>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 2. LAUNCH IMPACT METRICS STRIP
       * ===================================================================== */}
      <section className="bg-[var(--od-bg)] border-y border-[var(--od-border-soft)]">
        <Container className="py-10 sm:py-12">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              {
                val: "4",
                label: isVi ? "AI AGENTS KẾT NỐI CHUNG 1 LÕI POS & CDP" : "SPECIALIZED AGENTS ON ONE POS & CDP CORE",
                color: "#E24745",
              },
              {
                val: "24/7",
                label: isVi ? "CHỐT ĐƠN & ĐẶT BÀN KHÔNG BỎ LỠ CAO ĐIỂM" : "ORDERING & BOOKINGS WITH ZERO MISSED CALLS",
                color: "#38BDF8",
              },
              {
                val: "10x",
                label: isVi ? "NHANH HƠN KHI BÁO CÁO & LÊN LỊCH MARKETING" : "FASTER ANALYTICS & MONTHLY MARKETING",
                color: "#6366F1",
              },
              {
                val: "100%",
                label: isVi ? "KIỂM SOÁT HUMAN-IN-THE-LOOP & CHUẨN MCP" : "HUMAN-IN-THE-LOOP & NATIVE MCP READY",
                color: "#F59E0B",
              },
            ].map((m) => (
              <div key={m.label} className="text-left lg:text-center">
                <p
                  className="tnum text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] leading-[1.15]"
                  style={{ color: m.color }}
                >
                  {m.val}
                </p>
                <p className="mt-2 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--od-text-muted)]">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 3. DEEP SHOWCASE OF ALL 4 AI AGENTS (#four-agents)
       * ===================================================================== */}
      <section id="four-agents" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="max-w-[760px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "GẶP GỠ BỘ 4 TRỢ LÝ AI OPERO" : "MEET THE 4 OPERO AI AGENTS"}
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
              {isVi
                ? "Mỗi trợ lý AI đảm nhận trọn vẹn một mắt xích quan trọng của nhà hàng."
                : "Each agent owns a mission-critical pillar of your restaurant."}
            </h2>
          </div>

          <div className="mt-12 space-y-8">
            {AGENTS.map((agent, idx) => {
              const Icon = agent.icon;
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={agent.id}
                  id={agent.id}
                  className="scroll-mt-28 rounded-[24px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-8 lg:p-10"
                >
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                    {/* Copy Column */}
                    <div className={reversed ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"}>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white"
                          style={{ backgroundColor: agent.accent }}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="tnum text-[12.5px] font-bold" style={{ color: agent.accent }}>
                          AGENT {agent.num}
                        </span>
                        <span className="rounded-full border border-[var(--od-border-soft)] bg-[var(--od-bg)] px-3 py-0.5 text-[12px] font-semibold text-[var(--od-text-secondary)]">
                          {isVi ? agent.roleVi : agent.roleEn}
                        </span>
                      </div>

                      <h3 className="mt-4 text-[26px] sm:text-[32px] font-bold tracking-[-0.02em] leading-[1.15] text-[var(--od-text)]">
                        {isVi ? agent.nameVi : agent.nameEn}
                      </h3>
                      <p className="mt-2 text-[16.5px] font-medium text-[var(--od-text)]">
                        {isVi ? agent.headlineVi : agent.headlineEn}
                      </p>
                      <p className="mt-3 text-[15px] leading-[1.65] text-[var(--od-text-muted)]">
                        {isVi ? agent.descVi : agent.descEn}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {(isVi ? agent.bulletsVi : agent.bulletsEn).map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2.5 text-[14.5px] text-[var(--od-text-secondary)]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5E9B2E] stroke-[2.5]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7">
                        <Link
                          href={agent.href}
                          className="group inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--btn-app-bg)] px-6 text-[14.5px] font-semibold text-[var(--btn-app-fg)] transition-opacity hover:opacity-90"
                        >
                          <span>
                            {isVi ? `Khám phá chi tiết ${agent.nameVi}` : `Explore ${agent.nameEn}`}
                          </span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>

                    {/* Live Interaction Card */}
                    <div className={reversed ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"}>
                      <div className="rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-5">
                        <div className="flex items-center justify-between pb-3.5 border-b border-[var(--od-border-soft)]">
                          <span className="text-[12.5px] font-bold text-[var(--od-text)]">
                            {isVi ? agent.liveTitleVi : agent.liveTitleEn}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#5E9B2E]">
                            <span className="h-2 w-2 rounded-full bg-[#5E9B2E]" />
                            Live
                          </span>
                        </div>

                        <div className="mt-4 rounded-[12px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-3.5 text-[13.5px] font-medium text-[var(--od-text)]">
                          {isVi ? agent.liveInputVi : agent.liveInputEn}
                        </div>

                        <div
                          className="mt-3 rounded-[12px] p-4 text-[13.5px] leading-[1.6] text-[var(--od-text)] border"
                          style={{
                            borderColor: `${agent.accent}45`,
                            backgroundColor: `${agent.accent}12`,
                          }}
                        >
                          <div
                            className="mb-1.5 inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider"
                            style={{ color: agent.accent }}
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>{isVi ? agent.nameVi : agent.nameEn}</span>
                          </div>
                          <p>{isVi ? agent.liveOutputVi : agent.liveOutputEn}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 4. INTERACTIVE "A DAY WITH OPERO AI SUITE" TIMELINE
       * ===================================================================== */}
      <section className="bg-[var(--od-surface)] border-y border-[var(--od-border-soft)] py-16 sm:py-20">
        <Container>
          <div className="max-w-[740px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "PHỐI HỢP NHỊP NHÀNG XUYÊN SUỐT CA BÁN" : "A DAY WITH OPERO AI"}
            </p>
            <h2 className="mt-2.5 text-[30px] sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.12] text-[var(--od-text)]">
              {isVi
                ? "Một ngày vận hành nhẹ tênh cùng Bộ 4 AI Agents."
                : "See how all 4 agents work together from open to close."}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {dayPhases.map((p, idx) => (
              <button
                key={p.time}
                type="button"
                onClick={() => setActivePhase(idx)}
                className={`rounded-[14px] p-4 text-left transition-all cursor-pointer border ${
                  idx === activePhase
                    ? "border-[#D91842] bg-[#D91842] text-white"
                    : "border-[var(--od-border-soft)] bg-[var(--od-bg)] text-[var(--od-text)] hover:border-[#D91842]"
                }`}
              >
                <p
                  className={`tnum text-[13px] font-bold ${
                    idx === activePhase ? "text-white/85" : "text-[#D91842]"
                  }`}
                >
                  {p.time}
                </p>
                <p className="mt-1 text-[15px] font-bold">
                  {isVi ? p.titleVi : p.titleEn}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[13px] font-bold text-[#D91842]">
                <Zap className="h-4 w-4" />
                {isVi ? dayPhases[activePhase].agentVi : dayPhases[activePhase].agentEn}
              </span>
              <span className="tnum rounded-full bg-[var(--success-bg)] px-3 py-1 text-[12px] font-semibold text-[var(--success)]">
                {dayPhases[activePhase].time}
              </span>
            </div>
            <p className="mt-4 max-w-[820px] text-[16.5px] leading-[1.68] text-[var(--od-text)]">
              {isVi ? dayPhases[activePhase].descVi : dayPhases[activePhase].descEn}
            </p>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 5. WHY OPERO AI IS DIFFERENT (3 PR Pillars)
       * ===================================================================== */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Cpu,
                title: isVi ? "Kết nối dữ liệu sống qua API & MCP" : "Powered by Live Data & MCP",
                body: isVi
                  ? "Không phải chatbot kịch bản cứng. Cả 4 AI đọc trực tiếp thực đơn, tồn kho, bàn trống và hồ sơ khách CDP theo thời gian thực."
                  : "Never brittle scripts. Every agent reads live menus, inventory, floor tables, and CDP guest records natively via API & MCP.",
              },
              {
                icon: Sparkles,
                title: isVi ? "Chuyên biệt cho ngành F&B Việt Nam" : "Built Specifically for Hospitality",
                body: isVi
                  ? "Hiểu sâu ngôn ngữ quán (món kèm, ít đá, tách sốt, đặt bàn có ghế trẻ em), kết nối sẵn Zalo OA/ZNS, VietQR và POS phổ biến."
                  : "Understands modifiers, allergies, dining rush pacing, Zalo ZNS, local payments, and multi-unit restaurant workflows out of the box.",
              },
              {
                icon: ShieldCheck,
                title: isVi ? "Con người luôn nắm quyền kiểm soát" : "Enterprise Guardrails & Control",
                body: isVi
                  ? "Tuân thủ phân quyền RBAC, lưu nhật ký hội thoại minh bạch, duyệt 1 chạm trước khi xuất bản và bàn giao nhân viên thật tức thì."
                  : "Strict RBAC permissions, full audit trails, human-in-the-loop approvals, and instant escalation to store staff whenever needed.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-7"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-red-50)] text-[#D91842]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-[18px] font-bold text-[var(--od-text)]">{item.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--od-text-muted)]">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 6. LAUNCH EARLY-ACCESS & DEMO FORM (#demo-form)
       * ===================================================================== */}
      <section id="demo-form" className="scroll-mt-24 bg-[#1B1A1F] py-20 sm:py-24 text-white">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:pt-2">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#F9D0D8]">
                {isVi ? "ĐĂNG KÝ TRẢI NGHIỆM SỚM" : "BOOK YOUR AI SUITE DEMO"}
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[44px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                {isVi
                  ? "Đưa Bộ 4 AI Agents vào chuỗi nhà hàng của bạn ngay hôm nay."
                  : "Bring the OPERO AI Suite to your restaurants today."}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[#D4D3D8]">
                {isVi
                  ? "Chọn những AI Agent bạn muốn thử trước — đội ngũ kỹ sư giải pháp OPERO sẽ dựng bản demo trực tiếp trên chính thực đơn và quy trình của bạn."
                  : "Pick the agents you want to launch first—our solutions engineers will tailor a live walkthrough on your menu and operations."}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[16px] bg-white p-6 sm:p-8 text-[#151417] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                <h3 className="text-[24px] font-bold text-[#151417]">
                  {isVi ? "Đăng ký demo Bộ 4 AI Agents" : "Request an OPERO AI Suite Demo"}
                </h3>

                {requestId ? (
                  <div className="mt-6 rounded-[12px] bg-[#EEF6E8] p-5">
                    <div className="flex items-center gap-2.5 text-[#3F7A1C]">
                      <CheckCircle2 className="h-5 w-5" />
                      <p className="text-[16px] font-semibold">
                        {isVi ? "Đã nhận đăng ký trải nghiệm Bộ 4 AI!" : "AI Suite demo request received!"}
                      </p>
                    </div>
                    <p className="mt-1.5 text-[14px] text-[#3A393F]">
                      {isVi
                        ? `Mã yêu cầu: ${requestId}. Chuyên gia ${BRAND} sẽ liên hệ trong vòng 1 ngày làm việc.`
                        : `Reference ID: ${requestId}. Our team will contact you within 1 business day.`}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                      <p className="mb-2 text-[13px] font-medium text-[#3A393F]">
                        {isVi ? "Chọn các AI Agent bạn quan tâm:" : "Select the AI Agents you want to explore:"}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {AGENTS.map((a) => {
                          const active = selectedAgents.includes(a.id);
                          return (
                            <button
                              key={a.id}
                              type="button"
                              onClick={() => toggleAgent(a.id)}
                              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                                active
                                  ? "bg-[#D91842] text-white"
                                  : "bg-[#F5F5F6] text-[#3A393F] hover:bg-[#EBEBED]"
                              }`}
                            >
                              {isVi ? a.nameVi : a.nameEn}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[#3A393F]">
                          {isVi ? "Họ và tên *" : "Full Name *"}
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={isVi ? "Nguyễn Minh Anh" : "Alex Morgan"}
                          className="h-[44px] w-full rounded-[8px] border border-[#D9D9DD] bg-white px-3.5 text-[14.5px] text-[#151417] focus:border-[#151417] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[#3A393F]">
                          {isVi ? "Email công việc *" : "Work Email *"}
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="minhanh@chuoi-fb.vn"
                          className="h-[44px] w-full rounded-[8px] border border-[#D9D9DD] bg-white px-3.5 text-[14.5px] text-[#151417] focus:border-[#151417] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[#3A393F]">
                          {isVi ? "Tên thương hiệu / Chuỗi *" : "Brand / Company *"}
                        </label>
                        <input
                          type="text"
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder={isVi ? "Saigon Brew Coffee" : "UrbanBite Kitchens"}
                          className="h-[44px] w-full rounded-[8px] border border-[#D9D9DD] bg-white px-3.5 text-[14.5px] text-[#151417] focus:border-[#151417] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[#3A393F]">
                          {isVi ? "Số lượng chi nhánh" : "Number of Locations"}
                        </label>
                        <select
                          value={locations}
                          onChange={(e) => setLocations(e.target.value)}
                          className="h-[44px] w-full rounded-[8px] border border-[#D9D9DD] bg-white px-3.5 text-[14.5px] text-[#151417] focus:border-[#151417] focus:outline-none"
                        >
                          <option value="1-9">{isVi ? "1 – 9 chi nhánh" : "1 – 9 locations"}</option>
                          <option value="10-50">{isVi ? "10 – 50 chi nhánh" : "10 – 50 locations"}</option>
                          <option value="51+">{isVi ? "Trên 50 chi nhánh" : "51+ locations"}</option>
                        </select>
                      </div>
                    </div>

                    {error && <p className="text-[13.5px] font-medium text-[#B8123A]">{error}</p>}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#3F7A1C] px-7 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#336416] disabled:opacity-60 cursor-pointer"
                    >
                      {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                      <span>{isVi ? "Đăng ký trải nghiệm ngay" : "Request AI Suite Demo"}</span>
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
