"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";

const BRAND = siteConfig.name;

const PRESS_LOGOS = [
  "Today Show",
  "Nation's Restaurant News",
  "USA Today",
  "CNBC",
  "Fast Company",
  "The Wall Street Journal",
  "Yahoo Finance",
  "FSR Magazine",
  "NewsNation",
  "CBS News",
  "TechCrunch",
  "Entrepreneur",
];

export function AboutPageView() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  // Newsletter subscribe state
  const [subEmail, setSubEmail] = useState("");
  const [subDone, setSubDone] = useState(false);

  // Demo form state (wired to POST /api/demo)
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [locations, setLocations] = useState("1-9");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);

  const stats = [
    {
      value: isVi ? "1 tỷ USD+" : "$1,000,000,000+",
      label: isVi ? "DOANH SỐ TRỰC TUYẾN CHO KHÁCH HÀNG" : "ONLINE SALES DRIVEN FOR CLIENTS",
      color: "#E24745",
    },
    {
      value: isVi ? "2 tỷ+" : "2,000,000,000+",
      label: isVi ? "EMAIL & TIN NHẮN GỬI CHO KHÁCH HÀNG" : "EMAILS SENT FOR CLIENTS",
      color: "#38BDF8",
    },
    {
      value: "12,000+",
      label: isVi ? `NHÀ HÀNG ĐANG DÙNG ${BRAND}` : `RESTAURANTS ON ${BRAND}`,
      color: "#6366F1",
    },
    {
      value: "4.7/5",
      label: isVi ? "ĐÁNH GIÁ TRÊN G2" : "RATED ON G2",
      color: "#F59E0B",
    },
  ];

  const stories = [
    {
      brand: "Tong Fong Low",
      stat: "$150,000",
      desc: isVi ? "doanh số trực tuyến trong 3 tháng" : "in online sales in 3 months",
      accent: "#38BDF8",
      href: "/customers",
    },
    {
      brand: "Alfred's Restaurant",
      stat: "13,000",
      desc: isVi ? "cuộc gọi được trả lời, tiết kiệm 157 giờ" : "calls answered, 157 hours saved",
      accent: "#E24745",
      href: "/customers",
    },
    {
      brand: "Gioia Pizzeria",
      stat: "$1M+",
      desc: isVi ? "doanh số trực tuyến và tiếp tục tăng" : "in online sales and counting",
      accent: "#6366F1",
      href: "/customers",
    },
    {
      brand: "Dos Salsas",
      stat: "$440K",
      desc: isVi ? "doanh số trực tuyến & 5.800+ lượt đặt bàn" : "in online sales & 5,800+ reservations",
      accent: "#F59E0B",
      href: "/customers",
    },
  ];

  const reviewColumns = [
    [
      {
        quote: isVi
          ? `"Rất nhiều công ty từng cam kết giúp chúng tôi tăng trưởng. Tôi đã làm việc với không ít đơn vị trong nhiều năm qua, và ${BRAND} là lựa chọn tốt nhất!"`
          : `"So many companies have claimed to be able to help you grow your business. I've worked with many over the past years, and ${BRAND} is by far the best!"`,
        author: "John Sungkamee",
        role: isVi ? "Chủ nhà hàng Emporium Thai" : "Owner of Emporium Thai",
        initials: "JS",
        accent: "#38BDF8",
      },
      {
        quote: isVi
          ? `"Từ sản phẩm, dịch vụ cho đến đội ngũ chăm sóc khách hàng đều đạt chất lượng hàng đầu."`
          : `"The products, services, and customer service are top notch."`,
        author: "Richard Robles",
        role: isVi ? "Quản lý CNTT, The Grill on the Alley" : "IT Manager of The Grill on the Alley",
        initials: "RR",
        accent: "#E24745",
      },
    ],
    [
      {
        quote: isVi
          ? `"Khi bạn tập trung mở rộng kinh doanh, ${BRAND} giúp mọi thứ diễn ra nhanh hơn nhiều, dễ dàng hơn nhiều và có dữ liệu rõ ràng hơn hẳn."`
          : `"When you're focused on trying to grow your business, ${BRAND} helps you do it a lot quicker, a lot easier, and with a lot more insight."`,
        author: "Tunji Junard",
        role: isVi ? "CMO & Đồng sáng lập Steam Boys" : "CMO & Co-founder of Steam Boys",
        initials: "TJ",
        accent: "#6366F1",
      },
      {
        quote: isVi
          ? `"Bất cứ khi nào chúng tôi cần hỗ trợ, ${BRAND} đều có mặt ngay lập tức. Dịch vụ khách hàng thực sự xuất sắc."`
          : `"If we need help with anything, ${BRAND} is there instantly. Great customer service."`,
        author: "Wil Novak",
        role: isVi ? "Chủ sở hữu, Hail Mary's Food & Drink" : "Owner, Hail Mary's Food & Drink",
        initials: "WN",
        accent: "#F59E0B",
      },
    ],
    [
      {
        quote: isVi
          ? `"Đội ngũ này luôn dẫn đầu cuộc chơi. Tôi thực sự khuyên bạn nên đưa giải pháp của họ vào nhà hàng của mình."`
          : `"These guys are on top of their game. I highly recommend adding their service to your restaurant."`,
        author: "Dan Weinberger",
        role: isVi ? "Chủ nhà hàng Weinberger's Deli" : "Owner of Weinberger's Deli",
        initials: "DW",
        accent: "#38BDF8",
      },
      {
        quote: isVi
          ? `"Dịch vụ khách hàng tuyệt vời, liên tục ra mắt tính năng mới giúp công việc của chúng tôi nhẹ nhàng hơn. Thiết kế website cũng rất ấn tượng."`
          : `"Great customer service, frequently adding new features to make our job easier. Great website design, etc."`,
        author: "Denette Braud",
        role: isVi ? "Chủ quán, Braud's Funnel Cake Café" : "Owner, Braud's Funnel Cake Café",
        initials: "DB",
        accent: "#E24745",
      },
    ],
  ];

  const blogPosts = [
    {
      category: isVi ? "KINH NGHIỆM THỰC CHIẾN" : "BEST PRACTICES",
      title: isVi
        ? "Cách tăng doanh số mùa lễ hội 2026 cho nhà hàng: Quảng cáo, Đặt tiệc, Sự kiện đặt món & hơn thế nữa"
        : "How to Increase Restaurant Holiday Sales in 2026: Ads, Catering, Ordering Events & More",
      image: "/images/hero-bowl-main.jpg",
      href: "/blog",
    },
    {
      category: isVi ? "KINH NGHIỆM THỰC CHIẾN" : "BEST PRACTICES",
      title: isVi
        ? "Cách vận hành đặt trước mùa lễ tại nhà hàng: 5 bài học từ mùa doanh thu $187.000 của Max"
        : "How to run holiday preorders at your restaurant: 5 lessons from Max's $187,000 season",
      image: "/images/hero-prep.jpg",
      href: "/blog",
    },
    {
      category: isVi ? "MARKETING NHÀ HÀNG" : "RESTAURANT MARKETING",
      title: isVi
        ? "Cách nhà hàng xây dựng tệp khách hàng trung thành mà không gây phiền bởi tin rác"
        : "How restaurants can grow a contact list without spamming guests",
      image: "/images/ai-table-backdrop.jpg",
      href: "/blog",
    },
  ];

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
          notes: [phone && `Phone: ${phone}`, notes].filter(Boolean).join(" | "),
          source: "about_us_page",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          isVi
            ? "Vui lòng nhập đầy đủ họ tên, email hợp lệ và tên nhà hàng."
            : "Please enter your name, a valid email, and restaurant name."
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

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!subEmail.trim()) return;
    setSubDone(true);
  }

  return (
    <div className="bg-[var(--od-bg)] text-[var(--od-text)]">
      {/* =====================================================================
       * SECTION 1: HERO & BRAND STORY (Keep Dark Editorial Photo Background)
       * ===================================================================== */}
      <section className="relative overflow-hidden bg-[#111013] text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/audience-operator.jpg"
            alt={isVi ? `Về ${BRAND}` : `About ${BRAND}`}
            fill
            priority
            className="object-cover object-center opacity-35"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111013] via-[#111013]/88 to-[#111013]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111013] via-transparent to-[#111013]/40" />
        </div>

        <Container className="relative z-10 py-20 sm:py-28 lg:py-32">
          <div className="max-w-[820px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#E24745]">
              {isVi ? `VỀ ${BRAND}` : `ABOUT ${BRAND}`}
            </p>

            <h1 className="mt-4 text-[42px] sm:text-[60px] lg:text-[74px] font-bold tracking-[-0.03em] leading-[1.04] text-white">
              <span className="block">
                {isVi ? "Xây dựng cho nhà hàng." : "Built for restaurants."}
              </span>
              <span className="block">
                {isVi ? "Ám ảnh với kết quả." : "Obsessed with results."}
              </span>
            </h1>

            <div className="mt-7 max-w-[700px] space-y-5 text-[16.5px] sm:text-[17.5px] leading-[1.68] text-white/75">
              <p>
                {isVi
                  ? "Chúng tôi thấu hiểu nhà hàng vì chúng tôi thực sự yêu ngành ẩm thực — đó là nơi ta tận hưởng một buổi tối thảnh thơi hay một dịp hẹn hò đáng nhớ; nơi ta nâng ly chúc mừng những cột mốc ý nghĩa; nơi ta gắn kết lại bên những món ăn tuyệt hảo. Chúng tôi tin vào giá trị bền vững của những quán ăn địa phương được yêu mến."
                  : "We know restaurants because we love restaurants — they are the places where we spend a night off or a night out; where we toast to celebrations; where we reconnect over mouthwatering meals. We believe in the importance of our local favorites."}
              </p>
              <p>
                {isVi
                  ? `Chúng tôi khởi đầu với trải nghiệm thực đơn tương tác nhằm phát huy tối đa công cụ marketing mạnh mẽ nhất của mọi nhà hàng: chính thực đơn của quán. Từ đó đến nay, ${BRAND} luôn đồng hành sát cánh cùng các nhà hàng để tạo ra công nghệ dễ dùng giúp thu hút thực khách, gia tăng giao dịch và xây dựng lòng trung thành dài lâu.`
                  : `We started with our interactive menu experience that unleashes the power of a restaurant's greatest marketing tool: the menu. Since then, ${BRAND} has continued to partner eye-level with restaurants to create easy-to-use technology that attracts guests, drives more transactions, and builds long-term loyalty.`}
              </p>
            </div>

            <div className="mt-9">
              <a
                href="#demo-form"
                className="inline-flex h-[52px] items-center justify-center rounded-full bg-[#D91842] px-8 text-[15.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#B8123A]"
              >
                {isVi ? "Cùng nhau bứt phá" : "Let's tackle it together"}
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * SECTION 2: STATS / NUMBERS STRIP (Matches /pricing --od-bg)
       * ===================================================================== */}
      <section className="bg-[var(--od-bg)] border-y border-[var(--od-border-soft)]">
        <Container className="py-10 sm:py-12">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((item) => (
              <div key={item.label} className="text-left lg:text-center">
                <p
                  className="tnum text-[26px] sm:text-[32px] font-bold tracking-[-0.02em] leading-[1.15]"
                  style={{ color: item.color }}
                >
                  {item.value}
                </p>
                <p className="mt-2 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--od-text-muted)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * SECTION 3: CLIENT HIGHLIGHTS / CASE STUDIES (--od-bg + --od-surface cards)
       * ===================================================================== */}
      <section className="bg-[var(--od-bg)] py-20 sm:py-24 lg:py-28">
        <Container>
          {/* Split Header Row */}
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[640px]">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--od-text-muted)]">
                {isVi ? "KHÁCH HÀNG TIÊU BIỂU" : "CLIENT HIGHLIGHTS"}
              </p>
              <h2 className="mt-3 text-[32px] sm:text-[40px] lg:text-[44px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--od-text)]">
                {isVi
                  ? "Khám phá cách chúng tôi đồng hành cùng nhiều mô hình nhà hàng."
                  : "Learn how we help different types of restaurants."}
              </h2>
            </div>

            <Link
              href="/customers"
              className="hidden md:inline-flex h-[48px] shrink-0 items-center justify-center rounded-full border border-[var(--od-border)] px-7 text-[14.5px] font-semibold text-[var(--od-text)] transition-colors duration-150 hover:border-[var(--od-text)] hover:bg-[var(--od-text)] hover:text-[var(--od-bg)]"
            >
              {isVi ? "Xem thêm câu chuyện khách hàng" : "Read more case studies"}
            </Link>
          </div>

          {/* 4-Column Elevated Accent Cards */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stories.map((story) => (
              <Link
                key={story.brand}
                href={story.href}
                className="group flex min-h-[280px] flex-col justify-between rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-7 transition-all duration-200 hover:border-[var(--od-border)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[19px] font-extrabold tracking-tight text-[var(--od-text)]">
                    {story.brand}
                  </span>
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: story.accent }}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-10">
                  <p
                    className="tnum text-[34px] font-bold tracking-[-0.02em] leading-[1.1]"
                    style={{ color: story.accent }}
                  >
                    {story.stat}
                  </p>
                  <p className="mt-2 text-[15px] leading-[1.45] text-[var(--od-text-secondary)]">
                    {story.desc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--od-text)] group-hover:text-[var(--od-action-content)] transition-colors">
                    <span>{isVi ? "Đọc toàn bộ câu chuyện" : "Read full case study"}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile CTA Copy */}
          <div className="mt-8 md:hidden">
            <Link
              href="/customers"
              className="inline-flex h-[48px] w-full items-center justify-center rounded-full border border-[var(--od-border)] px-7 text-[14.5px] font-semibold text-[var(--od-text)] transition-colors duration-150 hover:border-[var(--od-text)] hover:bg-[var(--od-text)] hover:text-[var(--od-bg)]"
            >
              {isVi ? "Xem thêm câu chuyện khách hàng" : "Read more case studies"}
            </Link>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * SECTION 4: CUSTOMER REVIEWS (3-Col Staggered Masonry on --od-bg)
       * ===================================================================== */}
      <section className="bg-[var(--od-bg)] border-t border-[var(--od-border-soft)] py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="mx-auto max-w-[700px] text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--od-text-muted)]">
              {isVi ? "ĐÁNH GIÁ TỪ KHÁCH HÀNG" : "REVIEWS"}
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[40px] lg:text-[44px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--od-text)]">
              {isVi
                ? "Gia nhập hàng nghìn nhà hàng hài lòng — lựa chọn hàng đầu."
                : "Join thousands of happy restaurants — the top choice."}
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {reviewColumns.map((col, colIdx) => (
              <div
                key={colIdx}
                className={colIdx === 1 ? "space-y-6 lg:pt-20" : "space-y-6"}
              >
                {col.map((review) => (
                  <div
                    key={review.author}
                    className="flex min-h-[224px] flex-col justify-between rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-7"
                  >
                    <p className="text-[16px] leading-[1.6] text-[var(--od-text)]">{review.quote}</p>

                    <div className="mt-6 flex items-center gap-3.5 pt-4 border-t border-[var(--od-border-soft)]">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-[#111013]"
                        style={{ backgroundColor: review.accent }}
                      >
                        {review.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-[14.5px] font-semibold text-[var(--od-text)]">
                          {review.author}
                        </p>
                        <p className="truncate text-[13px] text-[var(--od-text-muted)]">
                          {review.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/customers"
              className="inline-flex h-[48px] items-center justify-center rounded-full border border-[var(--od-border)] px-7 text-[14.5px] font-semibold text-[var(--od-text)] transition-colors duration-150 hover:border-[var(--od-text)] hover:bg-[var(--od-text)] hover:text-[var(--od-bg)]"
            >
              {isVi ? "Xem thêm đánh giá" : "Read more reviews"}
            </Link>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * SECTION 5: PRESS / MEDIA RECOGNITION MARQUEE (--od-bg)
       * ===================================================================== */}
      <section className="bg-[var(--od-bg)] py-14 sm:py-16 border-y border-[var(--od-border-soft)]">
        <Container className="text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--od-text-muted)]">
            {isVi ? "ĐƯỢC ĐƯA TIN TRÊN…" : "AS SEEN IN…"}
          </p>
        </Container>

        <div className="mt-8 overflow-hidden opero-marquee-mask">
          <div className="opero-marquee-track items-center gap-12 sm:gap-16 px-8">
            {[...PRESS_LOGOS, ...PRESS_LOGOS].map((media, idx) => (
              <span
                key={`${media}-${idx}`}
                className="shrink-0 whitespace-nowrap text-[18px] sm:text-[21px] font-bold tracking-tight text-[var(--od-text-secondary)] select-none"
              >
                {media}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
       * SECTION 6: FROM THE BLOG + NEWSLETTER SUBSCRIBE (--od-bg)
       * ===================================================================== */}
      <section className="bg-[var(--od-bg)] py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: 3 Stacked Horizontal Blog Rows */}
            <div className="lg:col-span-7">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--od-text-muted)]">
                {isVi ? "TỪ BLOG" : "FROM THE BLOG"}
              </p>

              <div className="mt-6 divide-y divide-[var(--od-border-soft)]">
                {blogPosts.map((post) => (
                  <Link
                    key={post.title}
                    href={post.href}
                    className="group flex items-start gap-5 py-6 first:pt-2"
                  >
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[14px] bg-[var(--od-surface)]">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="96px"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--od-action-content)]">
                        {post.category}
                      </p>
                      <h3 className="mt-1.5 text-[18px] sm:text-[19px] font-semibold leading-[1.35] text-[var(--od-text)] transition-colors group-hover:text-[var(--od-action-content)]">
                        {post.title}
                      </h3>
                      <span className="mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--od-text-muted)] group-hover:text-[var(--od-text)]">
                        <span>{isVi ? "Đọc toàn bộ bài viết" : "Read the full blog"}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Column: Elevated Subscribe Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[24px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-8 sm:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-red-50)] text-[var(--od-action-content)]">
                  <Mail className="h-6 w-6" />
                </span>

                <h2 className="mt-6 text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] leading-[1.18] text-[var(--od-text)]">
                  {isVi
                    ? "Đăng ký nhận bài viết mới từ blog."
                    : "Subscribe to receive blog updates."}
                </h2>

                <p className="mt-3 text-[15.5px] leading-[1.6] text-[var(--od-text-muted)]">
                  {isVi
                    ? "Lời khuyên thực tế, kinh nghiệm vận hành hay xu hướng ngành F&B — chúng tôi tổng hợp đầy đủ cho bạn."
                    : "Advice, best practices, or industry knowledge — we've got you covered."}
                </p>

                {subDone ? (
                  <div className="mt-6 flex items-center gap-2.5 rounded-[12px] bg-[var(--success-bg)] px-4 py-3.5 text-[14px] font-medium text-[var(--success)]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>
                      {isVi
                        ? "Đã đăng ký thành công! Hẹn gặp bạn ở bản tin tới."
                        : "Subscribed! Look out for our next update in your inbox."}
                    </span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="mt-6 space-y-3">
                    <input
                      type="email"
                      required
                      value={subEmail}
                      onChange={(e) => setSubEmail(e.target.value)}
                      placeholder={isVi ? "Nhập email công việc của bạn" : "Enter your work email"}
                      className="h-[46px] w-full rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] px-4 text-[14.5px] text-[var(--od-text)] placeholder:text-[var(--od-text-muted)] focus:border-[var(--od-text)] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex h-[48px] w-full items-center justify-center rounded-full bg-[#D91842] px-6 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#B8123A] cursor-pointer"
                    >
                      {isVi ? "Đăng ký nhận cập nhật" : "Subscribe for updates"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
       * SECTION 7: FINAL DEMO CTA & EMBEDDED FORM (--od-bg + --od-surface card)
       * ===================================================================== */}
      <section
        id="demo-form"
        className="scroll-mt-24 bg-[var(--od-bg)] border-t border-[var(--od-border-soft)] py-20 sm:py-24 lg:py-28"
      >
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column (~45%) */}
            <div className="lg:col-span-5 lg:pt-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--od-action-content)]">
                {isVi ? "DEMO 20 PHÚT. KHÔNG RÀNG BUỘC." : "20-MINUTE DEMO. NO PRESSURE."}
              </p>
              <h2 className="mt-4 text-[44px] sm:text-[58px] lg:text-[68px] font-bold tracking-[-0.03em] leading-[1.04] text-[var(--od-text)]">
                {isVi ? "Tăng trưởng bắt đầu từ đây." : "Your growth starts here."}
              </h2>
            </div>

            {/* Right Column (~55%): Elevated Form Card */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-[20px] border border-[var(--od-border-soft)] bg-[var(--od-surface)]">
                {/* Form Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--od-border-soft)] bg-[var(--od-surface-subtle)] px-6 py-4 sm:px-8">
                  <h3 className="text-[17px] font-semibold text-[var(--od-text)]">
                    {isVi ? "Đặt lịch demo ngay" : "Schedule your demo"}
                  </h3>
                  <span className="rounded-full border border-[var(--od-border)] bg-[var(--od-surface)] px-3 py-1 text-[12px] font-medium text-[var(--od-text-secondary)]">
                    {isVi ? "Phản hồi TB < 1 ngày làm việc" : "Avg. response < 1 business day"}
                  </span>
                </div>

                {/* Form Body */}
                <div className="p-6 sm:p-8">
                  {requestId ? (
                    <div className="rounded-[14px] bg-[var(--success-bg)] p-6">
                      <div className="flex items-center gap-2.5 text-[var(--success)]">
                        <CheckCircle2 className="h-5 w-5" />
                        <p className="text-[17px] font-semibold">
                          {isVi ? "Đã nhận yêu cầu đặt lịch demo!" : "Demo request received!"}
                        </p>
                      </div>
                      <p className="mt-2 text-[14.5px] text-[var(--od-text-secondary)]">
                        {isVi
                          ? `Mã yêu cầu: ${requestId}. Chuyên gia của ${BRAND} sẽ liên hệ với bạn trong vòng 1 ngày làm việc.`
                          : `Reference ID: ${requestId}. A ${BRAND} specialist will reach out within 1 business day.`}
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleDemoSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-[13px] font-medium text-[var(--od-text-secondary)]">
                            {isVi ? "Họ và tên *" : "Full Name *"}
                          </label>
                          <input
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder={isVi ? "Nguyễn Minh Anh" : "Alex Morgan"}
                            className="h-[44px] w-full rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] placeholder:text-[var(--od-text-muted)] focus:border-[var(--od-text)] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-[13px] font-medium text-[var(--od-text-secondary)]">
                            {isVi ? "Email công việc *" : "Work Email *"}
                          </label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="minhanh@nhahang.vn"
                            className="h-[44px] w-full rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] placeholder:text-[var(--od-text-muted)] focus:border-[var(--od-text)] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-[13px] font-medium text-[var(--od-text-secondary)]">
                            {isVi ? "Tên nhà hàng / Chuỗi *" : "Restaurant Name *"}
                          </label>
                          <input
                            type="text"
                            required
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder={isVi ? "Bếp Việt Bistro" : "Emporium Kitchen"}
                            className="h-[44px] w-full rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] placeholder:text-[var(--od-text-muted)] focus:border-[var(--od-text)] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-[13px] font-medium text-[var(--od-text-secondary)]">
                            {isVi ? "Số điện thoại" : "Phone Number"}
                          </label>
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="0975 244 131"
                            className="h-[44px] w-full rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] placeholder:text-[var(--od-text-muted)] focus:border-[var(--od-text)] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[var(--od-text-secondary)]">
                          {isVi ? "Số lượng chi nhánh" : "Number of Locations"}
                        </label>
                        <select
                          value={locations}
                          onChange={(e) => setLocations(e.target.value)}
                          className="h-[44px] w-full rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] px-3.5 text-[14.5px] text-[var(--od-text)] focus:border-[var(--od-text)] focus:outline-none"
                        >
                          <option value="1-9">{isVi ? "1 – 9 chi nhánh" : "1 – 9 locations"}</option>
                          <option value="10-50">{isVi ? "10 – 50 chi nhánh" : "10 – 50 locations"}</option>
                          <option value="51+">{isVi ? "Trên 50 chi nhánh" : "51+ locations"}</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[var(--od-text-secondary)]">
                          {isVi ? "Nhu cầu quan tâm" : "What are you looking to solve?"}
                        </label>
                        <textarea
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={
                            isVi
                              ? "Đặt món trực tuyến, thực đơn tương tác, loyalty, đặt bàn..."
                              : "Online ordering, interactive menus, loyalty, reservations..."
                          }
                          className="w-full rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] p-3.5 text-[14.5px] text-[var(--od-text)] placeholder:text-[var(--od-text-muted)] focus:border-[var(--od-text)] focus:outline-none"
                        />
                      </div>

                      {error && <p className="text-[13.5px] font-medium text-[var(--danger)]">{error}</p>}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#D91842] px-7 text-[15.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#B8123A] disabled:opacity-60 cursor-pointer"
                      >
                        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                        <span>{isVi ? "Đặt lịch demo miễn phí" : "Schedule your demo"}</span>
                      </button>
                    </form>
                  )}

                  <div className="mt-5 text-center">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--od-text-muted)] hover:text-[var(--od-text)] transition-colors"
                    >
                      <span>
                        {isVi ? "Mở biểu mẫu ở trang riêng" : "Open the form in a new tab"}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
