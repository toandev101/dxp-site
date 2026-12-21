"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Handshake,
  Headphones,
  Loader2,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  PhoneCall,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const BRAND = siteConfig.name;
const HOTLINE = siteConfig.hotline;
const HOTLINE_TEL = HOTLINE.replace(/\s+/g, "");
const EMAIL = siteConfig.supportEmail;

type InquiryTab = "sales" | "support" | "partnership";

const MAP_QUERY = encodeURIComponent(
  "36 Noi Khu Hung Gia 1, Tan Hung, Quan 7, Ho Chi Minh City, Vietnam"
);
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${MAP_QUERY}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
const MAP_DIRECT_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export function ContactPageView() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  const [activeTab, setActiveTab] = useState<InquiryTab>("sales");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [locations, setLocations] = useState("1-5");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);

  const tabs: { id: InquiryTab; labelVi: string; labelEn: string; hintVi: string; hintEn: string }[] = [
    {
      id: "sales",
      labelVi: "Tư vấn giải pháp",
      labelEn: "Sales & Solutions",
      hintVi: "Mô tả mô hình kinh doanh, số chi nhánh và các kênh đặt hàng bạn đang quan tâm (Website, Zalo Mini App, App, Tổng đài…).",
      hintEn: "Share your F&B concept, number of locations, and the ordering channels you want to launch.",
    },
    {
      id: "support",
      labelVi: "Hỗ trợ khách hàng",
      labelEn: "Customer Support",
      hintVi: "Cho chúng tôi biết tên thương hiệu, chi nhánh đang gặp sự cố và mô tả ngắn vấn đề để đội kỹ thuật xử lý nhanh nhất.",
      hintEn: "Include your brand name, affected branch/channel, and a brief summary so our support engineers can respond quickly.",
    },
    {
      id: "partnership",
      labelVi: "Hợp tác & Đối tác",
      labelEn: "Partnerships",
      hintVi: "Chia sẻ thông tin doanh nghiệp và hình thức hợp tác mong muốn (tích hợp POS, thanh toán, giao vận 3PL, đại lý hoặc truyền thông).",
      hintEn: "Tell us about your organization and the partnership you have in mind (POS, payments, 3PL, reseller, or press).",
    },
  ];

  const currentTab = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  const selectTabAndScroll = (tab: InquiryTab) => {
    setActiveTab(tab);
    setRequestId(null);
    const el = document.getElementById("contact-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!fullName.trim()) {
      nextErrors.fullName = isVi ? "Vui lòng nhập họ và tên." : "Please enter your full name.";
    }
    if (!phone.trim()) {
      nextErrors.phone = isVi ? "Vui lòng nhập số điện thoại." : "Please enter your phone number.";
    }
    if (!email.trim()) {
      nextErrors.email = isVi ? "Vui lòng nhập email." : "Please enter your email.";
    } else if (!emailRe.test(email.trim())) {
      nextErrors.email = isVi ? "Email chưa đúng định dạng." : "Please enter a valid email address.";
    }
    if (!message.trim()) {
      nextErrors.message = isVi ? "Vui lòng nhập nội dung cần hỗ trợ." : "Please enter your message.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          company: company.trim() || currentTab.labelEn,
          locations,
          businessType: activeTab,
          notes: `Phone: ${phone.trim()} | Category: ${currentTab.labelVi} | Message: ${message.trim()}`,
          source: `contact-page:${activeTab}`,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; requestId?: string };
      if (!res.ok || !data.ok) {
        setSubmitError(
          isVi
            ? "Không thể gửi yêu cầu lúc này. Vui lòng kiểm tra lại thông tin và thử lại."
            : "Unable to submit right now. Please verify your details and try again."
        );
      } else {
        setRequestId(data.requestId || `REQ-${Date.now().toString(36).toUpperCase()}`);
      }
    } catch {
      setSubmitError(
        isVi
          ? "Kết nối gián đoạn. Vui lòng thử lại sau ít phút."
          : "Network error. Please try again in a moment."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-[var(--od-bg)] text-[var(--od-text)]">
      {/* =====================================================================
       * 1. HERO HEADER (Haravan Clean Centered Intro Band)
       * ===================================================================== */}
      <section className="relative overflow-hidden bg-[var(--od-surface)] border-b border-[var(--od-border-soft)] py-14 sm:py-20">
        <Container className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-red-50)] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#D91842]">
            {isVi ? `LIÊN HỆ ${BRAND}` : `CONTACT ${BRAND}`}
          </span>

          <h1 className="mx-auto mt-4 max-w-[760px] text-[36px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.1] text-[var(--od-text)]">
            {isVi ? "Liên hệ với chúng tôi" : "Get in touch with our team"}
          </h1>

          <p className="mx-auto mt-4 max-w-[660px] text-[16.5px] sm:text-[18px] leading-[1.6] text-[var(--od-text-muted)]">
            {isVi
              ? `Đội ngũ ${BRAND} luôn sẵn sàng tư vấn giải pháp đặt hàng đa kênh, điều tuyến theo Zone, Loyalty & AI Marketing, cũng như hỗ trợ kỹ thuật xuyên suốt quá trình vận hành của bạn.`
              : `Our team is ready to help you choose the right omnichannel ordering, zone routing, loyalty, and AI marketing setup—and support your daily operations.`}
          </p>
        </Container>
      </section>

      {/* =====================================================================
       * 2. 3 CONTACT CHANNEL CARDS (Haravan 3-Card Row)
       * ===================================================================== */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* Card 1: Tư vấn giải pháp */}
            <div className="flex flex-col justify-between rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-7 transition-colors hover:border-[#D91842]/50">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[var(--brand-red-50)] text-[#D91842]">
                  <PhoneCall className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-[19px] font-bold text-[var(--od-text)]">
                  {isVi ? "Tư vấn dịch vụ & Báo giá" : "Sales & Pricing Consultation"}
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--od-text-muted)]">
                  {isVi
                    ? "Tìm hiểu giải pháp đặt hàng, nhận báo giá theo số lượng chi nhánh hoặc đặt lịch demo trực tiếp."
                    : "Explore platform features, get tailored multi-location pricing, or book a guided live demo."}
                </p>
                <div className="mt-4 space-y-1.5 text-[14px]">
                  <a
                    href={`tel:${HOTLINE_TEL}`}
                    className="inline-flex items-center gap-2 text-[20px] font-bold text-[#D91842] hover:underline tnum"
                  >
                    {HOTLINE}
                  </a>
                  <p className="text-[13px] text-[var(--od-text-muted)]">
                    {isVi ? "Nhánh 1 · 8h00 – 21h00 (Thứ 2 – Chủ nhật)" : "Ext. 1 · 8:00 AM – 9:00 PM (Mon – Sun)"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => selectTabAndScroll("sales")}
                className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#D91842] hover:underline cursor-pointer"
              >
                <span>{isVi ? "Đăng ký tư vấn ngay" : "Request consultation"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Card 2: Hỗ trợ khách hàng */}
            <div className="flex flex-col justify-between rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-7 transition-colors hover:border-[#D91842]/50">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[var(--brand-red-50)] text-[#D91842]">
                  <Headphones className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-[19px] font-bold text-[var(--od-text)]">
                  {isVi ? "Tổng đài hỗ trợ kỹ thuật" : "Customer Support Center"}
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--od-text-muted)]">
                  {isVi
                    ? "Dành cho thương hiệu đang vận hành hệ thống cần trợ giúp kỹ thuật, cấu hình POS, Zalo Mini App hoặc tài khoản."
                    : "For existing customers needing technical assistance, POS/Zalo configuration, or account support."}
                </p>
                <div className="mt-4 space-y-1.5 text-[14px]">
                  <a
                    href={`tel:${HOTLINE_TEL}`}
                    className="inline-flex items-center gap-2 text-[20px] font-bold text-[var(--od-text)] hover:text-[#D91842] tnum"
                  >
                    {HOTLINE}
                  </a>
                  <p className="text-[13px] text-[var(--od-text-muted)]">
                    {isVi ? "Nhánh 2 · Email: " : "Ext. 2 · Email: "}
                    <a href={`mailto:${EMAIL}`} className="font-medium text-[var(--od-text)] hover:underline">
                      {EMAIL}
                    </a>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => selectTabAndScroll("support")}
                className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#D91842] hover:underline cursor-pointer"
              >
                <span>{isVi ? "Gửi yêu cầu hỗ trợ" : "Submit support request"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Card 3: Hợp tác & Truyền thông */}
            <div className="flex flex-col justify-between rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-7 transition-colors hover:border-[#D91842]/50">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[var(--brand-red-50)] text-[#D91842]">
                  <Handshake className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-[19px] font-bold text-[var(--od-text)]">
                  {isVi ? "Hợp tác & Đối tác tích hợp" : "Partnerships & Media"}
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--od-text-muted)]">
                  {isVi
                    ? "Kết nối hợp tác cùng đối tác POS, cổng thanh toán, hãng giao vận 3PL, đơn vị nhượng quyền và truyền thông."
                    : "Partner with us on POS, payment gateways, 3PL delivery networks, agency reselling, or press inquiries."}
                </p>
                <div className="mt-4 space-y-1.5 text-[14px]">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex items-center gap-2 text-[18px] font-bold text-[var(--od-text)] hover:text-[#D91842]"
                  >
                    {EMAIL}
                  </a>
                  <p className="text-[13px] text-[var(--od-text-muted)]">
                    {isVi ? "Phản hồi trong vòng 1 ngày làm việc" : "Response within 1 business day"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => selectTabAndScroll("partnership")}
                className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#D91842] hover:underline cursor-pointer"
              >
                <span>{isVi ? "Liên hệ hợp tác" : "Discuss a partnership"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 3. 2-COLUMN MAIN SECTION: ONLINE CONTACT FORM + OFFICE & GOOGLE MAP
       * ===================================================================== */}
      <section id="contact-form" className="scroll-mt-24 pb-16 sm:pb-24">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* LEFT COLUMN: Contact Form (7 cols) */}
            <div className="lg:col-span-7 rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-8 lg:p-10">
              <div className="flex items-center gap-2.5 text-[#D91842]">
                <MessageSquareText className="h-5 w-5" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.12em]">
                  {isVi ? "BIỂU MẪU TRỰC TUYẾN" : "ONLINE INQUIRY FORM"}
                </span>
              </div>

              <h2 className="mt-2.5 text-[26px] sm:text-[32px] font-bold tracking-[-0.02em] leading-[1.15] text-[var(--od-text)]">
                {isVi ? `Gửi thông tin liên hệ cho ${BRAND}` : `Send a message to ${BRAND}`}
              </h2>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--od-text-muted)]">
                {isVi
                  ? "Chọn đúng nhóm nhu cầu bên dưới — bộ phận phụ trách sẽ liên hệ lại qua điện thoại hoặc email trong thời gian sớm nhất."
                  : "Select your inquiry type below and our dedicated team will reach out by phone or email."}
              </p>

              {/* Topic Switcher Tabs */}
              <div className="mt-6 flex flex-wrap gap-2">
                {tabs.map((tab) => {
                  const isActive = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.id);
                        setRequestId(null);
                      }}
                      className={cn(
                        "rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer",
                        isActive
                          ? "bg-[#D91842] text-white"
                          : "border border-[var(--od-border-soft)] bg-[var(--od-bg)] text-[var(--od-text-secondary)] hover:border-[#D91842] hover:text-[#D91842]"
                      )}
                    >
                      {isVi ? tab.labelVi : tab.labelEn}
                    </button>
                  );
                })}
              </div>

              {requestId ? (
                <div className="mt-8 rounded-[14px] border border-[#5E9B2E]/30 bg-[var(--success-bg)] p-6 sm:p-8 text-center">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-[#3F7A1C]" />
                  <h3 className="mt-3 text-[21px] font-bold text-[var(--od-text)]">
                    {isVi ? "Đã tiếp nhận thông tin liên hệ!" : "Your message has been received!"}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--od-text-muted)]">
                    {isVi
                      ? `Cảm ơn bạn đã liên hệ ${BRAND}. Chuyên viên phụ trách mục "${currentTab.labelVi}" sẽ phản hồi trong vòng 1 ngày làm việc.`
                      : `Thank you for contacting ${BRAND}. Our ${currentTab.labelEn} specialist will respond within 1 business day.`}
                  </p>
                  <p className="mt-3 font-mono text-[12.5px] font-semibold text-[#D91842]">
                    {isVi ? `Mã yêu cầu: ${requestId}` : `Reference ID: ${requestId}`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setRequestId(null);
                      setFullName("");
                      setPhone("");
                      setEmail("");
                      setCompany("");
                      setMessage("");
                    }}
                    className="mt-6 inline-flex h-10 items-center justify-center rounded-full border border-[var(--od-border)] bg-[var(--od-bg)] px-5 text-[13.5px] font-semibold text-[var(--od-text)] hover:border-[#D91842] cursor-pointer"
                  >
                    {isVi ? "Gửi thêm yêu cầu khác" : "Send another inquiry"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="mb-1.5 block text-[13px] font-semibold text-[var(--od-text)]">
                        {isVi ? "Họ và tên *" : "Full name *"}
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setErrors((p) => ({ ...p, fullName: "" }));
                        }}
                        placeholder={isVi ? "Nguyễn Minh Anh" : "Jane Doe"}
                        className={cn(
                          "h-11 w-full rounded-[10px] border bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] outline-none transition-colors focus:border-[#D91842]",
                          errors.fullName ? "border-red-500" : "border-[var(--od-border-soft)]"
                        )}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-[12px] text-red-500">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="c-phone" className="mb-1.5 block text-[13px] font-semibold text-[var(--od-text)]">
                        {isVi ? "Số điện thoại *" : "Phone number *"}
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setErrors((p) => ({ ...p, phone: "" }));
                        }}
                        placeholder={isVi ? "0901 234 567" : "+84 901 234 567"}
                        className={cn(
                          "h-11 w-full rounded-[10px] border bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] outline-none transition-colors focus:border-[#D91842]",
                          errors.phone ? "border-red-500" : "border-[var(--od-border-soft)]"
                        )}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-[12px] text-red-500">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-email" className="mb-1.5 block text-[13px] font-semibold text-[var(--od-text)]">
                        {isVi ? "Email *" : "Work email *"}
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setErrors((p) => ({ ...p, email: "" }));
                        }}
                        placeholder="name@brand.vn"
                        className={cn(
                          "h-11 w-full rounded-[10px] border bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] outline-none transition-colors focus:border-[#D91842]",
                          errors.email ? "border-red-500" : "border-[var(--od-border-soft)]"
                        )}
                      />
                      {errors.email && (
                        <p className="mt-1 text-[12px] text-red-500">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="c-company" className="mb-1.5 block text-[13px] font-semibold text-[var(--od-text)]">
                        {isVi ? "Thương hiệu / Công ty" : "Brand / Company"}
                      </label>
                      <input
                        id="c-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={isVi ? "VD: Chuỗi Cà phê / Nhà hàng ABC" : "e.g. Acme F&B Group"}
                        className="h-11 w-full rounded-[10px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] outline-none transition-colors focus:border-[#D91842]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-locations" className="mb-1.5 block text-[13px] font-semibold text-[var(--od-text)]">
                      {isVi ? "Quy mô số lượng chi nhánh" : "Number of locations"}
                    </label>
                    <select
                      id="c-locations"
                      value={locations}
                      onChange={(e) => setLocations(e.target.value)}
                      className="h-11 w-full rounded-[10px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] outline-none transition-colors focus:border-[#D91842]"
                    >
                      <option value="1-5">{isVi ? "1 – 5 chi nhánh" : "1 – 5 locations"}</option>
                      <option value="6-20">{isVi ? "6 – 20 chi nhánh" : "6 – 20 locations"}</option>
                      <option value="21-50">{isVi ? "21 – 50 chi nhánh" : "21 – 50 locations"}</option>
                      <option value="50+">{isVi ? "Trên 50 chi nhánh" : "50+ locations"}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="c-message" className="mb-1.5 block text-[13px] font-semibold text-[var(--od-text)]">
                      {isVi ? "Nội dung cần hỗ trợ *" : "How can we help? *"}
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setErrors((p) => ({ ...p, message: "" }));
                      }}
                      placeholder={isVi ? currentTab.hintVi : currentTab.hintEn}
                      className={cn(
                        "w-full rounded-[10px] border bg-[var(--od-bg)] p-3.5 text-[14.5px] leading-[1.55] text-[var(--od-text)] outline-none transition-colors focus:border-[#D91842]",
                        errors.message ? "border-red-500" : "border-[var(--od-border-soft)]"
                      )}
                    />
                    {errors.message && (
                      <p className="mt-1 text-[12px] text-red-500">{errors.message}</p>
                    )}
                  </div>

                  {submitError && (
                    <p className="text-[13.5px] font-medium text-red-500">{submitError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#D91842] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#B8123A] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>{isVi ? "Gửi thông tin liên hệ" : "Send contact request"}</span>
                    {!submitting && <ArrowRight className="h-4 w-4" />}
                  </button>
                </form>
              )}
            </div>

            {/* RIGHT COLUMN: Office Information + Embedded Map (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              {/* Head Office Card */}
              <div className="rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-7">
                <div className="flex items-center gap-2.5 text-[#D91842]">
                  <Building2 className="h-5 w-5" />
                  <span className="text-[12.5px] font-semibold uppercase tracking-[0.12em]">
                    {isVi ? "TRỤ SỞ CHÍNH · TP. HỒ CHÍ MINH" : "HEADQUARTERS · HO CHI MINH CITY"}
                  </span>
                </div>

                <h3 className="mt-3 text-[19px] font-bold text-[var(--od-text)]">
                  {siteConfig.companyLegal}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-[var(--od-text-muted)]">
                  {isVi ? `Mã số thuế: ${siteConfig.taxId}` : `Tax ID: ${siteConfig.taxId}`}
                </p>

                <ul className="mt-5 space-y-3.5 text-[14px] text-[var(--od-text-secondary)]">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D91842]" />
                    <span>{isVi ? siteConfig.address : siteConfig.addressEn}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D91842]" />
                    <span>
                      {isVi ? "Tổng đài: " : "Hotline: "}
                      <a
                        href={`tel:${HOTLINE_TEL}`}
                        className="font-semibold text-[var(--od-text)] hover:text-[#D91842] tnum"
                      >
                        {HOTLINE}
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D91842]" />
                    <span>
                      Email:{" "}
                      <a
                        href={`mailto:${EMAIL}`}
                        className="font-semibold text-[var(--od-text)] hover:text-[#D91842]"
                      >
                        {EMAIL}
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D91842]" />
                    <span>
                      {isVi
                        ? "8h00 – 21h00 · Từ Thứ Hai đến Chủ nhật"
                        : "8:00 AM – 9:00 PM · Monday to Sunday"}
                    </span>
                  </li>
                </ul>

                <a
                  href={MAP_DIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#D91842] hover:underline"
                >
                  <span>{isVi ? "Xem chỉ đường trên Google Maps" : "Open directions in Google Maps"}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Embedded Google Map */}
              <div className="overflow-hidden rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-surface)]">
                <iframe
                  title={isVi ? `Bản đồ văn phòng ${BRAND}` : `${BRAND} Office Map`}
                  src={MAP_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[290px] w-full border-0"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 4. QUICK EXPLORE STRIP (Haravan Bottom Action Band)
       * ===================================================================== */}
      <section className="border-t border-[var(--od-border-soft)] bg-[var(--od-surface)] py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                titleVi: "Khám phá bảng giá dịch vụ",
                titleEn: "Explore transparent pricing",
                descVi: "So sánh các gói giải pháp phù hợp từ cửa hàng đơn lẻ đến chuỗi nhượng quyền.",
                descEn: "Compare plans tailored for single locations up to enterprise franchise chains.",
                href: "/pricing",
              },
              {
                titleVi: "Trải nghiệm Live Demo",
                titleEn: "Try the interactive Live Demo",
                descVi: "Tự tay dùng thử Website đặt món, Zalo Mini App và giao diện nhận đơn thực tế.",
                descEn: "Test the ordering storefront, Zalo Mini App, and live merchant experience.",
                href: "/demo",
              },
              {
                titleVi: "Giải pháp +4 Kênh đặt hàng",
                titleEn: "4+ Direct Ordering Channels",
                descVi: "Tìm hiểu cách mở rộng đơn trực tiếp 0% hoa hồng ngoài POS và sàn giao đồ ăn.",
                descEn: "Learn how to grow commission-free direct orders across 4 branded channels.",
                href: "/platform/ordering",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-[14px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6 transition-colors hover:border-[#D91842]"
              >
                <div>
                  <h3 className="text-[16px] font-bold text-[var(--od-text)] group-hover:text-[#D91842]">
                    {isVi ? item.titleVi : item.titleEn}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[var(--od-text-muted)]">
                    {isVi ? item.descVi : item.descEn}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#D91842]">
                  <span>{isVi ? "Xem chi tiết" : "Learn more"}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
