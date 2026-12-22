"use client";

import {
  ArrowRight,
  Building2,
  Compass,
  Cpu,
  Globe2,
  Handshake,
  Layers,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Store,
  Target,
  Users,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";
import { useUiStore } from "@/stores/ui-store";

const BRAND = siteConfig.name;

export function AboutPageView() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";
  const { openDemoModal } = useUiStore();

  const stats = [
    {
      value: "1.500+",
      label: isVi ? "Điểm bán F&B tin dùng" : "F&B Locations Powered",
    },
    {
      value: "10M+",
      label: isVi ? "Đơn hàng xử lý thành công" : "Orders Processed",
    },
    {
      value: "99,99%",
      label: isVi ? "Độ ổn định hệ thống (Uptime)" : "Platform Uptime SLA",
    },
    {
      value: "0%",
      label: isVi ? "Hoa hồng đơn hàng trực tiếp" : "Direct Order Commission",
    },
  ];

  const milestones = [
    {
      step: "01",
      title: isVi ? "Khởi nguồn từ bài toán thực tế F&B" : "Born from Real F&B Operations",
      desc: isVi
        ? "Xuất phát từ nhu cầu thực chiến của các chuỗi nhà hàng muốn giảm phụ thuộc mức chiết khấu 25–30% từ sàn giao đồ ăn và tự chủ dữ liệu thực khách."
        : "Built out of firsthand experience helping F&B chains break free from 25–30% marketplace commissions and own their guest relationships.",
    },
    {
      step: "02",
      title: isVi ? "Hợp nhất +4 kênh đặt hàng trực tiếp" : "Unified 4 Direct Ordering Channels",
      desc: isVi
        ? "Đóng gói hoàn chỉnh Website đặt hàng, Zalo Mini App, App di động thương hiệu riêng và Tổng đài đặt hàng trên cùng một thực đơn và luồng đẩy POS."
        : "Packaged Restaurant Website, Zalo Mini App, Native Mobile App, and Call Center onto a single live menu and POS pipeline.",
    },
    {
      step: "03",
      title: isVi ? "Chuẩn hóa điều tuyến Zone cho chuỗi QSR" : "Enterprise QSR Zone Routing",
      desc: isVi
        ? "Phát triển cơ chế định vị Lat/Long, vẽ vùng giao Polygon Zone và tự động phân bổ đơn Delivery / Pick Up về đúng chi nhánh phụ trách."
        : "Engineered GPS Lat/Long geofencing, custom polygon zones, and automatic Delivery & Pickup store routing with peak-hour failover.",
    },
    {
      step: "04",
      title: isVi ? "Tự động hóa tăng trưởng với CDP & AI" : "AI-First Retention & Growth",
      desc: isVi
        ? "Tích hợp Loyalty đa kênh, hồ sơ khách hàng 360° (CDP) và AI Marketing tự soạn, lên lịch chiến dịch Zalo ZNS, Email, SMS kéo khách quay lại."
        : "Added omnichannel Loyalty, 360° Guest Data (CDP), and AI Marketing to draft and schedule multi-channel retention campaigns automatically.",
    },
  ];

  const pillars = [
    {
      num: "01",
      icon: Globe2,
      title: isVi ? "+4 Kênh đặt hàng thương hiệu riêng" : "4+ Direct Ordering Channels",
      desc: isVi
        ? "Website chuẩn SEO/AEO/GEO, Zalo Mini App không cần tải app, Mobile App iOS/Android và Phần mềm Tổng đài — đồng bộ 1 thực đơn, 0% hoa hồng."
        : "SEO-ready Website, Zalo Mini App, Native iOS/Android App, and Call Center Console—synced on one menu with 0% commission.",
      href: "/platform/ordering",
    },
    {
      num: "02",
      icon: Navigation,
      title: isVi ? "Giao hàng & Mang về theo Zone" : "Zone-Based Delivery & Pickup",
      desc: isVi
        ? "Chấm tọa độ GPS Lat/Long khớp bản đồ Polygon Zone của từng chi nhánh, tính phí giao đa tầng và tự động chuyển tải khi bếp quá tải."
        : "Pinpoint guest GPS coordinates against custom store polygons, apply tiered zone fees, and load-balance peak kitchen rush.",
      href: "/platform/zone-routing",
    },
    {
      num: "03",
      icon: Layers,
      title: isVi ? "Vận hành đa chi nhánh & POS/3PL" : "Multi-Location Ops & Integrations",
      desc: isVi
        ? "Kết nối sẵn POS (iPOS, KiotViet, Dcorp R-Keeper…), thanh toán (VietQR, MoMo, ZaloPay) và hãng giao vận (GrabExpress, Ahamove, GreenSM)."
        : "Pre-integrated with leading POS systems, local payments (VietQR, MoMo, ZaloPay), and 3PL delivery fleets.",
      href: "/platform/multi-location-operations",
    },
    {
      num: "04",
      icon: Sparkles,
      title: isVi ? "Loyalty, CDP & AI Marketing" : "Loyalty, CDP & AI Marketing",
      desc: isVi
        ? "Hợp nhất dữ liệu thực khách đa kênh, tích điểm thành viên và để AI tự động soạn & chạy chiến dịch Zalo ZNS, Email, SMS, Push tăng đơn lặp lại."
        : "Unify omnichannel guest profiles, run tiered rewards, and let AI draft and schedule retention campaigns in seconds.",
      href: "/platform/ai-marketing",
    },
  ];

  const models = [
    {
      icon: Store,
      title: isVi ? "Cửa hàng đơn lẻ" : "Single Location",
      desc: isVi
        ? "Khởi chạy nhanh Website & Zalo Mini App đặt hàng 0% hoa hồng chỉ trong 3–5 ngày, tích hợp sẵn thanh toán và tích điểm."
        : "Launch your commission-free Website and Zalo Mini App in days with built-in payments and rewards.",
      href: "/solutions/restaurants",
    },
    {
      icon: Building2,
      title: isVi ? "Cho Chuỗi cửa hàng" : "Multi-Location Chains",
      desc: isVi
        ? "Quản trị tập trung thực đơn, giá, tồn kho và điều tuyến đơn theo Zone cho chuỗi từ 5 đến hàng trăm điểm bán."
        : "Centralize menus, pricing, live stock, and GPS zone routing across 5 to 500+ company-owned stores.",
      href: "/solutions/enterprise",
    },
    {
      icon: Users,
      title: isVi ? "Cho Chuỗi nhượng quyền" : "Franchise Groups",
      desc: isVi
        ? "Bảo vệ ranh giới Zone giữa các đối tác nhượng quyền, tách bạch đối soát doanh thu nhưng vẫn giữ chung ví Loyalty toàn hệ thống."
        : "Enforce clean franchise territories and store-level settlement while sharing one brand-wide loyalty wallet.",
      href: "/solutions/franchises",
    },
  ];

  const values = [
    {
      icon: Target,
      title: isVi ? "Ám ảnh với hiệu quả thực tế" : "Obsessed with Real Outcomes",
      desc: isVi
        ? "Mọi tính năng đều hướng tới 3 chỉ số sống còn của chủ chuỗi: tăng đơn trực tiếp, tối ưu biên lợi nhuận và tăng tỷ lệ khách quay lại."
        : "Every capability is measured against three operator KPIs: more direct orders, healthier margins, and higher repeat frequency.",
    },
    {
      icon: Cpu,
      title: isVi ? "Đơn giản hóa công nghệ phức tạp" : "Simplicity at Scale",
      desc: isVi
        ? "Biến hạ tầng kỹ thuật phức tạp (geofencing, đồng bộ POS, CDP, AI) thành giao diện trực quan mà quản lý ca có thể dùng ngay trong 15 phút."
        : "Turn complex infrastructure—geofencing, POS sync, CDP, and AI—into intuitive workflows store teams master in minutes.",
    },
    {
      icon: ShieldCheck,
      title: isVi ? "Tin cậy chuẩn doanh nghiệp" : "Enterprise Reliability",
      desc: isVi
        ? "Kiến trúc chịu tải cao cho giờ cao điểm trưa/tối và ngày lễ, bảo mật dữ liệu tuyệt đối để thương hiệu sở hữu 100% tệp khách hàng."
        : "Engineered for peak lunch/dinner rushes and holiday spikes, with strict data ownership so your guest list stays 100% yours.",
    },
    {
      icon: Handshake,
      title: isVi ? "Đồng hành phát triển dài lâu" : "Long-Term Partnership",
      desc: isVi
        ? "Không chỉ cung cấp phần mềm — đội ngũ chuyên gia F&B của chúng tôi đồng hành từ khâu thiết kế Zone, chuyển đổi khách hàng đến tối ưu chiến dịch."
        : "More than software—our F&B specialists partner with you from territory mapping and launch to ongoing retention growth.",
    },
  ];

  return (
    <div className="bg-[var(--od-bg)] text-[var(--od-text)]">
      {/* =====================================================================
       * 1. HERO + 4-STAT IMPACT STRIP (Hyperzod Clean Centered Editorial Band)
       * ===================================================================== */}
      <section className="relative overflow-hidden border-b border-[var(--od-border-soft)] bg-[var(--od-surface)] py-16 sm:py-22 lg:py-26">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-48 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#D91842]/[0.07] blur-3xl"
        />

        <Container className="relative z-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-red-50)] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
            {isVi ? `VỀ ${BRAND}` : `ABOUT ${BRAND}`}
          </span>

          <h1 className="mx-auto mt-5 max-w-[860px] text-[38px] sm:text-[50px] lg:text-[58px] font-bold tracking-[-0.03em] leading-[1.07] text-[var(--od-text)]">
            {isVi
              ? "Đơn giản hóa thương mại số cho chuỗi F&B bằng công nghệ & AI."
              : "Simplifying digital commerce for F&B brands with AI-first technology."}
          </h1>

          <p className="mx-auto mt-5 max-w-[700px] text-[17px] sm:text-[19px] leading-[1.6] text-[var(--od-text-muted)]">
            {isVi
              ? `${BRAND} là nền tảng đặt hàng và tăng trưởng toàn diện giúp các thương hiệu nhà hàng, cà phê và chuỗi QSR tự chủ kênh bán hàng trực tiếp, điều tuyến giao vận thông minh và giữ chân thực khách dài lâu.`
              : `${BRAND} is the unified digital ordering and growth platform empowering restaurants, cafes, and QSR chains to own direct sales, automate zone-based fulfillment, and turn diners into loyal regulars.`}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => openDemoModal("about-hero")}
              className="group inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#D91842] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#B8123A] cursor-pointer"
            >
              <span>{isVi ? "Đặt lịch demo" : "Request a Demo"}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <Link
              href="/platform/ordering"
              className="inline-flex h-[50px] items-center justify-center rounded-full border border-[var(--od-border)] bg-[var(--od-bg)] px-7 text-[15px] font-semibold text-[var(--od-text)] transition-colors hover:border-[#D91842] hover:text-[#D91842]"
            >
              {isVi ? "Khám phá giải pháp" : "Explore Platform"}
            </Link>
          </div>

          {/* 4-Column Impact Metrics Bar */}
          <div className="mx-auto mt-14 max-w-[980px] grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] px-5 py-6 text-center"
              >
                <p className="tnum text-[30px] sm:text-[36px] font-bold tracking-[-0.02em] text-[#D91842]">
                  {s.value}
                </p>
                <p className="mt-1.5 text-[13px] font-medium text-[var(--od-text-muted)]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 2. VISION & MISSION (Hyperzod 2-Column Highlight Cards)
       * ===================================================================== */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-8 sm:p-10">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[var(--brand-red-50)] text-[#D91842]">
                <Compass className="h-5 w-5" />
              </span>
              <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
                {isVi ? "TẦM NHÌN" : "OUR VISION"}
              </p>
              <h2 className="mt-2 text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] leading-[1.2] text-[var(--od-text)]">
                {isVi
                  ? "Đơn giản hóa thương mại số và kiến tạo trải nghiệm đặt hàng liền mạch."
                  : "Simplify digital commerce and create seamless ordering experiences."}
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-[1.68] text-[var(--od-text-muted)]">
                {isVi
                  ? `Là một doanh nghiệp công nghệ lấy AI làm trọng tâm, ${BRAND} hướng đến tương lai nơi mọi thương hiệu F&B — dù quy mô nào — đều có thể vận hành kênh đặt hàng, giao nhận và chăm sóc khách hàng hiện đại ngang tầm các tập đoàn toàn cầu.`
                  : `As an AI-first technology company, ${BRAND} envisions a world where every F&B brand—regardless of size—can run direct ordering, fulfillment, and guest engagement at global enterprise standards.`}
              </p>
            </div>

            <div className="rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-8 sm:p-10">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[var(--brand-red-50)] text-[#D91842]">
                <Target className="h-5 w-5" />
              </span>
              <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
                {isVi ? "SỨ MỆNH" : "OUR MISSION"}
              </p>
              <h2 className="mt-2 text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] leading-[1.2] text-[var(--od-text)]">
                {isVi
                  ? "Trao quyền tự chủ doanh thu và dữ liệu khách hàng cho thương hiệu F&B."
                  : "Empower F&B businesses to own their revenue, operations, and guest data."}
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-[1.68] text-[var(--od-text-muted)]">
                {isVi
                  ? "Cung cấp giải pháp đặt hàng thương hiệu riêng, điều tuyến chi nhánh theo Zone, tích điểm Loyalty và AI Marketing dễ triển khai — giúp giảm chi phí vận hành, giữ trọn biên lợi nhuận và tăng trưởng bền vững."
                  : "Deliver easy-to-launch white-label ordering, GPS zone routing, omnichannel loyalty, and AI marketing—removing technical complexity so operators focus on great food and hospitality."}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 3. OUR STORY & MILESTONES (Hyperzod Narrative + 4-Step Evolution)
       * ===================================================================== */}
      <section className="border-y border-[var(--od-border-soft)] bg-[var(--od-surface)] py-16 sm:py-22">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            {/* Left Narrative */}
            <div className="lg:col-span-5">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
                {isVi ? "CÂU CHUYỆN CỦA CHÚNG TÔI" : "OUR STORY"}
              </p>
              <h2 className="mt-3 text-[30px] sm:text-[38px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--od-text)]">
                {isVi
                  ? "Xây dựng từ bài toán thực chiến của các chuỗi nhà hàng."
                  : "Built from the real operational challenges of F&B chains."}
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.7] text-[var(--od-text-muted)]">
                {isVi
                  ? `Khi đồng hành cùng nhiều thương hiệu F&B tại Việt Nam, chúng tôi chứng kiến một nghịch lý quen thuộc: quán càng bán tốt trên các ứng dụng giao đồ ăn thì biên lợi nhuận càng bị bào mòn bởi phí hoa hồng, trong khi thương hiệu lại không sở hữu dữ liệu để chăm sóc khách quay lại.`
                  : `Working closely with F&B operators across Vietnam, we saw the same dilemma everywhere: the more a restaurant grew on third-party delivery apps, the tighter its margins became—while owning none of the guest data needed to drive repeat orders.`}
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[var(--od-text-muted)]">
                {isVi
                  ? `Tự phát triển hệ thống đặt hàng, đồng bộ POS, chia vùng giao hàng và CRM riêng lại quá tốn kém và mất hàng năm trời. Đó là lý do ${BRAND} ra đời — gói gọn toàn bộ hạ tầng thương mại số chuẩn chuỗi lớn thành một nền tảng sẵn sàng vận hành ngay trong vài ngày.`
                  : `Building custom ordering apps, POS integrations, delivery geofencing, and CRM from scratch took years and heavy engineering budgets. ${BRAND} was created to package that entire enterprise stack into one modular platform ready to launch in days.`}
              </p>
            </div>

            {/* Right 4-Step Milestones */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {milestones.map((m) => (
                <div
                  key={m.step}
                  className="rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-6"
                >
                  <span className="tnum inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-red-50)] text-[12.5px] font-bold text-[#D91842]">
                    {m.step}
                  </span>
                  <h3 className="mt-4 text-[17px] font-bold text-[var(--od-text)]">{m.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[var(--od-text-muted)]">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 4. WHAT WE BUILD — 4-PILLAR PLATFORM STACK (Hyperzod Product Grid)
       * ===================================================================== */}
      <section className="py-16 sm:py-22">
        <Container>
          <div className="max-w-[720px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "HỆ SINH THÁI SẢN PHẨM" : "WHAT WE BUILD"}
            </p>
            <h2 className="mt-3 text-[30px] sm:text-[40px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--od-text)]">
              {isVi
                ? "Một nền tảng hợp nhất cho toàn bộ hành trình đơn hàng."
                : "One unified technology stack behind every order."}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <Link
                  key={p.num}
                  href={p.href}
                  className="group flex flex-col justify-between rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-7 transition-colors hover:border-[#D91842]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[var(--brand-red-50)] text-[#D91842]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="tnum text-[13px] font-bold text-[var(--od-text-muted)]">
                        {p.num}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[20px] font-bold text-[var(--od-text)] group-hover:text-[#D91842]">
                      {p.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[var(--od-text-muted)]">
                      {p.desc}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#D91842]">
                    <span>{isVi ? "Tìm hiểu thêm" : "Learn more"}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 5. BUSINESS MODELS SUPPORTED (Hyperzod 3-Card Row)
       * ===================================================================== */}
      <section className="border-y border-[var(--od-border-soft)] bg-[var(--od-surface)] py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-[680px] text-center">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "DÀNH CHO MỌI QUY MÔ F&B" : "WHO WE SERVE"}
            </p>
            <h2 className="mt-3 text-[28px] sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.15] text-[var(--od-text)]">
              {isVi
                ? "Linh hoạt mở rộng theo từng giai đoạn tăng trưởng."
                : "Built to scale across every F&B business model."}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {models.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col justify-between rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-7 transition-colors hover:border-[#D91842]"
                >
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[var(--brand-red-50)] text-[#D91842]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-[19px] font-bold text-[var(--od-text)] group-hover:text-[#D91842]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[var(--od-text-muted)]">
                      {item.desc}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#D91842]">
                    <span>{isVi ? "Xem giải pháp" : "Explore solution"}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 6. CORE VALUES (Hyperzod 4-Card Grid)
       * ===================================================================== */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-[680px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "GIÁ TRỊ CỐT LÕI" : "OUR VALUES"}
            </p>
            <h2 className="mt-3 text-[28px] sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.15] text-[var(--od-text)]">
              {isVi
                ? "Nguyên tắc định hình mọi sản phẩm chúng tôi tạo ra."
                : "The principles that guide everything we build."}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[var(--brand-red-50)] text-[#D91842]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-[16.5px] font-bold text-[var(--od-text)]">{v.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[var(--od-text-muted)]">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 7. COMPANY INFO & CLOSING CTA BAND
       * ===================================================================== */}
      <section className="border-t border-[var(--od-border-soft)] bg-[#1B1A1F] py-16 sm:py-22 text-white">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#F9D0D8]">
                {isVi ? `ĐỒNG HÀNH CÙNG ${BRAND}` : `PARTNER WITH ${BRAND}`}
              </p>
              <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                {isVi
                  ? "Sẵn sàng xây dựng kênh đặt hàng và tăng trưởng bền vững cho thương hiệu của bạn?"
                  : "Ready to launch your direct ordering & growth engine?"}
              </h2>
              <p className="mt-4 max-w-[560px] text-[16px] leading-[1.6] text-[#D4D3D8]">
                {isVi
                  ? "Đặt lịch demo trực tiếp 1-1 cùng chuyên gia F&B của OPERO hoặc liên hệ văn phòng của chúng tôi để nhận tư vấn giải pháp phù hợp nhất."
                  : "Schedule a 1-on-1 walkthrough with our F&B specialists or reach out to our office for tailored architecture advice."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openDemoModal("about-bottom-cta")}
                  className="group inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#D91842] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#B8123A] cursor-pointer"
                >
                  <span>{isVi ? "Đặt lịch demo ngay" : "Book a Live Demo"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <Link
                  href="/contact"
                  className="inline-flex h-[50px] items-center justify-center rounded-full border border-white/30 px-7 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {isVi ? "Liên hệ với chúng tôi" : "Contact Us"}
                </Link>
              </div>
            </div>

            {/* Company Legal Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[18px] border border-white/15 bg-white/[0.05] p-6 sm:p-7">
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#F9D0D8]">
                  {isVi ? "THÔNG TIN DOANH NGHIỆP" : "COMPANY DETAILS"}
                </p>
                <h3 className="mt-2.5 text-[18px] font-bold text-white">
                  {siteConfig.companyLegal}
                </h3>
                <p className="mt-1 text-[13px] text-white/65">
                  {isVi ? `Mã số thuế: ${siteConfig.taxId}` : `Tax ID: ${siteConfig.taxId}`}
                </p>

                <ul className="mt-5 space-y-3 text-[14px] text-white/85">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F9D0D8]" />
                    <span>{isVi ? siteConfig.address : siteConfig.addressEn}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#F9D0D8]" />
                    <a
                      href={`tel:${siteConfig.hotline.replace(/\s+/g, "")}`}
                      className="hover:underline tnum"
                    >
                      {siteConfig.hotline}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#F9D0D8]" />
                    <a href={`mailto:${siteConfig.supportEmail}`} className="hover:underline">
                      {siteConfig.supportEmail}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
