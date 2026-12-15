"use client";

import { Container } from "@/components/ui/container";
import useDictionaries from "@/hooks/useDictionaries";

const BRAND_LOGOS = [
  { name: "Pizza Nova", style: "font-black tracking-tight text-[#D91842]" },
  { name: "SAIGON BREW", style: "font-extrabold tracking-[0.14em] text-[#151417] dark:text-white" },
  { name: "UrbanBite", style: "font-bold italic tracking-tight text-[#3F7A1C]" },
  { name: "BistroGo", style: "font-black tracking-tight text-[#1F5FBF]" },
  { name: "Phở House", style: "font-extrabold tracking-wide text-[#9A5B00]" },
  { name: "Pacific Eats", style: "font-bold tracking-[0.06em] text-[#151417] dark:text-white" },
  { name: "Artisan Roasters", style: "font-semibold tracking-[0.08em] uppercase text-[#3A393F] dark:text-[#D4D3D8]" },
  { name: "K-BBQ Express", style: "font-black tracking-tight text-[#B8123A]" },
  { name: "MetroFresh", style: "font-extrabold tracking-tight text-[#3F7A1C]" },
];

export function OloTrustMarqueeSection() {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";

  return (
    <section className="bg-[var(--canvas)] py-16 sm:py-20 lg:py-24">
      <Container>
        <h2 className="text-center text-[24px] sm:text-[30px] lg:text-[34px] font-medium tracking-[-0.02em] leading-[1.2] text-[var(--ink)]">
          {isVi
            ? "99,99% uptime trên hơn 1.500 điểm bán F&B"
            : "99.99% uptime across 1,500+ F&B locations"}
        </h2>
      </Container>

      {/* Full-width continuous horizontal logo marquee with soft edge fade */}
      <div className="mt-10 sm:mt-12 overflow-hidden opero-marquee-mask">
        <div className="opero-marquee-track items-center gap-12 sm:gap-16 px-8">
          {[...BRAND_LOGOS, ...BRAND_LOGOS].map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="flex shrink-0 items-center justify-center px-4 py-2 select-none"
            >
              <span className={`text-[22px] sm:text-[26px] whitespace-nowrap ${brand.style}`}>
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
