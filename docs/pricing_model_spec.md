# OPERO.VN — PRICING MODEL & NEXT.JS PRICING PAGE HANDOFF

## 1. Triết lý Định giá & Thông điệp Chuyển đổi (Core Positioning)
* **Thông điệp chủ đạo:** **0% Hoa hồng đơn hàng — Trả phí cố định theo chi nhánh, giữ trọn biên lợi nhuận.**
* **Điểm neo tâm lý (Anchor):** Thay vì mất 25%–30% doanh thu mỗi đơn cho sàn giao đồ ăn (GrabFood/ShopeeFood), mỗi chi nhánh chỉ cần kéo trung bình **2 đơn/ngày** từ sàn về Zalo Mini App của Opero là đã dư tiền trả phí phần mềm cho cả tháng.
* **Cấu trúc 3 lớp doanh thu (Revenue Stack):**
  1. **Phí khởi tạo 1 lần (Setup Fee):** Thiết kế theo nhận diện thương hiệu, đăng ký Zalo Mini App chính chủ, chuẩn hóa menu và cấu hình đồng bộ POS.
  2. **Phí thuê bao định kỳ (SaaS Subscription):** Tính cố định theo chi nhánh/tháng (khuyến khích thanh toán theo năm để tiết kiệm 15–20%).
  3. **Cước tiêu dùng & Add-ons:** Tin nhắn Zalo ZNS theo lưu lượng thực tế, mô-đun POS bổ sung và kết nối F&B ERP (Zentry).

---

## 2. Cấu trúc Trang Pricing trên Next.js (`src/app/bang-gia/page.tsx`)

Trang bảng giá được thiết kế gồm **6 khối (Sections)** theo phễu chuyển đổi B2B SaaS hiện đại:

1. **Pricing Hero & Billing Toggle:**
   * **H1:** `Bảng giá minh bạch. 0% hoa hồng trên mọi đơn hàng.`
   * **Subheadline:** `Chọn gói phù hợp với quy mô chuỗi F&B của bạn. Không phí ẩn, không chia sẻ doanh thu khi quán bán chạy hơn.`
   * **Toggle chuyển đổi:** `Thanh toán theo Năm (Tiết kiệm 20% + Tặng 2 tháng SaaS)` vs. `Thanh toán theo Quý`.
2. **3-Column Pricing Cards (Khối 3 gói sản phẩm):** Làm nổi bật gói **Opero Growth** ở giữa với nhãn `Phổ biến nhất`.
3. **Interactive ROI Mini-Calculator (Công cụ tính Hoàn vốn nhanh):**
   * Thanh trượt cho CEO tự kéo: `Số chi nhánh` (1–30), `Số đơn sàn/ngày/quán` (10–200), `Giá trị đơn TB` (50k–300k).
   * Hiển thị ngay 2 con số lớn: **Lợi nhuận giữ lại mỗi tháng** (khi kéo 30% khách quen về Zalo) và **Số ngày hoàn vốn phí Setup**.
4. **Feature Comparison Matrix (Bảng so sánh tính năng chi tiết):** Chia rõ theo 5 nhóm: *Kênh Đặt món*, *Vận hành & Giao vận*, *Loyalty & Marketing*, *Hạ tầng & Dữ liệu*, *Hỗ trợ & Triển khai*.
5. **Add-ons & Ecosystem (Mô-đun mở rộng):** 3 thẻ bổ sung (Cước ZNS/CDP, Opero POS Add-on, Zentry F&B ERP Add-on).
6. **Pricing FAQ & Bottom CTA:** Giải đáp 5 thắc mắc phổ biến nhất trước khi chốt lịch Demo.

---

## 3. Chi tiết 3 Gói Sản phẩm (Pricing Tiers)

| Tiêu chí | Opero Lite *(1 cửa hàng)* | Opero Growth *(2 – 10 cửa hàng)* — **RECOMMENDED** | Opero Enterprise *(100+ quán / Nhượng quyền)* |
| :--- | :--- | :--- | :--- |
| **Đối tượng mục tiêu** | Quán đơn lẻ muốn giữ chân khách quen & chạy marketing trên Zalo. | Chuỗi F&B đang tăng trưởng muốn thoát phí sàn & đồng bộ đa điểm. | Tập đoàn F&B, thương hiệu nhượng quyền quy mô lớn. |
| **Định vị gói** | Fully Marketing Suite | Omnichannel Chain Ordering | Franchise & Scale Platform |
| **Phí SaaS (Thanh toán Năm)** | **390.000đ** / tháng | **890.000đ** / chi nhánh / tháng | **Liên hệ** (Chiết khấu theo bậc chi nhánh) |
| **Phí SaaS (Thanh toán Quý)** | **490.000đ** / tháng | **1.090.000đ** / chi nhánh / tháng | **Liên hệ** |
| **Phí khởi tạo (1 lần)** | **Miễn phí** (Tự thiết lập Self-serve) | **25.000.000đ** / chuỗi *(từ 15–30tr tùy độ phức tạp POS)* | **Báo giá theo dự án** |
| **Hoa hồng đơn hàng** | **0%** | **0%** | **0%** |
| **Kiến trúc hạ tầng** | Shared SaaS (Dùng chung nền tảng) | **Isolated Site** (Cơ sở dữ liệu tách biệt hoàn toàn) | **Isolated Site + Dedicated Worker** (Chịu tải Flash Sale) |
| **Zalo Mini App** | Gian hàng trên Mini App nền tảng (Duyệt 24h) | **Zalo Mini App riêng chính chủ** mang thương hiệu chuỗi | **Zalo Mini App riêng** + tích hợp SSO/App hiện có |
| **Nút CTA** | `Đăng ký dùng ngay` *(hoặc Danh sách chờ)* | `Đặt lịch Demo & Nhận báo giá` | `Liên hệ Tư vấn Enterprise` |

---

## 4. Ma trận Tính năng Chi tiết (Feature Matrix)

### Nhóm A: Kênh Đặt món & Trải nghiệm Thực khách
* **Zalo Mini App đặt món (0% hoa hồng):** Lite (Dùng chung nền tảng) | Growth (Chính chủ thương hiệu) | Enterprise (Chính chủ + Tùy biến sâu)
* **QR Code đặt món tại bàn (Table Ordering):** Lite (Có) | Growth (Có) | Enterprise (Có)
* **Branded Web Ordering (Đặt trên trình duyệt):** Lite (—) | Growth (Có) | Enterprise (Có)
* **Tự động định vị & chia đơn về chi nhánh gần nhất:** Lite (—) | Growth (Có) | Enterprise (Có)
* **Gom đơn nhóm văn phòng (Group Order):** Lite (—) | Growth (Có) | Enterprise (Có)

### Nhóm B: Vận hành, Thanh toán & Giao vận
* **Thanh toán VietQR động & Ví điện tử (MoMo/ZaloPay):** Lite (Có) | Growth (Có) | Enterprise (Có)
* **Tự động gọi giao vận (Ahamove, GrabExpress, Xanh SM):** Lite (—) | Growth (Có) | Enterprise (Có)
* **Đồng bộ đơn hàng trực tiếp vào POS (iPOS, KiotViet, Sapo...):** Lite (—) | Growth (Có) | Enterprise (Có + Custom API)
* **Quản lý tình trạng hết món theo từng chi nhánh:** Lite (Cơ bản) | Growth (Thời gian thực) | Enterprise (Thời gian thực)

### Nhóm C: Loyalty, CDP & Marketing Kéo khách từ Sàn
* **Tích điểm thành viên & Phân hạng (Bạc/Vàng/Kim cương):** Lite (Có) | Growth (Có) | Enterprise (Có)
* **Bộ công cụ Voucher kẹp túi (Bag Stuffer QR) kéo khách từ Grab/Shopee:** Lite (Có) | Growth (Có) | Enterprise (Có)
* **Gửi tin nhắn tự động qua Zalo ZNS (Xác nhận đơn, Nhắc quay lại):** Lite (Có) | Growth (Có) | Enterprise (Có)
* **CDP Phân nhóm khách hàng tự động (RFM, Win-back):** Lite (—) | Growth (Có) | Enterprise (Nâng cao + AI)

### Nhóm D: Quản trị Nhượng quyền & Mở rộng (Enterprise)
* **Khóa menu tổng & cho phép lệch giá theo vùng/chi nhánh:** Lite (—) | Growth (Cơ bản) | Enterprise (Đầy đủ)
* **Phân quyền đa cấp (HQ / Quản lý vùng / Chủ nhượng quyền):** Lite (—) | Growth (2 cấp) | Enterprise (Đa cấp tùy biến)
* **Tách ví thanh toán & đối soát chia sẻ doanh thu nhượng quyền:** Lite (—) | Growth (—) | Enterprise (Có)
* **Đồng bộ sổ cái kế toán & Bếp trung tâm (Zentry ERP):** Lite (—) | Growth (Add-on) | Enterprise (Tích hợp sẵn)

---

## 5. Mô-đun Mở rộng (Add-ons Section)

1. **Cước tin nhắn Zalo ZNS:** Tính đúng theo đơn giá niêm yết của Zalo (không thu chênh lệch), nạp trước theo gói lưu lượng linh hoạt.
2. **Opero POS Add-on (`+350.000đ/chi nhánh/tháng`):** Phần mềm bán hàng Web/Tablet gọn nhẹ dành cho các chi nhánh mới mở chưa muốn đầu tư hệ thống POS cồng kềnh.
3. **Zentry F&B ERP Add-on (`Liên hệ`):** Nâng cấp quản lý bếp trung tâm, định mức công thức (BOM), trừ kho nguyên liệu tự động và đối soát dòng tiền đa kênh bằng AI.

---

## 6. Câu hỏi Thường gặp về Giá (Pricing FAQ)

1. **Opero có thu thêm % hoa hồng khi doanh thu quán tăng mạnh không?**
   * *Trả lời:* Tuyệt đối không. Opero thu phí thuê bao cố định theo chi nhánh với **0% hoa hồng đơn hàng**. Dù chi nhánh của bạn bán 500 hay 5.000 đơn/tháng trên Zalo Mini App, chi phí phần mềm vẫn giữ nguyên.
2. **Tại sao gói Growth có phí khởi tạo ban đầu?**
   * *Trả lời:* Phí khởi tạo chi trả một lần duy nhất cho toàn bộ công sức kỹ thuật và thiết kế: dựng giao diện riêng theo bộ nhận diện thương hiệu, thực hiện thủ tục đăng ký Zalo Mini App chính chủ, chuẩn hóa danh mục món/topping, kết nối đồng bộ với POS hiện tại và đào tạo nhân viên vận hành.
3. **Chuỗi của tôi có được dùng thử miễn phí trước khi trả tiền không?**
   * *Trả lời:* Bạn có thể trải nghiệm bản Demo tương tác thực tế miễn phí bất cứ lúc nào. Khi triển khai chính thức trên Zalo Mini App riêng của thương hiệu, Opero áp dụng phí khởi tạo ban đầu và **tặng miễn phí 2 tháng sử dụng SaaS đầu tiên** để chuỗi yên tâm đo lường hiệu quả hoàn vốn.
4. **Tôi đang dùng iPOS / KiotViet / Sapo thì có phải bỏ POS cũ để chuyển sang Opero không?**
   * *Trả lời:* Không cần. Opero đóng vai trò cỗ máy kéo đơn hàng trực tiếp và giữ chân khách hàng, đồng bộ thẳng đơn đặt món về hệ thống POS bạn đang dùng để thu ngân không phải nhập tay.
5. **Hóa đơn xuất ra có chịu thuế GTGT không?**
   * *Trả lời:* Các hạng mục bản quyền và thuê bao phần mềm Opero thuộc đối tượng không chịu thuế GTGT theo quy định hiện hành. Các khoản mục phụ trợ như cước viễn thông ZNS hoặc thiết bị phần cứng (nếu có) sẽ được tách dòng và xuất hóa đơn minh bạch theo đúng quy định thuế.

---

## 7. Cấu trúc Dữ liệu TypeScript sẵn sàng cho Next.js (`src/data/pricing.ts`)

```typescript
export type BillingCycle = "yearly" | "quarterly";

export interface PricingTier {
  id: "lite" | "growth" | "enterprise";
  name: string;
  tagline: string;
  targetAudience: string;
  isPopular?: boolean;
  priceYearly: number | null; // null = "Liên hệ"
  priceQuarterly: number | null;
  priceUnit: string;
  setupFeeText: string;
  infrastructure: string;
  ctaText: string;
  ctaHref: string;
  highlights: string[];
}

export const operoPricingTiers: PricingTier[] = [
  {
    id: "lite",
    name: "Opero Lite",
    tagline: "Fully Marketing Suite cho quán đơn lẻ",
    targetAudience: "1 cửa hàng",
    priceYearly: 390000,
    priceQuarterly: 490000,
    priceUnit: "/ tháng",
    setupFeeText: "Miễn phí khởi tạo (Tự thiết lập)",
    infrastructure: "Shared SaaS Platform",
    ctaText: "Đăng ký dùng ngay",
    ctaHref: "/dang-ky?plan=lite",
    highlights: [
      "0% hoa hồng trên mọi đơn hàng",
      "Gian hàng trên Zalo Mini App nền tảng",
      "QR đặt món tại bàn & thanh toán VietQR",
      "Tích điểm Loyalty, phân hạng & Voucher",
      "Gửi tin nhắn tự động qua Zalo ZNS",
    ],
  },
  {
    id: "growth",
    name: "Opero Growth",
    tagline: "Kênh đặt món độc lập & CDP cho chuỗi F&B",
    targetAudience: "2 – 10 cửa hàng",
    isPopular: true,
    priceYearly: 890000,
    priceQuarterly: 1090000,
    priceUnit: "/ chi nhánh / tháng",
    setupFeeText: "Phí khởi tạo: 25.000.000đ / chuỗi (1 lần)",
    infrastructure: "Isolated Site (Dữ liệu tách biệt)",
    ctaText: "Đặt lịch Demo & Nhận báo giá",
    ctaHref: "/demo?plan=growth",
    highlights: [
      "Toàn bộ tính năng gói Lite",
      "Zalo Mini App riêng chính chủ thương hiệu",
      "Tự động gọi ship (Ahamove, GrabExpress, Xanh SM)",
      "Đồng bộ đơn hàng trực tiếp vào POS sẵn có",
      "CDP phân nhóm khách & kịch bản kéo khách từ sàn",
      "Tặng 2 tháng SaaS đầu tiên khi ký gói năm",
    ],
  },
  {
    id: "enterprise",
    name: "Opero Enterprise",
    tagline: "Quản trị nhượng quyền & mở rộng quy mô lớn",
    targetAudience: "100+ cửa hàng / Nhượng quyền",
    priceYearly: null,
    priceQuarterly: null,
    priceUnit: "Theo quy mô chuỗi",
    setupFeeText: "Triển khai & tích hợp tùy chỉnh",
    infrastructure: "Isolated Site + Dedicated Worker",
    ctaText: "Liên hệ Tư vấn Enterprise",
    ctaHref: "/demo?plan=enterprise",
    highlights: [
      "Toàn bộ tính năng gói Growth",
      "Khóa menu tổng & phân quyền giá theo vùng",
      "Tách ví thanh toán & đối soát nhượng quyền",
      "Hạ tầng chịu tải cao cho chiến dịch Flash Sale",
      "Tích hợp sâu API ERP / Zentry Bếp trung tâm",
    ],
  },
];
```