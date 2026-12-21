"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  GitBranch,
  Layers,
  Loader2,
  MapPin,
  Navigation,
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
  Zap,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";

const BRAND = siteConfig.name;

type DemoScenario = {
  id: string;
  mode: "delivery" | "pickup";
  labelVi: string;
  labelEn: string;
  addressVi: string;
  addressEn: string;
  coords: string;
  matchedStoreVi: string;
  matchedStoreEn: string;
  zoneVi: string;
  zoneEn: string;
  distance: string;
  etaVi: string;
  etaEn: string;
  feeVi: string;
  feeEn: string;
  statusVi: string;
  statusEn: string;
  isFallback?: boolean;
  noteVi: string;
  noteEn: string;
};

const SCENARIOS: DemoScenario[] = [
  {
    id: "zone-a",
    mode: "delivery",
    labelVi: "Delivery · Trong Zone A (Nội khu)",
    labelEn: "Delivery · Inside Zone A (Core)",
    addressVi: "14 Nguyễn Huệ, P. Bến Nghé, Quận 1, TP.HCM",
    addressEn: "14 Nguyen Hue Blvd, District 1, HCMC",
    coords: "10.7743° N, 106.7037° E",
    matchedStoreVi: "Chi nhánh Quận 1 — Đồng Khởi (#HCM-01)",
    matchedStoreEn: "District 1 — Dong Khoi Branch (#HCM-01)",
    zoneVi: "Polygon Zone A · Bán kính ưu tiên 0 – 2.5 km",
    zoneEn: "Polygon Zone A · Priority 0 – 2.5 km",
    distance: "1.2 km",
    etaVi: "22 – 28 phút (Đảm bảo giao nóng)",
    etaEn: "22 – 28 min (Hot-delivery SLA)",
    feeVi: "15.000 ₫ (Miễn phí đơn từ 250K)",
    feeEn: "$1.50 (Free over $20)",
    statusVi: "Khớp Zone A · Đẩy thẳng POS #HCM-01",
    statusEn: "Zone A Matched · Fired to POS #HCM-01",
    noteVi: "Hệ thống chấm tọa độ Lat/Long nằm gọn trong đa giác Zone A, tự động tải thực đơn & giá của CN Quận 1.",
    noteEn: "GPS coordinates fall inside Polygon Zone A; automatically loads District 1 live menu & stock.",
  },
  {
    id: "zone-b-failover",
    mode: "delivery",
    labelVi: "Delivery · Zone B + Chống quá tải bếp",
    labelEn: "Delivery · Zone B + Kitchen Failover",
    addressVi: "208 Nguyễn Hữu Cảnh, P.22, Bình Thạnh, TP.HCM",
    addressEn: "208 Nguyen Huu Canh, Binh Thanh, HCMC",
    coords: "10.7946° N, 106.7218° E",
    matchedStoreVi: "Chi nhánh Landmark 81 (#HCM-07)",
    matchedStoreEn: "Landmark 81 Branch (#HCM-07)",
    zoneVi: "Polygon Zone B · Tự động chuyển tải từ #HCM-04 (đang đầy KDS)",
    zoneEn: "Polygon Zone B · Auto-routed from #HCM-04 (KDS busy)",
    distance: "1.8 km",
    etaVi: "26 – 32 phút",
    etaEn: "26 – 32 min",
    feeVi: "22.000 ₫ (Biểu phí lớp Zone B)",
    feeEn: "$2.50 (Tier B Zone fee)",
    statusVi: "Tự động cân tải · Đẩy POS #HCM-07",
    statusEn: "Auto Load-Balanced · Fired to POS #HCM-07",
    noteVi: "CN gần nhất vượt ngưỡng 20 đơn/15 phút → tự động điều tuyến sang CN kế cận cùng phủ Zone B để giữ cam kết giao nóng.",
    noteEn: "Primary branch exceeded 20 orders/15m threshold; auto-routed to adjacent branch covering Zone B.",
  },
  {
    id: "pickup-nearest",
    mode: "pickup",
    labelVi: "Pick Up · Mua mang về tại quán gần nhất",
    labelEn: "Pick Up · Nearest Store Self-Collection",
    addressVi: "Vị trí hiện tại của khách (GPS Điện thoại)",
    addressEn: "Guest Current GPS Location",
    coords: "10.7829° N, 106.6959° E",
    matchedStoreVi: "Chi nhánh Hai Bà Trưng — Quận 3 (#HCM-03)",
    matchedStoreEn: "Hai Ba Trung — District 3 (#HCM-03)",
    zoneVi: "Chế độ Mua mang về (Pick Up) · Chọn giờ ghé lấy",
    zoneEn: "Pick Up Mode · Scheduled Collection Slot",
    distance: "450 m",
    etaVi: "Sẵn sàng sau 12 phút (18:15)",
    etaEn: "Ready in 12 min (6:15 PM)",
    feeVi: "0 ₫ phí giao hàng · Tặng ưu đãi Pick Up",
    feeEn: "$0 delivery fee · Pickup-only promo",
    statusVi: "Đặt trước thành công · Nhận tại quầy Express",
    statusEn: "Pre-order Confirmed · Express Counter",
    noteVi: "Khách ở ngoài vùng giao hoặc đang trên đường về → gợi ý 3 chi nhánh gần nhất theo GPS để đặt trước và ghé lấy không cần chờ.",
    noteEn: "Ideal for out-of-zone guests or commuters: lists nearest open branches by GPS for skip-the-line pickup.",
  },
  {
    id: "out-of-zone",
    mode: "delivery",
    labelVi: "Ngoài vùng giao · Gợi ý chuyển Pick Up",
    labelEn: "Out of Delivery Zone · Pickup Fallback",
    addressVi: "120 Nguyễn Văn Linh, Bình Chánh, TP.HCM",
    addressEn: "120 Nguyen Van Linh, Binh Chanh, HCMC",
    coords: "10.7195° N, 106.6412° E",
    matchedStoreVi: "Chi nhánh Phú Mỹ Hưng (#HCM-09) — Gần nhất",
    matchedStoreEn: "Phu My Hung Branch (#HCM-09) — Nearest",
    zoneVi: "Ngoài phạm vi giao nóng (6.4 km > giới hạn 5 km)",
    zoneEn: "Outside hot-delivery polygon (6.4 km > 5 km cap)",
    distance: "6.4 km",
    etaVi: "Chuyển sang Pick Up: Sẵn sàng sau 15 phút",
    etaEn: "Switch to Pickup: Ready in 15 min",
    feeVi: "0 ₫ khi chuyển sang Mua mang về",
    feeEn: "$0 when switching to Pickup",
    statusVi: "Cảnh báo ngoài Zone · Chuyển 1 chạm sang Pick Up",
    statusEn: "Out-of-Zone Guard · 1-Tap Switch to Pickup",
    isFallback: true,
    noteVi: "Ngăn tình trạng nhận đơn quá xa làm nguội món/hủy đơn. Tự động hiển thị nút chuyển sang Pick Up tại chi nhánh gần nhất.",
    noteEn: "Prevents cold-food complaints and cancellations by offering a 1-tap switch to Pickup at the closest branch.",
  },
];

export function ZoneRoutingView() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  const [activeScenarioId, setActiveScenarioId] = useState<string>(SCENARIOS[0].id);
  const activeScenario = SCENARIOS.find((s) => s.id === activeScenarioId) ?? SCENARIOS[0];

  // Demo form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [locations, setLocations] = useState("10-50");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);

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
          source: "platform_zone_routing",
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
       * 1. HERO (Bold Brand Band — OPERO #D91842)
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
                <Navigation className="h-3.5 w-3.5" />
                <span>
                  {isVi
                    ? `${BRAND} GEO-ROUTING · DELIVERY & PICK UP`
                    : `${BRAND} GEO-ROUTING · DELIVERY & PICKUP`}
                </span>
              </div>

              <h1 className="mt-5 text-[36px] sm:text-[48px] lg:text-[54px] font-bold tracking-[-0.025em] leading-[1.07] text-white">
                {isVi
                  ? "Điều tuyến đơn theo Zone. Giao nóng chuẩn xác từng tọa độ."
                  : "Smart Zone Routing. Right branch for every Delivery & Pickup."}
              </h1>

              <p className="mt-5 max-w-[560px] text-[17px] sm:text-[18.5px] leading-[1.58] text-white/90">
                {isVi
                  ? "Kiến trúc đặt hàng chuyên biệt cho chuỗi QSR đa chi nhánh (Pizza, Gà rán, Cơm văn phòng, Trà sữa): khách chọn Giao hàng (Delivery) hoặc Mua mang về (Pick Up), hệ thống tự định vị tọa độ Lat/Long và đẩy đơn thẳng về đúng nhà hàng phụ trách Zone."
                  : "Enterprise ordering engine built for high-volume QSR chains (Pizza, Fried Chicken, Fast-Casual): guests choose Delivery or Pickup, GPS Lat/Long geofencing resolves the exact store polygon, and orders fire straight to the right branch POS."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#demo-form"
                  className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-white px-7 text-[15.5px] font-semibold text-[#151417] transition-all duration-150 hover:bg-[#F5F5F6]"
                >
                  <span>{isVi ? "Đặt lịch demo Zone Routing" : "Request a Zone Routing Demo"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href="#simulator"
                  className="inline-flex h-[52px] items-center justify-center rounded-full border border-white/40 px-6 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-white/10"
                >
                  {isVi ? "Thử mô phỏng định tuyến" : "Try Live Simulator"}
                </a>
              </div>
            </div>

            {/* Right Visual: Delivery / Pick Up + Lat/Long Geo-Fence Card */}
            <div className="lg:col-span-6">
              <div className="rounded-[20px] bg-[#111013] border border-white/15 p-5 sm:p-6 shadow-[0_24px_60px_rgba(17,16,19,0.38)]">
                {/* Mode Toggle Pill Visual */}
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div className="inline-flex rounded-full bg-white/10 p-1 text-[12px] font-semibold">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D91842] px-3 py-1 text-white">
                      <Truck className="h-3.5 w-3.5" />
                      {isVi ? "Giao hàng (Delivery)" : "Delivery"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-white/75">
                      <ShoppingBag className="h-3.5 w-3.5" />
                      {isVi ? "Mua mang về (Pick Up)" : "Pick Up"}
                    </span>
                  </div>
                  <span className="tnum rounded-full bg-[#5E9B2E]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#86C556]">
                    GPS Lat/Long
                  </span>
                </div>

                {/* Stylized Polygon Zone Map Representation */}
                <div className="mt-4 relative overflow-hidden rounded-[14px] border border-white/10 bg-[#1B1A1F] p-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-[12px] border border-[#D91842]/50 bg-[#D91842]/10 p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#F9D0D8]">
                          ZONE A · QUẬN 1
                        </span>
                        <span className="h-2 w-2 rounded-full bg-[#5E9B2E]" />
                      </div>
                      <p className="mt-1.5 text-[13.5px] font-semibold text-white">
                        {isVi ? "CN Đồng Khởi (#HCM-01)" : "Dong Khoi (#HCM-01)"}
                      </p>
                      <p className="mt-1 tnum text-[11.5px] text-white/65">
                        10.7743° N, 106.7037° E
                      </p>
                      <p className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#86C556]">
                        <Check className="h-3.5 w-3.5" />
                        {isVi ? "Khớp tọa độ · 1.2 km" : "Matched · 1.2 km"}
                      </p>
                    </div>

                    <div className="rounded-[12px] border border-white/10 bg-white/[0.03] p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-white/55">
                          ZONE B · BÌNH THẠNH
                        </span>
                        <span className="h-2 w-2 rounded-full bg-white/30" />
                      </div>
                      <p className="mt-1.5 text-[13.5px] font-semibold text-white/85">
                        {isVi ? "CN Landmark 81 (#HCM-07)" : "Landmark 81 (#HCM-07)"}
                      </p>
                      <p className="mt-1 tnum text-[11.5px] text-white/50">
                        10.7946° N, 106.7218° E
                      </p>
                      <p className="mt-2 text-[11.5px] text-white/50">
                        {isVi ? "Dự phòng khi CN chính quá tải" : "Failover ready"}
                      </p>
                    </div>
                  </div>

                  {/* Pipeline arrow bar */}
                  <div className="mt-3 rounded-[10px] bg-[#111013] border border-white/10 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[12px]">
                    <span className="inline-flex items-center gap-2 font-medium text-white/90">
                      <MapPin className="h-3.5 w-3.5 text-[#D91842]" />
                      {isVi
                        ? "Khách nhập địa chỉ → Chấm Lat/Long → Tự động gán CN Quận 1"
                        : "Guest address → Lat/Long resolve → Auto-routed to District 1"}
                    </span>
                    <span className="tnum font-semibold text-[#86C556]">&lt; 120ms</span>
                  </div>
                </div>

                {/* Bottom Output Bar */}
                <div className="mt-4 rounded-[12px] bg-[#1B1A1F] border border-[#5E9B2E]/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                  <span className="inline-flex items-center gap-2 font-semibold text-white">
                    <Zap className="h-4 w-4 text-[#5E9B2E]" />
                    {isVi
                      ? "Đẩy thẳng POS & KDS chi nhánh trong Zone — không qua điều phối thủ công"
                      : "Fires directly to in-zone POS & KDS — zero manual dispatch"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 2. 3 CORE METRICS FOR QSR CHAINS
       * ===================================================================== */}
      <section className="bg-[var(--od-surface)] border-b border-[var(--od-border-soft)] py-12">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                stat: "100%",
                title: isVi ? "Chính xác chi nhánh theo Zone" : "Exact in-zone branch accuracy",
                desc: isVi
                  ? "Loại bỏ hoàn toàn lỗi đẩy nhầm chi nhánh, chồng chéo ranh giới hay nhận đơn ngoài phạm vi giao nóng."
                  : "Eliminate misrouted orders, overlapping franchise territories, and out-of-range cancellations.",
              },
              {
                stat: "< 30p",
                title: isVi ? "Bảo toàn cam kết giao nóng QSR" : "Protect 30-min hot-delivery SLA",
                desc: isVi
                  ? "Vẽ đa giác Polygon theo tuyến đường thực tế (cầu, kênh rạch, đường 1 chiều) thay vì vòng tròn bán kính đơn thuần."
                  : "Draw custom polygons along real roads, rivers, and bridges—not inaccurate straight-line circles.",
              },
              {
                stat: "+18%",
                title: isVi ? "Tăng tỷ lệ chốt đơn Pick Up" : "Higher Pickup conversion",
                desc: isVi
                  ? "Khách ở ngoài vùng giao hoặc đang di chuyển chuyển 1 chạm sang Mua mang về tại chi nhánh gần nhất."
                  : "Out-of-zone guests and commuters switch in 1 tap to skip-the-line Pickup at the closest store.",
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
       * 3. INTERACTIVE DELIVERY / PICK UP & LAT/LONG ZONE SIMULATOR
       * ===================================================================== */}
      <section id="simulator" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="max-w-[740px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "MÔ PHỎNG CƠ CHẾ ĐỊNH TUYẾN" : "INTERACTIVE ROUTING SIMULATOR"}
            </p>
            <h2 className="mt-3 text-[30px] sm:text-[40px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--od-text)]">
              {isVi
                ? "Xem cách OPERO tự động chọn đúng nhà hàng theo tọa độ Lat/Long."
                : "See how OPERO resolves the right store from every GPS coordinate."}
            </h2>
            <p className="mt-3.5 text-[16px] leading-[1.6] text-[var(--od-text-muted)]">
              {isVi
                ? "Chọn từng tình huống thực tế bên dưới — đúng quy trình vận hành của các chuỗi Pizza, Gà rán và Fast-Casual hàng đầu."
                : "Click through real QSR scenarios below to see how Delivery, Pickup, load-balancing, and out-of-zone guardrails work."}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Scenario Selector Buttons */}
            <div className="lg:col-span-5 space-y-2.5">
              {SCENARIOS.map((sc) => {
                const isActive = sc.id === activeScenario.id;
                const Icon = sc.mode === "pickup" ? ShoppingBag : sc.isFallback ? AlertTriangle : Truck;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setActiveScenarioId(sc.id)}
                    className={`w-full text-left rounded-[14px] border p-4 transition-all cursor-pointer ${
                      isActive
                        ? "border-[#D91842] bg-[var(--brand-red-50)]/40 shadow-sm"
                        : "border-[var(--od-border-soft)] bg-[var(--od-surface)] hover:border-[var(--od-text-muted)]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                          isActive
                            ? "bg-[#D91842] text-white"
                            : "bg-[var(--od-bg)] text-[var(--od-text-secondary)]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[14.5px] font-bold text-[var(--od-text)]">
                          {isVi ? sc.labelVi : sc.labelEn}
                        </p>
                        <p className="mt-0.5 truncate text-[12.5px] text-[var(--od-text-muted)]">
                          {isVi ? sc.addressVi : sc.addressEn}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Routing Result Panel */}
            <div className="lg:col-span-7">
              <div className="h-full rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--od-border-soft)]">
                    <span className="inline-flex items-center gap-2 text-[13px] font-bold text-[var(--od-text)]">
                      <Compass className="h-4 w-4 text-[#D91842]" />
                      <span className="tnum">{activeScenario.coords}</span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold ${
                        activeScenario.isFallback
                          ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                          : "bg-[var(--success-bg)] text-[var(--success)]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          activeScenario.isFallback ? "bg-amber-500" : "bg-[#5E9B2E]"
                        }`}
                      />
                      {isVi ? activeScenario.statusVi : activeScenario.statusEn}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div className="rounded-[12px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--od-text-muted)]">
                        {isVi ? "Địa chỉ khách hàng" : "Guest Location"}
                      </p>
                      <p className="mt-1 text-[14px] font-semibold text-[var(--od-text)]">
                        {isVi ? activeScenario.addressVi : activeScenario.addressEn}
                      </p>
                    </div>

                    <div className="rounded-[12px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--od-text-muted)]">
                        {isVi ? "Nhà hàng được điều tuyến" : "Assigned Branch"}
                      </p>
                      <p className="mt-1 text-[14px] font-semibold text-[#D91842]">
                        {isVi ? activeScenario.matchedStoreVi : activeScenario.matchedStoreEn}
                      </p>
                    </div>

                    <div className="rounded-[12px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--od-text-muted)]">
                        {isVi ? "Vùng phục vụ (Zone)" : "Service Zone"}
                      </p>
                      <p className="mt-1 text-[13.5px] font-medium text-[var(--od-text)]">
                        {isVi ? activeScenario.zoneVi : activeScenario.zoneEn}
                      </p>
                    </div>

                    <div className="rounded-[12px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--od-text-muted)]">
                        {isVi ? "Khoảng cách · ETA · Phí giao" : "Distance · ETA · Fee"}
                      </p>
                      <p className="mt-1 text-[13.5px] font-semibold text-[var(--od-text)] tnum">
                        {activeScenario.distance} · {isVi ? activeScenario.etaVi : activeScenario.etaEn}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-[var(--od-text-muted)]">
                        {isVi ? activeScenario.feeVi : activeScenario.feeEn}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-[12px] bg-[#111013] px-4 py-3.5 text-[13.5px] leading-[1.55] text-white/90 flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5E9B2E]" />
                  <span>{isVi ? activeScenario.noteVi : activeScenario.noteEn}</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 4. CORE CAPABILITIES FOR ENTERPRISE QSR CHAINS
       * ===================================================================== */}
      <section className="bg-[var(--od-surface)] border-y border-[var(--od-border-soft)] py-16 sm:py-20">
        <Container>
          <div className="max-w-[740px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "KIẾN TRÚC CHUẨN CHUỖI QSR" : "ENTERPRISE QSR ARCHITECTURE"}
            </p>
            <h2 className="mt-3 text-[30px] sm:text-[40px] font-bold tracking-[-0.02em] leading-[1.12] text-[var(--od-text)]">
              {isVi
                ? "Đầy đủ cơ chế phân vùng như Pizza Hut, The Pizza Company & KFC."
                : "Every geofencing & routing control leading QSR chains rely on."}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Truck,
                title: isVi ? "Chế độ Delivery & Pick Up riêng biệt" : "Dedicated Delivery & Pickup Flows",
                body: isVi
                  ? "Khách chọn Đặt giao hàng hay Mua mang về ngay từ đầu. Cấu hình thực đơn, khung giờ, giá trị đơn tối thiểu và ưu đãi riêng cho từng chế độ."
                  : "Guests pick Delivery or Pickup upfront. Configure distinct menus, operating hours, minimum order thresholds, and promos per mode.",
              },
              {
                icon: MapPin,
                title: isVi ? "Vẽ vùng Polygon & Bán kính theo Lat/Long" : "Custom Polygon & Radius Geofencing",
                body: isVi
                  ? "Tự vẽ vùng giao hàng đa giác trực tiếp trên bản đồ theo cầu vượt, kênh rạch, quận huyện — không bị sai lệch như đo đường chim bay."
                  : "Draw exact multi-point delivery polygons along bridges, highways, and neighborhoods—far more accurate than simple radius circles.",
              },
              {
                icon: Store,
                title: isVi ? "Tự động đẩy đơn về đúng nhà hàng" : "Zero-Touch Store Routing",
                body: isVi
                  ? "Chuyển đổi địa chỉ khách thành tọa độ Lat/Long trong < 120ms, khớp chính xác chi nhánh quản lý Zone và đẩy thẳng đơn vào POS/KDS cửa hàng đó."
                  : "Geocodes guest addresses to Lat/Long in <120ms, matches the owning branch polygon, and injects tickets straight into that store's POS/KDS.",
              },
              {
                icon: Layers,
                title: isVi ? "Biểu phí giao hàng đa tầng theo Zone" : "Tiered Zone Delivery Pricing",
                body: isVi
                  ? "Thiết lập nhiều lớp vùng đồng tâm (Zone A 0–2km, Zone B 2–4km, Zone C 4–5km) với phí ship, ngưỡng freeship và thời gian giao dự kiến riêng."
                  : "Stack concentric or custom zones with independent delivery fees, free-delivery thresholds, and realistic prep+drive ETAs.",
              },
              {
                icon: GitBranch,
                title: isVi ? "Cân tải giờ cao điểm & Failover" : "Peak-Hour Throttling & Failover",
                body: isVi
                  ? "Khi một chi nhánh quá tải bếp hoặc tạm đóng, tự động chuyển đơn sang chi nhánh kế cận có vùng phủ giao thoa hoặc tăng ETA tự động."
                  : "When a store kitchen hits capacity or pauses delivery, automatically spill orders to overlapping branches or pad quoted ETAs.",
              },
              {
                icon: ShieldCheck,
                title: isVi ? "Bảo vệ lãnh thổ nhượng quyền (Franchise)" : "Franchise Territory Protection",
                body: isVi
                  ? "Đảm bảo không xảy ra tranh chấp đơn giữa các đối tác nhượng quyền nhờ ranh giới Zone minh bạch, đối soát doanh thu tách bạch từng cửa hàng."
                  : "Enforce clean non-overlapping franchise boundaries so every store receives 100% of orders and revenue inside its territory.",
              },
            ].map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-bg)] p-7"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-red-50)] text-[#D91842]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-[18.5px] font-bold text-[var(--od-text)]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[var(--od-text-muted)]">
                    {feature.body}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 5. END-TO-END FLOW: FROM ADDRESS INPUT TO KITCHEN TICKET
       * ===================================================================== */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-[700px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#D91842]">
              {isVi ? "LUỒNG XỬ LÝ 4 BƯỚC" : "HOW IT WORKS"}
            </p>
            <h2 className="mt-2.5 text-[28px] sm:text-[36px] font-bold tracking-[-0.02em] leading-[1.15] text-[var(--od-text)]">
              {isVi
                ? "Từ cú chạm địa chỉ đến phiếu bếp — hoàn toàn tự động."
                : "From address entry to kitchen ticket — completely automated."}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: isVi ? "Chọn Delivery hoặc Pick Up" : "Choose Delivery or Pickup",
                desc: isVi
                  ? "Khách chọn hình thức nhận món trên Website, Zalo Mini App, App di động hoặc Tổng đài."
                  : "Guests pick Delivery or Pickup on Web, Zalo Mini App, Mobile App, or Call Center.",
              },
              {
                step: "02",
                title: isVi ? "Xác định tọa độ Lat/Long" : "Resolve GPS Lat/Long",
                desc: isVi
                  ? "Gợi ý địa chỉ thông minh (Google Maps / Goong) hoặc lấy GPS thiết bị, trả về tọa độ chính xác."
                  : "Autocomplete address or read device GPS to pinpoint exact latitude & longitude.",
              },
              {
                step: "03",
                title: isVi ? "Khớp Zone & Tải thực đơn CN" : "Match Zone & Branch Menu",
                desc: isVi
                  ? "Khớp tọa độ với bản đồ Polygon Zone, tự động áp dụng thực đơn, tồn kho và phí giao của chi nhánh đó."
                  : "Matches coordinates against store polygons and loads that branch's live stock, pricing & fee.",
              },
              {
                step: "04",
                title: isVi ? "Đẩy POS & Gọi tài xế" : "Fire POS & Dispatch Courier",
                desc: isVi
                  ? "Đơn đổ thẳng về App Cửa hàng / POS / KDS của đúng chi nhánh và tự động gọi tài xế nội bộ hoặc 3PL."
                  : "Injects directly into the branch POS/KDS and auto-dispatches in-house drivers or 3PL.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6"
              >
                <span className="tnum text-[13px] font-bold text-[#D91842]">{s.step}</span>
                <h3 className="mt-2.5 text-[17px] font-bold text-[var(--od-text)]">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--od-text-muted)]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-[14px] text-[var(--od-text-muted)]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--od-text)]">
              <Clock className="h-4 w-4 text-[#D91842]" />
              {isVi ? "Kết nối đồng bộ cùng:" : "Works seamlessly with:"}
            </span>
            <Link href="/platform/ordering-merchant" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "Ứng dụng nhận đơn cửa hàng" : "Ordering Merchant"}
            </Link>
            <span>·</span>
            <Link href="/platform/multi-location-operations" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "Vận hành đa chi nhánh" : "Multi-location ops"}
            </Link>
            <span>·</span>
            <Link href="/platform/ordering-delivery" className="font-semibold text-[#D91842] hover:underline">
              {isVi ? "Quản lý giao hàng" : "Delivery Management"}
            </Link>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * 6. EMBEDDED DEMO CTA FORM
       * ===================================================================== */}
      <section
        id="demo-form"
        className="scroll-mt-24 bg-[#1B1A1F] py-20 sm:py-24 text-white"
      >
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:pt-2">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#F9D0D8]">
                {isVi ? "DEMO ĐIỀU TUYẾN THEO ZONE" : "ZONE ROUTING DEMO"}
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                {isVi
                  ? "Thiết lập bản đồ Zone cho toàn chuỗi của bạn trong vài phút."
                  : "Map delivery polygons for your entire chain in minutes."}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[#D4D3D8]">
                {isVi
                  ? "Đội ngũ OPERO sẽ dựng thử bản đồ Zone thực tế cho các chi nhánh của bạn và demo luồng Delivery / Pick Up đổ đơn thẳng về POS."
                  : "Our specialists will map your real branch territories and walk you through live Delivery & Pickup routing straight to POS."}
              </p>
              <ul className="mt-6 space-y-3 text-[15px] text-white/90">
                {[
                  isVi
                    ? "Hỗ trợ vẽ Polygon, bán kính & nhập KML/GeoJSON hàng loạt"
                    : "Draw polygons, radius zones, or bulk-import KML/GeoJSON",
                  isVi
                    ? "Đồng bộ trên Website, Zalo Mini App, App di động & Tổng đài"
                    : "Shared across Website, Zalo Mini App, Mobile App & Call Center",
                  isVi
                    ? "Sẵn sàng cho chuỗi từ 5 đến 500+ chi nhánh & nhượng quyền"
                    : "Built to scale from 5 to 500+ corporate & franchise locations",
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
                  {isVi ? "Đặt lịch demo giải pháp Zone Routing" : "Request a Zone Routing Demo"}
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
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[#3A393F]">
                          {isVi ? "Họ và tên *" : "Full name *"}
                        </label>
                        <input
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={isVi ? "Nguyễn Minh Anh" : "Jane Doe"}
                          className="h-11 w-full rounded-[10px] border border-[#DFDFE3] bg-white px-3.5 text-[14.5px] text-[#151417] focus:border-[#D91842] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[#3A393F]">
                          {isVi ? "Email công việc *" : "Work email *"}
                        </label>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@brand.vn"
                          className="h-11 w-full rounded-[10px] border border-[#DFDFE3] bg-white px-3.5 text-[14.5px] text-[#151417] focus:border-[#D91842] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[#3A393F]">
                          {isVi ? "Tên chuỗi / thương hiệu *" : "Brand / Chain name *"}
                        </label>
                        <input
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder={isVi ? "VD: Chuỗi Pizza ABC" : "e.g. Acme Pizza Group"}
                          className="h-11 w-full rounded-[10px] border border-[#DFDFE3] bg-white px-3.5 text-[14.5px] text-[#151417] focus:border-[#D91842] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[#3A393F]">
                          {isVi ? "Số lượng chi nhánh" : "Number of locations"}
                        </label>
                        <select
                          value={locations}
                          onChange={(e) => setLocations(e.target.value)}
                          className="h-11 w-full rounded-[10px] border border-[#DFDFE3] bg-white px-3.5 text-[14.5px] text-[#151417] focus:border-[#D91842] focus:outline-none"
                        >
                          <option value="1-9">1 – 9</option>
                          <option value="10-50">10 – 50</option>
                          <option value="51-200">51 – 200</option>
                          <option value="200+">200+</option>
                        </select>
                      </div>
                    </div>

                    {error && (
                      <p className="text-[13.5px] font-medium text-[#D91842]">{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#D91842] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#B8123A] disabled:opacity-60 cursor-pointer"
                    >
                      {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                      <span>
                        {isVi ? "Gửi yêu cầu demo" : "Request Demo"}
                      </span>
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
