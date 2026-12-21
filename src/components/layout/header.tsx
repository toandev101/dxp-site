"use client";

import { useState, useEffect } from "react";
import { ArrowRight, ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";

import { OperoLockup } from "@/components/brand/opero-logo";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { LanguageSwitcher } from "@/components/common/language-switcher";
import { useTheme } from "@/providers/theme-provider";
import useDictionaries from "@/hooks/useDictionaries";
import { useUiStore } from "@/stores/ui-store";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export type MegaKey = "platform" | "solutions" | "resources";

/** Official OPERO D01 "Orbit" Logo Lockup (BRAND.md §2), or DXP Software logo when LOGO_DXP_SOFTWARE_ON=true */
export function BrandLogo({ forceDark = false, size = "md" }: { forceDark?: boolean; size?: "md" | "lg" }) {
  const { theme } = useTheme();
  const isDarkSurface = forceDark || theme === "dark";

  if (siteConfig.logoDxpSoftwareOn) {
    return (
      <Link
        href="/"
        aria-label="DXP Software"
        className="inline-flex items-center shrink-0 py-1 transition-opacity duration-150 hover:opacity-90"
      >
        <img
          src={isDarkSurface ? "/brand/dxp-software-logo-white.png" : "/brand/dxp-soft-ai-logo.webp"}
          alt="DXP Software"
          className={cn(
            "w-auto shrink-0 object-contain select-none",
            size === "lg" ? "h-8 sm:h-9" : "h-[28px] sm:h-[30px]"
          )}
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      aria-label={siteConfig.name}
      className={cn(
        "inline-flex items-center shrink-0 py-1.5 transition-opacity duration-150 hover:opacity-90",
        forceDark ? "text-white" : "text-[var(--od-text)]"
      )}
    >
      <OperoLockup
        variant={forceDark ? "dark" : "auto"}
        className={size === "lg" ? "h-8 sm:h-9 w-auto" : "h-[26px] sm:h-[28px] w-auto"}
      />
    </Link>
  );
}

export type MegaMenuConfig = {
  variant?: "mega" | "dropdown";
  columns: {
    eyebrow?: string;
    summary?: string;
    links: { label: string; href: string; badge?: string }[];
  }[];
  promo?: {
    eyebrow?: string;
    title?: string;
    description?: string;
    cta?: string;
    href?: string;
    code?: string;
    chat?: { q: string; a: string };
  } | null;
  bottomStrip?: { title: string; desc: string; href: string }[] | null;
};

export function getMegaMenus(isVi: boolean): Record<MegaKey, MegaMenuConfig> {
  return {
    platform: {
      columns: [
        {
          eyebrow: isVi ? "Tăng đơn hàng" : "Increase Orders",
          summary: isVi ? "Mở rộng thêm 4 kênh đặt hàng." : "Expand with 4 more ordering channels.",
          links: [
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
            // {
            //   label: isVi ? "+4 Kênh đặt hàng" : "Online Ordering",
            //   href: "/platform/ordering",
            // },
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
          eyebrow: isVi ? "Tối ưu vận hành" : "Streamline Operations",
          summary: isVi ? "Mọi quy trình phía sau từng đơn hàng." : "Everything behind every order.",
          links: [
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
          eyebrow: isVi ? "Nâng tầm trải nghiệm" : "Guest Experiences",
          summary: isVi ? "Giữ chân và thấu hiểu thực khách." : "Retain and delight every guest.",
          links: [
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
          ],
        },
        // {
        //   eyebrow: "OPERO AI",
        //   summary: isVi ? "Bộ 4 trợ lý AI cho vận hành & tăng trưởng." : "AI agents for ops & growth.",
        //   links: [
        //     {
        //       label: isVi ? "AI vận hành (OPERO Copilot)" : "OPERO Copilot (AI Ops)",
        //       href: "/platform/ai-copilot",
        //       badge: isVi ? "Mới" : "New",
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
      ],
      promo: {
        eyebrow: isVi ? "Mới trên nền tảng" : "New in platform",
        title: "AI Marketing",
        description: isVi
          ? "Tự động lên lịch chiến dịch cả tháng — soạn sẵn Email, Zalo ZNS, SMS và bài Social đúng giọng thương hiệu."
          : "Build a full month of restaurant marketing in seconds—auto-drafted Email, SMS, Zalo ZNS & social posts in your brand voice.",
        cta: isVi ? "Khám phá AI Marketing" : "Explore AI Marketing",
        href: "/platform/ai-marketing",
        chat: isVi
          ? {
              q: "Lên chiến dịch kéo khách tối Thứ 5 cho combo Lẩu Nấm.",
              a: "Đã soạn xong Email, Zalo ZNS & bài Facebook kèm mã giảm 15%. Lên lịch gửi 16:00 nhé?",
            }
          : {
              q: "Create a Thursday dinner promo for our Spicy Ramen combo.",
              a: "Done. Drafted Email, SMS & Instagram posts with a 15% code. Schedule for 4:00 PM?",
            },
      },
    },
    solutions: {
      variant: "dropdown",
      columns: [
        {
          links: [
            { label: isVi ? "Cửa hàng đơn lẻ" : "Single location", href: "/solutions/restaurants" },
            { label: isVi ? "Cho Chuỗi cửa hàng" : "For Enterprise", href: "/solutions/enterprise" },
            { label: isVi ? "Cho Chuỗi nhượng quyền" : "For Franchises", href: "/solutions/franchises" },
          ],
        },
      ],
    },
    resources: {
      variant: "dropdown",
      columns: [
        {
          eyebrow: isVi ? "Tìm hiểu" : "Learn",
          summary: isVi ? "Hướng dẫn và câu chuyện thực tế." : "Guides and stories.",
          links: [
            { label: "Blog", href: "/blog" },
            { label: isVi ? "Câu chuyện khách hàng" : "Success stories", href: "/customers" },
            { label: isVi ? "Trải nghiệm demo" : "Live demos", href: "/demo" },
            { label: isVi ? "Công cụ tính lợi nhuận" : "Profit calculator", href: "/resources/profit-calculator" },
            { label: isVi ? "Câu hỏi thường gặp (FAQ)" : "FAQ", href: "/#faq" },
          ],
        },
      ],
    },
    // company: {
    //   variant: "dropdown",
    //   columns: [
    //     {
    //       eyebrow: "Company",
    //       summary: "About & contact.",
    //       links: [
    //         { label: `About ${siteConfig.name}`, href: "/company/about" },
    //         { label: "Contact", href: "/contact" },
    //       ],
    //     },
    //   ],
    // },
  };
}

export const MEGA_MENUS: Record<MegaKey, MegaMenuConfig> = getMegaMenus(false);

export function Header() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";
  const { theme, toggleTheme } = useTheme();
  const { isMobileMenuOpen, setMobileMenuOpen, openDemoModal, setSearchModalOpen } = useUiStore();
  const [openMega, setOpenMega] = useState<MegaKey | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navDropdowns: { key: MegaKey; labelEn: string; labelVi: string }[] = [
    { key: "platform", labelEn: "Solutions", labelVi: "Giải pháp" },
    { key: "solutions", labelEn: "Restaurants", labelVi: "Dành cho" },
    // { key: "resources", labelEn: "Resources", labelVi: "Tài nguyên" },
  ];

  const megaMenus = getMegaMenus(isVi);
  const activeMega = openMega ? megaMenus[openMega] : null;

  return (
    <>
      {/* Olo-style Announcement Topbar (scrolls away naturally) */}
      <div className="w-full bg-[var(--brand-red-50)] text-[var(--ink)] border-b border-[var(--line-soft)]">
        <Container className="flex min-h-[46px] flex-wrap items-center justify-center gap-x-4 gap-y-1.5 py-2 text-center">
          <p className="text-[13.5px] font-medium text-[var(--ink)]">
            {isVi
              ? "Trợ lý AI chạy marketing cả tháng chỉ trong vài phút đã chính thức ra mắt!"
              : "AI that builds a month of restaurant marketing in minutes are now available!"}
          </p>
          <Link
            href="/platform/ai-marketing"
            className="inline-flex h-[28px] items-center justify-center rounded-full border border-[var(--ink)] px-3.5 text-[12.5px] font-medium text-[var(--ink)] transition-colors duration-150 hover:bg-[var(--ink)] hover:text-[var(--canvas)] whitespace-nowrap"
          >
            {isVi ? "Khám phá ngay" : "Check it out"}
          </Link>
        </Container>
      </div>

      {/* Main Sticky Header — detaches into Olo's floating rounded bar on scroll */}
      <header
        className={cn(
          "sticky z-40 transition-all duration-200",
          scrolled ? "top-3 px-3 sm:px-4" : "top-0 px-0"
        )}
        onMouseLeave={() => setOpenMega(null)}
      >
        <div
          className={cn(
            "relative w-full bg-[var(--canvas)] transition-all duration-200",
            scrolled
              ? "mx-auto max-w-[1400px] rounded-[10px] border border-[var(--line-soft)] shadow-[0_6px_24px_rgba(21,20,23,0.16)]"
              : "border-b border-[var(--line-soft)]"
          )}
        >
          <Container className={cn("flex items-center justify-between gap-3 transition-[height] duration-200", scrolled ? "h-[66px]" : "h-[76px]")}>
        <div className="flex items-center gap-4 2xl:gap-7 min-w-0">
          <BrandLogo />

          {/* Desktop Primary Nav */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-0.5">
            {navDropdowns.map((item) => {
              const isOpen = openMega === item.key;
              const menuConfig = megaMenus[item.key];
              const isSingleDropdown = menuConfig.variant === "dropdown";
              const dropdownLinks = isSingleDropdown
                ? menuConfig.columns.flatMap((col) => col.links)
                : [];

              return (
                <div
                  key={item.key}
                  className="relative"
                  onMouseLeave={() => {
                    if (isSingleDropdown && isOpen) setOpenMega(null);
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onMouseEnter={() => setOpenMega(item.key)}
                    onClick={() => setOpenMega(isOpen ? null : item.key)}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[14.5px] font-medium transition-colors duration-150 cursor-pointer",
                      isOpen
                        ? "bg-[var(--od-surface-subtle)] text-[var(--od-text)]"
                        : "text-[var(--od-text)] hover:text-[var(--brand-red)] hover:bg-[var(--od-surface-subtle)]"
                    )}
                  >
                    <span>{isVi ? item.labelVi : item.labelEn}</span>
                    <ChevronDown
                      className={cn("h-3.5 w-3.5 shrink-0 opacity-60 transition-transform duration-150", isOpen && "rotate-180")}
                    />
                  </button>

                  {isSingleDropdown && isOpen && dropdownLinks.length > 0 && (
                    <div className="absolute left-0 top-full z-40 pt-2">
                      <ul className="min-w-[220px] rounded-[16px] border border-[var(--line)] bg-[var(--canvas)] p-1.5 shadow-[var(--shadow)]">
                        {dropdownLinks.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              onClick={() => setOpenMega(null)}
                              className="flex items-center justify-between gap-2 rounded-[10px] px-3 py-2 text-[13.5px] font-medium text-[var(--od-text)] transition-colors duration-150 hover:bg-[var(--od-surface-subtle)] hover:text-[var(--od-action-content)] whitespace-nowrap"
                            >
                              <span>{link.label}</span>
                              {link.badge && (
                                <span className="rounded-full bg-[var(--brand-red-50)] px-2 py-0.5 text-[10px] font-semibold text-[var(--od-action-content)]">
                                  {link.badge}
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}

            {/* <Link
              href="/integrations"
              onMouseEnter={() => setOpenMega(null)}
              className="shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-[14.5px] font-medium text-[var(--od-text)] transition-colors duration-150 hover:text-[var(--brand-red)] hover:bg-[var(--od-surface-subtle)]"
            >
              {isVi ? "Tích hợp" : "Integrations"}
            </Link> */}

            <Link
              href="/company/about"
              onMouseEnter={() => setOpenMega(null)}
              className="shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-[14.5px] font-medium text-[var(--od-text)] transition-colors duration-150 hover:text-[var(--brand-red)] hover:bg-[var(--od-surface-subtle)]"
            >
              {isVi ? "Về OPERO" : "About"}
            </Link>

            <Link
              href="/pricing"
              onMouseEnter={() => setOpenMega(null)}
              className="shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-[14.5px] font-medium text-[var(--od-text)] transition-colors duration-150 hover:text-[var(--brand-red)] hover:bg-[var(--od-surface-subtle)]"
            >
              {isVi ? "Bảng giá" : "Pricing"}
            </Link>
          </nav>
        </div>

        {/* Desktop Right Controls — Olo Dark Pill CTA */}
        <div className="hidden xl:flex shrink-0 items-center gap-2">
          <LanguageSwitcher className="h-[40px] min-w-[40px] justify-center rounded-full border-[var(--od-border)] bg-[var(--od-bg)] text-[var(--od-text)] text-[13px] font-semibold px-2.5 shrink-0 whitespace-nowrap" />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[var(--od-surface-subtle)] text-[var(--od-text)] transition-colors duration-150 hover:bg-[var(--od-border-soft)] cursor-pointer"
          >
            {theme === "dark" ? <Sun className="h-[16px] w-[16px]" /> : <Moon className="h-[16px] w-[16px]" />}
          </button>

          <button
            type="button"
            onClick={() => openDemoModal("header")}
            className="inline-flex h-[42px] shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--btn-app-bg)] px-5 text-[14px] font-semibold text-[var(--btn-app-fg)] transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98] whitespace-nowrap cursor-pointer"
          >
            <span>{isVi ? "Đặt lịch demo" : "Request a Demo"}</span>
          </button>
        </div>

        {/* Mobile & Tablet Right Controls — [≡ / ✕ Menu] */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            className="inline-flex h-[42px] items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--canvas)] px-4 text-[14px] font-medium text-[var(--ink)] transition-colors duration-150 hover:bg-[var(--canvas-soft)] cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Menu</span>
          </button>
        </div>
          </Container>

      {/* Full-Width Desktop Mega-Menu Panel (floating layer elevation per OPERO UI Kit) */}
      {openMega && activeMega && activeMega.variant !== "dropdown" && (() => {
        const promo = activeMega.promo;
        const hasPromo = Boolean(
          promo && (promo.title || promo.description || promo.cta || promo.chat || promo.code)
        );
        const bottomStrip = activeMega.bottomStrip?.filter((item) => item.title || item.desc) ?? [];
        const hasBottomStrip = bottomStrip.length > 0;

        return (
          <div className={cn("hidden xl:block absolute inset-x-0 top-full z-40 border-b border-[var(--line)] bg-[var(--canvas)] shadow-[var(--shadow)]", scrolled && "rounded-b-[10px] border-x")}>
            <Container className="py-7">
              <div className="grid grid-cols-12 gap-7">
                {/* Link Columns */}
                <div
                  className={cn(
                    "grid gap-6",
                    hasPromo ? "col-span-9" : "col-span-12",
                    activeMega.columns.length === 4 ? "grid-cols-4" : "grid-cols-3"
                  )}
                >
                  {activeMega.columns.map((col) => (
                    <div key={col.eyebrow}>
                      <p className="text-[12px] font-semibold text-[var(--od-action-content)]">
                        {col.eyebrow}
                      </p>
                      <p className="mt-1 text-xs text-[var(--od-text-muted)]">{col.summary}</p>
                      <ul className="mt-3.5 space-y-2">
                        {col.links.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenMega(null)}
                              className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[var(--od-text)] hover:text-[var(--od-action-content)] transition-colors duration-150"
                            >
                              <span>{item.label}</span>
                              {item.badge && (
                                <span className="rounded-full bg-[var(--brand-red-50)] px-2 py-0.5 text-[10px] font-semibold text-[var(--od-action-content)]">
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

                {/* Right Promo Card */}
                {hasPromo && promo && (
                  <div className="col-span-3 rounded-[20px] bg-[var(--od-surface-subtle)] p-5 flex flex-col justify-between">
                    <div>
                      <p className="text-[12px] font-semibold text-[var(--od-text-muted)]">
                        {promo.eyebrow}
                      </p>
                      <p className="mt-1.5 text-base font-bold text-[var(--od-text)]">{promo.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--od-text-muted)]">
                        {promo.description}
                      </p>

                      {promo.chat && (
                        <div className="mt-3 space-y-2 text-[11px]">
                          <div className="ml-auto max-w-[90%] rounded-2xl rounded-tr-sm bg-[#D91842] px-3 py-1.5 text-white">
                            {promo.chat.q}
                          </div>
                          <div className="max-w-[94%] rounded-2xl rounded-tl-sm border border-[var(--od-border-soft)] bg-[var(--od-bg)] px-3 py-1.5 text-[var(--od-text)]">
                            {promo.chat.a}
                          </div>
                        </div>
                      )}

                      {promo.code && (
                        <pre className="mt-3 overflow-x-auto rounded-[12px] bg-[#111013] p-3 text-[10.5px] leading-relaxed font-mono text-[#F9D0D8]">
                          <code>{promo.code}</code>
                        </pre>
                      )}
                    </div>

                    {promo.href && promo.cta && (
                      <Link
                        href={promo.href}
                        onClick={() => setOpenMega(null)}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--od-action-content)] hover:underline"
                      >
                        <span>{promo.cta}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom Strip */}
              {hasBottomStrip && (
                <div
                  className={cn(
                    "mt-6 grid gap-4 border-t border-[var(--od-border-soft)] pt-5",
                    bottomStrip.length === 4 ? "grid-cols-4" : "grid-cols-3"
                  )}
                >
                  {bottomStrip.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setOpenMega(null)}
                      className="group rounded-[12px] p-2.5 -mx-2 hover:bg-[var(--od-surface-subtle)] transition-colors duration-150"
                    >
                      <p className="text-[13px] font-semibold text-[var(--od-text)] group-hover:text-[var(--od-action-content)]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--od-text-muted)]">{item.desc}</p>
                    </Link>
                  ))}
                </div>
              )}
            </Container>
          </div>
        );
      })()}
        </div>
      </header>
    </>
  );
}
