"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Globe,
  Headphones,
  Layers,
  Loader2,
  MessageCircle,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";

const BRAND = siteConfig.name;

type ChannelItem = {
  id: string;
  num: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeVi: string;
  badgeEn: string;
  nameVi: string;
  nameEn: string;
  taglineVi: string;
  taglineEn: string;
  descVi: string;
  descEn: string;
  metricVi: string;
  metricEn: string;
  href: string;
  highlightsVi: string[];
  highlightsEn: string[];
  bestForVi: string;
  bestForEn: string;
  paymentVi: string;
  paymentEn: string;
  launchVi: string;
  launchEn: string;
  preview: {
    headerVi: string;
    headerEn: string;
    statusVi: string;
    statusEn: string;
    rowsVi: { label: string; value: string }[];
    rowsEn: { label: string; value: string }[];
    footerVi: string;
    footerEn: string;
  };
};

const CHANNELS: ChannelItem[] = [
  {
    id: "restaurant-website",
    num: "01",
    icon: Globe,
    badgeVi: "Web & PWA",
    badgeEn: "Web & PWA",
    nameVi: "Website Đặt Hàng Nhà Hàng",
    nameEn: "Restaurant Ordering Website",
    taglineVi: "Gian hàng trực tuyến trên chính tên miền của bạn — 0% hoa hồng.",
    taglineEn: "Branded online storefront on your own domain — 0% commission.",
    descVi:
      "Website đặt món tốc độ cao, chuẩn SEO & Google Ordering, hỗ trợ đặt giao ngay, mang về, đặt bàn, đặt tiệc số lượng lớn và nhúng widget đặt món ngay trên trang sẵn có.",
    descEn:
      "Blazing-fast, SEO-ready ordering website supporting delivery, pickup, dine-in QR, catering pre-orders, Order with Google, and embeddable menu widgets.",
    metricVi: "0% hoa hồng · Chuẩn SEO",
    metricEn: "0% commission · SEO-ready",
    href: "/platform/restaurant-website",
    highlightsVi: [
      "Tên miền riêng, chứng chỉ SSL & tối ưu ảnh WebP tải tức thì",
      "Thanh toán 1 màn hình: VietQR, thẻ quốc tế, Apple Pay, Google Pay, COD",
      "Đặt ngay không cần tạo tài khoản hoặc đặt lại 1 chạm từ lịch sử",
      "Tích hợp gợi ý bán kèm (upsell), mã giảm giá & theo dõi đơn trực tiếp",
    ],
    highlightsEn: [
      "Custom domain, SSL & WebP-optimized menus built for fast conversion",
      "Single-screen checkout with cards, Apple Pay, Google Pay, VietQR & COD",
      "Guest checkout or 1-tap reorder with saved addresses & cards",
      "Smart upsells, promo codes, and real-time order tracking link",
    ],
    bestForVi: "Khách tìm trên Google, mạng xã hội, đặt tiệc văn phòng",
    bestForEn: "Google search, social traffic & corporate catering",
    paymentVi: "VietQR, Thẻ, Apple/Google Pay, COD",
    paymentEn: "Cards, Apple/Google Pay, VietQR, COD",
    launchVi: "3 – 5 ngày",
    launchEn: "3 – 5 days",
    preview: {
      headerVi: "order.thuonghieuban.vn",
      headerEn: "order.yourbrand.com",
      statusVi: "Đang mở · 0% phí sàn",
      statusEn: "Live · 0% fee",
      rowsVi: [
        { label: "Hình thức", value: "Giao hàng · Mang về · Tại bàn" },
        { label: "Tỷ lệ chốt đơn", value: "+32% nhờ thanh toán 1 màn hình" },
        { label: "SEO & Google", value: "Đồng bộ Google Business Profile" },
      ],
      rowsEn: [
        { label: "Fulfillment", value: "Delivery · Pickup · Curbside" },
        { label: "Conversion", value: "+32% single-screen checkout" },
        { label: "Discovery", value: "Order with Google synced" },
      ],
      footerVi: "Đẩy đơn thẳng vào POS & Bếp",
      footerEn: "Direct POS & KDS injection",
    },
  },
  {
    id: "restaurant-zalo-mini-app",
    num: "02",
    icon: MessageCircle,
    badgeVi: "Phổ biến nhất VN",
    badgeEn: "Vietnam Favorite",
    nameVi: "Zalo Mini App Nhà Hàng",
    nameEn: "Restaurant Zalo Mini App",
    taglineVi: "Đặt món & tích điểm ngay trong Zalo — không cần tải app.",
    taglineEn: "Order & earn loyalty natively inside Zalo — zero app downloads.",
    descVi:
      "Ứng dụng đặt món mang thương hiệu riêng chạy trực tiếp trong hệ sinh thái Zalo. Định danh 1 chạm qua số điện thoại Zalo, thanh toán ZaloPay/VietQR và tự động gửi thông báo trạng thái đơn qua ZNS.",
    descEn:
      "Your branded Mini App running inside Zalo with 1-tap Zalo phone login, native ZaloPay & VietQR checkout, automatic ZNS order alerts, and digital membership cards.",
    metricVi: "0 bước tải app · ZNS tự động",
    metricEn: "Zero download · Auto ZNS",
    href: "/platform/restaurant-zalo-mini-app",
    highlightsVi: [
      "Mở tức thì từ Zalo OA, mã QR tại bàn hoặc link chia sẻ trong nhóm chat",
      "Đăng nhập 1 chạm qua Zalo ID & tự động tìm chi nhánh gần nhất bằng GPS",
      "Thanh toán ZaloPay & VietQR ngay trong app, tự động cộng điểm thành viên",
      "Gửi tin ZNS cập nhật tiến độ bếp, giao hàng & chiến dịch săn voucher",
    ],
    highlightsEn: [
      "Instant launch from Zalo OA, table QR codes, or group chat shares",
      "1-tap Zalo phone auth & GPS nearest-store detection",
      "In-app ZaloPay & VietQR checkout with automatic loyalty points",
      "Automated ZNS order updates, OA chat support & voucher gamification",
    ],
    bestForVi: "Tệp khách quen tại Việt Nam, gọi món QR tại bàn, chăm sóc ZNS",
    bestForEn: "High-frequency Vietnam diners, table QR & ZNS retention",
    paymentVi: "ZaloPay SDK, VietQR, Thẻ nội địa",
    paymentEn: "ZaloPay SDK, VietQR, Local ATM",
    launchVi: "5 – 7 ngày",
    launchEn: "5 – 7 days",
    preview: {
      headerVi: "Zalo Mini App · Thẻ thành viên",
      headerEn: "Zalo Mini App · E-Membership",
      statusVi: "Zalo OA kết nối",
      statusEn: "Zalo OA Linked",
      rowsVi: [
        { label: "Đăng nhập", value: "1 chạm bằng SĐT Zalo" },
        { label: "Thông báo đơn", value: "Tự động qua Zalo ZNS" },
        { label: "Khách quay lại", value: "+38% nhờ tích điểm & voucher" },
      ],
      rowsEn: [
        { label: "Sign-in", value: "1-tap Zalo Phone Auth" },
        { label: "Order Alerts", value: "Automated Zalo ZNS" },
        { label: "Repeat Rate", value: "+38% via loyalty & vouchers" },
      ],
      footerVi: "Đồng bộ giỏ hàng với Web & Mobile App",
      footerEn: "Cart synced with Web & Mobile App",
    },
  },
  {
    id: "restaurant-app",
    num: "03",
    icon: Smartphone,
    badgeVi: "iOS & Android",
    badgeEn: "iOS & Android",
    nameVi: "Ứng Dụng Di Động Thương Hiệu Riêng",
    nameEn: "Branded Mobile App (iOS & Android)",
    taglineVi: "Phát hành trên App Store & Google Play dưới tên thương hiệu của bạn.",
    taglineEn: "Published under your own App Store & Play Store developer accounts.",
    descVi:
      "Ứng dụng native mượt mà dành cho nhóm khách trung thành nhất: thông báo đẩy miễn phí, ví điểm thưởng & thẻ quà tặng, thanh toán sinh trắc học và theo dõi tài xế trực tiếp trên bản đồ.",
    descEn:
      "Native iOS and Android apps built for your highest-value regulars: free push notifications, loyalty wallets, biometric checkout, and live driver map tracking.",
    metricVi: "100% thương hiệu riêng · Push 0đ",
    metricEn: "100% white-label · Free Push",
    href: "/platform/restaurant-app",
    highlightsVi: [
      "Xuất bản dưới tài khoản App Store & Google Play riêng của doanh nghiệp",
      "Gửi Push Notification tự động nhắc ưu đãi giờ thấp điểm với chi phí 0đ",
      "Ví điểm thưởng, phân hạng thành viên VIP, thẻ quà tặng & giới thiệu bạn bè",
      "Đồng bộ giỏ hàng, lịch sử đơn và trạng thái giao hàng thời gian thực",
    ],
    highlightsEn: [
      "Published on your own Apple App Store & Google Play accounts",
      "Zero-cost automated push campaigns to lift off-peak orders",
      "Built-in loyalty wallet, VIP tiers, gift cards & referral links",
      "Real-time cart sync, 1-tap reorder & live GPS delivery map",
    ],
    bestForVi: "Chuỗi F&B cần kênh sở hữu tuyệt đối & nuôi dưỡng khách VIP",
    bestForEn: "Chains building owned mobile habits & VIP loyalty",
    paymentVi: "Apple Pay, Google Pay, Thẻ lưu sẵn",
    paymentEn: "Apple Pay, Google Pay, Saved Cards",
    launchVi: "2 – 3 tuần",
    launchEn: "2 – 3 weeks",
    preview: {
      headerVi: "App iOS & Android · Hạng Vàng",
      headerEn: "Native App · Gold Member",
      statusVi: "Push & Loyalty",
      statusEn: "Push & Loyalty",
      rowsVi: [
        { label: "Đặt lại đơn cũ", value: "1 chạm · Thanh toán FaceID" },
        { label: "Ví thưởng", value: "1.250 điểm · 2 voucher sẵn có" },
        { label: "Theo dõi đơn", value: "Bản đồ GPS tài xế trực tiếp" },
      ],
      rowsEn: [
        { label: "Reorder", value: "1-tap · Biometric checkout" },
        { label: "Rewards", value: "1,250 pts · 2 active vouchers" },
        { label: "Tracking", value: "Live GPS courier map" },
      ],
      footerVi: "Sở hữu 100% dữ liệu thiết bị & hành vi",
      footerEn: "100% owned guest data & analytics",
    },
  },
  /* Temporarily hidden: Self-Ordering Kiosk (ordering-kiosk)
  {
    id: "ordering-kiosk",
    num: "04",
    icon: Monitor,
    badgeVi: "Tại cửa hàng",
    badgeEn: "In-Store",
    nameVi: "Kiosk Tự Phục Vụ Tại Quầy",
    nameEn: "Self-Ordering Kiosk",
    taglineVi: "Giảm 45% thời gian xếp hàng và tăng 22% giá trị đơn ngay tại quán.",
    taglineEn: "Cut queue times by 45% and lift average check size by 22%.",
    descVi:
      "Màn hình cảm ứng tự đặt món cho mô hình ăn tại chỗ và mang về. Hiển thị hình ảnh món ăn trực quan, tự động gợi ý thêm món kèm/topping, thanh toán quẹt thẻ/QR và in thẳng phiếu chế biến xuống bếp.",
    descEn:
      "Touch-screen kiosks for dine-in and takeaway that showcase appetizing menus, prompt smart add-ons, accept card & QR terminals, and fire tickets straight to the kitchen.",
    metricVi: "+22% giá trị đơn · -45% chờ",
    metricEn: "+22% check size · -45% wait",
    href: "/platform/ordering-kiosk",
    highlightsVi: [
      "Chạy mượt trên máy tính bảng thương mại lẫn chân đế Kiosk chuyên dụng",
      "Gợi ý combo & topping tự động ở từng bước giúp tăng doanh thu mỗi lượt khách",
      "Hỗ trợ quẹt thẻ thanh toán, quét mã VietQR và in số thứ tự/phiếu bếp tức thì",
      "Dùng chung thực đơn & tồn kho với các kênh online, tự ẩn món vừa báo hết",
    ],
    highlightsEn: [
      "Runs on commercial tablets or dedicated floor-standing kiosk hardware",
      "Visual modifier & combo prompts that lift average ticket size",
      "Card reader, VietQR payment, receipt printing & order number paging",
      "Shared live menu & instant 86'ing synced with POS and online channels",
    ],
    bestForVi: "QSR, trà sữa, cà phê, food court & cửa hàng đông giờ cao điểm",
    bestForEn: "QSR, fast-casual, cafes & high-rush storefronts",
    paymentVi: "Máy quẹt thẻ POS, VietQR, NFC",
    paymentEn: "Card terminal, NFC, VietQR",
    launchVi: "2 – 3 ngày",
    launchEn: "2 – 3 days",
    preview: {
      headerVi: "Kiosk Quầy #02 · Tự phục vụ",
      headerEn: "In-Store Kiosk #02",
      statusVi: "Đồng bộ bếp KDS",
      statusEn: "KDS Synced",
      rowsVi: [
        { label: "Hình thức", value: "Ăn tại chỗ · Mang đi" },
        { label: "Gợi ý bán kèm", value: "Thêm khoai tây + nước (+45.000 ₫)" },
        { label: "Thời gian đặt", value: "Trung bình 38 giây / đơn" },
      ],
      rowsEn: [
        { label: "Service Mode", value: "Dine-in · Takeaway" },
        { label: "Smart Upsell", value: "Add fries & drink (+$3.50)" },
        { label: "Order Speed", value: "Avg 38 seconds / order" },
      ],
      footerVi: "In hóa đơn khách & đẩy KDS đồng thời",
      footerEn: "Simultaneous receipt print & KDS fire",
    },
  },
  */
  {
    id: "ordering-call-center",
    num: "04",
    icon: Headphones,
    badgeVi: "Tổng đài chuỗi",
    badgeEn: "Phone Console",
    nameVi: "Phần Mềm Tổng Đài Đặt Hàng (Call Center)",
    nameEn: "Ordering Call Center Console",
    taglineVi: "Tổng đài viên nhận cuộc gọi. Đơn đổ thẳng về đúng chi nhánh gần nhất.",
    taglineEn: "Phone agents take the call. Orders route straight to the nearest branch.",
    descVi:
      "Giao diện làm việc tốc độ cao cho đội tổng đài đặt hàng tập trung: gõ số điện thoại là mở ngay lịch sử và địa chỉ cũ của khách, tự động chọn chi nhánh phục vụ, gửi link thanh toán an toàn và chuyển đơn thẳng vào POS.",
    descEn:
      "High-speed workspace for phone agents: instant caller lookup by phone number, saved addresses, automatic nearest-branch routing, secure payment links, and direct POS injection.",
    metricVi: "Tra cứu 1 chạm · Đúng chi nhánh",
    metricEn: "1-tap lookup · Auto-routing",
    href: "/platform/ordering-call-center",
    highlightsVi: [
      "Nhận diện hồ sơ khách, đơn cũ và nhiều số điện thoại ngay khi vừa nhấc máy",
      "Tự động đối chiếu địa chỉ giao hàng với bản đồ vùng giao của từng chi nhánh",
      "Hỗ trợ đặt hộ người thân/đồng nghiệp và gửi link thanh toán qua SMS/Zalo",
      "Phân quyền tổng đài viên & giám sát ca, quản lý hàng đợi đơn tập trung",
    ],
    highlightsEn: [
      "Instant caller profile, order history & multi-phone lookup",
      "Automatic delivery zone matching to the nearest open location",
      "Order-for-someone-else support & secure SMS/Zalo payment links",
      "Agent/supervisor RBAC & centralized live order queue",
    ],
    bestForVi: "Chuỗi pizza, gà rán, nhà hàng gia đình có lưu lượng gọi hotline cao",
    bestForEn: "Pizza, family dining & chains with high hotline volume",
    paymentVi: "Link thanh toán SMS/Zalo, Thẻ lưu, COD",
    paymentEn: "SMS Payment Link, Saved Card, COD",
    launchVi: "2 – 3 ngày",
    launchEn: "2 – 3 days",
    preview: {
      headerVi: "Màn hình Tổng đài · Hotline 1900",
      headerEn: "Call Center Workspace",
      statusVi: "Đã khớp hồ sơ",
      statusEn: "Caller Matched",
      rowsVi: [
        { label: "Khách gọi", value: "0975 244 131 · 12 đơn cũ" },
        { label: "Chi nhánh gán", value: "CN Quận 1 (1,4 km · đang mở)" },
        { label: "Thu tiền", value: "Gửi link VietQR qua tin nhắn" },
      ],
      rowsEn: [
        { label: "Caller", value: "+1 (555) 244-1310 · 12 past orders" },
        { label: "Auto Branch", value: "Downtown Store (0.9 mi · Open)" },
        { label: "Payment", value: "Secure SMS pay link sent" },
      ],
      footerVi: "Không cần nhân viên nghe đọc số thẻ",
      footerEn: "Zero manual card-number handling",
    },
  },
  /* Temporarily hidden: AI Ordering Agents (ai-ordering-agents)
  {
    id: "ai-ordering-agents",
    num: "06",
    icon: Bot,
    badgeVi: "Mới · AI & MCP",
    badgeEn: "New · AI & MCP",
    nameVi: "Trợ Lý AI Chốt Đơn (AI Ordering Agents)",
    nameEn: "AI Ordering Agents",
    taglineVi: "Biến mọi cuộc trò chuyện qua Chat, Zalo, WhatsApp & Thoại thành đơn hàng.",
    taglineEn: "Turn natural conversations across Web, Chat, WhatsApp & Voice into orders.",
    descVi:
      "Trợ lý AI kết nối trực tiếp thực đơn sống, tồn kho và vùng giao hàng qua chuẩn API & MCP. Tự động tư vấn món, chọn topping, gửi link thanh toán và bàn giao mượt mà cho nhân viên khi có yêu cầu đặc biệt.",
    descEn:
      "Conversational AI agents wired to your live menu, stock, and delivery zones via API & MCP. Handles modifiers, validates addresses, sends checkout links, and hands off to humans seamlessly.",
    metricVi: "Chốt đơn 24/7 · Chuẩn MCP",
    metricEn: "24/7 Ordering · Native MCP",
    href: "/platform/ai-ordering-agents",
    highlightsVi: [
      "Hoạt động đồng thời trên Web Chat, Zalo, WhatsApp và kênh thoại tự động",
      "Hiểu ngữ cảnh tự nhiên, topping, dị ứng, giờ mở cửa và trạng thái còn món",
      "Tự tạo giỏ hàng, kiểm tra phạm vi giao và gửi link thanh toán chốt đơn",
      "Thiết lập quy tắc chuyển tiếp cho nhân viên thật & xem nhật ký trên Dashboard",
    ],
    highlightsEn: [
      "Works across Web Chat, Zalo, WhatsApp, and conversational voice",
      "Understands natural language, modifiers, allergens & live stock",
      "Builds carts, checks delivery zones & sends instant checkout links",
      "Configurable human handoff rules & full transcript audit log",
    ],
    bestForVi: "Thương hiệu muốn chốt đơn tự động giờ cao điểm & ngoài giờ hành chính",
    bestForEn: "Brands capturing peak-hour & after-hours conversational orders",
    paymentVi: "Link thanh toán tức thì trong khung chat",
    paymentEn: "Instant in-chat checkout links",
    launchVi: "3 – 5 ngày",
    launchEn: "3 – 5 days",
    preview: {
      headerVi: "AI Ordering Agent · Trực tuyến 24/7",
      headerEn: "AI Ordering Agent · 24/7 Live",
      statusVi: "MCP kết nối thực đơn",
      statusEn: "MCP Live Menu",
      rowsVi: [
        { label: "Khách nhắn", value: "“2 pizza hải sản giao 14 Nguyễn Huệ lúc 19h”" },
        { label: "AI phản hồi", value: "“Đã tạo đơn 420.000 ₫, giao 19:00 từ CN Q.1”" },
        { label: "Chuyển tiếp", value: "Tự động đẩy POS & gửi link thanh toán" },
      ],
      rowsEn: [
        { label: "Guest says", value: "“2 pepperoni pizzas to 14 Elm St at 7pm”" },
        { label: "AI replies", value: "“Ready: $36.90, 7:00pm from Downtown”" },
        { label: "Handoff", value: "Fires to POS & sends 1-tap pay link" },
      ],
      footerVi: "Bàn giao nhân viên ngay khi khách cần hỗ trợ đặc biệt",
      footerEn: "Seamless human handoff whenever needed",
    },
  },
  */
];

export function OrderingHubView() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  // Demo form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [locations, setLocations] = useState("10-50");
  const [selectedChannels, setSelectedChannels] = useState<string[]>([
    "restaurant-website",
    "restaurant-zalo-mini-app",
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);

  const toggleChannel = (id: string) => {
    setSelectedChannels((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  async function handleDemoSubmit(e: React.FormEvent) {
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
          notes: `Channels: ${selectedChannels.join(", ")}`,
          source: "platform_ordering_4_channels",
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
       * 1. HERO (Olo Ordering Bold Brand Band — OPERO #D91842)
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
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[12.5px] font-semibold tracking-wide text-white">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {isVi
                    ? `${BRAND} ORDERING · +4 KÊNH ĐẶT HÀNG`
                    : `${BRAND} ORDERING · 4+ DIRECT CHANNELS`}
                </span>
              </div>

              <h1 className="mt-5 text-[38px] sm:text-[50px] lg:text-[58px] font-bold tracking-[-0.025em] leading-[1.06] text-white">
                {isVi
                  ? "Mọi kênh đặt hàng trực tiếp. Một nền tảng duy nhất."
                  : "Every direct ordering channel. One unified platform."}
              </h1>

              <p className="mt-5 max-w-[540px] text-[17.5px] sm:text-[19px] leading-[1.55] text-white/90">
                {isVi
                  ? "Hợp nhất Website, Zalo Mini App, App di động và Tổng đài đặt hàng trên cùng một thực đơn, một luồng đẩy POS/Bếp và 0% hoa hồng đơn hàng."
                  : "Unify your Restaurant Website, Zalo Mini App, Native Mobile App, and Call Center on one live menu, one POS/KDS pipeline, and 0% commission."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#demo-form"
                  className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-white px-7 text-[15.5px] font-semibold text-[#151417] transition-all duration-150 hover:bg-[#F5F5F6]"
                >
                  <span>{isVi ? "Đặt lịch demo" : "Request a Demo"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href="#channels"
                  className="inline-flex h-[52px] items-center justify-center rounded-full border border-white/40 px-6 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-white/10"
                >
                  {isVi ? "Xem chi tiết 4 kênh" : "Explore all 4 channels"}
                </a>
              </div>
            </div>

            {/* Right Visual: 4-Channel Omnichannel Hub Card */}
            <div className="lg:col-span-6">
              <div className="rounded-[20px] bg-[#111013] border border-white/15 p-5 sm:p-6 shadow-[0_24px_60px_rgba(17,16,19,0.38)]">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#5E9B2E]" />
                    <span className="text-[13.5px] font-semibold text-white">
                      {isVi ? "Trung tâm tiếp nhận +4 kênh đặt hàng" : "4-Channel Omnichannel Hub"}
                    </span>
                  </div>
                  <span className="tnum rounded-full bg-white/10 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#86C556]">
                    99.99% Uptime
                  </span>
                </div>

                {/* 4 Mini Channel Tiles */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {CHANNELS.map((ch) => {
                    const Icon = ch.icon;
                    return (
                      <a
                        key={ch.id}
                        href={`#${ch.id}`}
                        className="group rounded-[12px] border border-white/10 bg-[#1B1A1F] p-3 transition-colors hover:border-[#D91842]"
                      >
                        <div className="flex items-center justify-between">
                          <Icon className="h-4 w-4 text-[#F9D0D8]" />
                          <span className="tnum text-[10.5px] font-semibold text-white/45">
                            {ch.num}
                          </span>
                        </div>
                        <p className="mt-2 text-[12.5px] font-semibold leading-snug text-white group-hover:text-[#F9D0D8]">
                          {isVi ? ch.nameVi : ch.nameEn}
                        </p>
                      </a>
                    );
                  })}
                </div>

                {/* Unified Output Bar */}
                <div className="mt-4 rounded-[12px] bg-[#1B1A1F] border border-[#5E9B2E]/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                  <span className="inline-flex items-center gap-2 font-semibold text-white">
                    <Zap className="h-4 w-4 text-[#5E9B2E]" />
                    {isVi
                      ? "Đổ thẳng về 1 App Cửa hàng · POS · KDS"
                      : "Fires straight to 1 Merchant App · POS · KDS"}
                  </span>
                  <span className="tnum font-semibold text-[#86C556]">0.4s sync</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 2. OLO-STYLE 3 CORE VALUE METRICS + STICKY CHANNEL JUMP BAR
       * ===================================================================== */}
      <section className="bg-[var(--od-surface)] border-b border-[var(--od-border-soft)] py-12">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                stat: "0%",
                title: isVi ? "Hoa hồng đơn hàng trực tiếp" : "Commission on direct orders",
                desc: isVi
                  ? "Giữ trọn biên lợi nhuận 25–30% và sở hữu 100% dữ liệu thực khách trên mọi kênh."
                  : "Reclaim 25–30% marketplace margins and own 100% of your guest relationships.",
              },
              {
                stat: "+22%",
                title: isVi ? "Tăng giá trị đơn trung bình" : "Higher average check size",
                desc: isVi
                  ? "Gợi ý combo, topping thông minh đồng nhất trên Web, Zalo, App và Tổng đài."
                  : "Consistent smart upsells and modifier prompts across web, Zalo, app, and call center.",
              },
              {
                stat: "1",
                title: isVi ? "Thực đơn & luồng vận hành duy nhất" : "Single menu & POS pipeline",
                desc: isVi
                  ? "Cập nhật giá hoặc báo hết món 1 lần — tự động đồng bộ tức thì cả 4 kênh."
                  : "Update prices or 86 an item once—syncs instantly across all 4 channels.",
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

          {/* Quick-Jump 6-Channel Pills */}
          <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-[var(--od-border-soft)] pt-6">
            <span className="mr-2 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[var(--od-text-muted)]">
              {isVi ? "Đi nhanh tới kênh:" : "Jump to channel:"}
            </span>
            {CHANNELS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--od-border-soft)] bg-[var(--od-bg)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--od-text)] transition-colors hover:border-[#D91842] hover:text-[#D91842]"
              >
                <span className="tnum text-[11px] font-bold text-[#D91842]">{ch.num}</span>
                <span>{isVi ? ch.nameVi : ch.nameEn}</span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 3. ALL 6 CHANNELS IN DETAIL (Olo Feature Breakdown Rhythm)
       * ===================================================================== */}
      <section id="channels" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="max-w-[740px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "CHI TIẾT +4 KÊNH ĐẶT HÀNG" : "ALL 4 ORDERING CHANNELS"}
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--od-text)]">
              {isVi
                ? "Đáp ứng đúng thói quen đặt món của mọi nhóm thực khách."
                : "Meet every guest where they already prefer to order."}
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.6] text-[var(--od-text-muted)]">
              {isVi
                ? "Bật từng kênh theo giai đoạn phát triển hoặc kích hoạt đồng thời cả 4 kênh — toàn bộ đều dùng chung thực đơn, chương trình thành viên và bảng điều khiển vận hành."
                : "Launch one channel today or activate all four together—every channel shares the same catalog, loyalty wallet, and merchant operations."}
            </p>
          </div>

          <div className="mt-14 space-y-10">
            {CHANNELS.map((ch, idx) => {
              const Icon = ch.icon;
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={ch.id}
                  id={ch.id}
                  className="scroll-mt-28 rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-8 lg:p-10"
                >
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                    {/* Copy Column */}
                    <div className={isReversed ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"}>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--brand-red-50)] text-[#D91842]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="tnum text-[12.5px] font-bold text-[#D91842]">
                          {isVi ? `KÊNH ${ch.num}` : `CHANNEL ${ch.num}`}
                        </span>
                        <span className="rounded-full border border-[var(--od-border-soft)] bg-[var(--od-bg)] px-3 py-0.5 text-[12px] font-semibold text-[var(--od-text-secondary)]">
                          {isVi ? ch.badgeVi : ch.badgeEn}
                        </span>
                        <span className="rounded-full bg-[var(--success-bg)] px-3 py-0.5 text-[12px] font-semibold text-[var(--success)]">
                          {isVi ? ch.metricVi : ch.metricEn}
                        </span>
                      </div>

                      <h3 className="mt-4 text-[26px] sm:text-[32px] font-bold tracking-[-0.02em] leading-[1.15] text-[var(--od-text)]">
                        {isVi ? ch.nameVi : ch.nameEn}
                      </h3>

                      <p className="mt-2 text-[16px] font-medium text-[var(--od-text)]">
                        {isVi ? ch.taglineVi : ch.taglineEn}
                      </p>

                      <p className="mt-3 text-[15px] leading-[1.65] text-[var(--od-text-muted)]">
                        {isVi ? ch.descVi : ch.descEn}
                      </p>

                      <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {(isVi ? ch.highlightsVi : ch.highlightsEn).map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[var(--od-text-secondary)]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5E9B2E] stroke-[2.5]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <Link
                          href={ch.href}
                          className="group inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--btn-app-bg)] px-6 text-[14.5px] font-semibold text-[var(--btn-app-fg)] transition-opacity hover:opacity-90"
                        >
                          <span>
                            {isVi ? `Xem chi tiết ${ch.nameVi}` : `Explore ${ch.nameEn}`}
                          </span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>

                    {/* Visual Preview Card Column */}
                    <div className={isReversed ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"}>
                      <div className="rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-5">
                        <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[var(--od-border-soft)]">
                          <span className="truncate text-[13px] font-semibold text-[var(--od-text)]">
                            {isVi ? ch.preview.headerVi : ch.preview.headerEn}
                          </span>
                          <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[var(--success-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--success)]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#5E9B2E]" />
                            {isVi ? ch.preview.statusVi : ch.preview.statusEn}
                          </span>
                        </div>

                        <div className="mt-4 space-y-2.5">
                          {(isVi ? ch.preview.rowsVi : ch.preview.rowsEn).map((row) => (
                            <div
                              key={row.label}
                              className="rounded-[10px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] px-3.5 py-2.5"
                            >
                              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--od-text-muted)]">
                                {row.label}
                              </p>
                              <p className="mt-0.5 text-[13.5px] font-semibold text-[var(--od-text)]">
                                {row.value}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4 flex items-center justify-between rounded-[10px] bg-[#111013] px-3.5 py-2.5 text-[12px] font-medium text-white">
                          <span>{isVi ? ch.preview.footerVi : ch.preview.footerEn}</span>
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5E9B2E]" />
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
       * 4. UNIFIED ENGINE BEHIND ALL 6 CHANNELS (Olo "One Core Platform")
       * ===================================================================== */}
      <section className="bg-[var(--od-surface)] border-y border-[var(--od-border-soft)] py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-[720px] text-center">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "MỘT HẠ TẦNG ĐỒNG BỘ" : "ONE UNIFIED ENGINE"}
            </p>
            <h2 className="mt-3 text-[30px] sm:text-[40px] font-bold tracking-[-0.02em] leading-[1.12] text-[var(--od-text)]">
              {isVi
                ? "4 kênh đặt hàng. 1 bộ não vận hành phía sau."
                : "4 ordering channels. 1 operational core behind them."}
            </h2>
            <p className="mt-3.5 text-[16px] leading-[1.6] text-[var(--od-text-muted)]">
              {isVi
                ? "Khác với việc chắp vá nhiều nhà cung cấp rời rạc, OPERO đồng bộ thực đơn, tồn kho, khách hàng và đơn hàng xuyên suốt từ lúc khách chạm màn hình cho tới khi món ra khỏi bếp."
                : "Instead of stitching together disconnected vendors, OPERO keeps menus, stock, guests, and orders synchronized from tap to kitchen ticket."}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                title: isVi ? "Quản lý thực đơn & giá tập trung" : "Centralized Menu & Pricing",
                body: isVi
                  ? "Chỉnh sửa món, combo, khung giờ bán hoặc tạm ẩn món hết hàng một lần trên Dashboard — cập nhật tức thì cả Website, Zalo, App và Tổng đài."
                  : "Edit dishes, combos, dayparts, or 86 out-of-stock items once in the Dashboard—updates propagate across all 4 channels immediately.",
              },
              {
                title: isVi ? "Đồng bộ POS, KDS & Giao vận 3PL" : "Direct POS, KDS & 3PL Sync",
                body: isVi
                  ? "Đơn từ mọi kênh chảy thẳng vào POS (Simphony, Toast, POS nội địa), tự động in phiếu bếp và điều phối tài xế nội bộ hoặc GrabExpress, Ahamove."
                  : "Orders from every channel inject straight into your POS and kitchen display, and auto-dispatch in-house fleets or 3PL couriers.",
              },
              {
                title: isVi ? "Hồ sơ khách hàng & Loyalty hợp nhất" : "Unified Guest Data & Loyalty",
                body: isVi
                  ? "Khách đặt ở Website, tích điểm ở Zalo Mini App và đổi quà trên App di động đều dùng chung một ví điểm và lịch sử đơn hàng."
                  : "Guests earn points on Web, redeem rewards on Zalo Mini App or Mobile App, and build one unified CDP profile across every location.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-7"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-red-50)] text-[#D91842]">
                  <Layers className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-[19px] font-bold text-[var(--od-text)]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[var(--od-text-muted)]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 5. QUICK COMPARISON TABLE ACROSS ALL 6 CHANNELS
       * ===================================================================== */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-[680px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "SO SÁNH NHANH" : "CHANNEL MATRIX"}
            </p>
            <h2 className="mt-2.5 text-[28px] sm:text-[36px] font-bold tracking-[-0.02em] leading-[1.15] text-[var(--od-text)]">
              {isVi
                ? "Chọn đúng tổ hợp kênh cho chuỗi của bạn."
                : "Pick the right channel mix for your brand."}
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-surface)]">
            <table className="w-full min-w-[760px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--od-border-soft)] text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--od-text-muted)]">
                  <th className="py-4 px-5">{isVi ? "Kênh đặt hàng" : "Channel"}</th>
                  <th className="py-4 px-5">{isVi ? "Phù hợp nhất cho" : "Best For"}</th>
                  <th className="py-4 px-5">{isVi ? "Thanh toán nổi bật" : "Key Payments"}</th>
                  <th className="py-4 px-5">{isVi ? "Triển khai" : "Go-Live"}</th>
                  <th className="py-4 px-5 text-right">{isVi ? "Chi tiết" : "Details"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--od-border-soft)] text-[14px]">
                {CHANNELS.map((ch) => (
                  <tr key={ch.id} className="hover:bg-[var(--od-bg)]/60 transition-colors">
                    <td className="py-4 px-5 font-semibold text-[var(--od-text)]">
                      <span className="tnum mr-2 text-[12px] font-bold text-[#D91842]">
                        {ch.num}
                      </span>
                      {isVi ? ch.nameVi : ch.nameEn}
                    </td>
                    <td className="py-4 px-5 text-[var(--od-text-secondary)]">
                      {isVi ? ch.bestForVi : ch.bestForEn}
                    </td>
                    <td className="py-4 px-5 text-[var(--od-text-muted)]">
                      {isVi ? ch.paymentVi : ch.paymentEn}
                    </td>
                    <td className="py-4 px-5 tnum font-medium text-[var(--od-text)]">
                      {isVi ? ch.launchVi : ch.launchEn}
                    </td>
                    <td className="py-4 px-5 text-right">
                      <Link
                        href={ch.href}
                        className="inline-flex items-center gap-1 font-semibold text-[#D91842] hover:underline"
                      >
                        <span>{isVi ? "Xem trang" : "View"}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 6. EMBEDDED DEMO CTA FORM (Olo Ordering Bottom Band)
       * ===================================================================== */}
      <section
        id="demo-form"
        className="scroll-mt-24 bg-[#1B1A1F] py-20 sm:py-24 text-white"
      >
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:pt-2">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#F9D0D8]">
                {isVi ? "TRIỂN KHAI +4 KÊNH ĐẶT HÀNG" : "LAUNCH ALL 4 CHANNELS"}
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[44px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                {isVi
                  ? "Sẵn sàng hợp nhất mọi kênh đặt món về một hệ thống?"
                  : "Ready to unify every ordering channel?"}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[#D4D3D8]">
                {isVi
                  ? "Chọn các kênh bạn quan tâm — đội ngũ OPERO sẽ demo trực tiếp luồng đặt món và đồng bộ POS theo đúng mô hình chuỗi của bạn."
                  : "Select the channels you want to launch—our team will walk you through a tailored live demo on your menu and POS flow."}
              </p>
              <ul className="mt-6 space-y-3 text-[15px] text-white/90">
                {[
                  isVi
                    ? "0% hoa hồng đơn hàng trên cả 4 kênh"
                    : "0% order commission across all 4 channels",
                  isVi
                    ? "Dùng chung 1 thực đơn, 1 kho và 1 ví Loyalty"
                    : "Shared live menu, inventory & loyalty wallet",
                  isVi
                    ? "Triển khai nhanh từ 3 – 5 ngày làm việc"
                    : "Go live in as little as 3 – 5 business days",
                ].map((line) => (
                  <li key={line} className="flex items-center gap-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D91842] text-white">
                      <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[16px] bg-white p-6 sm:p-8 text-[#151417] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                <h3 className="text-[24px] sm:text-[28px] font-bold text-[#151417]">
                  {isVi ? "Đặt lịch demo giải pháp đặt hàng" : "Request an Ordering Demo"}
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
                        : `Reference ID: ${requestId}. A ${BRAND} specialist will contact you within 1 business day.`}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleDemoSubmit} className="mt-6 space-y-4">
                    {/* Select interested channels */}
                    <div>
                      <p className="mb-2 text-[13px] font-medium text-[#3A393F]">
                        {isVi ? "Các kênh bạn muốn tìm hiểu:" : "Channels you are interested in:"}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {CHANNELS.map((ch) => {
                          const active = selectedChannels.includes(ch.id);
                          return (
                            <button
                              key={ch.id}
                              type="button"
                              onClick={() => toggleChannel(ch.id)}
                              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                                active
                                  ? "bg-[#D91842] text-white"
                                  : "bg-[#F5F5F6] text-[#3A393F] hover:bg-[#EBEBED]"
                              }`}
                            >
                              {isVi ? ch.nameVi : ch.nameEn}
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
                          {isVi ? "Quy mô điểm bán" : "Number of Locations"}
                        </label>
                        <select
                          value={locations}
                          onChange={(e) => setLocations(e.target.value)}
                          className="h-[44px] w-full rounded-[8px] border border-[#D9D9DD] bg-white px-3.5 text-[14.5px] text-[#151417] focus:border-[#151417] focus:outline-none"
                        >
                          <option value="1-9">{isVi ? "1 – 9 cửa hàng" : "1 – 9 locations"}</option>
                          <option value="10-50">{isVi ? "10 – 50 cửa hàng" : "10 – 50 locations"}</option>
                          <option value="51-200">{isVi ? "51 – 200 cửa hàng" : "51 – 200 locations"}</option>
                          <option value="200+">{isVi ? "Trên 200 cửa hàng" : "200+ locations"}</option>
                        </select>
                      </div>
                    </div>

                    {error && <p className="text-[13.5px] font-medium text-[#B8123A]">{error}</p>}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#3F7A1C] px-7 text-[15.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#336416] disabled:opacity-60 cursor-pointer"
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
