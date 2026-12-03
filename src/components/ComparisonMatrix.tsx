"use client";

import { Check, Minus } from "lucide-react";

const ROWS = [
  {
    metric: "Settlement Speed",
    transnova: "Under 3 minutes",
    banks: "3–5 business days",
    legacy: "1–2 business days",
  },
  {
    metric: "FX Rate Markup",
    transnova: "0% (Live mid-market)",
    banks: "4% – 7% hidden spread",
    legacy: "1.5% – 3% markup",
  },
  {
    metric: "24/7 Weekend Rails",
    transnova: true,
    banks: false,
    legacy: "Delayed until Monday",
  },
  {
    metric: "Exact-Amount Guarantee",
    transnova: true,
    banks: false,
    legacy: "Varies by corridor",
  },
  {
    metric: "Instant Audit Receipt",
    transnova: "Real-time & downloadable",
    banks: "MT103 on request",
    legacy: "Basic email summary",
  },
];

export function ComparisonMatrix() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="max-w-2xl">
        <span className="font-[family-name:var(--font-source-code)] text-xs font-semibold uppercase tracking-widest text-[#006D3C]">
          SIDE-BY-SIDE BENCHMARK
        </span>
        <h2 className="mt-2 font-[family-name:var(--font-mulish)] text-3xl font-extrabold tracking-tight text-[#101310] sm:text-4xl">
          Why users & businesses switch.
        </h2>
      </div>

      <div className="mt-10 overflow-x-auto rounded-[24px] border border-[#E1E3DE] bg-white">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E1E3DE] bg-[#F6F8F6]">
              <th className="px-6 py-4 font-[family-name:var(--font-mulish)] text-xs font-bold uppercase tracking-wider text-[#757873]">
                Capability
              </th>
              <th className="bg-[#101310] px-6 py-4 font-[family-name:var(--font-mulish)] text-sm font-extrabold text-[#12B76A]">
                Transnova
              </th>
              <th className="px-6 py-4 font-[family-name:var(--font-mulish)] text-xs font-bold uppercase tracking-wider text-[#454844]">
                Traditional Banks
              </th>
              <th className="px-6 py-4 font-[family-name:var(--font-mulish)] text-xs font-bold uppercase tracking-wider text-[#454844]">
                Legacy Remittance
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E1E3DE]">
            {ROWS.map((row) => (
              <tr key={row.metric}>
                <td className="px-6 py-4 font-semibold text-[#101310]">
                  {row.metric}
                </td>
                <td className="bg-[#101310] px-6 py-4 font-semibold text-white">
                  {typeof row.transnova === "boolean" ? (
                    <span className="inline-flex items-center gap-1.5 text-[#12B76A]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Yes, included
                    </span>
                  ) : (
                    row.transnova
                  )}
                </td>
                <td className="px-6 py-4 text-[#757873]">
                  {typeof row.banks === "boolean" ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Minus className="h-4 w-4" aria-hidden="true" />
                      Not supported
                    </span>
                  ) : (
                    row.banks
                  )}
                </td>
                <td className="px-6 py-4 text-[#454844]">{row.legacy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
