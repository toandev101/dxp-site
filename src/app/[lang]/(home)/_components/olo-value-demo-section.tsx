"use client";

import { useState } from "react";
import { Check, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";

export function OloValueDemoSection() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [businessType, setBusinessType] = useState("single-location");
  const [jobTitle, setJobTitle] = useState("owner-ceo");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);

  const pillars = isVi
    ? [
        {
          title: "Mở rộng +4 kênh đặt hàng trực tiếp (0% hoa hồng)",
          desc: "Chủ động tăng đơn ngoài POS và sàn giao đồ ăn với Website, Zalo Mini App, App di động thương hiệu riêng và Tổng đài đặt hàng — tất cả đồng bộ trên một thực đơn duy nhất.",
        },
        {
          title: "Điều tuyến Delivery & Pick Up chuẩn xác theo Zone",
          desc: "Định vị tọa độ GPS Lat/Long theo bản đồ Polygon Zone, tự động đẩy đơn về đúng chi nhánh phụ trách, bảo toàn cam kết giao nóng và cân tải giờ cao điểm cho chuỗi đa điểm.",
        },
        {
          title: "Tự động kéo khách quay lại với Loyalty, CDP & AI Marketing",
          desc: "Tích điểm thành viên xuyên suốt mọi kênh, hợp nhất hồ sơ thực khách 360° (CDP) và để AI Marketing tự soạn, lên lịch chiến dịch Zalo ZNS, Email, SMS, Push tăng doanh thu lặp lại.",
        },
      ]
    : [
        {
          title: "Expand with 4 direct ordering channels (0% commission)",
          desc: "Capture direct orders beyond POS and food apps with your branded Website, Zalo Mini App, Native Mobile App, and Call Center—unified on one live menu.",
        },
        {
          title: "Smart Zone-Based Delivery & Pickup routing",
          desc: "Pinpoint guest GPS Lat/Long against custom store polygons, route tickets straight to the right branch POS, protect hot-delivery SLAs, and load-balance peak rush.",
        },
        {
          title: "Automate repeat growth with Loyalty, CDP & AI Marketing",
          desc: "Unify omnichannel rewards and 360° guest profiles (CDP), then let AI Marketing draft and schedule personalized Zalo ZNS, Email, SMS, and Push campaigns on autopilot.",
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
          phone: phone.trim(),
          email: email.trim(),
          company: company.trim(),
          businessType,
          jobTitle,
          notes: notes.trim(),
          source: "home_olo_embedded_form",
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          isVi
            ? "Vui lòng kiểm tra lại họ tên, email và tên thương hiệu."
            : "Please check your name, email, and restaurant brand name."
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
    <section
      id="request-demo"
      className="scroll-mt-24 bg-[#1B1A1F] py-16 sm:py-20 lg:py-24 text-white"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column (span5): Value Pillars */}
          <div className="lg:col-span-5 lg:pt-4">
            <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-medium tracking-[-0.02em] leading-[1.1] text-white">
              {isVi ? "Xem OPERO giúp chuỗi của bạn:" : "See how OPERO can help you:"}
            </h2>

            <div className="mt-10 space-y-8">
              {pillars.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D91842] text-white">
                    <Check className="h-4 w-4 stroke-[2.75]" />
                  </span>
                  <div>
                    <h3 className="text-[20px] font-semibold leading-[1.3] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15.5px] leading-[1.6] text-[#D4D3D8]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (span7): Crisp White Embedded Lead Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[12px] bg-white p-6 sm:p-8 lg:p-10 text-[#151417] shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <h3 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#151417]">
                {isVi ? "Đặt lịch demo" : "Request a Demo"}
              </h3>
              <p className="mt-1.5 text-[15px] text-[#6E6D75]">
                {isVi
                  ? "Chuyên gia vận hành F&B sẽ liên hệ và dựng bản demo theo thực đơn của bạn."
                  : "Our F&B specialists will tailor a live walkthrough to your brand and operations."}
              </p>

              {requestId ? (
                <div className="mt-8 rounded-[12px] bg-[#EEF6E8] p-6 text-[#151417]">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-[#3F7A1C]" />
                    <p className="text-[18px] font-semibold text-[#3F7A1C]">
                      {isVi ? "Đã nhận yêu cầu đặt lịch demo!" : "Demo request received!"}
                    </p>
                  </div>
                  <p className="mt-2 text-[14.5px] text-[#3A393F]">
                    {isVi
                      ? `Mã yêu cầu của bạn là ${requestId}. Đội ngũ OPERO sẽ liên hệ trong vòng 1 ngày làm việc.`
                      : `Your reference ID is ${requestId}. Our team will reach out within one business day.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setRequestId(null);
                      setFullName("");
                      setPhone("");
                      setEmail("");
                      setCompany("");
                      setBusinessType("single-location");
                      setJobTitle("owner-ceo");
                      setNotes("");
                    }}
                    className="mt-4 inline-flex h-[40px] items-center rounded-full bg-[#151417] px-5 text-[13.5px] font-semibold text-white hover:opacity-90 cursor-pointer"
                  >
                    {isVi ? "Gửi yêu cầu khác" : "Submit another request"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[13px] font-medium text-[#3A393F] mb-1.5">
                        {isVi ? "Họ và tên *" : "Full Name *"}
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={isVi ? "Nguyễn Minh Anh" : "Alex Chen"}
                        className="h-[44px] w-full rounded-[8px] border border-[#D9D9DD] bg-white px-3.5 text-[15px] text-[#151417] placeholder:text-[#9A99A1] focus:border-[#151417] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-[#3A393F] mb-1.5">
                        {isVi ? "Số điện thoại *" : "Phone Number *"}
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={isVi ? "0901 234 567" : "+84 901 234 567"}
                        className="h-[44px] w-full rounded-[8px] border border-[#D9D9DD] bg-white px-3.5 text-[15px] text-[#151417] placeholder:text-[#9A99A1] focus:border-[#151417] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[13px] font-medium text-[#3A393F] mb-1.5">
                        {isVi ? "Email công việc *" : "Work Email *"}
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@brand.vn"
                        className="h-[44px] w-full rounded-[8px] border border-[#D9D9DD] bg-white px-3.5 text-[15px] text-[#151417] placeholder:text-[#9A99A1] focus:border-[#151417] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-[#3A393F] mb-1.5">
                        {isVi ? "Chức danh" : "Job Title"}
                      </label>
                      <div className="relative">
                        <select
                          value={jobTitle}
                          onChange={(e) => setJobTitle(e.target.value)}
                          className="h-[44px] w-full appearance-none rounded-[8px] border border-[#D9D9DD] bg-white pl-3.5 pr-10 text-[15px] text-[#151417] focus:border-[#151417] focus:outline-none"
                        >
                          <option value="owner-ceo">
                            {isVi ? "Chủ quán / Founder / CEO" : "Owner / Founder / CEO"}
                          </option>
                          <option value="operations">
                            {isVi ? "Giám đốc vận hành (COO / Ops)" : "VP / Head of Operations"}
                          </option>
                          <option value="marketing">
                            {isVi ? "Giám đốc Marketing / Tăng trưởng" : "Marketing / Growth Lead"}
                          </option>
                          <option value="it-digital">
                            {isVi ? "Công nghệ / Chuyển đổi số (IT)" : "IT / Digital Transformation"}
                          </option>
                          <option value="store-manager">
                            {isVi ? "Quản lý cửa hàng / Khu vực" : "Store / Area Manager"}
                          </option>
                          <option value="franchise">
                            {isVi ? "Quản lý nhượng quyền / Chuỗi" : "Franchise / Expansion Manager"}
                          </option>
                          <option value="other">{isVi ? "Khác" : "Other"}</option>
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6D75]" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[13px] font-medium text-[#3A393F] mb-1.5">
                        {isVi ? "Tên công ty / Thương hiệu *" : "Company / Brand Name *"}
                      </label>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={isVi ? "VD: Chuỗi F&B ABC" : "UrbanBite Group"}
                        className="h-[44px] w-full rounded-[8px] border border-[#D9D9DD] bg-white px-3.5 text-[15px] text-[#151417] placeholder:text-[#9A99A1] focus:border-[#151417] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-[#3A393F] mb-1.5">
                        {isVi ? "Mô hình kinh doanh" : "Business Model"}
                      </label>
                      <div className="relative">
                        <select
                          value={businessType}
                          onChange={(e) => setBusinessType(e.target.value)}
                          className="h-[44px] w-full appearance-none rounded-[8px] border border-[#D9D9DD] bg-white pl-3.5 pr-10 text-[15px] text-[#151417] focus:border-[#151417] focus:outline-none"
                        >
                          <option value="single-location">
                            {isVi ? "Cửa hàng đơn lẻ" : "Single location"}
                          </option>
                          <option value="enterprise">
                            {isVi ? "Cho Chuỗi cửa hàng" : "For Enterprise"}
                          </option>
                          <option value="franchises">
                            {isVi ? "Cho Chuỗi nhượng quyền" : "For Franchises"}
                          </option>
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6D75]" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-medium text-[#3A393F] mb-1.5">
                      {isVi ? "Bạn muốn xây dựng hệ thống như thế nào?" : "What are you looking to build?"}
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        isVi
                          ? "VD: Website đặt hàng, Zalo Mini App, App di động, giao hàng theo Zone, tích hợp POS..."
                          : "e.g. Branded website, Zalo Mini App, mobile app, zone routing, POS sync..."
                      }
                      className="w-full rounded-[8px] border border-[#D9D9DD] bg-white p-3.5 text-[15px] text-[#151417] placeholder:text-[#9A99A1] focus:border-[#151417] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p className="text-[13.5px] font-medium text-[#B8123A]">{error}</p>
                  )}

                  <p className="text-[12px] leading-[1.5] text-[#6E6D75]">
                    {isVi
                      ? "Bằng việc gửi biểu mẫu, bạn đồng ý với "
                      : "By submitting this form, you agree to OPERO's "}
                    <Link href="/legal/privacy" className="underline hover:text-[#151417]">
                      {isVi ? "Chính sách bảo mật" : "Privacy Notice"}
                    </Link>
                    .
                  </p>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-[50px] items-center justify-center gap-2 rounded-full bg-[#3F7A1C] px-8 text-[15.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#336416] disabled:opacity-60 cursor-pointer"
                    >
                      {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                      <span>{isVi ? "Đặt lịch demo" : "Request a Demo"}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
