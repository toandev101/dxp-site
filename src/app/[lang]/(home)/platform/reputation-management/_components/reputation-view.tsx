"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Globe,
  Inbox,
  Loader2,
  MessageSquareQuote,
  Sparkles,
  Star,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";

const BRAND = siteConfig.name;

export function ReputationView() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  const [activeReviewIdx, setActiveReviewIdx] = useState(0);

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
      value: "+42%",
      label: isVi ? "TĂNG LƯỢT ĐÁNH GIÁ 5 SAO MỚI" : "MORE NEW 5-STAR REVIEWS",
      color: "#E24745",
    },
    {
      value: "5x",
      label: isVi ? "TỐC ĐỘ PHẢN HỒI NHỜ TRỢ LÝ AI" : "FASTER REPLIES WITH AI DRAFTS",
      color: "#38BDF8",
    },
    {
      value: "70+",
      label: isVi ? "BẢN ĐỒ & THƯ MỤC ĐỒNG BỘ THÔNG TIN" : "LISTINGS & MAPS KEPT IN SYNC",
      color: "#6366F1",
    },
    {
      value: "1",
      label: isVi ? "HỘP THƯ HỢP NHẤT TOÀN CHUỖI" : "UNIFIED INBOX ACROSS LOCATIONS",
      color: "#F59E0B",
    },
  ];

  const capabilities = [
    {
      num: "01",
      icon: Inbox,
      title: isVi ? "Hộp thư đánh giá hợp nhất" : "Unified Review Dashboard",
      body: isVi
        ? "Gom toàn bộ nhận xét từ Google Maps, Facebook, GrabFood, ShopeeFood và TripAdvisor về một màn hình duy nhất — không còn phải đăng nhập từng tài khoản ở từng chi nhánh."
        : "Bring reviews from Google, Facebook, Yelp, TripAdvisor, and delivery apps into one single feed—eliminating tab-switching across locations.",
      bullets: isVi
        ? [
            "Lọc nhanh theo chi nhánh, số sao, trạng thái chưa trả lời",
            "Cảnh báo tức thì khi xuất hiện đánh giá dưới 3 sao cần xử lý gấp",
            "Phân quyền phản hồi cho quản lý cửa hàng hoặc đội ngũ CSKH trung tâm",
          ]
        : [
            "Filter instantly by location, star rating, and unanswered status",
            "Real-time alerts when negative reviews need immediate manager attention",
            "Role-based reply permissions for store managers or HQ support",
          ],
    },
    {
      num: "02",
      icon: Sparkles,
      title: isVi
        ? "Phản hồi bằng AI chuẩn giọng thương hiệu"
        : "AI-Assisted Brand-Aligned Responses",
      body: isVi
        ? "Trợ lý AI đọc hiểu chi tiết từng lời khen hay góp ý (tên món ăn, nhân viên, trải nghiệm giao hàng) và soạn sẵn câu trả lời tự nhiên, đúng văn phong nhà hàng để bạn duyệt và gửi trong 1 chạm."
        : "AI reads every guest comment and drafts personalized, on-brand responses in seconds—ready for you to review, tweak, and publish at scale.",
      bullets: isVi
        ? [
            "Tùy chỉnh giọng văn (thân thiện, trang trọng, trẻ trung) theo thương hiệu",
            "Nhắc đúng tên món ăn và chi tiết khách đề cập, không trả lời máy móc",
            "Hỗ trợ phản hồi tự động song ngữ Việt – Anh cho khách du lịch",
          ]
        : [
            "Customize tone of voice to match your restaurant's hospitality style",
            "References specific dishes and moments—never generic copy-paste",
            "Supports bilingual responses for local diners and international guests",
          ],
    },
    {
      num: "03",
      icon: BarChart3,
      title: isVi
        ? "Phân tích cảm xúc & xu hướng theo chi nhánh"
        : "Sentiment Tracking & Location Insights",
      body: isVi
        ? "Tự động phân loại đánh giá theo sắc thái (Tích cực, Trung lập, Cần cải thiện) và bóc tách chủ đề nổi bật như chất lượng món, thời gian lên món, thái độ phục vụ hay đóng gói giao hàng."
        : "Automatically categorize feedback into Positive, Neutral, and Negative trends and surface recurring themes across food quality, speed, and service.",
      bullets: isVi
        ? [
            "So sánh điểm hài lòng giữa các chi nhánh trên cùng một biểu đồ",
            "Phát hiện sớm nguyên nhân giảm điểm (hết món, giao chậm, thiếu đồ kèm)",
            "Xuất báo cáo chất lượng dịch vụ định kỳ cho ban điều hành",
          ]
        : [
            "Benchmark guest sentiment scores across every restaurant unit",
            "Pinpoint root causes of dips in food quality, wait times, or packaging",
            "Export executive-ready reputation reports weekly or monthly",
          ],
    },
    {
      num: "04",
      icon: MessageSquareQuote,
      title: isVi
        ? "Tự động mời khách đánh giá sau đơn hàng"
        : "Automated Review Booster",
      body: isVi
        ? "Tự động gửi lời mời đánh giá nhẹ nhàng qua Zalo ZNS, SMS hoặc Email ngay sau khi thực khách hoàn tất đơn đặt món hay dùng bữa — giúp tăng mạnh lượng đánh giá 5 sao tự nhiên."
        : "Automatically prompt diners to share a review on Google and key platforms via SMS, Zalo ZNS, or email right after an online order or visit.",
      bullets: isVi
        ? [
            "Canh đúng thời điểm vàng sau khi đơn giao thành công 30–60 phút",
            "Khách hài lòng được dẫn thẳng tới trang đánh giá Google Maps",
            "Khách chưa hài lòng được chuyển vào kênh góp ý nội bộ để xử lý riêng",
          ]
        : [
            "Timed automatically right after order completion or dining visit",
            "Guides happy guests straight to Google Maps to boost local ranking",
            "Routes private constructive feedback directly to store managers",
          ],
    },
    {
      num: "05",
      icon: Globe,
      title: isVi
        ? "Đồng bộ thông tin chi nhánh trên 70+ nền tảng"
        : "Listings & Local Presence Sync",
      body: isVi
        ? "Cập nhật tên quán, địa chỉ, số điện thoại, link đặt món và giờ mở cửa dịp lễ một lần duy nhất — tự động đồng bộ chuẩn xác lên Google Maps, Facebook, Apple Maps và hơn 70 thư mục tìm kiếm."
        : "Update your hours, holiday schedules, phone numbers, and direct ordering links once—syncing accurately across Google, Apple Maps, Facebook, and 70+ directories.",
      bullets: isVi
        ? [
            "Tránh mất khách do sai giờ đóng/mở cửa vào dịp lễ Tết",
            "Gắn link đặt hàng trực tiếp 0% hoa hồng ngay trên hồ sơ Google",
            "Hỗ trợ tối ưu thứ hạng tìm kiếm địa phương (Local SEO & GEO)",
          ]
        : [
            "Prevent lost visits caused by outdated holiday or weekend hours",
            "Attach commission-free direct ordering links to your Google profile",
            "Strengthens local search visibility across Google Maps and AI search",
          ],
    },
  ];

  const sampleReviews = [
    {
      platform: "Google Maps",
      rating: 5,
      sentimentVi: "Tích cực · 98%",
      sentimentEn: "Positive · 98%",
      sentimentColor: "#5E9B2E",
      guest: isVi ? "Trần Bảo Ngọc" : "Emily Carter",
      branch: isVi ? "Chi nhánh Quận 1" : "Downtown Location",
      commentVi:
        "Cơm cá hồi nướng sốt Teriyaki rất tươi, đóng gói giao hàng còn nóng hổi và ghi chú tách sốt đúng ý. Sẽ đặt lại trên Zalo Mini App!",
      commentEn:
        "The grilled salmon bowl was super fresh, arrived piping hot, and they followed my sauce-on-the-side note perfectly. Will definitely order again!",
      aiReplyVi:
        "Cảm ơn Bảo Ngọc đã dành lời khen cho món Cơm cá hồi nướng và cách đóng gói của Chi nhánh Quận 1! Đội ngũ bếp sẽ rất vui khi đọc nhận xét này. Hẹn sớm phục vụ bạn ở đơn tiếp theo trên Zalo Mini App nhé!",
      aiReplyEn:
        "Thank you so much, Emily! Our Downtown kitchen team will be thrilled to hear the salmon bowl arrived hot and just the way you ordered it. We look forward to serving you again soon!",
    },
    {
      platform: "Facebook",
      rating: 4,
      sentimentVi: "Trung lập · Cần chú ý giờ cao điểm",
      sentimentEn: "Neutral · Peak Wait Time",
      sentimentColor: "#F59E0B",
      guest: isVi ? "Lê Hoàng Nam" : "Marcus Reid",
      branch: isVi ? "Chi nhánh Thảo Điền" : "Westside Location",
      commentVi:
        "Đồ ăn ngon, không gian thoáng nhưng tối thứ 6 hơi đông nên chờ bàn mất khoảng 15 phút.",
      commentEn:
        "Food was delicious and great atmosphere, though Friday night was packed and we waited about 15 minutes for our table.",
      aiReplyVi:
        "Cảm ơn anh Hoàng Nam đã ghé quán và chia sẻ góp ý! Quán rất vui vì anh hài lòng với món ăn, đồng thời xin lỗi vì thời gian chờ tối thứ 6 hơi lâu. Lần tới anh có thể đặt bàn trước ngay trên website để được giữ chỗ sẵn nhé!",
      aiReplyEn:
        "Thanks for visiting us and sharing your feedback, Marcus! We're glad you loved the food and apologize for the Friday evening wait. Next time, feel free to join our digital waitlist ahead of arrival!",
    },
    {
      platform: "GrabFood",
      rating: 3,
      sentimentVi: "Cần xử lý · Thiếu món kèm",
      sentimentEn: "Needs Attention · Missing Item",
      sentimentColor: "#E24745",
      guest: isVi ? "Phạm Minh Tú" : "Jordan Kim",
      branch: isVi ? "Chi nhánh Cầu Giấy" : "Midtown Location",
      commentVi:
        "Món chính ngon nhưng đơn giao bị thiếu phần khoai tây chiên mình gọi thêm.",
      commentEn:
        "Main dish tasted great, but my delivery bag was missing the extra side of fries I ordered.",
      aiReplyVi:
        "Xin lỗi bạn Minh Tú rất nhiều vì sơ suất thiếu phần khoai tây chiên trong đơn hàng hôm nay. Quản lý Chi nhánh Cầu Giấy đã ghi nhận và gửi tặng bạn mã ưu đãi bù lại ngay trong tài khoản thành viên. Mong sớm được phục vụ bạn trọn vẹn hơn!",
      aiReplyEn:
        "We're truly sorry for missing your side of fries today, Jordan. Our Midtown manager has flagged this with our packing line and sent a credit directly to your guest account—we'd love to make it right on your next order!",
    },
  ];

  const activeSample = sampleReviews[activeReviewIdx];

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
          source: "platform_reputation_management",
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
       * 1. HERO (Dark Editorial Photo Backdrop matching Popmenu & /company/about)
       * ===================================================================== */}
      <section className="relative overflow-hidden bg-[#111013] text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/ai-table-backdrop.jpg"
            alt={isVi ? "Quản lý đánh giá nhà hàng" : "Restaurant reputation management"}
            fill
            priority
            className="object-cover object-center opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111013] via-[#111013]/88 to-[#111013]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111013] via-transparent to-[#111013]/40" />
        </div>

        <Container className="relative z-10 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#E24745]">
                {isVi
                  ? "QUẢN LÝ ĐÁNH GIÁ & UY TÍN THƯƠNG HIỆU"
                  : "REPUTATION MANAGEMENT"}
              </p>

              <h1 className="mt-4 text-[38px] sm:text-[52px] lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.05] text-white">
                {isVi
                  ? "Biến mọi đánh giá thành lý do để thực khách chọn quán bạn."
                  : "Turn every guest review into a reason to dine with you."}
              </h1>

              <p className="mt-5 max-w-[540px] text-[16.5px] sm:text-[18px] leading-[1.65] text-white/75">
                {isVi
                  ? "Gom mọi nhận xét từ Google, Facebook và sàn giao đồ ăn về một hộp thư duy nhất. Trợ lý AI tự động soạn phản hồi chuẩn giọng thương hiệu, đo lường cảm xúc theo chi nhánh và mời khách hài lòng đánh giá 5 sao."
                  : "Centralize reviews from Google, Facebook, and delivery apps in one inbox. Use AI to draft brand-aligned replies, track guest sentiment per location, and automatically grow 5-star reviews."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#demo-form"
                  className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#D91842] px-7 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#B8123A]"
                >
                  <span>{isVi ? "Đặt lịch demo" : "Request a Demo"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#ai-reply-demo"
                  className="inline-flex h-[52px] items-center justify-center rounded-full border border-white/25 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {isVi ? "Thử AI phản hồi đánh giá" : "Try AI Reply Preview"}
                </a>
              </div>
            </div>

            {/* Right Visual: Live Unified Inbox & Sentiment Summary */}
            <div className="lg:col-span-6">
              <div className="rounded-[20px] border border-white/12 bg-[#1B1A1F]/95 p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div>
                    <p className="text-[13px] font-semibold text-white">
                      {isVi ? "Chỉ số uy tín toàn chuỗi" : "Brand Reputation Score"}
                    </p>
                    <p className="text-[11.5px] text-white/55">
                      Google · Facebook · GrabFood · TripAdvisor
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-[#5E9B2E]/20 px-3 py-1 text-[13px] font-bold text-[#86C556]">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <span className="tnum">4.8 / 5</span>
                  </div>
                </div>

                {/* Sentiment Bar */}
                <div className="mt-4 rounded-[12px] bg-[#111013] p-4 border border-white/[0.08]">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-white">
                      {isVi ? "Phân tích cảm xúc 30 ngày qua" : "30-Day Guest Sentiment"}
                    </span>
                    <span className="tnum font-bold text-[#86C556]">
                      {isVi ? "92% Tích cực" : "92% Positive"}
                    </span>
                  </div>
                  <div className="mt-2.5 flex h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[92%] bg-[#5E9B2E]" />
                    <div className="h-full w-[5%] bg-[#F59E0B]" />
                    <div className="h-full w-[3%] bg-[#E24745]" />
                  </div>
                </div>

                {/* Live AI Draft Preview */}
                <div className="mt-4 rounded-[12px] bg-[#111013] p-4 border border-white/[0.08]">
                  <div className="flex items-center justify-between text-[11.5px]">
                    <span className="font-semibold text-white">Google Maps · ★★★★★</span>
                    <span className="inline-flex items-center gap-1 text-[#38BDF8] font-semibold">
                      <Sparkles className="h-3 w-3" />
                      {isVi ? "AI đã soạn phản hồi" : "AI Draft Ready"}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] text-white/80">
                    {isVi
                      ? "“Món ăn lên nhanh, nhân viên dễ thương, đặt trên Zalo Mini App cực tiện!”"
                      : "“Food came out fast, friendly staff, and ordering on mobile was effortless!”"}
                  </p>
                  <div className="mt-3 rounded-[8px] border border-[#D91842]/30 bg-[#D91842]/10 px-3 py-2 text-[12px] text-white/90">
                    {isVi
                      ? "Gợi ý AI: Cảm ơn bạn đã ghé quán và yêu thích trải nghiệm đặt món! Hẹn sớm gặp lại bạn..."
                      : "AI Draft: Thank you for dining with us and loving our mobile ordering! We can't wait to welcome you back..."}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 2. STATS STRIP (--od-bg border-y)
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
       * 3. 5 CORE REPUTATION CAPABILITIES (--od-bg + --od-surface cards)
       * ===================================================================== */}
      <section id="capabilities" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="max-w-[740px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "BỘ CÔNG CỤ QUẢN LÝ UY TÍN" : "REPUTATION TOOLKIT"}
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
              {isVi
                ? "Kiểm soát mọi đánh giá trên toàn chuỗi chỉ trong vài phút mỗi ngày."
                : "Monitor, respond, and grow your rating in minutes a day."}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              const isFullWidth = idx === capabilities.length - 1;
              return (
                <div
                  key={cap.num}
                  className={`rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-7 sm:p-8 ${
                    isFullWidth ? "lg:col-span-2" : ""
                  }`}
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
                  <p className="mt-2.5 max-w-[780px] text-[15px] leading-[1.6] text-[var(--od-text-muted)]">
                    {cap.body}
                  </p>

                  <ul
                    className={`mt-5 grid grid-cols-1 gap-2.5 ${
                      isFullWidth ? "md:grid-cols-3" : ""
                    }`}
                  >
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
       * 4. INTERACTIVE AI REVIEW RESPONSE PREVIEW (#ai-reply-demo)
       * ===================================================================== */}
      <section
        id="ai-reply-demo"
        className="scroll-mt-24 bg-[var(--od-surface)] border-y border-[var(--od-border-soft)] py-16 sm:py-20"
      >
        <Container>
          <div className="max-w-[720px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "TRẢI NGHIỆM TRỢ LÝ AI PHẢN HỒI" : "INTERACTIVE AI RESPONSE PREVIEW"}
            </p>
            <h2 className="mt-2.5 text-[30px] sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.12] text-[var(--od-text)]">
              {isVi
                ? "Xem cách AI tự động soạn câu trả lời cho từng tình huống."
                : "See how AI crafts tailored replies for every guest scenario."}
            </h2>
          </div>

          {/* Review Scenario Selector Pills */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {sampleReviews.map((item, idx) => (
              <button
                key={item.guest}
                type="button"
                onClick={() => setActiveReviewIdx(idx)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  idx === activeReviewIdx
                    ? "bg-[#D91842] text-white"
                    : "border border-[var(--od-border)] bg-[var(--od-bg)] text-[var(--od-text)] hover:border-[#D91842]"
                }`}
              >
                <span>{item.platform}</span>
                <span className="tnum">· {item.rating}★</span>
              </button>
            ))}
          </div>

          {/* 2-Column Live Preview */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Incoming Guest Review */}
            <div className="rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[15px] font-bold text-[var(--od-text)]">
                    {activeSample.guest}
                  </p>
                  <p className="text-[12.5px] text-[var(--od-text-muted)]">
                    {activeSample.platform} · {activeSample.branch}
                  </p>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-[12px] font-semibold text-white"
                  style={{ backgroundColor: activeSample.sentimentColor }}
                >
                  {isVi ? activeSample.sentimentVi : activeSample.sentimentEn}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-1 text-[#F59E0B]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < activeSample.rating ? "fill-current" : "opacity-25"
                    }`}
                  />
                ))}
              </div>

              <p className="mt-4 text-[16px] leading-[1.6] text-[var(--od-text)]">
                “{isVi ? activeSample.commentVi : activeSample.commentEn}”
              </p>
            </div>

            {/* AI Drafted Response */}
            <div className="rounded-[18px] border border-[#D91842]/30 bg-[var(--od-bg)] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#D91842]">
                    <Sparkles className="h-4 w-4" />
                    {isVi ? `Phản hồi gợi ý bởi ${BRAND} AI` : `Suggested by ${BRAND} AI`}
                  </span>
                  <span className="text-[12px] font-medium text-[var(--od-text-muted)]">
                    {isVi ? "Soạn trong 0,8 giây" : "Drafted in 0.8s"}
                  </span>
                </div>

                <p className="mt-4 text-[15.5px] leading-[1.65] text-[var(--od-text)]">
                  {isVi ? activeSample.aiReplyVi : activeSample.aiReplyEn}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--od-border-soft)] pt-4 text-[12.5px] text-[var(--od-text-muted)]">
                <span>
                  {isVi ? "Duyệt & đăng trực tiếp lên" : "Approve & publish directly to"}{" "}
                  <strong className="text-[var(--od-text)]">{activeSample.platform}</strong>
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#5E9B2E]">
                  <CheckCircle2 className="h-4 w-4" />
                  {isVi ? "Sẵn sàng gửi" : "Ready to send"}
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 5. EMBEDDED DEMO CTA FORM (#demo-form, --od-bg + --od-surface)
       * ===================================================================== */}
      <section id="demo-form" className="scroll-mt-24 py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:pt-2">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
                {isVi ? "NÂNG HẠNG UY TÍN NHÀ HÀNG" : "ELEVATE YOUR REPUTATION"}
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[44px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
                {isVi
                  ? "Biến uy tín thương hiệu thành lợi thế cạnh tranh bền vững."
                  : "Turn guest sentiment into your strongest growth channel."}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[var(--od-text-muted)]">
                {isVi
                  ? "Xem trực tiếp hộp thư đánh giá hợp nhất, trợ lý AI soạn phản hồi và báo cáo cảm xúc theo từng chi nhánh."
                  : "Walk through our unified review inbox, AI response engine, and location sentiment analytics live."}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-8">
                <h3 className="text-[24px] font-bold text-[var(--od-text)]">
                  {isVi ? "Đặt lịch demo Quản lý Đánh giá" : "Schedule a Reputation Demo"}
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
                          {isVi ? "Tên thương hiệu / Chuỗi *" : "Restaurant Brand *"}
                        </label>
                        <input
                          type="text"
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder={isVi ? "Phở House Vietnam" : "Emporium Kitchen"}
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
                        {isVi ? "Nhu cầu quản lý đánh giá" : "What would you like to improve?"}
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          isVi
                            ? "Ví dụ: Gom đánh giá Google/GrabFood, AI tự trả lời, tăng sao Google Maps..."
                            : "e.g., Unified inbox, AI review replies, automated Google review requests..."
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
                      <span>{isVi ? "Đặt lịch demo ngay" : "Schedule your demo"}</span>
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
