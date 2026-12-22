import type { Metadata } from "next";
import { buildPageMetadata } from "@/utils/metadata";
import { siteConfig } from "@/lib/site-config";
import { LegalDocumentView, type LegalSection } from "../_components/legal-document-view";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const isVi = lang === "vi";
  return buildPageMetadata({
    title: isVi
      ? "Chính sách bảo mật và bảo vệ dữ liệu cá nhân"
      : "Privacy & Personal Data Protection Policy",
    description: isVi
      ? "Chính sách bảo mật và bảo vệ dữ liệu cá nhân của OPERO (CÔNG TY TNHH CÔNG NGHỆ DAPP) tuân thủ Nghị định 13/2023/NĐ-CP và pháp luật hiện hành."
      : "Privacy and Personal Data Protection Policy of OPERO (DAPP Technology Co., Ltd.) governing collection, processing, storage, and security of personal data.",
    path: "/legal/privacy",
  });
}

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "gioi-thieu",
    titleVi: "1. Giới thiệu",
    titleEn: "1. Introduction",
    paragraphsVi: [
      `Chính sách bảo mật và bảo vệ dữ liệu cá nhân này (“Chính sách”) mô tả cách ${siteConfig.companyLegal} (đơn vị vận hành nền tảng ${siteConfig.name} tại ${siteConfig.domain}) thu thập, lưu trữ, sử dụng, chia sẻ và bảo vệ dữ liệu cá nhân của Khách hàng, đối tác và người dùng khi truy cập website hoặc sử dụng hệ sinh thái phần mềm ${siteConfig.name}.`,
      "Chính sách này là một phần không thể tách rời của Điều khoản dịch vụ và Hợp đồng cung cấp dịch vụ giữa OPERO và Khách hàng, được xây dựng tuân thủ quy định của pháp luật Việt Nam về bảo vệ dữ liệu cá nhân (bao gồm Nghị định 13/2023/NĐ-CP và các văn bản sửa đổi, bổ sung có liên quan).",
    ],
    paragraphsEn: [
      `This Privacy & Personal Data Protection Policy (“Policy”) explains how ${siteConfig.companyLegal} (operator of ${siteConfig.name} at ${siteConfig.domain}) collects, stores, processes, shares, and safeguards personal data when you visit our website or use the ${siteConfig.name} platform.`,
      "This Policy forms an integral part of our Terms of Service and Service Agreements, aligned with applicable Vietnamese personal data protection regulations (including Decree 13/2023/ND-CP).",
    ],
  },
  {
    id: "loai-du-lieu",
    titleVi: "2. Loại dữ liệu cá nhân được xử lý",
    titleEn: "2. Types of Personal Data Processed",
    paragraphsVi: [
      "Tùy theo phạm vi dịch vụ mà Khách hàng đăng ký và sử dụng trên nền tảng OPERO, chúng tôi có thể xử lý các nhóm dữ liệu cá nhân cơ bản và dữ liệu phát sinh trong quá trình vận hành:",
    ],
    paragraphsEn: [
      "Depending on the services you activate on OPERO, we may process the following categories of personal and operational data:",
    ],
    bulletsVi: [
      "Thông tin định danh & liên hệ: họ và tên, số điện thoại, địa chỉ email, chức danh, tên thương hiệu/doanh nghiệp, mã số thuế và địa chỉ chi nhánh.",
      "Thông tin tài khoản & xác thực: tên đăng nhập, nhật ký phiên truy cập, phân quyền vai trò (Admin, Quản lý khu vực, Thu ngân/Cửa hàng).",
      "Dữ liệu giao dịch & đơn hàng (khi khách hàng sử dụng các kênh đặt món): thông tin người nhận hàng, địa chỉ giao hàng, tọa độ định vị (Lat/Long) phục vụ điều tuyến Zone, lịch sử đặt món và điểm thưởng Loyalty.",
      "Dữ liệu kỹ thuật & tương tác: địa chỉ IP, loại thiết bị, trình duyệt, cookie và nhật ký hệ thống nhằm đảm bảo an ninh và tối ưu hiệu năng.",
    ],
    bulletsEn: [
      "Identity & contact details: full name, phone number, work email, job title, brand/company name, tax ID, and branch addresses.",
      "Account & authentication data: login credentials, session logs, and role-based permissions.",
      "Order & fulfillment data: recipient details, delivery address, GPS coordinates (Lat/Long) for Zone Routing, order history, and loyalty balances.",
      "Technical & telemetry data: IP address, device/browser metadata, cookies, and diagnostic logs to maintain security and uptime.",
    ],
  },
  {
    id: "cach-thu-thap",
    titleVi: "3. Cách thức thu thập dữ liệu",
    titleEn: "3. How We Collect Data",
    paragraphsVi: [
      "OPERO thu thập dữ liệu cá nhân thông qua các phương thức minh bạch và hợp pháp sau:",
    ],
    paragraphsEn: [
      "OPERO collects personal data transparently through the following lawful channels:",
    ],
    bulletsVi: [
      "Trực tiếp từ Khách hàng khi đăng ký dùng thử, đặt lịch demo, gửi biểu mẫu liên hệ, ký kết hợp đồng hoặc trao đổi qua hotline, email và Zalo chính thức.",
      "Trong quá trình Khách hàng cấu hình và vận hành các kênh bán hàng (Website, Zalo Mini App, Ứng dụng di động, Tổng đài đặt hàng, CDP Marketing Automation).",
      "Từ các hệ thống bên thứ ba mà Khách hàng chủ động cấp quyền kết nối (ví dụ: phần mềm POS, cổng thanh toán VietQR/MoMo/ZaloPay, đối tác giao vận 3PL, Zalo OA/ZNS).",
      "Tự động thông qua cookie và công cụ phân tích tiêu chuẩn khi truy cập website opero.vn.",
    ],
    bulletsEn: [
      "Directly from you when requesting a demo, submitting a contact form, signing a service agreement, or communicating via hotline, email, or official Zalo.",
      "During platform configuration and day-to-day operations across your Website, Zalo Mini App, Mobile App, Call Center, and CDP Marketing Automation.",
      "From third-party integrations explicitly authorized by you (POS systems, payment gateways, 3PL couriers, Zalo OA/ZNS).",
      "Automatically via cookies and standard web analytics when browsing opero.vn.",
    ],
  },
  {
    id: "muc-dich-xu-ly",
    titleVi: "4. Mục đích xử lý dữ liệu cá nhân",
    titleEn: "4. Purposes of Processing Personal Data",
    paragraphsVi: [
      "Dữ liệu cá nhân chỉ được sử dụng cho các mục đích chính đáng, rõ ràng và trực tiếp phục vụ quyền lợi của Khách hàng:",
    ],
    paragraphsEn: [
      "Personal data is processed strictly for legitimate, clearly defined operational purposes:",
    ],
    bulletsVi: [
      "Cung cấp, cài đặt, vận hành và hỗ trợ kỹ thuật cho các giải pháp đặt hàng, điều tuyến theo Zone, Loyalty, CDP và AI Marketing.",
      "Xác thực tài khoản, đối soát thanh toán, xuất hóa đơn tài chính và thực hiện nghĩa vụ hợp đồng.",
      "Liên hệ tư vấn giải pháp, gửi thông báo nâng cấp hệ thống, cảnh báo bảo mật hoặc phản hồi yêu cầu hỗ trợ kỹ thuật.",
      "Phòng chống gian lận, ngăn chặn truy cập trái phép và tuân thủ các yêu cầu hợp pháp từ cơ quan nhà nước có thẩm quyền.",
    ],
    bulletsEn: [
      "Provisioning, operating, and supporting your ordering channels, Zone Routing, Loyalty, CDP, and AI Marketing workflows.",
      "Account authentication, billing reconciliation, invoicing, and fulfilling contractual obligations.",
      "Responding to demo/support inquiries, delivering critical security alerts, and sharing service updates.",
      "Preventing fraud, blocking unauthorized access, and complying with lawful regulatory requests.",
    ],
  },
  {
    id: "ben-xu-ly",
    titleVi: "5. Tổ chức, cá nhân được xử lý dữ liệu cá nhân của khách hàng",
    titleEn: "5. Parties Authorized to Process Data",
    paragraphsVi: [
      "OPERO cam kết không bán, cho thuê hoặc trao đổi dữ liệu cá nhân của Khách hàng cho bất kỳ bên thứ ba nào vì mục đích thương mại trái phép. Dữ liệu chỉ được chia sẻ có kiểm soát trong các trường hợp cần thiết sau:",
    ],
    paragraphsEn: [
      "OPERO never sells, rents, or trades your personal data. Controlled access is granted only where strictly required to deliver the service:",
    ],
    bulletsVi: [
      "Đội ngũ kỹ thuật, triển khai và chăm sóc khách hàng của CÔNG TY TNHH CÔNG NGHỆ DAPP theo nguyên tắc phân quyền tối thiểu (Least Privilege) và ràng buộc bảo mật NDA.",
      "Các nhà cung cấp hạ tầng máy chủ đám mây, cơ sở dữ liệu, cổng thanh toán, hãng giao vận 3PL và đối tác viễn thông (Zalo ZNS/SMS/Email) mà Khách hàng kích hoạt tích hợp.",
      "Cơ quan nhà nước có thẩm quyền khi có yêu cầu bằng văn bản theo đúng trình tự pháp luật Việt Nam.",
    ],
    bulletsEn: [
      "Authorized engineering, onboarding, and support personnel of DAPP Technology Co., Ltd. under strict least-privilege access and confidentiality obligations.",
      "Cloud hosting, database, payment gateway, 3PL delivery, and messaging (Zalo ZNS/SMS/Email) sub-processors enabled by your configuration.",
      "Competent government authorities upon valid written legal request under Vietnamese law.",
    ],
  },
  {
    id: "luu-tru-du-lieu",
    titleVi: "6. Lưu trữ dữ liệu cá nhân",
    titleEn: "6. Data Storage & Retention",
    paragraphsVi: [
      "Thời gian lưu trữ: Dữ liệu cá nhân được lưu trữ trong suốt thời gian Khách hàng duy trì tài khoản/hợp đồng dịch vụ với OPERO và trong thời hạn bổ sung cần thiết theo quy định pháp luật về kế toán, thuế hoặc giải quyết tranh chấp.",
      "Phân tách hạ tầng theo gói dịch vụ: Với gói Opero Lite, dữ liệu được phân tách logic an toàn trên nền tảng Shared SaaS. Từ gói Opero Growth (từ 3 cửa hàng trở lên) và Enterprise, mỗi thương hiệu được triển khai 1 bản cài Dedicated độc lập với cơ sở dữ liệu tách biệt hoàn toàn — Khách hàng tự nắm giữ chìa khóa Database và toàn quyền sở hữu 100% dữ liệu thực khách.",
    ],
    paragraphsEn: [
      "Retention period: Personal data is retained for the duration of your active subscription/contract and any additional period required by applicable tax, accounting, or dispute-resolution laws.",
      "Tiered isolation: Opero Lite uses logically isolated multi-tenant SaaS storage. Starting from Opero Growth (3+ stores) and Enterprise, each brand receives a Dedicated single-tenant deployment with an isolated database where the Customer holds exclusive database keys and 100% guest data sovereignty.",
    ],
  },
  {
    id: "bao-ve-du-lieu",
    titleVi: "7. Bảo vệ dữ liệu của khách hàng",
    titleEn: "7. How We Protect Your Data",
    paragraphsVi: [
      "OPERO áp dụng đồng bộ các biện pháp kỹ thuật và tổ chức để bảo vệ dữ liệu khỏi mất mát, truy cập trái phép hoặc rò rỉ:",
    ],
    paragraphsEn: [
      "OPERO enforces layered technical and organizational safeguards against unauthorized access, loss, or disclosure:",
    ],
    bulletsVi: [
      "Mã hóa toàn bộ đường truyền dữ liệu bằng giao thức TLS/SSL (HTTPS) và mã hóa mật khẩu bằng thuật toán băm an toàn.",
      "Kiểm soát truy cập theo vai trò (RBAC), sao lưu dữ liệu định kỳ và tách biệt hoàn toàn môi trường Sandbox thử nghiệm với môi trường Production.",
      "Giám sát hệ thống liên tục, vá lỗi bảo mật kịp thời và tuân thủ quy trình ứng phó sự cố.",
    ],
    bulletsEn: [
      "End-to-end TLS/SSL encryption in transit and strong cryptographic hashing for credentials.",
      "Role-based access controls (RBAC), automated encrypted backups, and strict separation between Sandbox and Production environments.",
      "Continuous security monitoring, timely patching, and structured incident response procedures.",
    ],
  },
  {
    id: "hau-qua-khong-mong-muon",
    titleVi: "8. Hậu quả và thiệt hại không mong muốn có khả năng xảy ra",
    titleEn: "8. Potential Unintended Risks",
    paragraphsVi: [
      "Mặc dù OPERO luôn nỗ lực tối đa áp dụng các tiêu chuẩn bảo mật cao nhất, không có hệ thống truyền dẫn qua Internet hoặc lưu trữ điện tử nào đảm bảo an toàn tuyệt đối 100% trước các rủi ro bất khả kháng (như tấn công mạng tinh vi chưa từng biết, sự cố hạ tầng viễn thông diện rộng hoặc việc người dùng tự làm lộ thông tin đăng nhập).",
      "Trong trường hợp phát sinh sự cố an toàn dữ liệu có nguy cơ ảnh hưởng đến quyền lợi của Khách hàng, OPERO cam kết khẩn trương cô lập, khắc phục và thông báo kịp thời cho Khách hàng cùng cơ quan chức năng theo đúng quy định pháp luật.",
    ],
    paragraphsEn: [
      "While OPERO implements industry-standard security controls, no internet transmission or electronic storage system is 100% immune to force majeure events, zero-day cyberattacks, or compromised user credentials.",
      "If a data security incident occurs that may impact your rights, OPERO will promptly contain and remediate the issue and notify affected customers and authorities as required by law.",
    ],
  },
  {
    id: "quyen-va-nghia-vu",
    titleVi: "9. Quyền và nghĩa vụ của chủ thể dữ liệu",
    titleEn: "9. Rights and Obligations of Data Subjects",
    paragraphsVi: [
      "Chủ thể dữ liệu có đầy đủ các quyền và nghĩa vụ theo quy định của Nghị định 13/2023/NĐ-CP:",
    ],
    paragraphsEn: [
      "Data subjects hold the following rights and responsibilities under applicable data protection law:",
    ],
    bulletsVi: [
      "Quyền được biết, quyền đồng ý hoặc rút lại sự đồng ý, quyền truy cập để xem, chỉnh sửa hoặc yêu cầu chỉnh sửa dữ liệu cá nhân.",
      "Quyền yêu cầu xóa dữ liệu, hạn chế xử lý dữ liệu hoặc cung cấp bản sao dữ liệu của mình (trừ trường hợp pháp luật có quy định khác).",
      "Nghĩa vụ tự bảo vệ dữ liệu cá nhân và thông tin đăng nhập tài khoản của mình; cung cấp thông tin chính xác, đầy đủ khi sử dụng dịch vụ.",
      `Mọi yêu cầu thực thi quyền đối với dữ liệu cá nhân vui lòng gửi về email ${siteConfig.supportEmail} hoặc gọi hotline ${siteConfig.hotline} để được tiếp nhận và xử lý.`,
    ],
    bulletsEn: [
      "Right to be informed, to grant or withdraw consent, and to access, review, or correct your personal data.",
      "Right to request deletion, restriction of processing, or export of your personal data where permitted by law.",
      "Obligation to safeguard your account credentials and provide accurate, truthful information.",
      `To exercise any data subject right, please contact ${siteConfig.supportEmail} or call ${siteConfig.hotline}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentView
      kind="privacy"
      badgeVi="CHÍNH SÁCH PHÁP LÝ"
      badgeEn="LEGAL POLICY"
      titleVi="Chính sách bảo mật và bảo vệ dữ liệu cá nhân"
      titleEn="Privacy & Personal Data Protection Policy"
      subtitleVi="Cam kết minh bạch trong việc thu thập, lưu trữ, xử lý và bảo vệ dữ liệu cá nhân của Khách hàng trên toàn bộ hệ sinh thái OPERO."
      subtitleEn="Our commitment to transparent collection, storage, processing, and protection of personal data across the OPERO platform."
      effectiveDateVi="Cập nhật gần nhất: 22/12/2026"
      effectiveDateEn="Last updated: Dec 22, 2026"
      sections={PRIVACY_SECTIONS}
    />
  );
}
