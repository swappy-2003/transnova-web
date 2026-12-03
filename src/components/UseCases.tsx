"use client";

import { GraduationCap, Laptop, Building2 } from "lucide-react";

const PERSONAS = [
  {
    icon: GraduationCap,
    tag: "FAMILIES & STUDENTS",
    title: "Tuition & living expenses abroad",
    description:
      "Send INR from India directly to university accounts or student bank accounts in the US, UK, Europe, and Singapore—without 3–5 day wire delays.",
    metric: "INR → USD / GBP / EUR",
  },
  {
    icon: Laptop,
    tag: "FREELANCERS & REMOTE TEAMS",
    title: "Get paid globally, spend locally",
    description:
      "Receive international client payouts in USD, EUR, or GBP and settle into your Indian bank account in minutes with zero hidden FX spreads.",
    metric: "USD / EUR → INR",
  },
  {
    icon: Building2,
    tag: "SMBS & SAAS EXPORTERS",
    title: "Cross-border invoices without friction",
    description:
      "Pay overseas contractors, cloud vendors, and global partners with exact-amount guarantees and instant downloadable settlement receipts.",
    metric: "100% Exact Payout",
  },
];

export function UseCases() {
  return (
    <section id="use-cases" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="max-w-2xl">
        <span className="font-[family-name:var(--font-source-code)] text-xs font-semibold uppercase tracking-widest text-[#006D3C]">
          WHO IT’S FOR
        </span>
        <h2 className="mt-2 font-[family-name:var(--font-mulish)] text-3xl font-extrabold tracking-tight text-[#101310] sm:text-4xl">
          Built for global Indians and borderless teams.
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {PERSONAS.map(({ icon: Icon, tag, title, description, metric }) => (
          <div
            key={title}
            className="flex flex-col justify-between rounded-[24px] border border-[#E1E3DE] bg-white p-7 transition-colors hover:border-[#101310]"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F6F8F6] border border-[#E1E3DE] text-[#101310]">
                  <Icon className="h-5 w-5 text-[#006D3C]" aria-hidden="true" />
                </div>
                <span className="font-[family-name:var(--font-source-code)] text-[10px] font-semibold uppercase tracking-wider text-[#757873]">
                  {tag}
                </span>
              </div>

              <h3 className="mt-6 font-[family-name:var(--font-mulish)] text-xl font-extrabold text-[#101310]">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#454844]">
                {description}
              </p>
            </div>

            <div className="mt-6 border-t border-[#E1E3DE] pt-4">
              <span className="font-[family-name:var(--font-source-code)] text-xs font-semibold text-[#006D3C]">
                {metric}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
