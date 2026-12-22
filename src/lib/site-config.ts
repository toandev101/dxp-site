export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "OPERO",
  logoDxpSoftwareOn:
    (process.env.LOGO_DXP_SOFTWARE_ON || process.env.NEXT_PUBLIC_LOGO_DXP_SOFTWARE_ON || "")
      .trim()
      .toLowerCase() === "true",
  domain: "opero.vn",
  url: process.env.NEXT_PUBLIC_WEBSITE_URL || "http://localhost:3010",
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "hello@opero.vn",
  hotline: process.env.NEXT_PUBLIC_HOTLINE || "1900 6066",
  companyLegal: "CÔNG TY TNHH CÔNG NGHỆ DAPP",
  taxId: "0317124741",
  address: "Số 36, đường Nội Khu Hưng Gia 1, Phường Tân Hưng, TP Hồ Chí Minh, Việt Nam",
  addressEn: "No. 36, Noi Khu Hung Gia 1 Street, Tan Hung Ward, Ho Chi Minh City, Vietnam",
  tagline:
    "Direct Ordering · Zone Routing · Automated Growth — The direct ordering & growth platform for F&B chains.",
  taglineVi:
    "Đặt hàng trực tiếp · Điều tuyến Zone · Tăng trưởng tự động — Nền tảng đặt hàng & tăng trưởng cho chuỗi F&B.",
};
