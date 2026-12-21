"use client";

import { useState } from "react";
import {
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  FileSpreadsheet,
  Loader2,
  Truck,
  Users,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";

const BRAND = siteConfig.name;

export function CateringView() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [locations, setLocations] = useState("10-50");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);

  const capabilities = [
    {
      num: "01",
      icon: Users,
      title: isVi
        ? "Trải nghiệm đặt tiệc & đơn nhóm lớn mượt mà"
        : "Frictionless large group & bulk ordering",
      body: isVi
        ? "Giao diện đặt tiệc thiết kế riêng cho các đơn hàng giá trị cao: chọn set theo số lượng khách, đặt lịch trước nhiều ngày, tùy chọn dụng cụ ăn kèm và chia sẻ link để cả văn phòng cùng chọn món."
        : "Purpose-built storefront for complex multi-item and bulk spreads: headcount calculators, advance scheduling, utensil toggles, and collaborative group ordering links.",
      bullets: isVi
        ? [
            "Thiết lập hạn mức đơn tối thiểu & thời gian báo trước theo quy mô",
            "Gợi ý combo khay lớn, đồ uống theo bình và phụ kiện phục vụ",
            "Gom đơn từ website, tổng đài và yêu cầu báo giá về 1 Dashboard",
          ]
        : [
            "Configurable order minimums and lead-time rules by order size",
            "Smart tray, beverage gallon, and serving-ware add-on prompts",
            "Centralize web, call-in, and quote requests in one dashboard",
          ],
    },
    {
      num: "02",
      icon: Building2,
      title: isVi
        ? "Tài khoản doanh nghiệp (House Accounts) & xuất hóa đơn tự động"
        : "Corporate House Accounts, tax-exempt & automated invoicing",
      body: isVi
        ? "Cho phép khách hàng doanh nghiệp, trường học và đối tác đặt tiệc thường xuyên sử dụng hạn mức công nợ thay vì thanh toán từng lần — kèm xuất hóa đơn VAT và báo cáo đối soát tự động."
        : "Empower regular B2B and corporate organizers to order on an approved line of credit with net terms, tax-exempt handling, and automated billing statements.",
      bullets: isVi
        ? [
            "Cấp hạn mức công nợ & chu kỳ thanh toán riêng cho từng khách B2B",
            "Hỗ trợ thu cọc trước, thanh toán chuyển khoản VietQR hoặc thẻ doanh nghiệp",
            "Tự động xuất hóa đơn điện tử & báo cáo doanh thu đặt tiệc theo chi nhánh",
          ]
        : [
            "Per-account credit limits, PO numbers, and net invoicing terms",
            "Built-in tax-exempt verification and deposit/split payment flows",
            "Automated invoicing and catering revenue reporting across units",
          ],
    },
    {
      num: "03",
      icon: ClipboardList,
      title: isVi
        ? "Lịch bếp & Bảng sản xuất (Production Sheets)"
        : "Calendar view & kitchen Production Sheets",
      body: isVi
        ? "Giúp đội ngũ bếp nhìn rõ toàn bộ đơn tiệc sắp tới theo ngày và tuần, tự động tổng hợp định lượng nguyên liệu cần chuẩn bị và giới hạn công suất nhận đơn để không bao giờ quá tải."
        : "Give back-of-house teams crystal-clear visibility into upcoming catering spreads with calendar views, auto-generated prep sheets, and hourly capacity pacing.",
      bullets: isVi
        ? [
            "Lịch trực quan theo ngày/tuần cho từng chi nhánh hoặc bếp trung tâm",
            "Tự động in bảng định lượng chế biến & danh sách đóng gói theo từng thùng",
            "Khóa khung giờ tự động khi chi nhánh đạt ngưỡng công suất bếp",
          ]
        : [
            "Daily & weekly catering calendars per store or commissary kitchen",
            "One-click production sheets and item packing checklists",
            "Automated order throttling when kitchen capacity limits are reached",
          ],
    },
    {
      num: "04",
      icon: Truck,
      title: isVi
        ? "Điều phối giao hàng chuyên biệt cho đơn cồng kềnh"
        : "Specialized multi-box catering delivery",
      body: isVi
        ? "Kết nối linh hoạt đội xe nội bộ của chuỗi với các đối tác giao vận chuyên đơn lớn (xe máy thùng lớn, xe van 3PL), đảm bảo bàn giao đúng giờ kèm ảnh xác nhận và link theo dõi trực tiếp."
        : "Coordinate your own catering vans or tap specialized 3PL large-order couriers with real-time tracking links, setup notes, and photo proof of delivery.",
      bullets: isVi
        ? [
            "Tự động chọn loại phương tiện phù hợp theo giá trị và số kiện hàng",
            "Cập nhật trạng thái giao hàng trực tiếp cho người phụ trách tiệc",
            "Lưu ảnh xác nhận bàn giao (POD) & chữ ký người nhận ngay trên đơn",
          ]
        : [
            "Vehicle-size routing based on tray count and order value",
            "Automated SMS/Zalo status alerts for the event organizer",
            "Photo proof of delivery and setup confirmation stored per order",
          ],
    },
  ];

  const steps = isVi
    ? [
        {
          num: "01",
          title: "Khách đặt lịch & chọn set tiệc",
          desc: "Chọn số lượng người, khung giờ giao, món ăn và yêu cầu xuất hóa đơn trực tiếp trên website thương hiệu.",
        },
        {
          num: "02",
          title: "Xác nhận & thanh toán / công nợ",
          desc: "Tự động áp dụng hạn mức House Account, thu tiền cọc hoặc gửi hóa đơn chuyển khoản cho doanh nghiệp.",
        },
        {
          num: "03",
          title: "Bếp nhận Production Sheet đúng giờ",
          desc: "Đơn tiệc hiển thị trên lịch bếp, tự động tính định lượng chế biến và đẩy xuống POS đúng khung giờ nấu.",
        },
        {
          num: "04",
          title: "Giao hàng đa kiện & chăm sóc tái đặt",
          desc: "Điều phối xe giao tận nơi có ảnh bàn giao, lưu hồ sơ doanh nghiệp để tự động nhắc đặt cho sự kiện sau.",
        },
      ]
    : [
        {
          num: "01",
          title: "Guest schedules the spread",
          desc: "Organizers pick headcount, delivery date/time, trays, and invoicing details on your branded storefront.",
        },
        {
          num: "02",
          title: "Approve & invoice automatically",
          desc: "Apply corporate House Account terms, collect deposits, or issue automated invoices with zero manual entry.",
        },
        {
          num: "03",
          title: "Kitchen executes with prep sheets",
          desc: "Upcoming spreads populate the catering calendar, generate production sheets, and fire to POS on time.",
        },
        {
          num: "04",
          title: "Deliver & drive repeat B2B orders",
          desc: "Dispatch specialized couriers with photo POD and keep 100% first-party corporate guest data for reorders.",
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
          source: "platform_catering",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          isVi
            ? "Vui lòng kiểm tra lại họ tên, email và tên thương hiệu."
            : "Please check your name, email, and brand name."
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
       * 1. HERO (Olo Catering+ Bold Brand Band)
       * ===================================================================== */}
      <section className="relative overflow-hidden bg-[#D91842] text-white py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full border-[56px] border-white/[0.08]"
        />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-white/85">
                {isVi
                  ? `${BRAND} CATERING+ · ĐẶT TIỆC & ĐƠN NHÓM LỚN`
                  : `${BRAND} CATERING+ · LARGE GROUP ORDERING`}
              </p>

              <h1 className="mt-4 text-[38px] sm:text-[50px] lg:text-[56px] font-bold tracking-[-0.025em] leading-[1.06] text-white">
                {isVi
                  ? "Tối ưu lợi nhuận với đặt tiệc & đơn hàng nhóm lớn."
                  : "Maximize profitability with integrated catering."}
              </h1>

              <p className="mt-5 max-w-[540px] text-[17.5px] sm:text-[19px] leading-[1.55] text-white/90">
                {isVi
                  ? "Khai thác trọn vẹn phân khúc đơn hàng biên lợi nhuận cao cho doanh nghiệp, hội nghị và sự kiện — quản lý lịch bếp, công nợ House Account, xuất hóa đơn và giao hàng đa kiện trên một nền tảng duy nhất."
                  : "Capture high-margin corporate and group catering revenue with flexible storefronts, B2B house accounts, kitchen production sheets, and specialized delivery orchestration."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#demo-form"
                  className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-white px-7 text-[15.5px] font-semibold text-[#151417] transition-all hover:bg-[#F5F5F6]"
                >
                  <span>{isVi ? "Đặt lịch demo Catering+" : "Request a Catering Demo"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#workflow"
                  className="inline-flex h-[52px] items-center justify-center rounded-full border border-white/40 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {isVi ? "Xem quy trình vận hành" : "See how it works"}
                </a>
              </div>
            </div>

            {/* Right Visual: Catering Calendar & High-Value Order Card */}
            <div className="lg:col-span-6">
              <div className="rounded-[20px] bg-[#111013] border border-white/15 p-5 sm:p-6 shadow-[0_24px_60px_rgba(17,16,19,0.38)]">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2 text-[13.5px] font-semibold text-white">
                    <Calendar className="h-4 w-4 text-[#F9D0D8]" />
                    <span>{isVi ? "Lịch Đặt Tiệc · Tuần này" : "Catering Calendar · This Week"}</span>
                  </div>
                  <span className="tnum rounded-full bg-[#5E9B2E]/20 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#86C556]">
                    {isVi ? "42,8 tr ₫ đã chốt" : "$18,450 scheduled"}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {[
                    {
                      time: isVi ? "Thứ 4 · 11:30" : "Wed · 11:30 AM",
                      client: isVi ? "TechCorp Vietnam · 65 suất" : "TechCorp HQ · 65 guests",
                      tag: isVi ? "House Account · Công nợ 30 ngày" : "House Account · Net 30",
                      total: isVi ? "12.800.000 ₫" : "$1,950",
                      status: isVi ? "Đã in Production Sheet" : "Prep Sheet Printed",
                    },
                    {
                      time: isVi ? "Thứ 5 · 17:00" : "Thu · 5:00 PM",
                      client: isVi ? "Hội thảo Tài chính · 120 suất" : "Summit Event · 120 guests",
                      tag: isVi ? "Đã cọc 50% · Xe van giao" : "50% Deposit · Van Dispatch",
                      total: isVi ? "24.500.000 ₫" : "$3,840",
                      status: isVi ? "Đang chuẩn bị" : "Scheduled",
                    },
                    {
                      time: isVi ? "Thứ 6 · 12:00" : "Fri · 12:00 PM",
                      client: isVi ? "Văn phòng SunHouse · 30 suất" : "Apex Studio · 30 guests",
                      tag: isVi ? "Đặt lại định kỳ hàng tuần" : "Weekly Recurring Order",
                      total: isVi ? "5.500.000 ₫" : "$860",
                      status: isVi ? "Tự động đẩy POS" : "Auto-Fire POS",
                    },
                  ].map((order) => (
                    <div
                      key={order.client}
                      className="rounded-[12px] border border-white/10 bg-[#1B1A1F] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="tnum text-[11.5px] font-semibold text-[#F9D0D8]">
                          {order.time}
                        </span>
                        <span className="tnum text-[14px] font-bold text-white">{order.total}</span>
                      </div>
                      <p className="mt-1 text-[14px] font-semibold text-white">{order.client}</p>
                      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-white/65">
                        <span>{order.tag}</span>
                        <span className="text-[#86C556] font-medium">{order.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 2. KEY METRICS STRIP
       * ===================================================================== */}
      <section className="bg-[var(--od-surface)] border-b border-[var(--od-border-soft)] py-12">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                stat: "4x",
                title: isVi ? "Giá trị đơn cao gấp nhiều lần" : "Larger average check sizes",
                desc: isVi
                  ? "Đơn tiệc văn phòng và sự kiện mang lại doanh thu cao gấp 3–5 lần đơn đặt lẻ thông thường."
                  : "Corporate spreads and group events generate 3–5x the revenue of standard individual orders.",
              },
              {
                stat: "0%",
                title: isVi ? "Hoa hồng sàn đặt tiệc trung gian" : "Third-party catering commissions",
                desc: isVi
                  ? "Tiết kiệm 15–25% chi phí hoa hồng và giữ trọn mối quan hệ trực tiếp với khách hàng doanh nghiệp."
                  : "Keep margins in-house and own direct relationships with high-value corporate organizers.",
              },
              {
                stat: "100%",
                title: isVi ? "Tự động hóa lịch bếp & hóa đơn" : "Automated prep & invoicing",
                desc: isVi
                  ? "Xóa bỏ việc ghi sổ tay, nhập Excel thủ công và rủi ro sót đơn giờ cao điểm."
                  : "Eliminate spreadsheets, manual billing, and rush-hour fulfillment mistakes.",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <span className="tnum shrink-0 text-[34px] font-bold tracking-tight text-[#D91842] leading-none">
                  {item.stat}
                </span>
                <div>
                  <h2 className="text-[16px] font-bold text-[var(--od-text)]">{item.title}</h2>
                  <p className="mt-1 text-[14px] leading-[1.55] text-[var(--od-text-muted)]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 3. 4 CORE CATERING+ CAPABILITIES
       * ===================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="max-w-[740px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "TÍNH NĂNG CHUYÊN BIỆT CHO ĐẶT TIỆC" : "PURPOSE-BUILT FOR CATERING"}
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
              {isVi
                ? "Mọi công cụ để vận hành mảng đặt tiệc ở quy mô chuỗi."
                : "Everything you need to scale high-margin catering."}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.num}
                  className="rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div>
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
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 4. 4-STEP CATERING WORKFLOW
       * ===================================================================== */}
      <section
        id="workflow"
        className="scroll-mt-24 bg-[var(--od-surface)] border-y border-[var(--od-border-soft)] py-16 sm:py-20"
      >
        <Container>
          <div className="max-w-[680px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "QUY TRÌNH KHÉP KÍN" : "END-TO-END WORKFLOW"}
            </p>
            <h2 className="mt-2.5 text-[30px] sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.12] text-[var(--od-text)]">
              {isVi
                ? "Từ yêu cầu đặt tiệc đến bàn giao tận nơi không sai sót."
                : "From group order placement to on-time setup without errors."}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div
                key={s.num}
                className="rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6"
              >
                <span className="tnum text-[13px] font-bold text-[#D91842]">{s.num}</span>
                <h3 className="mt-2.5 text-[17px] font-bold text-[var(--od-text)]">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--od-text-muted)]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-[14px] text-[var(--od-text-muted)]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--od-text)]">
              <FileSpreadsheet className="h-4 w-4 text-[#D91842]" />
              {isVi ? "Kết nối trực tiếp:" : "Connects natively with:"}
            </span>
            <Link href="/platform/ordering" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "+4 Kênh đặt hàng" : "4+ Ordering Channels"}
            </Link>
            <span>·</span>
            <Link href="/platform/ordering-delivery" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "Giao hàng & 3PL" : "Direct & 3PL Delivery"}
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
      <section id="demo-form" className="scroll-mt-24 bg-[#1B1A1F] py-20 sm:py-24 text-white">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:pt-2">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#F9D0D8]">
                {isVi ? `${BRAND} CATERING+` : `${BRAND} CATERING+`}
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[44px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                {isVi
                  ? "Biến mảng đặt tiệc thành động lực tăng trưởng lợi nhuận."
                  : "Turn catering into your highest-margin revenue engine."}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[#D4D3D8]">
                {isVi
                  ? "Nhận bản demo trực tiếp quy trình đặt tiệc, tài khoản công nợ doanh nghiệp và lịch sản xuất bếp phù hợp với chuỗi của bạn."
                  : "See live catering storefronts, corporate House Accounts, and kitchen production sheets tailored to your brand."}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[16px] bg-white p-6 sm:p-8 text-[#151417] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                <h3 className="text-[24px] font-bold text-[#151417]">
                  {isVi ? "Đặt lịch demo Catering+" : "Request a Catering+ Demo"}
                </h3>

                {requestId ? (
                  <div className="mt-6 rounded-[12px] bg-[#EEF6E8] p-5">
                    <div className="flex items-center gap-2.5 text-[#3F7A1C]">
                      <CheckCircle2 className="h-5 w-5" />
                      <p className="text-[16px] font-semibold">
                        {isVi ? "Đã nhận yêu cầu đặt lịch demo!" : "Demo request received!"}
                      </p>
                    </div>
                    <p className="mt-1.5 text-[14px] text-[#3A393F]">
                      {isVi
                        ? `Mã yêu cầu: ${requestId}. Chuyên gia ${BRAND} sẽ liên hệ trong vòng 1 ngày làm việc.`
                        : `Reference ID: ${requestId}. Our team will reach out within 1 business day.`}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                          placeholder="minhanh@nhahang.vn"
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
                          placeholder={isVi ? "Bếp Việt Catering" : "UrbanBite Kitchens"}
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

                    <div>
                      <label className="mb-1.5 block text-[13px] font-medium text-[#3A393F]">
                        {isVi ? "Nhu cầu đặt tiệc hiện tại" : "Current catering needs"}
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          isVi
                            ? "Ví dụ: Đặt tiệc văn phòng, tài khoản công nợ doanh nghiệp, lịch bếp..."
                            : "e.g., Corporate lunch spreads, house accounts, production sheets..."
                        }
                        className="w-full rounded-[8px] border border-[#D9D9DD] bg-white p-3.5 text-[14.5px] text-[#151417] focus:border-[#151417] focus:outline-none"
                      />
                    </div>

                    {error && <p className="text-[13.5px] font-medium text-[#B8123A]">{error}</p>}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#3F7A1C] px-7 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#336416] disabled:opacity-60 cursor-pointer"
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
