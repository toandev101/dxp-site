"use client";

import { useMemo, useState } from "react";
import { Download, Plus } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const BRAND = siteConfig.name;

interface CalcValues {
  ordersPerMonth: number;
  averageOrder: number;
  growthPct: number;
  commissionPct: number;
  deliveryFee: number;
  serviceFee: number;
  driverCost: number;
  paymentPct: number;
  promoPerOrder: number;
  fixedMonthly: number;
}

const DEFAULT_RAW: Record<keyof CalcValues, string> = {
  ordersPerMonth: "3000",
  averageOrder: "25",
  growthPct: "8",
  commissionPct: "20",
  deliveryFee: "3.5",
  serviceFee: "1",
  driverCost: "4.5",
  paymentPct: "3",
  promoPerOrder: "0.5",
  fixedMonthly: "6000",
};

interface FieldConfig {
  name: keyof CalcValues;
  label: string;
  hint: string;
  step: string;
}

function getFieldGroups(isVi: boolean): { legend: string; fields: FieldConfig[] }[] {
  return [
    {
      legend: isVi ? "Đơn hàng" : "Orders",
      fields: [
        {
          name: "ordersPerMonth",
          label: isVi ? "Số đơn mỗi tháng" : "Orders per month",
          hint: isVi ? "Số lượng đơn hàng dự kiến trong tháng đầu tiên." : "Orders you expect in your first month.",
          step: "1",
        },
        {
          name: "averageOrder",
          label: isVi ? "Giá trị đơn trung bình" : "Average order value",
          hint: isVi
            ? "Giá trị giỏ hàng trung bình, chưa bao gồm phí giao và phí dịch vụ."
            : "Average basket, before delivery and service fees.",
          step: "0.01",
        },
        {
          name: "growthPct",
          label: isVi ? "Tốc độ tăng trưởng đơn mỗi tháng (%)" : "Monthly order growth (%)",
          hint: isVi ? "Mức tăng trưởng lượng đơn hàng qua từng tháng." : "How much orders grow each month.",
          step: "0.1",
        },
      ],
    },
    {
      legend: isVi ? "Doanh thu trên mỗi đơn" : "What you earn per order",
      fields: [
        {
          name: "commissionPct",
          label: isVi ? "Hoa hồng thu từ cửa hàng (%)" : "Commission to stores (%)",
          hint: isVi ? "Tỷ lệ phần trăm trên mỗi đơn bạn thu từ đối tác bán hàng." : "The share of each basket you charge the store.",
          step: "0.1",
        },
        {
          name: "deliveryFee",
          label: isVi ? "Phí giao hàng mỗi đơn" : "Delivery fee per order",
          hint: isVi ? "Khoản phí giao hàng khách thanh toán." : "What the customer pays for delivery.",
          step: "0.01",
        },
        {
          name: "serviceFee",
          label: isVi ? "Phí dịch vụ mỗi đơn" : "Service fee per order",
          hint: isVi ? "Các khoản phụ phí dịch vụ khác khách trả cho bạn." : "Any extra fee the customer pays you.",
          step: "0.01",
        },
      ],
    },
    {
      legend: isVi ? "Chi phí trên mỗi đơn" : "What each order costs you",
      fields: [
        {
          name: "driverCost",
          label: isVi ? "Chi phí tài xế mỗi chuyến giao" : "Driver cost per delivery",
          hint: isVi ? "Số tiền bạn trả cho tài xế hoặc đối tác giao hàng 3PL." : "What you pay your driver or courier partner.",
          step: "0.01",
        },
        {
          name: "paymentPct",
          label: isVi ? "Phí cổng thanh toán (%)" : "Payment processing (%)",
          hint: isVi ? "Phí giao dịch thẻ/ví tính trên tổng số tiền khách trả." : "Card fees on what the customer pays.",
          step: "0.1",
        },
        {
          name: "promoPerOrder",
          label: isVi ? "Khuyến mãi tài trợ mỗi đơn" : "Promotions per order",
          hint: isVi ? "Mức giảm giá hoặc mã ưu đãi trung bình bạn tự chi trả." : "Average discount or coupon you fund.",
          step: "0.01",
        },
        {
          name: "fixedMonthly",
          label: isVi ? "Chi phí cố định mỗi tháng" : "Fixed costs per month",
          hint: isVi ? "Nhân sự, văn phòng, phần mềm và ngân sách marketing." : "Team, office, software and marketing.",
          step: "1",
        },
      ],
    },
  ];
}

function getHowItWorksItems(isVi: boolean) {
  return isVi
    ? [
        {
          title: "Doanh thu mỗi đơn",
          body: "Giá trị đơn trung bình × tỷ lệ hoa hồng (%), cộng phí giao hàng và phí dịch vụ.",
        },
        {
          title: "Chi phí mỗi đơn",
          body: "Chi phí tài xế, cộng phí cổng thanh toán trên tổng số tiền khách trả, cộng phần khuyến mãi bạn tài trợ.",
        },
        {
          title: "Lợi nhuận giữ lại mỗi đơn",
          body: "Doanh thu mỗi đơn trừ đi chi phí mỗi đơn. Nếu con số này âm, tăng đơn hàng sẽ khiến khoản lỗ lớn hơn.",
        },
        {
          title: "Điểm hòa vốn",
          body: "Chi phí cố định hằng tháng chia cho lợi nhuận giữ lại trên mỗi đơn hàng.",
        },
        {
          title: "Dự phóng 12 tháng",
          body: "Số đơn tăng trưởng theo tỷ lệ tháng bạn nhập. Lợi nhuận = số đơn × lợi nhuận giữ lại mỗi đơn, trừ chi phí cố định.",
        },
        {
          title: "Có lãi ngay từ tháng 1",
          body: "Nếu tháng 1 chưa bù đủ chi phí cố định, công cụ sẽ chỉ ra đúng một yếu tố cần điều chỉnh để có lãi: tăng lượng đơn, tăng hoa hồng hoặc phí giao hàng, hay giảm chi phí tài xế, giữ nguyên các thông số còn lại.",
        },
      ]
    : [
        {
          title: "You earn per order",
          body: "Average order value × commission %, plus the delivery fee and the service fee.",
        },
        {
          title: "It costs you per order",
          body: "Driver cost, plus payment processing on everything the customer pays, plus the promotions you fund.",
        },
        {
          title: "You keep per order",
          body: "What you earn per order minus what it costs you. If this is negative, growth makes the loss bigger.",
        },
        {
          title: "Break-even",
          body: "Fixed costs per month divided by what you keep per order.",
        },
        {
          title: "12-month projection",
          body: "Orders grow by your monthly growth rate. Profit is orders × what you keep per order, minus fixed costs.",
        },
        {
          title: "Profitable from month 1",
          body: "If month 1 does not cover fixed costs, the calculator works out the one change that closes the gap: more orders, a higher commission or delivery fee, or a lower driver cost, keeping everything else as you entered it.",
        },
      ];
}

function getCalculatorFaqs(isVi: boolean) {
  return isVi
    ? [
        {
          q: "Hệ thống có xem hoặc lưu lại số liệu tôi nhập không?",
          a: "Không. Toàn bộ phép tính được xử lý trực tiếp trên trình duyệt của bạn, và file bảng tính CSV cũng được tạo ngay trên thiết bị của bạn.",
        },
        {
          q: "Tôi nên nhập bằng đơn vị tiền tệ nào?",
          a: "Bất kỳ đơn vị nào (VNĐ, USD...). Chỉ cần nhập tất cả các ô cùng một loại tiền tệ, kết quả sẽ hiển thị chính xác theo đơn vị đó.",
        },
        {
          q: "Đây có phải tư vấn tài chính chính thức không?",
          a: "Không. Đây là công cụ lập kế hoạch nhanh với công thức tinh gọn. Thuế, hoàn tiền và các chi phí phát sinh khác chưa được tính vào, vì vậy hãy kiểm tra lại cùng bộ phận tài chính của bạn.",
        },
        {
          q: "Tôi có thể tìm hiểu cách cải thiện các chỉ số này ở đâu?",
          a: "Bạn có thể khám phá tài liệu tăng trưởng và đặt lịch demo cùng đội ngũ OPERO để tối ưu phí giao hàng, vùng giao, chương trình khuyến mãi và biên lợi nhuận từng bước.",
        },
      ]
    : [
        {
          q: "Do you see or save my numbers?",
          a: "No. Everything is calculated in your browser, and the spreadsheet is created on your device.",
        },
        {
          q: "Which currency should I use?",
          a: "Any. Enter every amount in the same currency and the results will be in that currency.",
        },
        {
          q: "Is this financial advice?",
          a: "No. It is a planning tool with simplified math. Taxes, refunds and other costs are not included, so check your plan with your own advisor.",
        },
        {
          q: "Where can I learn how to improve these numbers?",
          a: "The Growth playbooks cover delivery fees and zones, promotions without losing margin, and how to make money from a marketplace, step by step.",
        },
      ];
}

const moneyFmt = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const intFmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const pctFmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

function computeProjection(v: CalcValues) {
  const revenuePerOrder = v.averageOrder * (v.commissionPct / 100) + v.deliveryFee + v.serviceFee;
  const paymentFeePerOrder = (v.averageOrder + v.deliveryFee + v.serviceFee) * (v.paymentPct / 100);
  const costPerOrder = v.driverCost + paymentFeePerOrder + v.promoPerOrder;
  const contributionPerOrder = revenuePerOrder - costPerOrder;
  const monthlyProfit = v.ordersPerMonth * contributionPerOrder - v.fixedMonthly;
  const breakEvenOrders = contributionPerOrder > 0 ? Math.ceil(v.fixedMonthly / contributionPerOrder) : null;

  const months: {
    month: number;
    orders: number;
    revenue: number;
    costs: number;
    profit: number;
    cumulative: number;
  }[] = [];
  let cumulative = 0;
  for (let m = 1; m <= 12; m += 1) {
    const orders = Math.round(v.ordersPerMonth * Math.pow(1 + v.growthPct / 100, m - 1));
    const revenue = orders * revenuePerOrder;
    const costs = orders * costPerOrder + v.fixedMonthly;
    const profit = revenue - costs;
    cumulative += profit;
    months.push({ month: m, orders, revenue, costs, profit, cumulative });
  }

  return {
    revenuePerOrder,
    costPerOrder,
    contributionPerOrder,
    monthlyProfit,
    breakEvenOrders,
    months,
    yearProfit: cumulative,
  };
}

function computeDayOne(v: CalcValues, proj: ReturnType<typeof computeProjection>, isVi: boolean) {
  const profitable = proj.monthlyProfit >= 0 && proj.contributionPerOrder > 0;
  if (profitable) {
    const safetyMarginPct =
      proj.breakEvenOrders === null || v.ordersPerMonth <= 0
        ? null
        : ((v.ordersPerMonth - proj.breakEvenOrders) / v.ordersPerMonth) * 100;
    return {
      profitable: true as const,
      safetyMarginPct,
      levers: [] as string[],
    };
  }

  const gap = (v.ordersPerMonth > 0 ? v.fixedMonthly / v.ordersPerMonth : Infinity) - proj.contributionPerOrder;
  const finiteOrNull = (n: number) => (Number.isFinite(n) ? n : null);

  const reqCommissionRaw = v.averageOrder > 0 ? v.commissionPct + (gap / v.averageOrder) * 100 : Infinity;
  const reqCommission =
    finiteOrNull(reqCommissionRaw) !== null && reqCommissionRaw <= 100
      ? Math.ceil(reqCommissionRaw * 10) / 10
      : null;

  const payKeep = 1 - v.paymentPct / 100;
  const reqDeliveryRaw = payKeep > 0 ? v.deliveryFee + gap / payKeep : Infinity;
  const reqDelivery = finiteOrNull(reqDeliveryRaw) === null ? null : Math.ceil(reqDeliveryRaw * 100) / 100;

  const reqDriverRaw = v.driverCost - gap;
  const reqDriver = reqDriverRaw > 0 ? Math.floor(reqDriverRaw * 100) / 100 : null;

  const levers: string[] = [];
  if (proj.breakEvenOrders !== null) {
    levers.push(
      isVi
        ? `Đạt ít nhất ${intFmt.format(proj.breakEvenOrders)} đơn hàng trong tháng 1`
        : `Get at least ${intFmt.format(proj.breakEvenOrders)} orders in month 1`
    );
  }
  if (reqCommission !== null) {
    levers.push(
      isVi
        ? `Thu mức hoa hồng cửa hàng tối thiểu ${pctFmt.format(reqCommission)}%`
        : `Charge stores at least ${pctFmt.format(reqCommission)}% commission`
    );
  }
  if (reqDelivery !== null) {
    levers.push(
      isVi
        ? `Đặt phí giao hàng tối thiểu ${moneyFmt.format(reqDelivery)} mỗi đơn`
        : `Charge a delivery fee of at least ${moneyFmt.format(reqDelivery)}`
    );
  }
  if (reqDriver !== null) {
    levers.push(
      isVi
        ? `Giữ chi phí tài xế từ ${moneyFmt.format(reqDriver)} trở xuống mỗi chuyến giao`
        : `Keep driver cost at or below ${moneyFmt.format(reqDriver)} per delivery`
    );
  }

  return {
    profitable: false as const,
    safetyMarginPct: null,
    levers,
  };
}

export function ProfitCalculatorView() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  const [rawValues, setRawValues] = useState<Record<keyof CalcValues, string>>(DEFAULT_RAW);
  const [openFaq, setOpenFaq] = useState<Record<string, boolean>>({});

  const fieldGroups = useMemo(() => getFieldGroups(isVi), [isVi]);
  const howItWorksItems = useMemo(() => getHowItWorksItems(isVi), [isVi]);
  const calculatorFaqs = useMemo(() => getCalculatorFaqs(isVi), [isVi]);

  const numericValues = useMemo<CalcValues>(() => {
    const parse = (k: keyof CalcValues) => {
      const n = Number.parseFloat(rawValues[k]);
      return Number.isFinite(n) && n >= 0 ? n : 0;
    };
    return {
      ordersPerMonth: parse("ordersPerMonth"),
      averageOrder: parse("averageOrder"),
      growthPct: parse("growthPct"),
      commissionPct: parse("commissionPct"),
      deliveryFee: parse("deliveryFee"),
      serviceFee: parse("serviceFee"),
      driverCost: parse("driverCost"),
      paymentPct: parse("paymentPct"),
      promoPerOrder: parse("promoPerOrder"),
      fixedMonthly: parse("fixedMonthly"),
    };
  }, [rawValues]);

  const projection = useMemo(() => computeProjection(numericValues), [numericValues]);
  const dayOne = useMemo(() => computeDayOne(numericValues, projection, isVi), [numericValues, projection, isVi]);

  const handleDownloadCsv = () => {
    const allFields = fieldGroups.flatMap((g) => g.fields);
    const headerRow = isVi
      ? ["Tháng", "Số đơn", "Doanh thu", "Chi phí", "Lợi nhuận", "Lợi nhuận lũy kế"]
      : ["Month", "Orders", "Revenue", "Costs", "Profit", "Cumulative profit"];

    const rows: string[][] = [
      ...allFields.map((f) => [f.label, String(numericValues[f.name])]),
      [],
      headerRow,
      ...projection.months.map((m) => [
        String(m.month),
        String(m.orders),
        m.revenue.toFixed(2),
        m.costs.toFixed(2),
        m.profit.toFixed(2),
        m.cumulative.toFixed(2),
      ]),
    ];

    const csv = rows
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "opero-profit-projection.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[var(--od-bg)] text-[var(--od-text)]">
      {/* 1. HERO */}
      <section className="border-b border-[var(--od-border)] bg-[var(--od-bg)] py-14 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px]">
              <Link href="/products" className="font-medium text-[var(--od-action-content)] underline underline-offset-4">
                {isVi ? "Tài nguyên" : "Resources"}
              </Link>
              <span className="text-[var(--od-text-muted)]">/</span>
              <span className="text-[var(--od-text)]">
                {isVi ? "Công cụ tính lợi nhuận" : "Profit calculator"}
              </span>
            </nav>

            <h1 className="mt-6 text-[42px] sm:text-[56px] lg:text-[62px] font-bold tracking-[-0.045em] leading-[1.05] text-[var(--od-text)]">
              {isVi ? "Có lãi ngay từ tháng đầu tiên." : "Make money from your first month."}
            </h1>

            <p className="mt-5 text-[16.5px] sm:text-[18px] leading-[1.6] text-[var(--od-text-muted)]">
              {isVi
                ? "Nhập số lượng đơn hàng, biểu phí và chi phí vận hành của bạn. Xem ngay lợi nhuận giữ lại trên từng đơn và liệu tháng 1 đã đủ bù chi phí hay chưa. Nếu chưa, công cụ sẽ chỉ rõ chính xác yếu tố cần tối ưu: lượng đơn, hoa hồng, phí giao hay chi phí tài xế — rồi tải ngay bảng tính về máy."
                : "Enter your orders, fees and costs. See what you keep on every order and whether month 1 covers your costs. If it does not, the calculator tells you exactly what to change: orders, commission, delivery fee or driver cost. Then download the numbers as a spreadsheet."}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#calculator"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#D91842] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#B8123A]"
              >
                {isVi ? "Mở công cụ tính" : "Open the calculator"}
              </a>
              <Link
                href="/contact?meeting=demo#book"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[var(--od-border)] bg-[var(--od-bg)] px-5 py-2.5 text-[14px] font-semibold text-[var(--od-text)] transition-colors hover:border-[var(--od-border-strong)] hover:bg-[var(--od-surface-subtle)]"
              >
                {isVi ? "Đặt lịch demo" : "Book a demo"}
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[12px] text-[var(--od-text-muted)]">
              {(isVi
                ? ["Lợi nhuận từ tháng 1", "Miễn phí, không cần đăng ký", "Tải về dạng bảng tính CSV"]
                : ["Profit from month 1", "Free, no sign-up", "Download as a spreadsheet"]
              ).map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D91842]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 2. #calculator — INTERACTIVE CALCULATOR */}
      <section id="calculator" className="scroll-mt-24 py-16 lg:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="font-mono text-[11.5px] font-semibold text-[var(--od-action-content)]">
              {isVi ? "Công cụ tính toán" : "The calculator"}
            </p>
            <h2 className="mt-2.5 text-[32px] sm:text-[42px] font-bold tracking-[-0.035em] leading-[1.08] text-[var(--od-text)]">
              {isVi ? "Số liệu của bạn, bài toán của bạn." : "Your numbers, your marketplace."}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[var(--od-text-muted)]">
              {isVi
                ? "Các ô đang điền sẵn giá trị minh họa. Hãy thay bằng số liệu thực tế theo đơn vị tiền tệ của bạn — kết quả sẽ cập nhật ngay khi bạn nhập."
                : "The fields start with example values. Replace them with your own, in your currency, and the results update as you type."}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* LEFT: 3 Fieldsets (10 inputs) */}
            <div className="lg:col-span-4 rounded-[12px] border border-[var(--od-border)] bg-[var(--od-bg)] p-6 space-y-7">
              {fieldGroups.map((group, gIdx) => (
                <fieldset
                  key={group.legend}
                  className={cn("space-y-4", gIdx > 0 && "border-t border-[var(--od-border)] pt-6")}
                >
                  <legend className="font-mono text-[12px] font-semibold text-[var(--od-action-content)]">
                    {group.legend}
                  </legend>

                  {group.fields.map((field) => (
                    <label key={field.name} className="block">
                      <span className="block text-[14px] font-bold text-[var(--od-text)]">{field.label}</span>
                      <span className="mt-0.5 block text-[12.5px] text-[var(--od-text-muted)]">{field.hint}</span>
                      <input
                        type="number"
                        name={field.name}
                        min={0}
                        step={field.step}
                        value={rawValues[field.name]}
                        onChange={(e) => setRawValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                        className="mt-2 h-[42px] w-full rounded-[6px] border border-[var(--od-border-strong)] bg-[var(--od-bg)] px-3 text-[15px] font-medium text-[var(--od-text)] outline-none transition-colors focus:border-[#D91842] focus:ring-2 focus:ring-[#D91842]/20"
                      />
                    </label>
                  ))}
                </fieldset>
              ))}

              <p className="border-t border-[var(--od-border)] pt-4 text-[12px] leading-[1.55] text-[var(--od-text-muted)]">
                {isVi
                  ? `Các con số mặc định chỉ mang tính minh họa, không phải chuẩn ngành hay bảng giá của ${BRAND}.`
                  : `Example values are for illustration only. They are not benchmarks or ${BRAND} prices.`}
              </p>
            </div>

            {/* RIGHT: 6 KPIs + Day-One Diagnostic + 12-Month Table + CSV Download */}
            <div className="lg:col-span-8 space-y-6" aria-live="polite">
              {/* 6-Card KPI Grid */}
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] p-5">
                  <dt className="text-[13px] text-[var(--od-text-muted)]">
                    {isVi ? "Doanh thu mỗi đơn" : "You earn per order"}
                  </dt>
                  <dd className="mt-2 text-[28px] font-bold tracking-[-0.03em] text-[var(--od-text)] tabular-nums">
                    {moneyFmt.format(projection.revenuePerOrder)}
                  </dd>
                </div>

                <div className="rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] p-5">
                  <dt className="text-[13px] text-[var(--od-text-muted)]">
                    {isVi ? "Chi phí mỗi đơn" : "It costs you per order"}
                  </dt>
                  <dd className="mt-2 text-[28px] font-bold tracking-[-0.03em] text-[var(--od-text)] tabular-nums">
                    {moneyFmt.format(projection.costPerOrder)}
                  </dd>
                </div>

                <div className="rounded-[10px] border-[1.5px] border-[#D91842] bg-[var(--od-bg)] p-5">
                  <dt className="text-[13px] text-[var(--od-text-muted)]">
                    {isVi ? "Lợi nhuận giữ lại mỗi đơn" : "You keep per order"}
                  </dt>
                  <dd
                    className={cn(
                      "mt-2 text-[28px] font-bold tracking-[-0.03em] tabular-nums",
                      projection.contributionPerOrder < 0 ? "text-red-600" : "text-[var(--od-text)]"
                    )}
                  >
                    {moneyFmt.format(projection.contributionPerOrder)}
                  </dd>
                </div>

                <div className="rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] p-5">
                  <dt className="text-[13px] text-[var(--od-text-muted)]">
                    {isVi ? "Số đơn/tháng để hòa vốn" : "Orders per month to break even"}
                  </dt>
                  <dd className="mt-2 text-[28px] font-bold tracking-[-0.03em] text-[var(--od-text)] tabular-nums">
                    {projection.breakEvenOrders === null
                      ? isVi
                        ? "Chưa khả thi"
                        : "Not reachable"
                      : intFmt.format(projection.breakEvenOrders)}
                  </dd>
                </div>

                <div className="rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)] p-5">
                  <dt className="text-[13px] text-[var(--od-text-muted)]">
                    {isVi ? "Lợi nhuận tháng 1" : "Profit in month 1"}
                  </dt>
                  <dd
                    className={cn(
                      "mt-2 text-[28px] font-bold tracking-[-0.03em] tabular-nums",
                      projection.monthlyProfit < 0 ? "text-red-600" : "text-[var(--od-text)]"
                    )}
                  >
                    {moneyFmt.format(projection.monthlyProfit)}
                  </dd>
                </div>

                <div className="rounded-[10px] border-[1.5px] border-[#D91842] bg-[var(--od-bg)] p-5">
                  <dt className="text-[13px] text-[var(--od-text-muted)]">
                    {isVi ? "Tổng lợi nhuận sau 12 tháng" : "Profit after 12 months"}
                  </dt>
                  <dd
                    className={cn(
                      "mt-2 text-[28px] font-bold tracking-[-0.03em] tabular-nums",
                      projection.yearProfit < 0 ? "text-red-600" : "text-[var(--od-text)]"
                    )}
                  >
                    {moneyFmt.format(projection.yearProfit)}
                  </dd>
                </div>
              </dl>

              {/* Day-One Profitability Banner */}
              <div
                className={cn(
                  "rounded-[10px] border border-[var(--od-border)] border-l-4 bg-[var(--od-bg)] p-6",
                  dayOne.profitable ? "border-l-[#16a34a]" : "border-l-[#dc2626]"
                )}
              >
                <h3 className="text-[18px] font-bold text-[var(--od-text)]">
                  {dayOne.profitable
                    ? isVi
                      ? "Có lãi ngay từ tháng 1."
                      : "Profitable from month 1."
                    : projection.contributionPerOrder <= 0
                      ? isVi
                        ? "Mỗi đơn hàng hiện đang bị lỗ. Hãy điều chỉnh một trong các yếu tố sau để có lãi từ tháng 1:"
                        : "Each order loses money right now. Change any one of these to be profitable from month 1:"
                      : isVi
                        ? "Tháng 1 chưa đạt điểm hòa vốn. Chỉ cần thay đổi một trong các yếu tố sau để có lãi:"
                        : "Not profitable in month 1 yet. Change any one of these and you will be:"}
                </h3>

                {dayOne.profitable && dayOne.safetyMarginPct !== null && (
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-[var(--od-text-muted)]">
                    {isVi ? (
                      <>
                        Tháng 1 vẫn đủ bù toàn bộ chi phí ngay cả khi lượng đơn thấp hơn kế hoạch{" "}
                        <strong className="font-semibold text-[var(--od-text)]">
                          {pctFmt.format(dayOne.safetyMarginPct)}%
                        </strong>
                        .
                      </>
                    ) : (
                      <>
                        Month 1 still covers all your costs even if you get{" "}
                        <strong className="font-semibold text-[var(--od-text)]">
                          {pctFmt.format(dayOne.safetyMarginPct)}%
                        </strong>{" "}
                        fewer orders than planned.
                      </>
                    )}
                  </p>
                )}

                {!dayOne.profitable && dayOne.levers.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14.5px] text-[var(--od-text-muted)]">
                    {dayOne.levers.map((lever) => (
                      <li key={lever}>{lever}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* 12-Month Projection Table */}
              <div className="overflow-hidden rounded-[10px] border border-[var(--od-border)] bg-[var(--od-bg)]">
                <div className="border-b border-[var(--od-border)] bg-[var(--od-surface-subtle)] px-5 py-3.5 flex items-center justify-between gap-4">
                  <h3 className="text-[14px] font-bold text-[var(--od-text)]">
                    {isVi ? "Dự phóng 12 tháng" : "12-month projection"}
                  </h3>
                  <button
                    type="button"
                    onClick={handleDownloadCsv}
                    className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--od-border)] bg-[var(--od-bg)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--od-text)] transition-colors hover:border-[var(--od-border-strong)] hover:bg-[var(--od-surface-subtle)] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{isVi ? "Tải về bảng tính CSV" : "Download as a spreadsheet"}</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[580px] border-collapse text-right text-[13.5px] tabular-nums">
                    <thead>
                      <tr className="border-b border-[var(--od-border)] text-[12px] font-semibold text-[var(--od-text-muted)]">
                        <th className="px-4 py-3 text-left">{isVi ? "Tháng" : "Month"}</th>
                        <th className="px-4 py-3">{isVi ? "Số đơn" : "Orders"}</th>
                        <th className="px-4 py-3">{isVi ? "Doanh thu" : "Revenue"}</th>
                        <th className="px-4 py-3">{isVi ? "Chi phí" : "Costs"}</th>
                        <th className="px-4 py-3">{isVi ? "Lợi nhuận" : "Profit"}</th>
                        <th className="px-4 py-3">{isVi ? "Lợi nhuận lũy kế" : "Cumulative profit"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--od-border)]">
                      {projection.months.map((row) => (
                        <tr key={row.month} className="hover:bg-[var(--od-surface-subtle)]/60">
                          <th scope="row" className="px-4 py-3 text-left font-bold text-[var(--od-text)]">
                            {isVi ? `Tháng ${row.month}` : row.month}
                          </th>
                          <td className="px-4 py-3 text-[var(--od-text)]">{intFmt.format(row.orders)}</td>
                          <td className="px-4 py-3 text-[var(--od-text)]">{moneyFmt.format(row.revenue)}</td>
                          <td className="px-4 py-3 text-[var(--od-text-muted)]">{moneyFmt.format(row.costs)}</td>
                          <td
                            className={cn(
                              "px-4 py-3 font-semibold",
                              row.profit < 0 ? "text-red-600" : "text-[var(--od-text)]"
                            )}
                          >
                            {moneyFmt.format(row.profit)}
                          </td>
                          <td
                            className={cn(
                              "px-4 py-3 font-semibold",
                              row.cumulative < 0 ? "text-red-600" : "text-[var(--od-text)]"
                            )}
                          >
                            {moneyFmt.format(row.cumulative)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. #how-it-works — SIMPLE MATH, SHOWN IN FULL */}
      <section
        id="how-it-works"
        className="scroll-mt-24 border-t border-[var(--od-border)] bg-[var(--od-surface-subtle)] py-16 lg:py-20"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11.5px] font-semibold text-[var(--od-action-content)]">
                {isVi ? "Cách tính" : "How it works"}
              </p>
              <h2 className="mt-2.5 text-[30px] sm:text-[40px] font-bold tracking-[-0.035em] leading-[1.08] text-[var(--od-text)]">
                {isVi ? "Công thức minh bạch, hiển thị đầy đủ." : "Simple math, shown in full."}
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-[1.6] text-[var(--od-text-muted)]">
                {isVi
                  ? "Không có giả định ẩn. Đây là toàn bộ công thức đằng sau mỗi con số phía trên."
                  : "No hidden assumptions. These are the formulas behind every number above."}
              </p>
            </div>

            <ul className="lg:col-span-7 divide-y divide-[var(--od-border)] border-y border-[var(--od-border)]">
              {howItWorksItems.map((item) => (
                <li key={item.title} className="py-5">
                  <h3 className="text-[17px] font-bold text-[var(--od-text)]">{item.title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[var(--od-text-muted)]">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 4. #faq — ABOUT THE CALCULATOR */}
      <section id="faq" className="scroll-mt-24 py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11.5px] font-semibold text-[var(--od-action-content)]">
                {isVi ? "Câu hỏi thường gặp" : "Questions"}
              </p>
              <h2 className="mt-2.5 text-[30px] sm:text-[40px] font-bold tracking-[-0.035em] leading-[1.1] text-[var(--od-text)]">
                {isVi ? "Về công cụ tính lợi nhuận" : "About the calculator"}
              </h2>
            </div>

            <div className="lg:col-span-7 border-t border-[var(--od-border)]">
              {calculatorFaqs.map((item) => {
                const open = !!openFaq[item.q];
                return (
                  <div key={item.q} className="border-b border-[var(--od-border)]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq((p) => ({ ...p, [item.q]: !p[item.q] }))}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-[16px] font-bold text-[var(--od-text)] cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <Plus
                        className={cn(
                          "h-4 w-4 shrink-0 text-[var(--od-text-muted)] transition-transform",
                          open && "rotate-45 text-[var(--od-action-content)]"
                        )}
                      />
                    </button>
                    {open && (
                      <p className="pb-5 text-[14.5px] leading-[1.65] text-[var(--od-text-muted)]">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 5. CLOSING DARK CTA BAND */}
      <section className="py-16 lg:py-20">
        <Container>
          <div className="relative overflow-hidden rounded-[10px] bg-[#111013] px-7 py-14 sm:px-14 sm:py-[72px] flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 top-1/2 h-[634px] w-[696px] -translate-y-1/2"
              style={{
                background: "none",
              }}
            />

            <div className="relative z-10 max-w-xl">
              <h2 className="text-[32px] sm:text-[44px] font-bold tracking-[-0.035em] leading-[1.06] text-white">
                {isVi
                  ? "Muốn kiểm chứng bài toán của bạn trên nền tảng thực tế?"
                  : "Want to see your numbers on a real platform?"}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[#A9A8AF]">
                {isVi
                  ? `Mang bảng tính này tới buổi demo. Chúng tôi sẽ trình diễn trực tiếp cách ${BRAND} xử lý hoa hồng, phí giao hàng, điều phối tài xế và thanh toán cho đúng mô hình của bạn.`
                  : `Bring your calculation to a demo. We will show you how ${BRAND} handles commissions, delivery fees, drivers and payments for a marketplace like yours.`}
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3">
              <Link
                href="/contact?meeting=demo#book"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#D91842] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#B8123A]"
              >
                {isVi ? "Đặt lịch demo" : "Book a demo"}
              </Link>
              <Link
                href="/solutions/restaurants"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#2A2A2E] bg-[#1B1A1F] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-[#6E6D75] hover:bg-[#1B1A1F]"
              >
                {isVi ? "Khám phá giải pháp F&B" : "Explore F&B solutions"}
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
