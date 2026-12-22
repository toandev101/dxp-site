"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Globe, Moon, Sun } from "lucide-react";
import { useRouter as useNextRouter, usePathname as useNextPathname } from "next/navigation";
import Cookies from "js-cookie";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { BrandLogo } from "./header";
import { useTheme } from "@/providers/theme-provider";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";
import { addLocaleToPathname } from "@/utils/url";

type FooterLinkItem = {
  label: string;
  href: string;
  badge?: string;
};

type FooterSection = {
  title: string;
  list: FooterLinkItem[];
};

export function Footer() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";
  const { theme, toggleTheme } = useTheme();
  const router = useNextRouter();
  const pathname = useNextPathname();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const switchTo = (target: "en" | "vi") => {
    Cookies.set("NEXT_LOCALE", target);
    router.push(addLocaleToPathname(pathname, target));
  };

  // Nhóm 1: 4 cột sản phẩm & nền tảng
  const groupOne: FooterSection[] = [
    {
      title: isVi ? "Tăng đơn hàng" : "Increase Orders",
      list: [
        {
          label: isVi ? "Website Đặt Hàng Nhà Hàng" : "Restaurant Ordering Website",
          href: "/platform/restaurant-website",
        },
        {
          label: isVi ? "Zalo Mini App Nhà Hàng" : "Restaurant Zalo Mini App",
          href: "/platform/restaurant-zalo-mini-app",
        },
        {
          label: isVi ? "Ứng Dụng Di Động Thương Hiệu Riêng" : "Branded Mobile App",
          href: "/platform/restaurant-app",
        },
        {
          label: isVi ? "Phần Mềm Tổng Đài Đặt Hàng (Call Center)" : "Ordering Call Center",
          href: "/platform/ordering-call-center",
        },
        // { label: isVi ? "+4 Kênh đặt hàng" : "Online Ordering", href: "/platform/ordering" },
        // {
        //   label: isVi ? "Đặt tiệc | Đơn nhóm lớn" : "Catering | Large Group Ordering",
        //   href: "/platform/catering",
        // },
        // {
        //   label: isVi ? "SEO, AEO & GEO nhà hàng" : "Restaurant SEO, AEO & GEO",
        //   href: "/platform/seo-aeo-geo",
        // },
      ],
    },
    {
      title: isVi ? "Tối ưu vận hành" : "Streamline Operations",
      list: [
        {
          label: isVi
            ? "Giao hàng & Mang về theo Zone"
            : "Zone-Based Delivery & Pickup",
          href: "/platform/zone-routing",
        },
        {
          label: isVi ? "Bảng điều khiển (Dashboard)" : "Ordering Merchant",
          href: "/platform/ordering-merchant",
        },
        {
          label: isVi ? "Vận hành đa chi nhánh" : "Multi-location ops",
          href: "/platform/multi-location-operations",
        },
        {
          label: isVi ? "Quản lý giao hàng" : "Delivery Management",
          href: "/platform/ordering-delivery",
        },
        // {
        //   label: isVi ? "App tài xế & điều phối" : "Driver App & dispatch",
        //   href: "/platform/driver-app",
        // },
        // {
        //   label: isVi ? "Giao hàng bên thứ ba (3PL)" : "Third-party delivery",
        //   href: "/platform/third-party-delivery",
        // },
      ],
    },
    {
      title: isVi ? "Nâng tầm trải nghiệm" : "Guest Experiences",
      list: [
        {
          label: isVi ? "Phân tích & báo cáo" : "Analytics & Reporting",
          href: "/integrations/analytics",
        },
        {
          label: isVi ? "Tích điểm thành viên (Loyalty)" : "Loyalty",
          href: "/integrations/loyalty",
        },
        {
          label: "CDP Marketing Automation",
          href: "/platform/cdp-marketing-automation",
        },
        {
          label: "AI Marketing",
          href: "/platform/ai-marketing",
        },
        // {
        //   label: isVi ? "Quản lý đánh giá & phản hồi" : "Reputation Management",
        //   href: "/platform/reputation-management",
        // },
        // {
        //   label: isVi ? "Thanh toán & VietQR" : "Payments & VietQR",
        //   href: "/integrations/payments",
        // },
      ],
    },
    {
      title: isVi ? "Dành cho" : "Restaurants",
      list: [
        { label: isVi ? "Cửa hàng đơn lẻ" : "Single location", href: "/solutions/restaurants" },
        { label: isVi ? "Cho Chuỗi cửa hàng" : "For Enterprise", href: "/solutions/enterprise" },
        { label: isVi ? "Cho Chuỗi nhượng quyền" : "For Franchises", href: "/solutions/franchises" },
      ],
    },
    // {
    //   title: "OPERO AI",
    //   list: [
    //     {
    //       label: isVi ? "Giới thiệu Bộ 4 AI" : "OPERO AI Suite",
    //       href: "/platform/ai",
    //       badge: isVi ? "Mới" : "New",
    //     },
    //     {
    //       label: isVi ? "OPERO Copilot (AI vận hành)" : "OPERO Copilot (AI Ops)",
    //       href: "/platform/ai-copilot",
    //     },
    //     {
    //       label: isVi ? "AI đặt món" : "AI Ordering Agents",
    //       href: "/platform/ai-ordering-agents",
    //     },
    //     {
    //       label: isVi ? "AI đặt bàn" : "AI Reservation Agents",
    //       href: "/platform/ai-reservation",
    //     },
    //     {
    //       label: "AI Marketing",
    //       href: "/platform/ai-marketing",
    //     },
    //   ],
    // },
  ];

  // Các mục Công ty đặt gọn dưới badge trạng thái hệ thống
  const companyQuickLinks = [
    { label: isVi ? `Về ${siteConfig.name}` : `About ${siteConfig.name}`, href: "/company/about" },
    { label: isVi ? "Bảng giá" : "Pricing", href: "/pricing" },
    { label: isVi ? "Liên hệ" : "Contact", href: "/contact" },
  ];

  // Nhóm 2 (tạm ẩn)
  const groupTwo: FooterSection[] = [
    // {
    //   title: isVi ? "Tài nguyên" : "Resources",
    //   list: [
    //     { label: "Blog", href: "/blog" },
    //     { label: isVi ? "Câu chuyện khách hàng" : "Success stories", href: "/customers" },
    //     { label: isVi ? "Trải nghiệm demo" : "Live demos", href: "/demo" },
    //     {
    //       label: isVi ? "Công cụ tính lợi nhuận" : "Profit calculator",
    //       href: "/resources/profit-calculator",
    //     },
    //     { label: isVi ? "Câu hỏi thường gặp (FAQ)" : "FAQ", href: "/#faq" },
    //   ],
    // },
  ];

  const socialChannels = [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "YouTube", href: "https://www.youtube.com" },
    { label: "Facebook", href: "https://www.facebook.com" },
  ];

  return (
    <footer className="bg-[var(--od-bg)] text-[var(--od-text)] border-t border-[var(--od-border-soft)]">
      {/* Band 1: Brand Column + 2 Grouped 4-Column Rows */}
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Brand Info Column */}
          <div className="lg:col-span-3 space-y-4">
            <BrandLogo />
            <p className="text-[13px] font-medium text-[var(--od-text)]">
              {isVi
                ? "Đặt hàng trực tiếp · Điều tuyến Zone · Tăng trưởng tự động"
                : "Direct Ordering · Zone Routing · Automated Growth"}
            </p>
            <p className="text-[13.5px] leading-[1.6] text-[var(--od-text-muted)] max-w-[260px]">
              {isVi
                ? "Nền tảng đặt hàng & tăng trưởng cho chuỗi F&B — 0% hoa hồng. +4 kênh đặt hàng thương hiệu riêng, Giao hàng & Mang về theo Zone, Loyalty, CDP & AI Marketing."
                : "The direct ordering & growth platform for F&B chains — 0% commission. 4 branded ordering channels, GPS Zone Routing, Loyalty, CDP & AI Marketing."}
            </p>
            <nav
              aria-label={isVi ? "Liên kết công ty" : "Company links"}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-[13.5px] font-medium text-[var(--od-text-muted)]"
            >
              {companyQuickLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors duration-150 hover:text-[var(--od-action-content)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right 9 Columns: Mobile Accordion (collapsed by default) + Desktop 2-Group 4-Col Grid */}
          <div className="lg:col-span-9">
            {/* Mobile Accordion (< 640px) */}
            <div className="sm:hidden divide-y divide-[var(--od-border-soft)] border-t border-[var(--od-border-soft)]">
              {[...groupOne, ...groupTwo].map((section) => {
                const isOpen = !!openSections[section.title];
                return (
                  <div key={section.title}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleSection(section.title)}
                      className="flex w-full items-center justify-between py-4 text-left text-[15px] font-semibold text-[var(--od-text)] cursor-pointer"
                    >
                      <span>{section.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--od-text-muted)] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[var(--od-text)]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <ul className="pb-4 pl-2 space-y-3">
                        {section.list.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              className="inline-flex items-center gap-2 text-[14px] text-[var(--od-text-muted)] transition-colors duration-150 hover:text-[var(--od-action-content)]"
                            >
                              <span>{item.label}</span>
                              {item.badge && (
                                <span className="rounded-full bg-[var(--od-action-soft)] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--od-action-content)]">
                                  {item.badge}
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}

              {/* Mobile Accordion: Theo dõi chúng tôi qua */}
              {(() => {
                const socialKey = "__social__";
                const isOpen = !!openSections[socialKey];
                return (
                  <div>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleSection(socialKey)}
                      className="flex w-full items-center justify-between py-4 text-left text-[15px] font-semibold text-[var(--od-text)] cursor-pointer"
                    >
                      <span>{isVi ? "Theo dõi chúng tôi qua" : "Follow us on"}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--od-text-muted)] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[var(--od-text)]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <ul className="pb-4 pl-2 space-y-3">
                        {socialChannels.map((social) => (
                          <li key={social.label}>
                            <a
                              href={social.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[14px] text-[var(--od-text-muted)] transition-colors duration-150 hover:text-[var(--od-action-content)]"
                            >
                              <span>{social.label}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })()}
            </div>

            {/* Desktop & Tablet 2-Group 4-Column Grid (>= 640px) */}
            <div className="hidden sm:block space-y-10">
              {/* Nhóm 1 */}
              <div
                className={`grid grid-cols-2 gap-8 ${
                  groupOne.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"
                }`}
              >
                {groupOne.map((section) => (
                  <div key={section.title}>
                    <h3 className="text-[13.5px] font-semibold text-[var(--od-text)]">
                      {section.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {section.list.map((item) => (
                        <li key={item.label}>
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-2 text-[13.5px] text-[var(--od-text-muted)] transition-colors duration-150 hover:text-[var(--od-action-content)]"
                          >
                            <span>{item.label}</span>
                            {item.badge && (
                              <span className="rounded-full bg-[var(--od-action-soft)] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--od-action-content)]">
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Nhóm 2 */}
              {groupTwo.length > 0 && (
                <div className="border-t border-[var(--od-border-soft)] pt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
                  {groupTwo.map((section) => (
                    <div key={section.title}>
                      <h3 className="text-[13.5px] font-semibold text-[var(--od-text)]">
                        {section.title}
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {section.list.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              className="inline-flex items-center gap-2 text-[13.5px] text-[var(--od-text-muted)] transition-colors duration-150 hover:text-[var(--od-action-content)]"
                            >
                              <span>{item.label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

                {/* Cột 4 Nhóm 2: Theo dõi chúng tôi qua */}
                {/* <div>
                  <h3 className="text-[13.5px] font-semibold text-[var(--od-text)]">
                    {isVi ? "Theo dõi chúng tôi qua" : "Follow us on"}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {socialChannels.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[13.5px] text-[var(--od-text-muted)] transition-colors duration-150 hover:text-[var(--od-action-content)]"
                        >
                          <span>{social.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div> */}
            </div>
          </div>
        </div>
      </Container>

      {/* Band 2: Apps Strip */}
      {/* <div className="border-t border-[var(--od-border-soft)]">
        <Container className="py-6 flex flex-wrap items-center gap-2.5">
          <span className="text-[13.5px] font-semibold text-[var(--od-text)] mr-2">
            {isVi ? "Ứng dụng" : "Apps"}
          </span>
          {[
            { label: isVi ? "App Cửa hàng" : "Merchant App", href: "/platform/ordering-merchant" },
            { label: isVi ? "App Tài xế" : "Driver App", href: "/platform/driver-app" },
            { label: "Kiosk", href: "/platform/ordering-kiosk" },
            { label: isVi ? "Tổng đài" : "Call Center", href: "/platform/ordering-call-center" },
          ].map((app) => (
            <Link
              key={app.label}
              href={app.href}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--od-surface-subtle)] px-4 py-2 text-[13px] font-medium text-[var(--od-text)] transition-colors duration-150 hover:bg-[var(--od-border-soft)]"
            >
              <span>{app.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--od-text-muted)]" />
            </Link>
          ))}
          <span className="text-[13px] text-[var(--od-text-muted)] ml-1">
            Zalo Mini App · iOS · Android · Web
          </span>
        </Container>
      </div> */}

      {/* Band 3: Legal & Locale Bar */}
      <div className="border-t border-[var(--od-border-soft)]">
        <Container className="py-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between text-[13px] text-[var(--od-text-muted)]">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold text-[var(--od-text-secondary)]">
                {siteConfig.companyLegal}
              </span>
              <span className="hidden sm:inline text-[var(--od-border-strong)]">·</span>
              <span className="font-mono text-[12px] tnum">
                {isVi ? `MST: ${siteConfig.taxId}` : `Tax ID: ${siteConfig.taxId}`}
              </span>
            </div>
            <p className="text-[12.5px] text-[var(--od-text-muted)]">
              {isVi ? siteConfig.address : siteConfig.addressEn}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-0.5 text-[12.5px]">
              <span>
                © {new Date().getFullYear()} {siteConfig.name} ({siteConfig.domain}).{" "}
                {isVi ? "Bảo lưu mọi quyền." : "All rights reserved."}
              </span>
              <Link href="/legal/privacy" className="hover:text-[var(--od-text)] transition-colors">
                {isVi
                  ? "Chính sách bảo mật và bảo vệ dữ liệu cá nhân"
                  : "Privacy & Personal Data Protection Policy"}
              </Link>
              <Link href="/legal/terms" className="hover:text-[var(--od-text)] transition-colors">
                {isVi ? "Điều khoản dịch vụ" : "Terms of Service"}
              </Link>
              <Link href="/contact" className="hover:text-[var(--od-text)] transition-colors">
                {siteConfig.supportEmail}
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="inline-flex items-center gap-2.5">
              <Globe className="h-4 w-4 text-[var(--od-text-muted)]" />
              <button
                type="button"
                onClick={() => switchTo("en")}
                className={
                  lang === "en"
                    ? "font-semibold text-[var(--od-text)] cursor-pointer"
                    : "hover:text-[var(--od-text)] cursor-pointer"
                }
              >
                English
              </button>
              <span className="text-[var(--od-border-strong)]">|</span>
              <button
                type="button"
                onClick={() => switchTo("vi")}
                className={
                  lang === "vi"
                    ? "font-semibold text-[var(--od-text)] cursor-pointer"
                    : "hover:text-[var(--od-text)] cursor-pointer"
                }
              >
                Tiếng Việt
              </button>
            </div>

            {/* Dark mode toggle hidden — Light mode only
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Switch theme"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--od-surface-subtle)] text-[var(--od-text)] hover:bg-[var(--od-border-soft)] cursor-pointer transition-colors duration-150"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            */}
          </div>
        </Container>
      </div>
    </footer>
  );
}
