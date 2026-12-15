"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Loader2,
  Palette,
  ShieldCheck,
  Sparkles,
  Tag,
  Terminal,
  Workflow,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";

const BRAND = siteConfig.name;

export function AiCopilotView() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  const [activePromptIdx, setActivePromptIdx] = useState(0);

  // Demo form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [locations, setLocations] = useState("10-50");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);

  const stats = [
    {
      value: "10x",
      label: isVi ? "NHANH HƠN KHI TRA CỨU BÁO CÁO & TẠO CHIẾN DỊCH" : "FASTER REPORTING & CAMPAIGN SETUP",
      color: "#E24745",
    },
    {
      value: "24/7",
      label: isVi ? "GIÁM SÁT CHỦ ĐỘNG & CẢNH BÁO BIẾN ĐỘNG CHUỖI" : "PROACTIVE PULSE MONITORING ACROSS STORES",
      color: "#38BDF8",
    },
    {
      value: "100%",
      label: isVi ? "CON NGƯỜI DUYỆT TRƯỚC KHI ÁP DỤNG (HUMAN-IN-LOOP)" : "HUMAN-IN-THE-LOOP APPROVAL BEFORE PUBLISH",
      color: "#6366F1",
    },
    {
      value: "RBAC",
      label: isVi ? "TUÂN THỦ CHẶT CHẼ PHÂN QUYỀN TỪNG NHÂN SỰ" : "RESPECTS STAFF ROLE & BRANCH PERMISSIONS",
      color: "#F59E0B",
    },
  ];

  const capabilities = [
    {
      num: "01",
      icon: BarChart3,
      title: isVi
        ? "Hỏi báo cáo & phân tích số liệu bằng tiếng Việt tự nhiên"
        : "Natural-Language Analytics & Proactive Pulse",
      body: isVi
        ? "Không cần lọc hàng chục bảng tính Excel. Hỏi thẳng OPERO Copilot như hỏi trợ lý riêng — hệ thống tự truy vấn dữ liệu POS & đơn online, vẽ biểu đồ so sánh và chỉ rõ nguyên nhân tăng/giảm doanh thu."
        : "Skip complex BI filters. Ask OPERO Copilot in plain language—it queries live POS and digital sales, renders instant charts, and proactively flags unusual dips before you even ask.",
      bullets: isVi
        ? [
            "Trả lời tức thì doanh thu, biên lợi nhuận, món bán chạy & giờ cao điểm theo từng chi nhánh",
            "Cảnh báo chủ động (Pulse) khi tỷ lệ hủy đơn tăng hoặc thời gian chờ bếp vượt ngưỡng",
            "So sánh hiệu quả giữa các kênh Website, Zalo Mini App, Kiosk và sàn 3PL",
          ]
        : [
            "Instant answers on sales, food margins, top dishes, and rush-hour throughput",
            "Proactive Pulse alerts when cancellations spike or kitchen prep times slip",
            "Cross-channel comparison across Web, Zalo Mini App, Kiosk, and 3PL",
          ],
    },
    {
      num: "02",
      icon: Tag,
      title: isVi
        ? "Tạo ưu đãi, chỉnh thực đơn & xử lý hàng loạt bằng 1 câu lệnh"
        : "Discounts, Menu Edits & Bulk Operations",
      body: isVi
        ? "Chỉ cần mô tả điều bạn muốn làm — Copilot tự điền sẵn cấu hình mã giảm giá, cập nhật giá theo vùng, tạm ẩn món hết hàng trên nhiều chi nhánh hoặc tạo tệp khách hàng VIP chỉ trong vài giây."
        : "Describe the outcome you want—Copilot drafts promo codes, applies regional pricing, 86's out-of-stock items across branches, or creates loyalty segments in seconds.",
      bullets: isVi
        ? [
            "Tạo mã khuyến mãi có điều kiện (khung giờ, chi nhánh, hạng thành viên) trong 10 giây",
            "Cập nhật mô tả món, gắn nhãn “Mới / Bán chạy” hàng loạt trên cả 6 kênh",
            "Tự động kiểm tra xung đột khuyến mãi trước khi kích hoạt",
          ]
        : [
            "Drafts targeted promo rules (daypart, branch, VIP tier) in 10 seconds",
            "Bulk-updates dish descriptions, tags, and availability across all 6 channels",
            "Checks for overlapping discount conflicts before publishing",
          ],
    },
    {
      num: "03",
      icon: Workflow,
      title: isVi
        ? "Thiết lập quy trình tự động hóa (Workflows) bằng lời nói"
        : "Conversational Workflow Automation",
      body: isVi
        ? "Biến câu nói thường ngày thành quy trình vận hành tự động mà không cần kỹ sư lập trình. Copilot dựng sẵn luồng điều kiện — hành động để bạn kiểm tra và bật chạy ngay."
        : "Describe any operational rule in plain language and Copilot builds the complete trigger-and-action workflow—paused by default until you review and activate.",
      bullets: isVi
        ? [
            "Ví dụ: “Cảnh báo quản lý qua Zalo khi bếp tồn quá 15 đơn hoặc có đánh giá dưới 3 sao”",
            "Tự động chuyển đơn sang hãng giao 3PL khi đội tài xế nội bộ quá tải giờ cao điểm",
            "Mọi quy trình AI tạo đều ở trạng thái nháp chờ bạn duyệt trước khi chạy thật",
          ]
        : [
            "e.g., “Alert the store manager if kitchen backlog hits 15 tickets or a 2-star review lands”",
            "Auto-fallback to 3PL delivery couriers whenever your in-house fleet hits capacity",
            "Every AI-built workflow stays inactive until reviewed and approved by your team",
          ],
    },
    {
      num: "04",
      icon: Palette,
      title: isVi
        ? "Tùy biến giao diện gian hàng & thực đơn ngay trong khung chat"
        : "Conversational Storefront & Menu Merchandising",
      body: isVi
        ? "Cần đổi banner lễ hội, đưa Combo Trưa lên đầu trang hay cập nhật thông báo giờ mở cửa dịp Tết? Chỉ cần nhắn cho Copilot để áp dụng ngay trên Website và Zalo Mini App mà không cần biết code."
        : "Need a holiday banner, featured lunch combos at the top, or updated seasonal hours? Tell Copilot what to change and preview the storefront update live before publishing.",
      bullets: isVi
        ? [
            "Sắp xếp lại danh mục nổi bật, banner ưu đãi và bảng màu theo chiến dịch",
            "Tự động tối ưu hiển thị trên cả điện thoại, máy tính và Kiosk tại quầy",
            "Xem trước bản thay đổi trực tiếp và hoàn tác 1 chạm bất cứ lúc nào",
          ]
        : [
            "Reorder featured collections, promo banners, and seasonal themes effortlessly",
            "Keeps layouts clean across mobile web, Zalo Mini App, and in-store Kiosks",
            "Live preview with 1-click rollback before anything reaches guests",
          ],
    },
  ];

  const promptDemos = [
    {
      tabVi: "Hỏi báo cáo doanh thu",
      tabEn: "Query Live Sales",
      promptVi: "“So sánh doanh thu trưa Thứ 5 tuần này với tuần trước ở 5 chi nhánh TP.HCM và chỉ ra lý do chênh lệch.”",
      promptEn: "“Compare Thursday lunch sales this week vs last week across our 5 downtown stores and explain any dip.”",
      stepsVi: [
        "Truy vấn 1.428 đơn hàng POS + Online (11:00 – 14:00)",
        "Phát hiện CN Quận 3 giảm 18% do tạm hết món Cơm cá hồi từ 12:15",
        "Đề xuất: Tăng định lượng chuẩn bị 25% cho ca trưa Thứ 5 tuần tới",
      ],
      stepsEn: [
        "Queried 1,428 POS + Digital orders (11:00 AM – 2:00 PM)",
        "Flagged Store #3 down 18% after Salmon Bowl was 86'd at 12:15 PM",
        "Recommendation: Increase Thursday lunch prep par level by 25%",
      ],
      actionVi: "Xem biểu đồ chi tiết & Xuất báo cáo",
      actionEn: "View Breakdown Chart & Export",
    },
    {
      tabVi: "Tạo khuyến mãi nhanh",
      tabEn: "Build a Promotion",
      promptVi: "“Tạo mã TRUA15 giảm 15% (tối đa 40.000 ₫) cho Combo Văn Phòng từ 11h–13h30 Thứ 2 đến Thứ 6 trên Zalo Mini App.”",
      promptEn: "“Create code LUNCH15 for 15% off (up to $8) on Office Combos Mon–Fri 11:00–1:30 PM on Web & App.”",
      stepsVi: [
        "Đã tạo bản nháp mã TRUA15 · Giới hạn 1 lần/ngày/khách",
        "Áp dụng đúng danh mục Combo Văn Phòng · Kênh Zalo Mini App",
        "Ước tính biên lợi nhuận vẫn giữ mức 64% sau ưu đãi",
      ],
      stepsEn: [
        "Drafted code LUNCH15 · Limit 1 redemption/day per guest",
        "Scoped to Office Combos · Web & Mobile App channels",
        "Estimated post-discount gross margin remains 64%",
      ],
      actionVi: "Duyệt & Kích hoạt mã TRUA15",
      actionEn: "Approve & Activate LUNCH15",
    },
    {
      tabVi: "Dựng quy trình tự động",
      tabEn: "Create Workflow",
      promptVi: "“Nếu chi nhánh nào có thời gian chế biến bếp vượt 18 phút, tự động tăng ETA giao hàng thêm 10 phút và báo quản lý ca.”",
      promptEn: "“If any store's kitchen prep time exceeds 18 minutes, auto-pad delivery ETA by 10 minutes and notify the shift lead.”",
      stepsVi: [
        "Trigger: KDS Avg Prep Time > 18 phút trong 10 phút liên tục",
        "Action 1: Tự động cộng +10 phút ETA trên Web, Zalo & App",
        "Action 2: Gửi cảnh báo Zalo tới Quản lý chi nhánh tương ứng",
      ],
      stepsEn: [
        "Trigger: KDS Avg Prep Time > 18 min for 10 consecutive minutes",
        "Action 1: Auto-pad delivery ETA by +10 min across all 6 channels",
        "Action 2: Send instant alert to the assigned Shift Manager",
      ],
      actionVi: "Kiểm tra & Bật quy trình tự động",
      actionEn: "Test & Enable Workflow",
    },
  ];

  const activeDemo = promptDemos[activePromptIdx];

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
          source: "platform_ai_copilot",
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
       * 1. HERO (Dark Editorial Photo Backdrop matching OPERO AI Suite)
       * ===================================================================== */}
      <section className="relative overflow-hidden bg-[#111013] text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-prep.jpg"
            alt={isVi ? `${BRAND} Copilot — Trợ lý AI vận hành` : `${BRAND} Copilot AI Assistant`}
            fill
            priority
            className="object-cover object-center opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111013] via-[#111013]/92 to-[#111013]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111013] via-transparent to-[#111013]/40" />
        </div>

        <Container className="relative z-10 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#F9D0D8]">
                <Sparkles className="h-3.5 w-3.5 text-[#E24745]" />
                <span>{isVi ? `${BRAND} COPILOT · TRỢ LÝ AI VẬN HÀNH` : `${BRAND} COPILOT · AI OPERATIONS`}</span>
              </div>

              <h1 className="mt-5 text-[38px] sm:text-[52px] lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.05] text-white">
                {isVi
                  ? "Cánh tay phải AI ngay trong bảng điều khiển vận hành của bạn."
                  : "Your AI operations sidekick built right into OPERO Console."}
              </h1>

              <p className="mt-5 max-w-[540px] text-[16.5px] sm:text-[18px] leading-[1.65] text-white/75">
                {isVi
                  ? "Hỏi báo cáo doanh thu, tạo mã khuyến mãi, cập nhật thực đơn hàng loạt, thiết lập quy trình tự động hay chỉnh giao diện gian hàng chỉ bằng một câu nói tự nhiên — bạn luôn kiểm soát và duyệt trong 1 chạm."
                  : "Query live sales, launch promotions, bulk-edit menus, build automation workflows, and update storefronts using plain language—with full human-in-the-loop approval."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#demo-form"
                  className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#D91842] px-7 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#B8123A]"
                >
                  <span>{isVi ? "Trải nghiệm OPERO Copilot" : "Try OPERO Copilot"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#copilot-demo"
                  className="inline-flex h-[52px] items-center justify-center rounded-full border border-white/25 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {isVi ? "Xem câu lệnh mẫu" : "Try Sample Prompts"}
                </a>
              </div>
            </div>

            {/* Right Visual: Live In-Console Copilot Panel */}
            <div className="lg:col-span-6">
              <div className="rounded-[20px] border border-white/12 bg-[#1B1A1F]/95 p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-white">
                    <Terminal className="h-4 w-4 text-[#E24745]" />
                    <span>{BRAND} Copilot</span>
                  </span>
                  <span className="rounded-full bg-[#5E9B2E]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#86C556]">
                    {isVi ? "Kết nối POS & 18 chi nhánh" : "Connected · 18 Stores"}
                  </span>
                </div>

                {/* User Prompt Bubble */}
                <div className="mt-4 ml-auto max-w-[90%] rounded-2xl rounded-tr-sm bg-[#D91842] px-4 py-3 text-[13.5px] font-medium text-white">
                  {isVi
                    ? "Hôm nay chi nhánh nào doanh thu thấp hơn tuần trước và tạo giúp mã freeship tối nay cho khu vực đó?"
                    : "Which store is trailing last week's sales today, and draft a free-delivery promo for that area tonight?"}
                </div>

                {/* Copilot Structured Response */}
                <div className="mt-3 rounded-[14px] border border-white/10 bg-[#111013] p-4 space-y-3">
                  <div className="flex items-center justify-between text-[11.5px]">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#38BDF8]">
                      <Sparkles className="h-3.5 w-3.5" />
                      {isVi ? "Phân tích & Đề xuất hành động" : "Analysis & Proposed Action"}
                    </span>
                    <span className="tnum text-white/50">1.2s</span>
                  </div>

                  <p className="text-[13px] leading-relaxed text-white/85">
                    {isVi
                      ? "Chi nhánh Thảo Điền hiện thấp hơn 14% do mưa lớn từ 16:00. Copilot đã tạo sẵn mã FREESHIPTD (từ 17:30 – 21:00, đơn từ 180.000 ₫) gửi tới 640 khách quen trong bán kính 3 km."
                      : "Westside Store is down 14% due to heavy rain since 4 PM. I drafted code FREESHIPW (5:30–9 PM, $25+ min) targeting 640 regulars within 2 miles."}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/[0.08]">
                    <span className="text-[11.5px] text-white/55">
                      {isVi ? "Trạng thái: Bản nháp (chờ duyệt)" : "Status: Draft (awaiting approval)"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5E9B2E] px-3.5 py-1 text-[12px] font-semibold text-white">
                      <Check className="h-3.5 w-3.5" />
                      {isVi ? "Duyệt & Kích hoạt" : "Approve & Launch"}
                    </span>
                  </div>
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
       * 3. 4 CORE COPILOT CAPABILITIES
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="max-w-[760px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "NĂNG LỰC CỦA OPERO COPILOT" : "WHAT OPERO COPILOT CAN DO"}
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
              {isVi
                ? "Từ câu hỏi ngắn gọn đến thao tác vận hành hoàn chỉnh."
                : "From a single sentence to completed store operations."}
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
       * 4. INTERACTIVE PROMPT PLAYGROUND (#copilot-demo)
       * ===================================================================== */}
      <section
        id="copilot-demo"
        className="scroll-mt-24 bg-[var(--od-surface)] border-y border-[var(--od-border-soft)] py-16 sm:py-20"
      >
        <Container>
          <div className="max-w-[720px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "THỬ CÂU LỆNH VẬN HÀNH THỰC TẾ" : "INTERACTIVE PROMPT PREVIEW"}
            </p>
            <h2 className="mt-2.5 text-[30px] sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.12] text-[var(--od-text)]">
              {isVi
                ? "Xem cách OPERO Copilot xử lý những việc tốn thời gian nhất mỗi ngày."
                : "See how OPERO Copilot handles daily operator tasks in seconds."}
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {promptDemos.map((item, idx) => (
              <button
                key={item.tabEn}
                type="button"
                onClick={() => setActivePromptIdx(idx)}
                className={`rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  idx === activePromptIdx
                    ? "bg-[#D91842] text-white"
                    : "border border-[var(--od-border)] bg-[var(--od-bg)] text-[var(--od-text)] hover:border-[#D91842]"
                }`}
              >
                {isVi ? item.tabVi : item.tabEn}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6 sm:p-8">
            <div className="rounded-[14px] border border-[var(--od-border)] bg-[var(--od-surface)] p-4 sm:p-5">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[var(--od-text-muted)]">
                {isVi ? "Câu lệnh của chủ chuỗi / quản lý" : "Operator Prompt"}
              </p>
              <p className="mt-1.5 text-[16.5px] font-semibold text-[var(--od-text)]">
                {isVi ? activeDemo.promptVi : activeDemo.promptEn}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
              {(isVi ? activeDemo.stepsVi : activeDemo.stepsEn).map((step, i) => (
                <div
                  key={step}
                  className="rounded-[12px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-4"
                >
                  <span className="tnum text-[11.5px] font-bold text-[#D91842]">0{i + 1}</span>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-[var(--od-text)]">{step}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--od-border-soft)] pt-4">
              <span className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[var(--od-text-muted)]">
                <ShieldCheck className="h-4 w-4 text-[#5E9B2E]" />
                {isVi
                  ? "Mọi thay đổi chỉ áp dụng sau khi bạn bấm xác nhận"
                  : "No changes go live until you review and confirm"}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#D91842] px-4 py-2 text-[13px] font-semibold text-white">
                <Check className="h-3.5 w-3.5" />
                <span>{isVi ? activeDemo.actionVi : activeDemo.actionEn}</span>
              </span>
            </div>
          </div>

          {/* Enterprise Guardrails Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6">
              <h3 className="text-[16px] font-bold text-[var(--od-text)]">
                {isVi ? "Luôn có bước duyệt của con người (Human-in-the-Loop)" : "Human-in-the-Loop Guardrails"}
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--od-text-muted)]">
                {isVi
                  ? "Copilot không bao giờ tự ý đổi giá, tắt món hay gửi tin nhắn hàng loạt khi chưa có xác nhận. Mọi tác vụ đều hiển thị rõ bản xem trước để bạn duyệt hoặc chỉnh sửa."
                  : "Copilot never alters live pricing, hides menu items, or blasts campaigns without approval. Every action is drafted for your review first."}
              </p>
            </div>
            <div className="rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6">
              <h3 className="text-[16px] font-bold text-[var(--od-text)]">
                {isVi ? "Phân quyền & nhật ký kiểm toán chuẩn doanh nghiệp" : "Enterprise RBAC & Full Audit Trail"}
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--od-text-muted)]">
                {isVi
                  ? "Copilot tuân thủ đúng quyền truy cập của tài khoản đang đăng nhập (Quản lý cửa hàng chỉ xem & thao tác dữ liệu chi nhánh mình, Trụ sở xem toàn chuỗi)."
                  : "Copilot strictly inherits logged-in staff permissions—store managers only access their unit, while HQ sees cross-brand analytics."}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-[14px] text-[var(--od-text-muted)]">
            <span>{isVi ? "Bộ 3 trợ lý AI của OPERO:" : "The OPERO AI Suite:"}</span>
            <Link href="/platform/ai-ordering-agents" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "AI đặt món (Khách hàng)" : "AI Ordering Agents"}
            </Link>
            <span>·</span>
            <Link href="/platform/ai-reservation" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "AI đặt bàn (Lễ tân)" : "AI Reservations"}
            </Link>
            <span>·</span>
            <Link href="/platform/ai-marketing" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "AI Marketing" : "AI Marketing"}
            </Link>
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
                {isVi ? `${BRAND} COPILOT` : `${BRAND} COPILOT`}
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[44px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
                {isVi
                  ? "Vận hành cả chuỗi F&B nhẹ nhàng hơn với cánh tay phải AI."
                  : "Run your entire restaurant operation faster with AI."}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[var(--od-text-muted)]">
                {isVi
                  ? "Đặt lịch xem demo trực tiếp OPERO Copilot ngay trong Merchant Console với dữ liệu báo cáo, thực đơn và quy trình tự động mẫu."
                  : "See OPERO Copilot live inside Merchant Console querying real reports, drafting promos, and building workflows."}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-8">
                <h3 className="text-[24px] font-bold text-[var(--od-text)]">
                  {isVi ? "Đặt lịch demo OPERO Copilot" : "Request an OPERO Copilot Demo"}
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
                          placeholder="minhanh@chuoi-fb.vn"
                          className="h-[44px] w-full rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] focus:border-[var(--od-text)] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[var(--od-text-secondary)]">
                          {isVi ? "Tên thương hiệu / Chuỗi *" : "Brand / Company *"}
                        </label>
                        <input
                          type="text"
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder={isVi ? "Saigon Brew Coffee" : "UrbanBite Kitchens"}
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
                        {isVi ? "Tác vụ bạn muốn AI hỗ trợ nhất" : "Tasks you want Copilot to streamline"}
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          isVi
                            ? "Ví dụ: Hỏi báo cáo chốt ca, cảnh báo hết món/chậm bếp, tạo ưu đãi tự động..."
                            : "e.g., Natural-language sales reports, prep-time alerts, instant promo creation..."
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
