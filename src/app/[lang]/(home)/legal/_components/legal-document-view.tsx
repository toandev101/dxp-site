"use client";

import { ArrowRight, Building2, FileText, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import useDictionaries from "@/hooks/useDictionaries";
import { siteConfig } from "@/lib/site-config";

export interface LegalSection {
  id: string;
  titleVi: string;
  titleEn: string;
  paragraphsVi: string[];
  paragraphsEn: string[];
  bulletsVi?: string[];
  bulletsEn?: string[];
}

export interface LegalDocumentProps {
  kind: "privacy" | "terms";
  badgeVi: string;
  badgeEn: string;
  titleVi: string;
  titleEn: string;
  subtitleVi: string;
  subtitleEn: string;
  effectiveDateVi: string;
  effectiveDateEn: string;
  sections: LegalSection[];
}

export function LegalDocumentView({
  kind,
  badgeVi,
  badgeEn,
  titleVi,
  titleEn,
  subtitleVi,
  subtitleEn,
  effectiveDateVi,
  effectiveDateEn,
  sections,
}: LegalDocumentProps) {
  const { lang } = useDictionaries();
  const isVi = lang === "vi";
  const Icon = kind === "privacy" ? ShieldCheck : FileText;

  return (
    <div className="bg-[var(--od-bg)] text-[var(--od-text)]">
      {/* Header Band */}
      <section className="border-b border-[var(--od-border-soft)] bg-[var(--od-surface)] py-12 sm:py-16">
        <Container>
          <div className="max-w-[820px]">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-red-50)] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#D91842]">
              <Icon className="h-3.5 w-3.5" />
              <span>{isVi ? badgeVi : badgeEn}</span>
            </span>

            <h1 className="mt-4 text-[32px] sm:text-[42px] lg:text-[46px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--od-text)]">
              {isVi ? titleVi : titleEn}
            </h1>

            <p className="mt-3.5 text-[16px] sm:text-[17px] leading-[1.6] text-[var(--od-text-muted)]">
              {isVi ? subtitleVi : subtitleEn}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[var(--od-text-muted)]">
              <span>{isVi ? effectiveDateVi : effectiveDateEn}</span>
              <span className="hidden sm:inline">·</span>
              <span className="font-medium text-[var(--od-text-secondary)]">
                {siteConfig.companyLegal} (MST: {siteConfig.taxId})
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Content + Sticky Table of Contents */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Sticky Sidebar TOC */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              <div className="rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-5">
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#D91842]">
                  {isVi ? "MỤC LỤC" : "TABLE OF CONTENTS"}
                </p>
                <nav aria-label="Document sections" className="mt-3 space-y-1.5">
                  {sections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="block rounded-[8px] px-2.5 py-1.5 text-[13.5px] font-medium text-[var(--od-text-secondary)] transition-colors hover:bg-[var(--od-bg)] hover:text-[#D91842]"
                    >
                      {isVi ? sec.titleVi : sec.titleEn}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Switch to the companion legal document */}
              <div className="rounded-[16px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--od-text-muted)]">
                  {isVi ? "VĂN BẢN PHÁP LÝ LIÊN QUAN" : "RELATED LEGAL DOCUMENT"}
                </p>
                {kind === "privacy" ? (
                  <Link
                    href="/legal/terms"
                    className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#D91842] hover:underline"
                  >
                    <span>{isVi ? "Điều khoản dịch vụ" : "Terms of Service"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <Link
                    href="/legal/privacy"
                    className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#D91842] hover:underline"
                  >
                    <span>
                      {isVi
                        ? "Chính sách bảo mật và bảo vệ dữ liệu cá nhân"
                        : "Privacy & Personal Data Protection Policy"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </aside>

            {/* Legal Clauses */}
            <article className="lg:col-span-8 space-y-10">
              {sections.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 border-b border-[var(--od-border-soft)] pb-8 last:border-b-0"
                >
                  <h2 className="text-[21px] sm:text-[24px] font-bold tracking-[-0.015em] text-[var(--od-text)]">
                    {isVi ? sec.titleVi : sec.titleEn}
                  </h2>

                  <div className="mt-3.5 space-y-3 text-[15px] leading-[1.72] text-[var(--od-text-secondary)]">
                    {(isVi ? sec.paragraphsVi : sec.paragraphsEn).map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  {((isVi ? sec.bulletsVi : sec.bulletsEn) ?? []).length > 0 && (
                    <ul className="mt-4 space-y-2 pl-5 list-disc text-[14.5px] leading-[1.68] text-[var(--od-text-secondary)] marker:text-[#D91842]">
                      {((isVi ? sec.bulletsVi : sec.bulletsEn) ?? []).map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Legal Entity Contact Card */}
              <div className="rounded-[18px] border border-[var(--od-border-soft)] bg-[var(--od-surface)] p-6 sm:p-7">
                <div className="flex items-center gap-2 text-[#D91842]">
                  <Building2 className="h-4 w-4" />
                  <span className="text-[12px] font-bold uppercase tracking-[0.12em]">
                    {isVi ? "ĐƠN VỊ CHỦ QUẢN & LIÊN HỆ PHÁP LÝ" : "DATA CONTROLLER & LEGAL CONTACT"}
                  </span>
                </div>
                <h3 className="mt-2.5 text-[18px] font-bold text-[var(--od-text)]">
                  {siteConfig.companyLegal}
                </h3>
                <p className="mt-1 text-[13px] text-[var(--od-text-muted)]">
                  {isVi ? `Mã số thuế: ${siteConfig.taxId}` : `Tax ID: ${siteConfig.taxId}`}
                </p>
                <ul className="mt-4 space-y-2.5 text-[14px] text-[var(--od-text-secondary)]">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D91842]" />
                    <span>{isVi ? siteConfig.address : siteConfig.addressEn}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#D91842]" />
                    <a
                      href={`tel:${siteConfig.hotline.replace(/\s+/g, "")}`}
                      className="font-semibold text-[var(--od-text)] hover:text-[#D91842] tnum"
                    >
                      {siteConfig.hotline}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#D91842]" />
                    <a
                      href={`mailto:${siteConfig.supportEmail}`}
                      className="font-semibold text-[var(--od-text)] hover:text-[#D91842]"
                    >
                      {siteConfig.supportEmail}
                    </a>
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </Container>
      </section>
    </div>
  );
}
