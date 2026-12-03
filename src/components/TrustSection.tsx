"use client";

import { Lock, ShieldAlert, UserCheck } from "lucide-react";

const PILLARS = [
  {
    icon: Lock,
    title: "Bank-Grade Encryption",
    description:
      "End-to-end TLS 1.3 transport security and hardware-backed key isolation protect every account and transaction.",
  },
  {
    icon: UserCheck,
    title: "Automated KYC & AML",
    description:
      "Built-in identity verification and real-time sanctions screening keep every corridor compliant from day one.",
  },
  {
    icon: ShieldAlert,
    title: "24/7 Fraud Guardrails",
    description:
      "Continuous anomaly detection and velocity controls protect senders, recipients, and liquidity partners.",
  },
];

export function TrustSection() {
  return (
    <section id="security" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="max-w-2xl">
        <span className="font-[family-name:var(--font-source-code)] text-xs font-semibold uppercase tracking-widest text-[#006D3C]">
          SECURITY & COMPLIANCE
        </span>
        <h2 className="mt-2 font-[family-name:var(--font-mulish)] text-3xl font-extrabold tracking-tight text-[#101310] sm:text-4xl">
          Engineered for institutional trust.
        </h2>
        <p className="mt-3 text-sm text-[#454844]">
          Speed means nothing without safety. Transnova embeds compliance,
          auditability, and fraud prevention into every transfer lifecycle.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {PILLARS.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="rounded-[24px] border border-[#E1E3DE] bg-[#F6F8F6] p-7"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#101310] text-[#12B76A]">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-[family-name:var(--font-mulish)] text-lg font-extrabold text-[#101310]">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#454844]">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
