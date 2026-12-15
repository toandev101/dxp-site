"use client";

import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Calendar,
  Check,
  CheckCircle2,
  Database,
  Filter,
  Loader2,
  Megaphone,
  Send,
  Sparkles,
  TrendingUp,
  UserCheck,
  Zap,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";

const BRAND = siteConfig.name;

export function CdpMarketingView() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  const [activeSegIdx, setActiveSegIdx] = useState(0);

  // Demo form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [locations, setLocations] = useState("10-50");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);

  const cdpCapabilities = [
    {
      num: "01",
      icon: UserCheck,
      title: isVi
        ? "Hồ sơ thực khách 360° hợp nhất đa kênh"
        : "Unified 360° Guest Profiles",
      body: isVi
        ? "Xóa bỏ dữ liệu phân mảnh. Tự động ghép nối lịch sử giao dịch từ POS tại quán, Website, Zalo Mini App, App di động, Kiosk, Thanh toán và Đặt bàn thành một hồ sơ duy nhất."
        : "Eliminate data silos by automatically merging transactional, behavioral, and offline data from POS, online ordering, loyalty, payments, kiosks, and reservations into one clean guest record.",
      bullets: isVi
        ? [
            "Nhận diện cả khách đăng ký lẫn khách vãng lai qua SĐT, Zalo ID và thẻ thanh toán",
            "Lưu trọn món yêu thích, khung giờ hay ăn, chi nhánh quen và tổng chi tiêu",
            "Cập nhật thời gian thực ngay khi đơn hàng vừa chốt tại quầy hay online",
          ]
        : [
            "Resolves identities across phone numbers, Zalo ID, emails, and payment tokens",
            "Tracks favorite dishes, preferred branches, dayparts, and lifetime spend",
            "Updates in real time the moment an in-store or digital transaction completes",
          ],
    },
    {
      num: "02",
      icon: BrainCircuit,
      title: isVi
        ? "Dự báo Giá trị vòng đời (GLV) & Nguy cơ rời bỏ"
        : "Predictive Lifetime Value & Churn Risk",
      body: isVi
        ? "Mô hình học máy chuyên biệt cho F&B dự báo Giá trị vòng đời thực khách (GLV), nhận diện sớm khách quen giảm tần suất và đo lường chính xác yếu tố giữ chân khách."
        : "Machine-learning models built for hospitality forecast Guest Lifetime Value (GLV), flag at-risk regulars before they lapse, and uncover what drives repeat visits.",
      bullets: isVi
        ? [
            "Chấm điểm tự động từng khách hàng theo GLV & xác suất quay lại",
            "Cảnh báo sớm nhóm khách VIP đã quá chu kỳ đặt món quen thuộc",
            "Theo dõi tỷ lệ thu hút khách mới và giữ chân theo từng chi nhánh",
          ]
        : [
            "Automatically scores every guest on Predicted GLV and visit cadence",
            "Proactively flags high-value regulars slipping past their normal reorder cycle",
            "Tracks acquisition, retention, and frequency cohorts per restaurant unit",
          ],
    },
    {
      num: "03",
      icon: Filter,
      title: isVi
        ? "Phân tệp khách hàng siêu chi tiết theo hành vi"
        : "Hyper-Granular Behavioral Segmentation",
      body: isVi
        ? "Tạo tệp khách hàng động dựa trên đúng món họ từng gọi, chế độ ăn, tần suất ghé quán, kênh đặt yêu thích hay cảm xúc đánh giá thay vì chỉ lọc nhân khẩu học cơ bản."
        : "Build dynamic audience segments using real dish order history, dietary preferences, visit frequency, channel usage, and review sentiment.",
      bullets: isVi
        ? [
            "Tệp tự động cập nhật liên tục khi khách phát sinh đơn hàng mới",
            "Lọc sâu tới từng món ăn, topping, chi nhánh và khung giờ trưa/tối",
            "Tích hợp sẵn các mẫu tệp RFM chuẩn ngành F&B để chạy ngay",
          ]
        : [
            "Dynamic audiences refresh automatically as new orders flow in",
            "Filter down to specific menu items, modifiers, locations, and dayparts",
            "Pre-built restaurant RFM templates ready to launch in one click",
          ],
    },
    {
      num: "04",
      icon: Database,
      title: isVi
        ? "Sở hữu 100% dữ liệu First-Party & đồng bộ mở"
        : "100% Owned First-Party Data & Open Sync",
      body: isVi
        ? "Mọi thông tin khách hàng đều thuộc toàn quyền sở hữu của thương hiệu, sẵn sàng đồng bộ hai chiều với CRM, ví Loyalty, Meta/Google Ads và kho dữ liệu BI qua API/Webhooks."
        : "Every guest record belongs exclusively to your brand—ready to sync bi-directionally with Loyalty wallets, Meta/Google Ads, and enterprise BI via API and Webhooks.",
      bullets: isVi
        ? [
            "Chấm dứt phụ thuộc vào dữ liệu đóng của sàn giao đồ ăn trung gian",
            "Tự động đẩy tập đối tượng (Custom Audiences) sang Meta & Google Ads",
            "Phân quyền truy cập dữ liệu theo Trụ sở, Khu vực và Cửa hàng",
          ]
        : [
            "Stop renting your own guests from third-party delivery marketplaces",
            "Sync high-LTV lookalike audiences straight to Meta & Google Ads",
            "Enterprise RBAC permissions across HQ, regional, and store teams",
          ],
    },
  ];

  const marketingCapabilities = [
    {
      num: "01",
      icon: Sparkles,
      title: isVi
        ? "AI tự động soạn lịch chiến dịch cả tháng"
        : "AI-Generated Monthly Marketing Calendar",
      body: isVi
        ? "Rút ngắn thời gian làm nội dung từ nhiều ngày xuống còn vài phút. AI tự quét thực đơn sống, món bán chạy, đánh giá 5 sao và các ngày lễ sắp tới để soạn trọn bộ nội dung Email, Zalo ZNS, SMS và bài đăng mạng xã hội."
        : "Cut campaign creation from days to minutes. AI scans your live menu, top-reviewed dishes, and upcoming holidays to draft a full month of cohesive emails, texts, and social posts.",
      bullets: isVi
        ? [
            "Gợi ý sẵn tiêu đề, nội dung, hình ảnh món ăn và nút đặt hàng trực tiếp",
            "Duyệt, chỉnh sửa và lên lịch toàn bộ chiến dịch tháng chỉ trong vài cú click",
            "Tự đề xuất khung ngày/giờ gửi tối ưu dựa trên lịch sử mở và chốt đơn",
          ]
        : [
            "Context-aware copy and dish imagery tailored to your brand voice",
            "Review, tweak, and approve an entire month of campaigns in clicks",
            "Recommends optimal send days and times based on past conversion data",
          ],
    },
    {
      num: "02",
      icon: Megaphone,
      title: isVi
        ? "Chiến dịch đa kênh đồng bộ (ZNS · Email · SMS · Push · Social)"
        : "Cohesive Omnichannel Campaigns",
      body: isVi
        ? "Triển khai đồng thời thông điệp ra mắt món mới, ưu đãi giờ thấp điểm hay sự kiện lễ hội trên Zalo ZNS, Push Notification, Email, SMS và mạng xã hội từ một màn hình duy nhất."
        : "Launch coordinated promotions for new dishes, off-peak specials, and seasonal events across Email, SMS, Zalo ZNS, Push notifications, and social media from one workspace.",
      bullets: isVi
        ? [
            "Mỗi thông điệp gắn sẵn link mở thẳng thực đơn đặt hàng 0% hoa hồng",
            "Phối hợp nhịp nhàng giữa kênh miễn phí (Push/Email) và tỷ lệ mở cao (ZNS/SMS)",
            "Đồng nhất nhận diện thương hiệu trên mọi điểm chạm khách hàng",
          ]
        : [
            "Every message deep-links directly to commission-free online ordering",
            "Orchestrate zero-cost Push/Email alongside high-open SMS/ZNS",
            "Keep visuals, offers, and voice consistent across every channel",
          ],
    },
    {
      num: "03",
      icon: Zap,
      title: isVi
        ? "Kịch bản tự động theo vòng đời thực khách (Lifecycle Triggers)"
        : "Always-On Lifecycle Automation",
      body: isVi
        ? "Thiết lập một lần và để hệ thống tự động chăm sóc khách 24/7 dựa trên đúng hành động thực tế: chào mừng khách mới, nhắc giỏ hàng bỏ quên, tặng quà sinh nhật và kéo khách lâu ngày chưa đặt lại."
        : "Set it once and nurture guests 24/7 based on real-time triggers: welcome series, abandoned cart recovery, birthday perks, VIP upgrades, and lapsed-guest win-backs.",
      bullets: isVi
        ? [
            "Tự động gửi ưu đãi thắng lại khách (win-back) ngay khi vượt chu kỳ đặt",
            "Chúc mừng sinh nhật kèm voucher tự nạp vào ví thành viên Zalo/App",
            "Chuyển đổi khách mới tại bàn (QR/Kiosk) thành khách đặt giao hàng định kỳ",
          ]
        : [
            "Automatic win-back offers the moment a regular misses their cadence",
            "Birthday rewards auto-loaded into their Loyalty wallet",
            "Convert first-time dine-in QR/Kiosk guests into repeat delivery regulars",
          ],
    },
    {
      num: "04",
      icon: BarChart3,
      title: isVi
        ? "Ưu đãi thông minh & Đo lường ROI khép kín"
        : "Smart Offers & Closed-Loop Revenue Attribution",
      body: isVi
        ? "Không còn chạy marketing theo cảm tính. Tạo mã ưu đãi cá nhân hóa có điều kiện để bảo vệ biên lợi nhuận, đồng thời đo chính xác mỗi tin nhắn mang về bao nhiêu đơn hàng và doanh thu thực."
        : "Stop guessing what works. Launch targeted, margin-safe offers and track exact opens, clicks, redemptions, and real POS + online revenue generated by every campaign.",
      bullets: isVi
        ? [
            "Gợi ý chạy lại các ưu đãi từng đạt tỷ lệ chuyển đổi cao nhất",
            "Giới hạn đối tượng, khung giờ áp dụng và giá trị đơn tối thiểu",
            "Báo cáo doanh thu thực tế thu về trên từng kênh và từng chi nhánh",
          ]
        : [
            "AI recommends re-running top-performing historical promotions",
            "Control minimum spend, daypart validity, and single-use redemptions",
            "Attribute every dollar of incremental sales back to the exact campaign",
          ],
    },
  ];

  const segments = [
    {
      nameVi: "VIP có nguy cơ rời bỏ",
      nameEn: "At-Risk VIP Regulars",
      count: "1,420",
      liftVi: "+185 tr ₫ doanh thu thu hồi dự kiến",
      liftEn: "+$28.4K projected win-back revenue",
      rulesVi: [
        "Tổng chi tiêu 90 ngày > 2.500.000 ₫",
        "Chưa đặt lại trong 21 ngày gần nhất",
        "Đánh giá đơn gần nhất ≥ 4 sao",
      ],
      rulesEn: [
        "90-day spend > $250 across all channels",
        "No order placed in the last 21 days",
        "Last order rating ≥ 4 stars",
      ],
      actionVi:
        "AI tự động gửi tin Zalo ZNS + Push kèm voucher 50.000 ₫ cho món Cơm cá hồi nướng yêu thích của khách (hạn 7 ngày) và đo tỷ lệ đặt lại tự động.",
      actionEn:
        "AI auto-triggers personalized Push + Email with a $10 reward valid on their favorite Grilled Salmon Bowl (7-day expiry) with closed-loop ROI tracking.",
    },
    {
      nameVi: "Đặt trưa văn phòng (Thứ 2 – Thứ 6)",
      nameEn: "Weekday Office Lunch Crowd",
      count: "4,860",
      liftVi: "+24% giá trị đơn trung bình",
      liftEn: "+24% average check lift",
      rulesVi: [
        "Đặt đơn trong khung giờ 11:00 – 13:30 (T2 – T6)",
        "Kênh đặt: Website hoặc Zalo Mini App",
        "Chưa từng đặt Combo nhóm ≥ 3 suất",
      ],
      rulesEn: [
        "Orders between 11:00 AM – 1:30 PM (Mon – Fri)",
        "Channel: Website or Zalo Mini App",
        "Has not yet tried Group Lunch Combos",
      ],
      actionVi:
        "Tự động lên lịch gửi lúc 10:15 sáng Thứ 4 giới thiệu Combo Trưa Văn Phòng giảm 15% kèm miễn phí giao hàng cho nhóm từ 4 người.",
      actionEn:
        "Auto-scheduled Wednesday 10:15 AM campaign introducing 15% off Office Lunch Bundles with free delivery for groups of 4+.",
    },
    {
      nameVi: "Khách mới quét QR tại bàn",
      nameEn: "First-Time Dine-In QR Guests",
      count: "3,190",
      liftVi: "38% chuyển đổi sang đơn giao hàng",
      liftEn: "38% converted to direct delivery",
      rulesVi: [
        "Đơn đầu tiên phát sinh qua mã QR tại bàn hoặc Kiosk",
        "Đã quan tâm Zalo OA hoặc để lại SĐT tích điểm",
        "Chưa có đơn giao hàng trực tuyến nào",
      ],
      rulesEn: [
        "First transaction via table QR or in-store Kiosk",
        "Opted into Loyalty / Zalo OA with phone number",
        "Zero online delivery orders so far",
      ],
      actionVi:
        "Sau 3 ngày tự động kích hoạt chuỗi Welcome: gửi ưu đãi miễn phí giao hàng cho đơn đặt trực tiếp đầu tiên trên Zalo Mini App / Website.",
      actionEn:
        "Wait 3 days, then auto-fire a Welcome trigger delivering Free Delivery on their first direct online order via Web or Mobile App.",
    },
  ];

  const monthlyCalendar = [
    {
      week: isVi ? "Tuần 1" : "Week 1",
      channel: "Email + Social",
      title: isVi ? "Ra mắt món mới theo mùa" : "Seasonal Dish Launch",
      status: isVi ? "AI đã soạn · Chờ duyệt" : "AI Drafted · Ready",
    },
    {
      week: isVi ? "Tuần 2" : "Week 2",
      channel: "Zalo ZNS + Push",
      title: isVi ? "Ưu đãi giờ trưa văn phòng" : "Weekday Lunch Booster",
      status: isVi ? "Đã duyệt · Tự động gửi" : "Approved · Scheduled",
    },
    {
      week: isVi ? "Tuần 3" : "Week 3",
      channel: "SMS + Loyalty",
      title: isVi ? "Win-back khách VIP 21 ngày" : "21-Day VIP Win-Back",
      status: isVi ? "Đang chạy tự động 24/7" : "Always-On Trigger",
    },
    {
      week: isVi ? "Tuần 4" : "Week 4",
      channel: "Email + ZNS + Ads",
      title: isVi ? "Combo gia đình cuối tuần" : "Weekend Family Bundle",
      status: isVi ? "Gợi ý từ chiến dịch ROI cao" : "AI Top-ROI Pick",
    },
  ];

  const activeSeg = segments[activeSegIdx];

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
          source: "platform_cdp_marketing_automation",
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
       * 1. HERO (Bold OPERO Red Band — Unified CDP + Marketing Automation)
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
                  ? `${BRAND} CDP & MARKETING AUTOMATION`
                  : `${BRAND} CDP & MARKETING AUTOMATION`}
              </p>

              <h1 className="mt-4 text-[38px] sm:text-[50px] lg:text-[56px] font-bold tracking-[-0.025em] leading-[1.06] text-white">
                {isVi
                  ? "Hiểu từng thực khách. Tự động hóa mọi chiến dịch tăng đơn."
                  : "Know every guest. Automate every revenue-driving campaign."}
              </h1>

              <p className="mt-5 max-w-[540px] text-[17.5px] sm:text-[19px] leading-[1.55] text-white/90">
                {isVi
                  ? "Hợp nhất dữ liệu khách hàng 360° (CDP/GDP) từ POS và +6 kênh đặt hàng, kết hợp AI Marketing Automation tự động soạn lịch chiến dịch Zalo ZNS, Email, SMS, Push và Social giúp kéo khách quay lại bền vững."
                  : "Unify 360° guest profiles (CDP/GDP) across POS and digital channels, paired with AI Marketing Automation that drafts and sends targeted Email, SMS, Zalo ZNS, Push, and social campaigns automatically."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#demo-form"
                  className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-white px-7 text-[15.5px] font-semibold text-[#151417] transition-all hover:bg-[#F5F5F6]"
                >
                  <span>{isVi ? "Đặt lịch demo CDP & AI Marketing" : "Request a Demo"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#marketing-automation"
                  className="inline-flex h-[52px] items-center justify-center rounded-full border border-white/40 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {isVi ? "Xem Marketing Automation" : "Explore AI Marketing"}
                </a>
              </div>
            </div>

            {/* Right Visual: Live 360° Guest Profile + Automated AI Campaign Card */}
            <div className="lg:col-span-6">
              <div className="rounded-[20px] bg-[#111013] border border-white/15 p-5 sm:p-6 shadow-[0_24px_60px_rgba(17,16,19,0.38)]">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D91842] text-[14px] font-bold text-white">
                      TV
                    </div>
                    <div>
                      <p className="text-[15px] font-bold text-white">
                        {isVi ? "Nguyễn Thảo Vy" : "Sarah Chen"}
                      </p>
                      <p className="text-[12px] text-white/60">
                        {isVi ? "Hạng Vàng · 24 đơn đa kênh" : "Gold Tier · 24 Omnichannel Orders"}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#5E9B2E]/20 px-3 py-1 text-[11.5px] font-semibold text-[#86C556]">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {isVi ? "GLV: 8,45 tr ₫" : "GLV: $1,420"}
                  </span>
                </div>

                {/* Predictive Metrics */}
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-[12px] bg-[#1B1A1F] border border-white/10 p-3">
                    <p className="text-[10.5px] uppercase tracking-wider text-white/55">
                      {isVi ? "Chi tiêu TB" : "Avg. Check"}
                    </p>
                    <p className="tnum mt-1 text-[16px] font-bold text-white">
                      {isVi ? "352.000 ₫" : "$42.50"}
                    </p>
                  </div>
                  <div className="rounded-[12px] bg-[#1B1A1F] border border-white/10 p-3">
                    <p className="text-[10.5px] uppercase tracking-wider text-white/55">
                      {isVi ? "Chu kỳ đặt" : "Cadence"}
                    </p>
                    <p className="tnum mt-1 text-[16px] font-bold text-[#F9D0D8]">
                      {isVi ? "9 ngày" : "9 days"}
                    </p>
                  </div>
                  <div className="rounded-[12px] bg-[#1B1A1F] border border-white/10 p-3">
                    <p className="text-[10.5px] uppercase tracking-wider text-white/55">
                      {isVi ? "Tỷ lệ mở" : "Open Rate"}
                    </p>
                    <p className="tnum mt-1 text-[16px] font-bold text-[#86C556]">68%</p>
                  </div>
                </div>

                {/* Auto-Triggered AI Marketing Action */}
                <div className="mt-4 rounded-[12px] border border-[#D91842]/40 bg-[#D91842]/12 p-3.5">
                  <div className="flex items-center justify-between gap-2 text-[11.5px]">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#F9D0D8]">
                      <Sparkles className="h-3.5 w-3.5" />
                      {isVi ? "AI Marketing · Kịch bản tự động" : "AI Marketing · Auto-Triggered"}
                    </span>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10.5px] font-semibold text-white">
                      Zalo ZNS + Push
                    </span>
                  </div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-white/90">
                    {isVi
                      ? "Tự động gửi voucher 50.000 ₫ cho món Cơm cá hồi nướng vào 10:30 Thứ 5 — đúng khung giờ Thảo Vy thường đặt trưa."
                      : "Auto-sending a $10 offer for Grilled Salmon Bowl at Thu 10:30 AM—matching Sarah's exact lunch ordering window."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 2. 4 CORE METRICS STRIP
       * ===================================================================== */}
      <section className="bg-[var(--od-surface)] border-b border-[var(--od-border-soft)] py-10 sm:py-12">
        <Container>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              {
                stat: "360°",
                label: isVi ? "Hồ sơ thực khách hợp nhất POS & Online" : "Unified POS & Digital Guest Profiles",
              },
              {
                stat: "10x",
                label: isVi ? "Nhanh hơn nhờ AI soạn sẵn chiến dịch tháng" : "Faster Monthly Campaign Creation with AI",
              },
              {
                stat: "+34%",
                label: isVi ? "Tăng tần suất khách quay lại đặt trực tiếp" : "Higher Direct Repeat Order Frequency",
              },
              {
                stat: "100%",
                label: isVi ? "Đo lường doanh thu thực từng chiến dịch (ROI)" : "Closed-Loop Campaign Revenue Attribution",
              },
            ].map((item) => (
              <div key={item.label} className="text-left lg:text-center">
                <p className="tnum text-[30px] sm:text-[34px] font-bold tracking-tight text-[#D91842] leading-none">
                  {item.stat}
                </p>
                <p className="mt-2 text-[13px] font-medium text-[var(--od-text-muted)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 3. PART 1 — GUEST DATA PLATFORM (CDP / GDP)
       * ===================================================================== */}
      <section id="cdp" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="max-w-[760px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "PHẦN 1 · NỀN TẢNG DỮ LIỆU KHÁCH HÀNG (CDP / GDP)" : "PART 1 · GUEST DATA PLATFORM (CDP / GDP)"}
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
              {isVi
                ? "Hợp nhất dữ liệu từ mọi điểm chạm để hiểu sâu từng thực khách."
                : "Unify every guest signal into one intelligent data foundation."}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {cdpCapabilities.map((cap) => {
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
       * 4. PART 2 — AI MARKETING AUTOMATION SUITE (Popmenu Restaurant Marketing)
       * ===================================================================== */}
      <section
        id="marketing-automation"
        className="scroll-mt-24 bg-[var(--od-surface)] border-y border-[var(--od-border-soft)] py-16 sm:py-20 lg:py-24"
      >
        <Container>
          <div className="max-w-[780px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "PHẦN 2 · MARKETING AUTOMATION & AI MARKETING" : "PART 2 · AI MARKETING AUTOMATION"}
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
              {isVi
                ? "Tự động soạn nội dung, lên lịch và kích hoạt chiến dịch kéo đơn 24/7."
                : "Automate a full month of emails, texts, social posts, and smart offers in minutes."}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[var(--od-text-muted)]">
              {isVi
                ? "Không cần đội ngũ marketing đông người. OPERO biến dữ liệu thực đơn, đánh giá và lịch sử đơn từ CDP thành các chiến dịch đa kênh tự chạy liên tục — bạn chỉ cần xem và duyệt."
                : "Turn your live menu, guest reviews, and CDP order history into automated multi-channel campaigns—reviewed and approved in just a few clicks."}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {marketingCapabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.num}
                  className="rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-7 sm:p-8"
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

          {/* 4-Week Automated AI Content Calendar Strip */}
          <div className="mt-12 rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[var(--od-border-soft)]">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-5 w-5 text-[#D91842]" />
                <h3 className="text-[18px] font-bold text-[var(--od-text)]">
                  {isVi
                    ? "Lịch chiến dịch tự động do AI gợi ý sẵn mỗi tháng"
                    : "Pre-Mapped Monthly AI Content Calendar"}
                </h3>
              </div>
              <span className="rounded-full bg-[var(--success-bg)] px-3 py-1 text-[12px] font-semibold text-[var(--success)]">
                {isVi ? "Duyệt & chạy trong 1 chạm" : "1-Click Approval Workflow"}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {monthlyCalendar.map((item) => (
                <div
                  key={item.week}
                  className="rounded-[14px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-4"
                >
                  <div className="flex items-center justify-between text-[11.5px]">
                    <span className="font-bold text-[#D91842]">{item.week}</span>
                    <span className="font-medium text-[var(--od-text-muted)]">{item.channel}</span>
                  </div>
                  <p className="mt-2 text-[15px] font-bold text-[var(--od-text)]">{item.title}</p>
                  <p className="mt-2 text-[12px] font-semibold text-[#5E9B2E]">{item.status}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 5. INTERACTIVE SEGMENT + AUTO-CAMPAIGN EXPLORER (#profile-preview)
       * ===================================================================== */}
      <section id="profile-preview" className="scroll-mt-24 py-16 sm:py-20">
        <Container>
          <div className="max-w-[720px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "PHÂN TỆP CDP → KÍCH HOẠT TỰ ĐỘNG" : "CDP SEGMENTS → AUTO ACTIVATION"}
            </p>
            <h2 className="mt-2.5 text-[30px] sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.12] text-[var(--od-text)]">
              {isVi
                ? "Xem cách dữ liệu CDP kích hoạt chiến dịch kéo đơn tự động."
                : "See how CDP segments trigger automated campaigns that drive orders."}
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {segments.map((seg, idx) => (
              <button
                key={seg.nameEn}
                type="button"
                onClick={() => setActiveSegIdx(idx)}
                className={`rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  idx === activeSegIdx
                    ? "bg-[#D91842] text-white"
                    : "border border-[var(--od-border)] bg-[var(--od-surface)] text-[var(--od-text)] hover:border-[#D91842]"
                }`}
              >
                {isVi ? seg.nameVi : seg.nameEn}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Rules Card */}
            <div className="lg:col-span-6 rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--od-text-muted)]">
                  {isVi ? "Điều kiện lọc tự động (CDP)" : "Dynamic CDP Rules"}
                </span>
                <span className="tnum rounded-full bg-[var(--brand-red-50)] px-3 py-1 text-[12px] font-bold text-[#D91842]">
                  {activeSeg.count} {isVi ? "thực khách" : "guests"}
                </span>
              </div>

              <ul className="mt-4 space-y-3">
                {(isVi ? activeSeg.rulesVi : activeSeg.rulesEn).map((rule) => (
                  <li
                    key={rule}
                    className="flex items-start gap-2.5 rounded-[10px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] px-4 py-3 text-[14px] font-medium text-[var(--od-text)]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5E9B2E] stroke-[2.5]" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Activation Card */}
            <div className="lg:col-span-6 rounded-[18px] border border-[#D91842]/30 bg-[var(--od-surface)] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#D91842]">
                    <Send className="h-4 w-4" />
                    {isVi ? "Kịch bản Marketing Automation" : "Automated Marketing Flow"}
                  </span>
                  <span className="tnum rounded-full bg-[var(--success-bg)] px-3 py-1 text-[12px] font-semibold text-[var(--success)]">
                    {isVi ? activeSeg.liftVi : activeSeg.liftEn}
                  </span>
                </div>

                <p className="mt-4 text-[15.5px] leading-[1.65] text-[var(--od-text)]">
                  {isVi ? activeSeg.actionVi : activeSeg.actionEn}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--od-border-soft)] pt-4 text-[12px] font-semibold text-[var(--od-text-muted)]">
                <span>{isVi ? "Kênh kích hoạt:" : "Channels:"}</span>
                {["Zalo ZNS", "Email", "SMS", "Mobile Push", "Social", "Meta Ads"].map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-[var(--od-border-soft)] bg-[var(--od-bg)] px-2.5 py-0.5 text-[var(--od-text)]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-[14px] text-[var(--od-text-muted)]">
            <span>{isVi ? "Kết nối đồng bộ cùng:" : "Works seamlessly with:"}</span>
            <Link href="/platform/ordering" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "+6 Kênh đặt hàng" : "6+ Ordering Channels"}
            </Link>
            <span>·</span>
            <Link href="/platform/reputation-management" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "Quản lý đánh giá" : "Reputation Management"}
            </Link>
            <span>·</span>
            <Link href="/platform/seo-aeo-geo" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "SEO, AEO & GEO" : "SEO, AEO & GEO"}
            </Link>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 6. EMBEDDED DEMO CTA FORM (#demo-form)
       * ===================================================================== */}
      <section id="demo-form" className="scroll-mt-24 bg-[#1B1A1F] py-20 sm:py-24 text-white">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:pt-2">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#F9D0D8]">
                {isVi ? `${BRAND} CDP & MARKETING AUTOMATION` : `${BRAND} CDP & MARKETING AUTOMATION`}
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[44px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                {isVi
                  ? "Biến dữ liệu thực khách thành cỗ máy kéo đơn tự động."
                  : "Turn guest data into an always-on repeat revenue engine."}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[#D4D3D8]">
                {isVi
                  ? "Xem trực tiếp cách OPERO hợp nhất hồ sơ 360°, phân tệp tự động và để AI lên lịch chiến dịch Zalo ZNS, Email, SMS, Social cho thương hiệu của bạn."
                  : "See live how OPERO unifies 360° guest profiles, builds dynamic segments, and lets AI automate your monthly multi-channel marketing."}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[16px] bg-white p-6 sm:p-8 text-[#151417] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                <h3 className="text-[24px] font-bold text-[#151417]">
                  {isVi ? "Đặt lịch demo CDP & Marketing Automation" : "Request a CDP & Marketing Demo"}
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
                        : `Reference ID: ${requestId}. Our team will contact you within 1 business day.`}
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

                    <div>
                      <label className="mb-1.5 block text-[13px] font-medium text-[#3A393F]">
                        {isVi ? "Mục tiêu dữ liệu & marketing" : "Data & marketing goals"}
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          isVi
                            ? "Ví dụ: Gom dữ liệu POS + Zalo Mini App, AI tự soạn chiến dịch tháng, kịch bản kéo khách VIP..."
                            : "e.g., Unify POS + digital guest profiles, AI monthly campaigns, automated win-back triggers..."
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
