export type BillingCycle = "yearly" | "quarterly";

export interface PricingTier {
  id: "lite" | "growth" | "enterprise";
  name: string;
  positioningVi: string;
  positioningEn: string;
  taglineVi: string;
  taglineEn: string;
  targetAudienceVi: string;
  targetAudienceEn: string;
  isPopular?: boolean;
  priceYearly: number | null; // null = Contact sales
  priceQuarterly: number | null;
  priceUnitVi: string;
  priceUnitEn: string;
  setupFeeVi: string;
  setupFeeEn: string;
  infraBadgeVi: string;
  infraBadgeEn: string;
  dbOwnershipVi: string;
  dbOwnershipEn: string;
  sandboxVi: string;
  sandboxEn: string;
  tokenQuotaVi: string;
  tokenQuotaEn: string;
  ctaTextVi: string;
  ctaTextEn: string;
  highlightsVi: string[];
  highlightsEn: string[];
}

export const OPERO_PRICING_TIERS: PricingTier[] = [
  {
    id: "lite",
    name: "Opero Lite",
    positioningVi: "Fully Marketing Suite",
    positioningEn: "Fully Marketing Suite",
    taglineVi: "Giải pháp gọn nhẹ giúp quán đơn lẻ kéo khách quen & chạy marketing trên Zalo.",
    taglineEn: "Lightweight marketing & ordering suite for independent cafes and restaurants.",
    targetAudienceVi: "Khuyên dùng: 1 – 2 cửa hàng",
    targetAudienceEn: "Recommended: 1 – 2 locations",
    priceYearly: 390_000,
    priceQuarterly: 490_000,
    priceUnitVi: "/ tháng",
    priceUnitEn: "/ month",
    setupFeeVi: "Miễn phí khởi tạo (Tự thiết lập Self-serve)",
    setupFeeEn: "Free setup (Self-serve onboarding)",
    infraBadgeVi: "Shared SaaS (Dùng chung nền tảng)",
    infraBadgeEn: "Shared SaaS Platform",
    dbOwnershipVi: "Tách dữ liệu theo tài khoản SaaS",
    dbOwnershipEn: "Tenant-isolated SaaS account",
    sandboxVi: "Không gồm Sandbox riêng",
    sandboxEn: "No dedicated Sandbox",
    tokenQuotaVi: "300.000 CDP Token / năm (~16đ/Token nạp thêm)",
    tokenQuotaEn: "300,000 CDP Tokens / year (~16 VND/extra token)",
    ctaTextVi: "Đăng ký dùng ngay",
    ctaTextEn: "Start with Lite",
    highlightsVi: [
      "0% hoa hồng trên mọi đơn hàng trực tiếp",
      "Gian hàng trên Zalo Mini App nền tảng (duyệt 24h)",
      "QR đặt món tại bàn & thanh toán VietQR / MoMo / ZaloPay",
      "Tích điểm thành viên, phân hạng & Voucher kẹp túi",
      "Gửi tin nhắn tự động qua Zalo ZNS (theo Credit thực tế)",
    ],
    highlightsEn: [
      "0% commission on all direct orders",
      "Storefront on shared Zalo Mini App (24h approval)",
      "Table QR ordering & VietQR / MoMo / ZaloPay checkout",
      "Loyalty points, VIP tiers & bag-stuffer QR vouchers",
      "Automated Zalo ZNS notifications (pay-as-you-go Credit)",
    ],
  },
  {
    id: "growth",
    name: "Opero Growth",
    positioningVi: "Omnichannel Chain Ordering",
    positioningEn: "Omnichannel Chain Ordering",
    taglineVi:
      "Triển khai hệ thống Dedicated độc lập, khách hàng tự giữ chìa khóa Database và có môi trường Sandbox riêng.",
    taglineEn:
      "Dedicated single-tenant install where you hold your own database keys, plus a private Sandbox for training & testing.",
    targetAudienceVi: "Từ 3 cửa hàng trở lên",
    targetAudienceEn: "3+ locations",
    isPopular: true,
    priceYearly: 890_000,
    priceQuarterly: 1_090_000,
    priceUnitVi: "/ chi nhánh / tháng",
    priceUnitEn: "/ location / month",
    setupFeeVi: "Phí khởi tạo: 25.000.000đ / chuỗi (1 lần)",
    setupFeeEn: "One-time setup: 25,000,000 VND / chain",
    infraBadgeVi: "Dedicated Install (Độc lập, không dùng chung SaaS)",
    infraBadgeEn: "Dedicated Install (Zero shared SaaS data)",
    dbOwnershipVi: "Khách hàng giữ chìa khóa DB riêng — bảo mật tuyệt đối",
    dbOwnershipEn: "Customer-owned DB keys — exclusive access",
    sandboxVi: "Tặng kèm môi trường Sandbox đào tạo & thử nghiệm",
    sandboxEn: "Dedicated Sandbox for training & QA testing",
    tokenQuotaVi: "1.200.000 CDP Token / năm (~13đ/Token nạp thêm)",
    tokenQuotaEn: "1,200,000 CDP Tokens / year (~13 VND/extra token)",
    ctaTextVi: "Đặt lịch Demo & Nhận báo giá",
    ctaTextEn: "Book Demo & Get Quote",
    highlightsVi: [
      "Triển khai 1 bản cài Dedicated riêng — không share dữ liệu SaaS",
      "Khách hàng giữ toàn quyền chìa khóa Database riêng biệt",
      "Có sẵn môi trường Sandbox để đào tạo nhân viên & test thực đơn",
      "Zalo Mini App chính chủ + Website đặt hàng + App di động",
      "Điều tuyến Delivery & Pick Up theo tọa độ Lat/Long & Polygon Zone",
      "Đồng bộ POS (iPOS, KiotViet, Dcorp…) & tự gọi 3PL (Grab, Ahamove)",
      "Tặng 2 tháng SaaS đầu tiên khi thanh toán theo Năm",
    ],
    highlightsEn: [
      "Dedicated single-tenant deployment — never shared on SaaS",
      "You hold exclusive database keys — full data sovereignty",
      "Dedicated Sandbox environment for staff training & menu testing",
      "Branded Zalo Mini App + Ordering Website + Native Mobile App",
      "GPS Lat/Long & Polygon Zone Delivery & Pickup routing",
      "Direct POS sync & automated 3PL dispatch (GrabExpress, Ahamove)",
      "2 free SaaS months included with annual billing",
    ],
  },
  {
    id: "enterprise",
    name: "Opero Enterprise",
    positioningVi: "Franchise & Scale Platform",
    positioningEn: "Franchise & Scale Platform",
    taglineVi:
      "Hạ tầng Dedicated chịu tải Flash Sale, quản trị phân quyền đa cấp và đối soát nhượng quyền quy mô lớn.",
    taglineEn:
      "High-throughput Dedicated infrastructure with dedicated workers, multi-level franchise controls, and custom ERP integrations.",
    targetAudienceVi: "Chuỗi lớn / Nhượng quyền",
    targetAudienceEn: "Large Chains & Franchises",
    priceYearly: null,
    priceQuarterly: null,
    priceUnitVi: "Chiết khấu theo bậc chi nhánh",
    priceUnitEn: "Volume-tiered pricing",
    setupFeeVi: "Báo giá & lộ trình triển khai theo dự án",
    setupFeeEn: "Custom project scoping & onboarding",
    infraBadgeVi: "Dedicated Install + Dedicated Worker (Chịu tải Flash Sale)",
    infraBadgeEn: "Dedicated Install + Dedicated Worker",
    dbOwnershipVi: "Khách hàng giữ chìa khóa DB + chính sách bảo mật riêng",
    dbOwnershipEn: "Customer-owned DB keys + custom security SLA",
    sandboxVi: "Sandbox + Staging riêng biệt cho vận hành & IT",
    sandboxEn: "Dedicated Sandbox + Staging environments",
    tokenQuotaVi: "3.000.000+ CDP Token / năm (~8đ/Token nạp thêm)",
    tokenQuotaEn: "3,000,000+ CDP Tokens / year (~8 VND/extra token)",
    ctaTextVi: "Liên hệ Tư vấn Enterprise",
    ctaTextEn: "Contact Enterprise Sales",
    highlightsVi: [
      "Toàn bộ tính năng & kiến trúc Dedicated của gói Growth",
      "Dedicated Worker chịu tải cao cho chiến dịch Flash Sale lớn",
      "Khóa menu tổng & cho phép lệch giá linh hoạt theo vùng/chi nhánh",
      "Phân quyền đa cấp (HQ / Quản lý vùng / Chủ nhượng quyền)",
      "Tách ví thanh toán & đối soát chia sẻ doanh thu nhượng quyền",
      "Tích hợp API tùy chỉnh với POS nội bộ, ERP & Bếp trung tâm",
    ],
    highlightsEn: [
      "Everything in Opero Growth Dedicated architecture",
      "Dedicated Workers engineered for Flash Sale traffic spikes",
      "Master menu lock with regional & store-level price overrides",
      "Multi-tier RBAC (HQ / Regional Managers / Franchisees)",
      "Split settlement wallets & franchise royalty reconciliation",
      "Custom API integrations with in-house POS, ERP & central kitchens",
    ],
  },
];

export type MatrixCell = boolean | string;

export interface FeatureMatrixGroup {
  groupVi: string;
  groupEn: string;
  rows: {
    nameVi: string;
    nameEn: string;
    lite: MatrixCell;
    growth: MatrixCell;
    enterprise: MatrixCell;
  }[];
}

export const FEATURE_MATRIX_GROUPS: FeatureMatrixGroup[] = [
  {
    groupVi: "Nhóm A: Kênh Đặt món & Trải nghiệm Thực khách",
    groupEn: "Group A: Direct Ordering Channels & Guest Experience",
    rows: [
      {
        nameVi: "Zalo Mini App đặt món (0% hoa hồng)",
        nameEn: "Zalo Mini App ordering (0% commission)",
        lite: "Dùng chung nền tảng",
        growth: "Chính chủ thương hiệu",
        enterprise: "Chính chủ + Tùy biến sâu",
      },
      {
        nameVi: "Website đặt hàng chuẩn SEO / AEO / GEO",
        nameEn: "SEO / AEO / GEO Branded Ordering Website",
        lite: false,
        growth: true,
        enterprise: true,
      },
      {
        nameVi: "Ứng dụng di động thương hiệu riêng (iOS & Android)",
        nameEn: "Branded Native Mobile App (iOS & Android)",
        lite: false,
        growth: true,
        enterprise: true,
      },
      {
        nameVi: "Phần mềm Tổng đài đặt hàng (Call Center)",
        nameEn: "Ordering Call Center Console",
        lite: false,
        growth: true,
        enterprise: true,
      },
      {
        nameVi: "QR Code đặt món tại bàn (Table Ordering)",
        nameEn: "Table QR Code Ordering",
        lite: true,
        growth: true,
        enterprise: true,
      },
    ],
  },
  {
    groupVi: "Nhóm B: Vận hành, Giao hàng theo Zone & Thanh toán",
    groupEn: "Group B: Operations, Zone Routing & Payments",
    rows: [
      {
        nameVi: "Giao hàng & Mang về theo Zone (Lat/Long & Polygon)",
        nameEn: "Zone-Based Delivery & Pickup (Lat/Long & Polygon)",
        lite: false,
        growth: true,
        enterprise: true,
      },
      {
        nameVi: "Thanh toán VietQR động & Ví điện tử (MoMo, ZaloPay, ShopeePay)",
        nameEn: "Dynamic VietQR & E-Wallets (MoMo, ZaloPay, ShopeePay)",
        lite: true,
        growth: true,
        enterprise: true,
      },
      {
        nameVi: "Tự động gọi giao vận 3PL (Ahamove, GrabExpress, Xanh SM)",
        nameEn: "Automated 3PL Dispatch (Ahamove, GrabExpress, GreenSM)",
        lite: false,
        growth: true,
        enterprise: true,
      },
      {
        nameVi: "Đồng bộ đơn hàng trực tiếp vào POS (iPOS, KiotViet, Dcorp…)",
        nameEn: "Direct POS Order Injection (iPOS, KiotViet, Dcorp…)",
        lite: false,
        growth: true,
        enterprise: "Có + Custom API",
      },
      {
        nameVi: "Quản lý tình trạng hết món theo từng chi nhánh",
        nameEn: "Branch-level real-time item 86'ing",
        lite: "Cơ bản",
        growth: "Thời gian thực",
        enterprise: "Thời gian thực",
      },
    ],
  },
  {
    groupVi: "Nhóm C: Loyalty, CDP Marketing Automation & AI Marketing",
    groupEn: "Group C: Loyalty, CDP Marketing Automation & AI Marketing",
    rows: [
      {
        nameVi: "Tích điểm thành viên & Phân hạng (Bạc / Vàng / Kim cương)",
        nameEn: "Loyalty Points & VIP Tiers (Silver / Gold / Diamond)",
        lite: true,
        growth: true,
        enterprise: true,
      },
      {
        nameVi: "Voucher kẹp túi (Bag Stuffer QR) kéo khách từ Grab / Shopee",
        nameEn: "Bag-Stuffer QR Vouchers to convert marketplace diners",
        lite: true,
        growth: true,
        enterprise: true,
      },
      {
        nameVi: "Gửi tin nhắn tự động Zalo ZNS / SMS / Email (trừ ví Credit)",
        nameEn: "Automated Zalo ZNS / SMS / Email (via Credit wallet)",
        lite: true,
        growth: true,
        enterprise: true,
      },
      {
        nameVi: "CDP Phân khúc RFM, Kịch bản Win-back & AI Marketing",
        nameEn: "CDP RFM Segmentation, Win-back Flows & AI Marketing",
        lite: "Cơ bản (300K Token/năm)",
        growth: "Đầy đủ (1.2M Token/năm)",
        enterprise: "Nâng cao (3M+ Token/năm)",
      },
    ],
  },
  {
    groupVi: "Nhóm D: Hạ tầng Dedicated, Bảo mật Dữ liệu & Sandbox",
    groupEn: "Group D: Dedicated Infrastructure, Data Sovereignty & Sandbox",
    rows: [
      {
        nameVi: "Kiến trúc triển khai hệ thống",
        nameEn: "Deployment Architecture",
        lite: "Shared SaaS",
        growth: "Dedicated Install riêng",
        enterprise: "Dedicated + Worker riêng",
      },
      {
        nameVi: "Quyền sở hữu & chìa khóa cơ sở dữ liệu (Database Keys)",
        nameEn: "Customer-Owned Database Keys",
        lite: false,
        growth: "Khách hàng giữ chìa khóa",
        enterprise: "Khách hàng giữ chìa khóa",
      },
      {
        nameVi: "Môi trường Sandbox đào tạo nhân viên & thử nghiệm",
        nameEn: "Dedicated Sandbox for Training & Testing",
        lite: false,
        growth: true,
        enterprise: "Sandbox + Staging",
      },
    ],
  },
  {
    groupVi: "Nhóm E: Quản trị Nhượng quyền & Mở rộng (Enterprise)",
    groupEn: "Group E: Franchise Governance & Enterprise Scale",
    rows: [
      {
        nameVi: "Khóa menu tổng & cho phép lệch giá theo vùng/chi nhánh",
        nameEn: "Master menu lock with regional/branch price overrides",
        lite: false,
        growth: "Cơ bản",
        enterprise: "Đầy đủ",
      },
      {
        nameVi: "Phân quyền đa cấp (HQ / Quản lý vùng / Chủ nhượng quyền)",
        nameEn: "Multi-level RBAC (HQ / Regional / Franchisee)",
        lite: false,
        growth: "2 cấp",
        enterprise: "Đa cấp tùy biến",
      },
      {
        nameVi: "Tách ví thanh toán & đối soát chia sẻ doanh thu nhượng quyền",
        nameEn: "Split settlement wallets & franchise royalty reconciliation",
        lite: false,
        growth: false,
        enterprise: true,
      },
    ],
  },
];

export interface PricingFaqItem {
  qVi: string;
  qEn: string;
  aVi: string;
  aEn: string;
}

export const PRICING_FAQS: PricingFaqItem[] = [
  {
    qVi: "OPERO có thu thêm % hoa hồng khi doanh thu quán tăng mạnh không?",
    qEn: "Does OPERO charge any percentage commission as my order volume grows?",
    aVi: "Tuyệt đối không. OPERO thu phí thuê bao cố định theo chi nhánh với 0% hoa hồng đơn hàng. Dù chi nhánh của bạn bán 500 hay 5.000 đơn/tháng trên Website, Zalo Mini App hay App, chi phí phần mềm vẫn giữ nguyên.",
    aEn: "Never. OPERO charges a predictable flat fee per location with 0% order commission—whether a store handles 500 or 5,000 direct orders per month.",
  },
  {
    qVi: "Gói Opero Lite (Shared SaaS) khác gì với Opero Growth (Dedicated từ 3 cửa hàng)?",
    qEn: "How does Opero Lite (Shared SaaS) differ from Opero Growth (Dedicated for 3+ stores)?",
    aVi: "Nếu bạn có 1–2 cửa hàng, Opero Lite chạy trên hạ tầng Shared SaaS dùng chung giúp khởi tạo miễn phí và vận hành nhanh nhất. Từ 3 cửa hàng trở lên, Opero Growth triển khai 1 bản cài đặt Dedicated hoàn toàn độc lập: cơ sở dữ liệu tách biệt, chính bạn giữ chìa khóa Database (không ai khác có thể truy cập) và có sẵn môi trường Sandbox riêng để đào tạo nhân viên hoặc thử nghiệm chiến dịch.",
    aEn: "Opero Lite (1–2 stores) runs on our multi-tenant Shared SaaS for instant, zero-setup launch. Starting at 3+ locations, Opero Growth provisions a Dedicated single-tenant instance where you hold the database keys exclusively, plus a private Sandbox environment for staff training and QA testing.",
  },
  {
    qVi: "Cơ chế Token và Credit trong CDP Marketing Automation tính phí như thế nào?",
    qEn: "How do Tokens and Credits work for CDP Marketing Automation?",
    aVi: "Minh bạch theo 3 ví riêng biệt (tương tự chuẩn CDP doanh nghiệp): (1) Token dùng cho lượt thực thi các bước kịch bản tự động hóa — đã cấp sẵn 300K–3M+ Token/năm theo gói, nạp thêm chỉ từ 8đ–16đ/Token; (2) Credit (1.000đ = 1.000 Credit) dùng thanh toán cước thực tế gửi Zalo ZNS (~350đ–450đ/tin) hoặc SMS theo đúng đơn giá nhà mạng, không thu chênh lệch; (3) AI Credit dành riêng cho tác vụ sinh nội dung & lập lịch chiến dịch AI Marketing.",
    aEn: "We separate usage into 3 transparent wallets: (1) Tokens power automated CDP workflow executions (300K–3M+ included annually, top-ups from 8–16 VND/token); (2) Credits (1,000 VND = 1,000 Credits) pay exact pass-through carrier rates for Zalo ZNS and SMS with zero markup; (3) AI Credits cover AI Marketing content generation.",
  },
  {
    qVi: "Tại sao gói Growth có phí khởi tạo ban đầu 25.000.000đ?",
    qEn: "Why does Opero Growth have a one-time setup fee?",
    aVi: "Phí khởi tạo chi trả một lần duy nhất cho toàn bộ công sức kỹ thuật và triển khai hệ thống Dedicated riêng: dựng hạ tầng máy chủ & Database độc lập, thiết lập môi trường Sandbox, thiết kế giao diện theo nhận diện thương hiệu, đăng ký Zalo Mini App chính chủ, cấu hình Polygon Zone và kết nối đồng bộ POS.",
    aEn: "The one-time fee covers provisioning your dedicated instance, isolated database, Sandbox environment, custom brand UI, official Zalo Mini App approval, delivery zone mapping, and POS integration.",
  },
  {
    qVi: "Tôi đang dùng iPOS / KiotViet / Dcorp R-Keeper thì có phải bỏ POS cũ không?",
    qEn: "Do I need to replace my existing POS (iPOS, KiotViet, Dcorp)?",
    aVi: "Không cần. OPERO đóng vai trò cỗ máy kéo đơn trực tiếp và giữ chân khách hàng, đẩy đơn thẳng về hệ thống POS bạn đang sử dụng để thu ngân và bếp không phải nhập tay.",
    aEn: "No. OPERO integrates directly with your existing POS so online orders inject straight into your cashier and kitchen workflows without manual re-entry.",
  },
  {
    qVi: "Hóa đơn xuất ra có chịu thuế GTGT không?",
    qEn: "How is VAT handled on OPERO invoices?",
    aVi: "Các hạng mục bản quyền và thuê bao phần mềm OPERO thuộc đối tượng không chịu thuế GTGT theo quy định hiện hành. Các khoản mục cước viễn thông (Credit ZNS/SMS) sẽ được tách dòng và xuất hóa đơn minh bạch theo đúng quy định thuế.",
    aEn: "OPERO software licensing and SaaS subscriptions follow Vietnam's VAT-exempt software regulations, while pass-through telecom/ZNS credits are itemized transparently on invoices.",
  },
];
