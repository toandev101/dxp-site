"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Clock,
  LayoutGrid,
  Loader2,
  PhoneCall,
  Sparkles,
  Users,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";

const BRAND = siteConfig.name;

export function AiReservationView() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);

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
      value: "24/7",
      label: isVi ? "AI NGHE MÁY & CHỐT BÀN KHÔNG BỎ LỠ CUỘC GỌI" : "AI PHONE & CHAT HOST NEVER MISSES A CALL",
      color: "#E24745",
    },
    {
      value: "-40%",
      label: isVi ? "GIẢM TỶ LỆ BỎ BÀN (NO-SHOW) NHỜ NHẮC TỰ ĐỘNG" : "FEWER NO-SHOWS WITH AUTOMATED REMINDERS",
      color: "#38BDF8",
    },
    {
      value: "0đ",
      label: isVi ? "PHÍ THEO ĐẦU KHÁCH (COVER FEE) NHƯ APP TRUNG GIAN" : "PER-COVER FEES ON DIRECT RESERVATIONS",
      color: "#6366F1",
    },
    {
      value: "100%",
      label: isVi ? "ĐỒNG BỘ SƠ ĐỒ BÀN, HÀNG CHỜ, POS & CDP" : "SYNCED WITH FLOOR PLAN, POS & GUEST CDP",
      color: "#F59E0B",
    },
  ];

  const capabilities = [
    {
      num: "01",
      icon: CalendarCheck2,
      title: isVi
        ? "Đặt bàn trực tuyến & tự gợi ý khung giờ trống"
        : "Smart Online Reservations with Auto-Suggestions",
      body: isVi
        ? "Cho phép thực khách đặt bàn trực tiếp trên Website, Zalo Mini App và Google Maps mà không mất phí đầu khách. Hệ thống tự duyệt theo sức chứa bàn thực tế và chủ động gợi ý giờ/ngày khác khi khung giờ đã kín."
        : "Let guests book directly on your website, Zalo Mini App, and Google with zero cover fees. Auto-accepts based on real-time table availability and suggests alternative slots when full.",
      bullets: isVi
        ? [
            "Tự động xác nhận & gửi nhắc lịch qua Zalo ZNS / SMS trước giờ dùng bữa",
            "Hỗ trợ thu cọc giữ bàn cho nhóm đông, phòng VIP hoặc dịp lễ lớn",
            "Lưu ghi chú dị ứng, dịp sinh nhật và bàn yêu thích vào hồ sơ khách CDP",
          ]
        : [
            "Automated SMS & Zalo ZNS confirmations and reminders cut no-shows",
            "Optional deposit rules for large parties, VIP rooms, and holidays",
            "Saves dietary notes, birthdays, and seating preferences to guest CDP",
          ],
    },
    {
      num: "02",
      icon: Clock,
      title: isVi
        ? "Hàng chờ điện tử (Digital Waitlist) & gọi bàn tự động"
        : "Digital Waitlist & Automated Table-Ready Alerts",
      body: isVi
        ? "Loại bỏ cảnh xếp hàng chen chúc trước cửa quán vào tối cuối tuần. Khách tự quét QR hoặc đăng ký chờ từ xa, xem thời gian ước tính trực tiếp và nhận tin nhắn ngay khi bàn đã sẵn sàng."
        : "Eliminate crowded entryways on Friday nights. Guests join the digital waitlist remotely or via door QR, see live wait estimates, and receive a text the moment their table is ready.",
      bullets: isVi
        ? [
            "Khách có thể bấm xác nhận đang tới hoặc hủy chờ ngay trên điện thoại",
            "Giảm tải áp lực hỏi thăm liên tục cho nhân viên lễ tân giờ cao điểm",
            "Gửi kèm link xem trước thực đơn để khách chọn sẵn món trong lúc chờ",
          ]
        : [
            "Two-way guest check-in lets diners confirm or cancel with one tap",
            "Frees host stand staff from repetitive wait-time inquiries",
            "Shares your digital menu while guests wait to speed up table turns",
          ],
    },
    {
      num: "03",
      icon: PhoneCall,
      title: isVi
        ? "Trợ lý AI nghe điện thoại & chốt bàn 24/7"
        : "24/7 AI Phone Answering & Conversational Host",
      body: isVi
        ? "Không còn bỏ lỡ khách gọi đặt bàn khi quán đang đông hoặc ngoài giờ mở cửa. Trợ lý AI tự động bắt máy, trả lời câu hỏi về giờ mở cửa/chỗ đậu xe/thực đơn và chốt lịch đặt bàn thẳng vào hệ thống."
        : "Relieve front-of-house staff during rush hour. AI answers inbound calls 24/7, handles common questions about parking, hours, and dietary options, and books tables directly.",
      bullets: isVi
        ? [
            "Trả lời đồng thời nhiều cuộc gọi cùng lúc, không bao giờ báo máy bận",
            "Tự động định tuyến cuộc gọi đặt tiệc lớn hoặc khiếu nại tới quản lý ca",
            "Gửi ngay tin nhắn xác nhận đặt bàn sau khi kết thúc cuộc gọi",
          ]
        : [
            "Handles unlimited simultaneous calls with zero busy signals",
            "Routes complex private-event or VIP requests straight to managers",
            "Sends instant confirmation texts right after the call ends",
          ],
    },
    {
      num: "04",
      icon: LayoutGrid,
      title: isVi
        ? "Quản lý sơ đồ bàn, nhịp phục vụ & đồng bộ POS"
        : "Live Floor Status & Direct POS Integration",
      body: isVi
        ? "Kết nối trực tiếp khu vực lễ tân (Front of House) với POS và bếp (Back of House). Quản lý dễ dàng theo dõi trạng thái từng bàn, tốc độ xoay vòng bàn và lịch sử chi tiêu của khách đang ngồi."
        : "Connect your host stand seamlessly with POS and back-of-house workflows. Monitor live table statuses, turn times, and active VIP guests from one unified floor view.",
      bullets: isVi
        ? [
            "Cập nhật tự động trạng thái bàn (Đã đặt · Đã ngồi · Đang thanh toán · Trống)",
            "Cảnh báo lễ tân khi khách VIP hoặc khách sinh nhật vừa check-in",
            "Xem báo cáo công suất bàn & thời gian xoay vòng theo từng khung giờ",
          ]
        : [
            "Real-time table states synced directly from POS check statuses",
            "Instant host alerts when VIP regulars or birthday guests check in",
            "Track table turn times, covers per hour, and server pacing live",
          ],
    },
  ];

  const scenarios = [
    {
      tabVi: "Đặt bàn nhóm 6 người (AI Thoại)",
      tabEn: "Party of 6 Peak Booking (AI Phone)",
      channelVi: "Cuộc gọi Hotline · 18:15 Thứ 6",
      channelEn: "Inbound Call · Fri 6:15 PM",
      guestVi: "“Cho anh đặt bàn 6 người tối nay lúc 19:30, có trẻ em nên cần ghế cao nhé.”",
      guestEn: "“Hi, can I book a table for 6 tonight at 7:30 PM? We'll need one high chair.”",
      aiActionVi:
        "AI kiểm tra sơ đồ bàn trực tiếp: khung 19:30 đã kín bàn lớn, tự động đề xuất bàn góc thoáng lúc 19:45 kèm ghi chú 1 ghế trẻ em → Khách đồng ý → Chốt bàn #B12 và gửi xác nhận Zalo ZNS ngay lập tức.",
      aiActionEn:
        "AI checks live floor availability: 7:30 PM is full for 6-tops, automatically proposes a spacious booth at 7:45 PM with a high chair note → Guest confirms → Books Table #B12 & sends instant SMS confirmation.",
      resultVi: "Chốt bàn thành công · Không làm phiền lễ tân",
      resultEn: "Table Booked · Zero Host Interruption",
    },
    {
      tabVi: "Hàng chờ tối cuối tuần (Waitlist)",
      tabEn: "Weekend Rush Digital Waitlist",
      channelVi: "Quét QR tại cửa · 19:05 Thứ 7",
      channelEn: "Door QR Scan · Sat 7:05 PM",
      guestVi: "Nhóm 4 khách quét mã QR xếp hàng chờ, xem ước tính 15 phút và lướt thực đơn trên điện thoại.",
      guestEn: "Party of 4 scans door QR to join the waitlist, sees a 15-min estimate, and browses the menu while waiting.",
      aiActionVi:
        "Ngay khi bàn #A04 vừa thanh toán trên POS, hệ thống tự động nhắn Zalo ZNS: “Bàn của bạn đã sẵn sàng! Vui lòng đến quầy lễ tân trong 5 phút.” Khách bấm xác nhận → Xếp bàn trong 30 giây.",
      aiActionEn:
        "The moment Table #A04 closes out on POS, OPERO auto-texts: “Your table is ready! Please check in at the host stand.” Guest taps confirm → Seated in 30 seconds.",
      resultVi: "Giảm 35% khách bỏ hàng chờ",
      resultEn: "35% Fewer Waitlist Walk-Aways",
    },
    {
      tabVi: "Hỏi chỗ đậu xe & đổi giờ đặt bàn",
      tabEn: "Parking FAQ & Reservation Reschedule",
      channelVi: "Zalo OA / Web Chat · 11:20 Chủ nhật",
      channelEn: "Web Chat / Phone · Sun 11:20 AM",
      guestVi: "“Quán có bãi đậu ô tô không em? Cho chị dời bàn 4 người từ 12:00 sang 12:30 nha.”",
      guestEn: "“Do you have car parking? Also can I move my 12:00 PM reservation for 4 to 12:30 PM?”",
      aiActionVi:
        "AI trả lời ngay vị trí bãi đậu ô tô miễn phí cách quán 30m, đồng thời tự động cập nhật đặt bàn #R-409 từ 12:00 sang 12:30 trên sơ đồ bàn và gửi xác nhận mới cho khách.",
      aiActionEn:
        "AI instantly shares validated garage parking directions 30m away, updates Reservation #R-409 from 12:00 PM to 12:30 PM on the live floor plan, and texts the updated pass.",
      resultVi: "Xử lý trọn vẹn trong 12 giây",
      resultEn: "Resolved End-to-End in 12s",
    },
  ];

  const activeScenario = scenarios[activeScenarioIdx];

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
          source: "platform_ai_reservation",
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
       * 1. HERO (Dark Editorial Photo Backdrop matching Popmenu Front-of-House)
       * ===================================================================== */}
      <section className="relative overflow-hidden bg-[#111013] text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/journey-merchant.jpg"
            alt={isVi ? "AI Đặt bàn và vận hành tại quán" : "AI Reservations and Front of House"}
            fill
            priority
            className="object-cover object-center opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111013] via-[#111013]/90 to-[#111013]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111013] via-transparent to-[#111013]/40" />
        </div>

        <Container className="relative z-10 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#E24745]">
                {isVi
                  ? "AI ĐẶT BÀN & VẬN HÀNH TẠI QUÁN (FRONT OF HOUSE)"
                  : "AI RESERVATIONS & FRONT OF HOUSE"}
              </p>

              <h1 className="mt-4 text-[38px] sm:text-[52px] lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.05] text-white">
                {isVi
                  ? "Lấp đầy bàn trống, đón khách mượt mà và không lỡ cuộc gọi."
                  : "Fill more tables, never miss a call, and run a smoother floor."}
              </h1>

              <p className="mt-5 max-w-[540px] text-[16.5px] sm:text-[18px] leading-[1.65] text-white/75">
                {isVi
                  ? "Hợp nhất đặt bàn trực tuyến 0đ phí đầu khách, xếp hàng chờ điện tử (Waitlist), trợ lý AI nghe máy 24/7 và sơ đồ bàn đồng bộ POS — giúp đội ngũ lễ tân tập trung vào trải nghiệm thực khách."
                  : "Unify commission-free reservations, digital waitlists, 24/7 AI phone answering, and live POS-synced floor management so your host stand runs effortlessly during peak rush."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#demo-form"
                  className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#D91842] px-7 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#B8123A]"
                >
                  <span>{isVi ? "Đặt lịch demo AI Đặt bàn" : "Request a Demo"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#ai-host-demo"
                  className="inline-flex h-[52px] items-center justify-center rounded-full border border-white/25 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {isVi ? "Xem kịch bản AI xử lý" : "See AI Host in Action"}
                </a>
              </div>
            </div>

            {/* Right Visual: Live Floor Stand & AI Reservation Status Card */}
            <div className="lg:col-span-6">
              <div className="rounded-[20px] border border-white/12 bg-[#1B1A1F]/95 p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-white">
                    <Users className="h-4 w-4 text-[#38BDF8]" />
                    {isVi ? "Quầy lễ tân trực tiếp · Tối Thứ 6" : "Live Host Stand · Friday Dinner"}
                  </span>
                  <span className="tnum rounded-full bg-[#5E9B2E]/20 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#86C556]">
                    {isVi ? "18/22 bàn đang phục vụ" : "18/22 Tables Seated"}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="rounded-[12px] border border-[#D91842]/35 bg-[#D91842]/12 p-3.5">
                    <div className="flex items-center justify-between text-[11.5px]">
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#F9D0D8]">
                        <Sparkles className="h-3.5 w-3.5" />
                        {isVi ? "AI vừa chốt bàn qua Hotline" : "AI Just Booked via Phone"}
                      </span>
                      <span className="tnum text-white/60">19:45 · 6 {isVi ? "khách" : "guests"}</span>
                    </div>
                    <p className="mt-1.5 text-[13px] font-semibold text-white">
                      {isVi ? "Anh Minh Tuấn · Bàn #B12 · 1 ghế trẻ em" : "Alex Morgan · Table #B12 · 1 High Chair"}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-[12px] border border-white/[0.08] bg-[#111013] p-3.5">
                      <p className="text-[11px] uppercase tracking-wider text-white/55">
                        {isVi ? "Hàng chờ điện tử" : "Digital Waitlist"}
                      </p>
                      <p className="tnum mt-1 text-[20px] font-bold text-white">
                        3 {isVi ? "nhóm" : "parties"}
                      </p>
                      <p className="mt-0.5 text-[11.5px] text-[#38BDF8]">
                        {isVi ? "Ước tính ~12 phút" : "Est. wait ~12 min"}
                      </p>
                    </div>
                    <div className="rounded-[12px] border border-white/[0.08] bg-[#111013] p-3.5">
                      <p className="text-[11px] uppercase tracking-wider text-white/55">
                        {isVi ? "Tỷ lệ xác nhận ZNS" : "SMS Confirmed"}
                      </p>
                      <p className="tnum mt-1 text-[20px] font-bold text-[#86C556]">96%</p>
                      <p className="mt-0.5 text-[11.5px] text-white/60">
                        {isVi ? "0đ phí đầu khách" : "$0 cover fees"}
                      </p>
                    </div>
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
       * 3. 4 CORE FRONT-OF-HOUSE & AI RESERVATION CAPABILITIES
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="max-w-[740px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "VẬN HÀNH TẠI QUÁN THÔNG MINH" : "SMARTER FRONT OF HOUSE"}
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
              {isVi
                ? "Từ cuộc gọi đầu tiên đến lúc thực khách rời bàn — mọi khâu đều trơn tru."
                : "From the first phone call to the final check—every touchpoint connected."}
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
       * 4. INTERACTIVE AI HOST SCENARIO DEMO (#ai-host-demo)
       * ===================================================================== */}
      <section
        id="ai-host-demo"
        className="scroll-mt-24 bg-[var(--od-surface)] border-y border-[var(--od-border-soft)] py-16 sm:py-20"
      >
        <Container>
          <div className="max-w-[720px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "KỊCH BẢN LỄ TÂN AI THỰC TẾ" : "LIVE AI HOST SCENARIOS"}
            </p>
            <h2 className="mt-2.5 text-[30px] sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.12] text-[var(--od-text)]">
              {isVi
                ? "Xem cách AI Đặt bàn xử lý giờ cao điểm thay lễ tân."
                : "See how AI Reservations handles peak-hour demand automatically."}
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {scenarios.map((sc, idx) => (
              <button
                key={sc.tabEn}
                type="button"
                onClick={() => setActiveScenarioIdx(idx)}
                className={`rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  idx === activeScenarioIdx
                    ? "bg-[#D91842] text-white"
                    : "border border-[var(--od-border)] bg-[var(--od-bg)] text-[var(--od-text)] hover:border-[#D91842]"
                }`}
              >
                {isVi ? sc.tabVi : sc.tabEn}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Guest Request */}
            <div className="rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6 sm:p-7">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--od-text-muted)]">
                {isVi ? activeScenario.channelVi : activeScenario.channelEn}
              </p>
              <p className="mt-4 text-[17px] font-medium leading-[1.6] text-[var(--od-text)]">
                {isVi ? activeScenario.guestVi : activeScenario.guestEn}
              </p>
            </div>

            {/* AI Resolution */}
            <div className="rounded-[18px] border border-[#D91842]/30 bg-[var(--od-bg)] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#D91842]">
                    <Sparkles className="h-4 w-4" />
                    {isVi ? `Xử lý tự động bởi ${BRAND} AI` : `Handled by ${BRAND} AI`}
                  </span>
                  <span className="rounded-full bg-[var(--success-bg)] px-3 py-1 text-[12px] font-semibold text-[var(--success)]">
                    {isVi ? activeScenario.resultVi : activeScenario.resultEn}
                  </span>
                </div>
                <p className="mt-4 text-[15.5px] leading-[1.65] text-[var(--od-text)]">
                  {isVi ? activeScenario.aiActionVi : activeScenario.aiActionEn}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-[14px] text-[var(--od-text-muted)]">
            <span>{isVi ? "Kết nối đồng bộ cùng:" : "Connects natively with:"}</span>
            <Link href="/platform/ai-ordering-agents" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "AI đặt món (AI Ordering Agents)" : "AI Ordering Agents"}
            </Link>
            <span>·</span>
            <Link href="/platform/cdp-marketing-automation" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "CDP Marketing Automation" : "CDP Marketing Automation"}
            </Link>
            <span>·</span>
            <Link href="/integrations/pos" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "Tích hợp POS" : "POS Integrations"}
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
                {isVi ? "AI ĐẶT BÀN & VẬN HÀNH TẠI QUÁN" : "AI RESERVATIONS & FRONT OF HOUSE"}
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[44px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
                {isVi
                  ? "Đón nhiều thực khách hơn mà không tăng áp lực cho lễ tân."
                  : "Seat more diners with less stress at the host stand."}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[var(--od-text-muted)]">
                {isVi
                  ? "Trải nghiệm trực tiếp hệ thống đặt bàn 0đ phí đầu khách, hàng chờ điện tử và trợ lý AI nghe máy 24/7 phù hợp với nhà hàng của bạn."
                  : "Walk through commission-free reservations, digital waitlists, and 24/7 AI phone answering tailored to your dining room."}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-8">
                <h3 className="text-[24px] font-bold text-[var(--od-text)]">
                  {isVi ? "Đặt lịch demo AI Đặt bàn" : "Request an AI Reservation Demo"}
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
                        ? `Mã yêu cầu: ${requestId}. Đội ngũ ${BRAND} sẽ liên hệ trong vòng 1 ngày làm việc.`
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
                        {isVi ? "Nhu cầu đặt bàn & lễ tân" : "Reservations & host stand needs"}
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          isVi
                            ? "Ví dụ: Đặt bàn online, hàng chờ cuối tuần, AI trả lời cuộc gọi hotline..."
                            : "e.g., Online reservations, weekend waitlist, AI phone answering..."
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
