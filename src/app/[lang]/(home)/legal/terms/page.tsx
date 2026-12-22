import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { siteConfig } from "@/lib/site-config";
import { LegalDocumentView, type LegalSection } from "../_components/legal-document-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi ? "Điều khoản dịch vụ" : "Terms of Service",
    description: isVi
      ? "Điều khoản dịch vụ quy định quyền, nghĩa vụ và nguyên tắc sử dụng nền tảng đặt hàng & tăng trưởng OPERO thuộc CÔNG TY TNHH CÔNG NGHỆ DAPP."
      : "Terms of Service governing access to and use of the OPERO platform operated by DAPP Technology Co., Ltd.",
    path: "/legal/terms",
  });
}

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "pham-vi-ap-dung",
    titleVi: "1. Phạm vi áp dụng & Chấp nhận điều khoản",
    titleEn: "1. Scope & Acceptance of Terms",
    paragraphsVi: [
      `Điều khoản dịch vụ này (“Điều khoản”) là thỏa thuận pháp lý ràng buộc giữa Quý khách hàng (“Khách hàng” hoặc “Bạn” — bao gồm chủ tài khoản, doanh nghiệp, đại lý và nhân sự được phân quyền) với ${siteConfig.companyLegal} (“OPERO”).`,
      "Điều khoản áp dụng cho toàn bộ website, ứng dụng, API và hệ sinh thái sản phẩm do OPERO cung cấp, bao gồm nhưng không giới hạn ở: +4 Kênh đặt hàng trực tiếp (Website, Zalo Mini App, Ứng dụng di động, Tổng đài đặt hàng), Giao hàng & Mang về theo Zone, Bảng điều khiển cửa hàng, Loyalty, CDP Marketing Automation và AI Marketing.",
      "Việc bạn đăng ký tài khoản, ký hợp đồng hoặc tiếp tục sử dụng dịch vụ đồng nghĩa với việc bạn đã đọc, hiểu và đồng ý tuân thủ toàn bộ các điều khoản này cùng Chính sách bảo mật và bảo vệ dữ liệu cá nhân của OPERO.",
    ],
    paragraphsEn: [
      `These Terms of Service (“Terms”) form a binding legal agreement between you (“Customer” — including account owners, businesses, agencies, and authorized staff) and ${siteConfig.companyLegal} (“OPERO”).`,
      "These Terms govern all websites, apps, APIs, and products provided by OPERO, including our 4 Direct Ordering Channels, Zone-Based Delivery & Pickup, Merchant Dashboard, Loyalty, CDP Marketing Automation, and AI Marketing.",
      "By creating an account, executing an order form, or using the platform, you agree to these Terms and our Privacy & Personal Data Protection Policy.",
    ],
  },
  {
    id: "tai-khoan",
    titleVi: "2. Tài khoản và Điều kiện sử dụng",
    titleEn: "2. Account Eligibility & Responsibilities",
    paragraphsVi: [
      "Để đăng ký và vận hành cửa hàng/chuỗi trên OPERO, Khách hàng cam kết đáp ứng đầy đủ các điều kiện sau:",
    ],
    paragraphsEn: [
      "To register and operate on OPERO, you represent and agree that:",
    ],
    bulletsVi: [
      "Có đầy đủ năng lực hành vi dân sự hoặc tư cách pháp nhân hợp pháp theo quy định pháp luật Việt Nam để kinh doanh lĩnh vực F&B/thương mại.",
      "Cung cấp thông tin đăng ký trung thực, chính xác và cập nhật kịp thời khi có thay đổi (tên doanh nghiệp, mã số thuế, thông tin người đại diện, địa chỉ chi nhánh).",
      "Chủ tài khoản chịu hoàn toàn trách nhiệm bảo mật mật khẩu, phân quyền nhân viên và chịu trách nhiệm pháp lý đối với mọi hoạt động phát sinh dưới tài khoản của mình.",
    ],
    bulletsEn: [
      "You have full legal capacity or corporate authority to operate your business and enter into this agreement.",
      "All registration, billing, and business information provided is accurate and kept up to date.",
      "You are responsible for safeguarding account credentials, managing staff permissions, and all activity occurring under your account.",
    ],
  },
  {
    id: "quy-dinh-su-dung",
    titleVi: "3. Quy định chung & Hành vi nghiêm cấm",
    titleEn: "3. Acceptable Use & Prohibited Conduct",
    paragraphsVi: [
      "Khách hàng cam kết sử dụng nền tảng OPERO đúng mục đích kinh doanh hợp pháp và không thực hiện bất kỳ hành vi nào sau đây:",
    ],
    paragraphsEn: [
      "You agree to use OPERO lawfully and refrain from any of the following prohibited actions:",
    ],
    bulletsVi: [
      "Kinh doanh hàng hóa, thực phẩm cấm, hàng giả, vi phạm quy định vệ sinh an toàn thực phẩm hoặc vi phạm pháp luật hiện hành.",
      "Phát tán tin nhắn rác (spam), lừa đảo thông qua các công cụ CDP, Zalo ZNS, SMS hoặc Email.",
      "Sao chép, dịch ngược mã nguồn, khai thác lỗ hổng bảo mật, tấn công từ chối dịch vụ (DDoS) hoặc gây ảnh hưởng đến sự ổn định của hệ thống.",
      "Sử dụng thương hiệu, hình ảnh, nội dung vi phạm bản quyền hoặc quyền sở hữu trí tuệ của bên thứ ba.",
    ],
    bulletsEn: [
      "Selling prohibited goods, counterfeit items, or products violating food safety or local laws.",
      "Sending spam, deceptive promotions, or unlawful communications via CDP, Zalo ZNS, SMS, or Email.",
      "Reverse-engineering, probing vulnerabilities, launching DDoS attacks, or disrupting platform stability.",
      "Infringing upon third-party copyrights, trademarks, or intellectual property rights.",
    ],
  },
  {
    id: "quyen-trach-nhiem-opero",
    titleVi: "4. Quyền và trách nhiệm của OPERO",
    titleEn: "4. Rights and Responsibilities of OPERO",
    paragraphsVi: [
      "OPERO cam kết cung cấp hạ tầng công nghệ ổn định, bảo mật và liên tục cải tiến sản phẩm nhằm hỗ trợ Khách hàng vận hành hiệu quả:",
    ],
    paragraphsEn: [
      "OPERO is committed to delivering reliable, secure infrastructure and continuous product improvements:",
    ],
    bulletsVi: [
      "Duy trì vận hành hệ thống với mục tiêu độ sẵn sàng cao (SLA 99,99% đối với các gói Dedicated/Enterprise), thực hiện bảo trì định kỳ có thông báo trước.",
      "Cung cấp hỗ trợ kỹ thuật qua các kênh chính thức (hotline, email, Zalo hỗ trợ) trong khung giờ làm việc đã công bố.",
      "Có quyền nâng cấp tính năng, điều chỉnh kiến trúc kỹ thuật hoặc tạm khóa quyền truy cập nếu phát hiện dấu hiệu vi phạm nghiêm trọng Điều khoản hoặc rủi ro an ninh.",
    ],
    bulletsEn: [
      "Maintain high system availability (99.99% uptime SLA target on Dedicated/Enterprise tiers) with advance notice for scheduled maintenance.",
      "Provide technical support via official channels (hotline, email, and official Zalo) during published hours.",
      "Reserve the right to release updates, improve architecture, or suspend access in the event of severe Terms violations or security threats.",
    ],
  },
  {
    id: "phi-dich-vu",
    titleVi: "5. Phí dịch vụ, Thanh toán & Cơ chế Token/Credit",
    titleEn: "5. Fees, Billing & Token/Credit Policy",
    paragraphsVi: [
      "OPERO áp dụng mô hình phí thuê bao minh bạch với 0% hoa hồng đơn hàng theo bảng giá công bố tại trang /pricing hoặc theo báo giá/hợp đồng riêng:",
    ],
    paragraphsEn: [
      "OPERO operates on transparent subscription pricing with 0% order commission as published on /pricing or your executed Order Form:",
    ],
    bulletsVi: [
      "Phí khởi tạo (Setup Fee) được thanh toán một lần trước khi triển khai hệ thống Dedicated (áp dụng từ gói Opero Growth trở lên).",
      "Phí thuê bao định kỳ (theo Quý hoặc Năm) được thanh toán trước kỳ sử dụng. Phần mềm thuộc đối tượng không chịu thuế GTGT theo quy định hiện hành.",
      "Đối với tính năng CDP Marketing Automation & AI Marketing: Token thực thi kịch bản được cấp sẵn theo gói năm và có thể nạp thêm linh hoạt; Credit (1.000đ = 1.000 Credit) dùng thanh toán cước thực tế gửi Zalo ZNS / SMS theo đúng đơn giá nhà cung cấp.",
      "Các khoản phí khởi tạo, phí gói đã kích hoạt và Credit/Token đã tiêu thụ không được hoàn lại, trừ trường hợp hai bên có thỏa thuận khác bằng văn bản.",
    ],
    bulletsEn: [
      "One-time setup fees are payable prior to Dedicated deployment provisioning (Opero Growth and above).",
      "Recurring subscription fees (Quarterly or Annual) are billed in advance in accordance with applicable tax rules.",
      "For CDP Marketing Automation & AI Marketing: workflow Tokens are bundled annually with optional top-ups, and prepaid Credits (1,000 VND = 1,000 Credits) pay exact pass-through Zalo ZNS/SMS fees.",
      "Setup fees, activated subscription periods, and consumed Credits/Tokens are non-refundable unless otherwise agreed in writing.",
    ],
  },
  {
    id: "so-huu-tri-tue",
    titleVi: "6. Quyền sở hữu trí tuệ & Dữ liệu Khách hàng",
    titleEn: "6. Intellectual Property & Customer Data Ownership",
    paragraphsVi: [
      "Toàn bộ mã nguồn, giao diện nền tảng, thương hiệu, tài liệu kỹ thuật và thuật toán của OPERO thuộc quyền sở hữu trí tuệ độc quyền của CÔNG TY TNHH CÔNG NGHỆ DAPP.",
      "Toàn bộ dữ liệu thực đơn, hình ảnh thương hiệu, đơn hàng và thông tin thực khách thuộc quyền sở hữu 100% của Khách hàng. Đặc biệt ở gói Opero Growth và Enterprise (triển khai Dedicated), Khách hàng nắm giữ chìa khóa cơ sở dữ liệu riêng và có thể yêu cầu xuất dữ liệu bất kỳ lúc nào.",
    ],
    paragraphsEn: [
      "All platform source code, architecture, trademarks, documentation, and algorithms remain the exclusive intellectual property of DAPP Technology Co., Ltd.",
      "All brand assets, menus, orders, and guest records belong 100% to the Customer. On Opero Growth and Enterprise (Dedicated deployments), the Customer holds exclusive database keys and may export data at any time.",
    ],
  },
  {
    id: "ben-thu-ba",
    titleVi: "7. Dịch vụ tích hợp của bên thứ ba",
    titleEn: "7. Third-Party Integrations",
    paragraphsVi: [
      "Nền tảng OPERO hỗ trợ kết nối với các dịch vụ bên thứ ba như phần mềm POS (iPOS, KiotViet, Dcorp R-Keeper…), cổng thanh toán (MoMo, ZaloPay, ShopeePay, VietQR), hãng giao vận 3PL (GrabExpress, Ahamove, GreenSM) và nền tảng Zalo OA/ZNS.",
      "Việc sử dụng các dịch vụ bên thứ ba tuân theo điều khoản và chính sách riêng của từng nhà cung cấp đó. OPERO hỗ trợ kết nối kỹ thuật nhưng không chịu trách nhiệm đối với gián đoạn hoặc tranh chấp phát sinh trực tiếp từ phía nhà cung cấp bên thứ ba.",
    ],
    paragraphsEn: [
      "OPERO integrates with third-party providers including POS systems, payment gateways, 3PL delivery fleets, and Zalo OA/ZNS.",
      "Your use of third-party services is governed by their respective terms. OPERO maintains the technical connectors but is not liable for outages or disputes originating directly from third-party providers.",
    ],
  },
  {
    id: "cham-dut-mien-tru",
    titleVi: "8. Tạm ngưng, Chấm dứt & Giới hạn trách nhiệm",
    titleEn: "8. Suspension, Termination & Limitation of Liability",
    paragraphsVi: [
      "Khách hàng có quyền chấm dứt sử dụng dịch vụ khi hết kỳ hạn thanh toán bằng thông báo trước ít nhất 15 ngày. OPERO có quyền tạm ngưng dịch vụ nếu Khách hàng quá hạn thanh toán hoặc vi phạm nghiêm trọng Mục 3 của Điều khoản này.",
      "Trong mọi trường hợp, tổng trách nhiệm bồi thường của OPERO (nếu có) không vượt quá tổng số phí thuê bao phần mềm mà Khách hàng đã thanh toán thực tế cho OPERO trong 03 tháng gần nhất trước thời điểm phát sinh sự kiện.",
    ],
    paragraphsEn: [
      "You may cancel at the end of a billing cycle with at least 15 days' notice. OPERO may suspend service for overdue invoices or material breaches of Section 3.",
      "To the maximum extent permitted by law, OPERO's aggregate liability shall not exceed the actual software subscription fees paid by the Customer during the three (3) months preceding the claim.",
    ],
  },
  {
    id: "luat-ap-dung",
    titleVi: "9. Luật áp dụng, Giải quyết tranh chấp & Cập nhật",
    titleEn: "9. Governing Law, Disputes & Updates",
    paragraphsVi: [
      "Điều khoản dịch vụ này được điều chỉnh và giải thích theo pháp luật nước Cộng hòa Xã hội Chủ nghĩa Việt Nam. Mọi tranh chấp phát sinh sẽ được ưu tiên giải quyết thông qua thương lượng thiện chí; nếu không đạt được thỏa thuận trong vòng 30 ngày, tranh chấp sẽ được đưa ra Tòa án có thẩm quyền tại TP. Hồ Chí Minh giải quyết.",
      "OPERO có quyền cập nhật, sửa đổi Điều khoản dịch vụ để phù hợp với quy định pháp luật và tính năng mới. Phiên bản cập nhật sẽ được công bố trực tiếp tại trang này và có hiệu lực kể từ ngày đăng tải.",
    ],
    paragraphsEn: [
      "These Terms are governed by the laws of the Socialist Republic of Vietnam. Any dispute shall first be resolved amicably; if unresolved within 30 days, it shall be submitted to the competent court in Ho Chi Minh City.",
      "OPERO may update these Terms periodically to reflect legal changes or new capabilities. Updated versions take effect upon publication on this page.",
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalDocumentView
      kind="terms"
      badgeVi="ĐIỀU KHOẢN PHÁP LÝ"
      badgeEn="LEGAL TERMS"
      titleVi="Điều khoản dịch vụ"
      titleEn="Terms of Service"
      subtitleVi="Thỏa thuận quy định quyền, nghĩa vụ và nguyên tắc sử dụng hệ sinh thái phần mềm đặt hàng, vận hành và tăng trưởng OPERO."
      subtitleEn="Agreement governing rights, obligations, and acceptable use of the OPERO ordering, operations, and growth platform."
      effectiveDateVi="Cập nhật gần nhất: 22/12/2026"
      effectiveDateEn="Last updated: Dec 22, 2026"
      sections={TERMS_SECTIONS}
    />
  );
}
